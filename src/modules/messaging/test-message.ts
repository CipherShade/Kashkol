import crypto from "node:crypto";
import { AppError } from "@/lib/http/errors";
import { newRequestId } from "@/lib/http/request-id";
import { withScope } from "@/lib/db/scope";
import { writeAuditEvent } from "@/modules/audit/service";
import { authorize, type Scope } from "@/modules/tenancy/types";
import { normalizePhoneNumber } from "@/modules/students/schemas";
import { getMessageAdapter, type MessageAdapter } from "./adapters";
import { messagingAuditActions } from "./audit";
import { getNotificationLocale, getNotificationTimezone } from "./repository";
import { renderTemplate, type TemplateKey } from "./templates";
import { formatWeeklyParentReport, type WeeklyReportHomeworkStatus } from "./weekly-report-template";
import { formatReportDate, isoWeekLabel } from "./weekly-report";
import type { TestWhatsAppMessageInput } from "./schemas";
import type { RequestContext } from "./service";

/**
 * Teacher-triggered WhatsApp test messages.
 *
 * The point of this surface is letting a teacher verify, on their own phone,
 * exactly what a real attendance message or weekly parent report looks like
 * coming from Kashkol — without involving any real student or guardian:
 *
 * - Bodies are rendered by the *same* template functions the real flows use
 *   (`renderTemplate` for attendance, `formatWeeklyParentReport` for the
 *   weekly report), so a test can never drift from the real wording.
 * - Names are always clearly synthetic sample names and every body starts
 *   with a test marker, so a test message can never be mistaken for a real
 *   parent message — even if a real number is typed by mistake.
 * - `preview` never contacts a provider. It returns the exact body, the
 *   `wa.me` deep link the teacher can open in their own WhatsApp, and
 *   whether a real provider is configured.
 * - `send` goes through the same server-side adapter selection as the real
 *   outbox pipeline. When only the fake (test) adapter is active it refuses
 *   to claim anything: nothing is sent to WhatsApp and the outcome says so.
 *   It never writes a fake "sent" record.
 * - The typed phone number and the message body are never written to audit
 *   diffs or logs (AGENTS §3.3); the audit event records only that a test of
 *   a given kind was attempted through a given provider, and its outcome.
 */

export type TestMessageOutcome =
  | "preview"
  | "provider_not_configured"
  | "sent_by_provider"
  | "provider_failed";

export interface TestWhatsAppMessageResult {
  kind: TestWhatsAppMessageInput["kind"];
  /** E.164 number the teacher asked to test against (their own input). */
  to: string;
  body: string;
  templateKey: string;
  locale: "ar" | "en";
  whatsappUrl: string;
  providerName: string;
  providerConfigured: boolean;
  outcome: TestMessageOutcome;
  providerMessageId: string | null;
}

export interface TestMessageBuildContext {
  locale: "ar" | "en";
  timezone: string;
  teacherName: string;
  now: Date;
}

const TEST_MARKER: Record<"ar" | "en", string> = {
  ar: "🧪 رسالة اختبار من كشكول",
  en: "🧪 Test message from Kashkol",
};

const TEST_STUDENT_NAME: Record<"ar" | "en", string> = {
  ar: "طالب تجريبي",
  en: "Test Student",
};

const TEST_GUARDIAN_NAME: Record<"ar" | "en", string> = {
  ar: "ولي الأمر التجريبي",
  en: "Test Guardian",
};

const TEST_GROUP_NAME: Record<"ar" | "en", string> = {
  ar: "المجموعة التجريبية",
  en: "Test Group",
};

const TEST_BEHAVIOR_PRESET: Record<"ar" | "en", string> = {
  ar: "ملتزم ومتفاعل أثناء الحصة",
  en: "Committed and engaged during class",
};

/** Digits-only E.164 between + and number, as `wa.me` requires. */
export function buildTestWhatsAppUrl(phoneE164: string, body: string): string {
  const digits = phoneE164.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(body)}`;
}

/**
 * Render the exact test body for one input. Pure: the caller supplies the
 * already-resolved locale, workspace time zone, teacher display name and
 * clock, mirroring how the real flows resolve them.
 */
export function buildTestWhatsAppBody(
  input: TestWhatsAppMessageInput,
  ctx: TestMessageBuildContext,
): { body: string; templateKey: string } {
  const { locale, timezone, now } = ctx;
  const marker = TEST_MARKER[locale];

  if (input.kind === "attendance") {
    const templateKey = `attendance_${input.mark}` as TemplateKey;
    const rendered = renderTemplate(templateKey, locale, {
      guardianName: TEST_GUARDIAN_NAME[locale],
      studentName: TEST_STUDENT_NAME[locale],
      groupName: TEST_GROUP_NAME[locale],
      date: now.toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", {
        timeZone: timezone,
      }),
    });
    return { body: `${marker}\n${rendered}`, templateKey };
  }

  const body = formatWeeklyParentReport({
    studentName: TEST_STUDENT_NAME[locale],
    weekLabel: isoWeekLabel(now, locale),
    dateFormatted: formatReportDate(now, timezone),
    attendanceStatus: input.attendanceStatus,
    homeworkStatus: input.includeHomework
      ? (input.homeworkStatus as WeeklyReportHomeworkStatus)
      : null,
    behaviorSummary: input.includeBehavior ? TEST_BEHAVIOR_PRESET[locale] : null,
    examTotalScore: input.includeExam ? (input.examScore ?? null) : null,
    examTotalMaxScore: input.includeExam ? (input.examMaxScore ?? null) : null,
    teacherName: ctx.teacherName?.trim() ? ctx.teacherName.trim() : locale === "ar" ? "المدرس" : "Teacher",
  });
  return { body: `${marker}\n\n${body}`, templateKey: "weekly_parent_report" };
}

/**
 * A provider only counts as configured when it has a real transport behind
 * it. The fake adapter reports success without delivering anything, so a
 * test must never treat it as a successful send.
 */
export function isRealTestProvider(adapter: Pick<MessageAdapter, "name" | "isEnabled">): boolean {
  return adapter.name !== "fake" && adapter.isEnabled();
}

function context(req: RequestContext | undefined) {
  return {
    requestId: req?.requestId ?? newRequestId(),
    ipHash: req?.ipHash ?? null,
  };
}

async function buildTestMessage(
  scope: Scope,
  input: TestWhatsAppMessageInput,
): Promise<Omit<TestWhatsAppMessageResult, "outcome" | "providerMessageId">> {
  const phoneE164 = normalizePhoneNumber(input.phone);
  if (!phoneE164) {
    throw new AppError("VALIDATION_FAILED", {
      messageKey: "messaging.errors.testPhoneInvalid",
      fields: { phone: ["invalid"] },
    });
  }

  const [workspaceLocale, timezone] = await Promise.all([
    getNotificationLocale(scope),
    getNotificationTimezone(scope),
  ]);
  const locale = input.locale ?? workspaceLocale;
  const { body, templateKey } = buildTestWhatsAppBody(input, {
    locale,
    timezone,
    teacherName: scope.actorDisplayName,
    now: new Date(),
  });

  const adapter = getMessageAdapter("whatsapp");
  return {
    kind: input.kind,
    to: phoneE164,
    body,
    templateKey,
    locale,
    whatsappUrl: buildTestWhatsAppUrl(phoneE164, body),
    providerName: adapter.name,
    providerConfigured: isRealTestProvider(adapter),
  };
}

/**
 * Build (but do not send) a test message. Requires `messages:write`, like
 * every other send surface; a read-only assistant must not be able to make
 * the server render dial-ready WhatsApp links on demand.
 */
export async function previewTestWhatsAppMessage(
  scope: Scope,
  input: TestWhatsAppMessageInput,
): Promise<TestWhatsAppMessageResult> {
  authorize(scope, "messages", "write");
  const built = await buildTestMessage(scope, input);
  return { ...built, outcome: "preview", providerMessageId: null };
}

/**
 * Send a test message through the configured WhatsApp provider, using the
 * same adapter selection as the real attendance / weekly-report outbox
 * pipeline. When no real provider is configured nothing is delivered and
 * the outcome says exactly that — the caller can fall back to opening the
 * `wa.me` link in the teacher's own WhatsApp instead.
 *
 * The provider call happens outside any database transaction; the audit
 * event recording the attempt is written afterwards and never contains the
 * phone number or the body.
 */
export async function sendTestWhatsAppMessage(
  scope: Scope,
  input: TestWhatsAppMessageInput,
  reqCtx?: RequestContext,
): Promise<TestWhatsAppMessageResult> {
  authorize(scope, "messages", "write");
  const ctx = context(reqCtx);
  const built = await buildTestMessage(scope, input);

  const adapter = getMessageAdapter("whatsapp");
  if (!isRealTestProvider(adapter)) {
    return {
      ...built,
      providerName: adapter.name,
      providerConfigured: false,
      outcome: "provider_not_configured",
      providerMessageId: null,
    };
  }

  const sendResult = await adapter.send({
    to: built.to,
    body: built.body,
    templateKey: built.templateKey,
    locale: built.locale,
    metadata: { test: true, kind: built.kind },
  });

  const outcome: TestMessageOutcome = sendResult.success
    ? "sent_by_provider"
    : "provider_failed";

  try {
    await withScope(scope, async (tx) => {
      await writeAuditEvent(tx, {
        workspaceId: scope.workspaceId,
        actorUserId: scope.actorUserId,
        actorDisplayName: scope.actorDisplayName,
        actorType: "user",
        entityType: "message_outbox",
        entityId: crypto.randomUUID(),
        action: sendResult.success
          ? messagingAuditActions.testMessageSent
          : messagingAuditActions.testMessageFailed,
        diff: {
          test: true,
          kind: built.kind,
          channel: "whatsapp",
          provider: adapter.name,
          outcome,
        },
        requestId: ctx.requestId,
        ipHash: ctx.ipHash,
      });
    });
  } catch (error) {
    // The provider already accepted or rejected the message above; failing
    // the request now would misreport that outcome. Record only the error
    // class name — never the phone number or body.
    console.error(
      `[messaging-test] audit write failed: ${error instanceof Error ? error.name : "unknown"}`,
    );
  }

  return {
    ...built,
    providerName: adapter.name,
    providerConfigured: true,
    outcome,
    providerMessageId: sendResult.providerMessageId ?? null,
  };
}
