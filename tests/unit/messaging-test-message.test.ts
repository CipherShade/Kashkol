import { describe, expect, it } from "vitest";
import {
  buildTestWhatsAppBody,
  buildTestWhatsAppUrl,
  isRealTestProvider,
  previewTestWhatsAppMessage,
  type TestMessageBuildContext,
} from "@/modules/messaging/test-message";
import { TestWhatsAppMessageSchema } from "@/modules/messaging/schemas";
import type { Scope } from "@/modules/tenancy/types";

const CTX_AR: TestMessageBuildContext = {
  locale: "ar",
  timezone: "Africa/Cairo",
  teacherName: "محمد أحمد",
  now: new Date("2026-12-11T10:00:00+02:00"),
};

const CTX_EN: TestMessageBuildContext = {
  locale: "en",
  timezone: "Africa/Cairo",
  teacherName: "Mohamed Ahmed",
  now: new Date("2026-12-11T10:00:00+02:00"),
};

function parse(input: unknown) {
  const parsed = TestWhatsAppMessageSchema.safeParse(input);
  if (!parsed.success) throw new Error("expected a valid test message input");
  return parsed.data;
}

describe("TestWhatsAppMessageSchema", () => {
  it("defaults the attendance mark to present", () => {
    const data = parse({ kind: "attendance", action: "preview", phone: "+201001234567" });
    expect(data.kind).toBe("attendance");
    if (data.kind === "attendance") expect(data.mark).toBe("present");
  });

  it("defaults the weekly report to a full present/submitted/18-of-20 report", () => {
    const data = parse({
      kind: "weekly_report",
      action: "send",
      phone: "01001234567",
      examScore: 18,
      examMaxScore: 20,
    });
    expect(data.kind).toBe("weekly_report");
    if (data.kind === "weekly_report") {
      expect(data.attendanceStatus).toBe("present");
      expect(data.includeHomework).toBe(true);
      expect(data.homeworkStatus).toBe("submitted");
      expect(data.includeBehavior).toBe(true);
      expect(data.includeExam).toBe(true);
    }
  });

  it("rejects an exam score above the max score", () => {
    const parsed = TestWhatsAppMessageSchema.safeParse({
      kind: "weekly_report",
      action: "preview",
      phone: "+201001234567",
      includeExam: true,
      examScore: 25,
      examMaxScore: 20,
    });
    expect(parsed.success).toBe(false);
  });

  it("requires exam scores when the exam section is included", () => {
    const parsed = TestWhatsAppMessageSchema.safeParse({
      kind: "weekly_report",
      action: "preview",
      phone: "+201001234567",
      includeExam: true,
    });
    expect(parsed.success).toBe(false);
  });

  it("requires a phone number", () => {
    const parsed = TestWhatsAppMessageSchema.safeParse({
      kind: "attendance",
      action: "preview",
      phone: " ",
    });
    expect(parsed.success).toBe(false);
  });
});

describe("buildTestWhatsAppBody (attendance)", () => {
  it("renders the real Arabic attendance template with synthetic names and a test marker", () => {
    const input = parse({
      kind: "attendance",
      action: "preview",
      phone: "+201001234567",
      mark: "absent",
    });
    const { body, templateKey } = buildTestWhatsAppBody(input, CTX_AR);

    expect(templateKey).toBe("attendance_absent");
    // Clearly identifiable as a test, never mistakable for a real parent message.
    expect(body.startsWith("🧪")).toBe(true);
    expect(body).toContain("تم تسجيل غياب طالب تجريبي في حصة المجموعة التجريبية");
    expect(body).toContain("ولي الأمر التجريبي");
    // No unresolved template placeholders may survive.
    expect(body).not.toContain("{studentName}");
    expect(body).not.toContain("{guardianName}");
  });

  it("renders the chosen mark in English with the same marker", () => {
    const input = parse({
      kind: "attendance",
      action: "preview",
      phone: "+201001234567",
      mark: "late",
    });
    const { body, templateKey } = buildTestWhatsAppBody(input, CTX_EN);

    expect(templateKey).toBe("attendance_late");
    expect(body).toContain("Test message from Kashkol");
    expect(body).toContain("Test Student was marked late in Test Group class");
  });
});

describe("buildTestWhatsAppBody (weekly report)", () => {
  it("renders the full real weekly report for the chosen sections", () => {
    const input = parse({
      kind: "weekly_report",
      action: "preview",
      phone: "+201001234567",
      attendanceStatus: "present",
      includeHomework: true,
      homeworkStatus: "submitted",
      includeBehavior: true,
      includeExam: true,
      examScore: 18,
      examMaxScore: 20,
    });
    const { body, templateKey } = buildTestWhatsAppBody(input, CTX_AR);

    expect(templateKey).toBe("weekly_parent_report");
    expect(body).toContain("رسالة اختبار من كشكول");
    expect(body).toContain("تقرير المتابعة الأسبوعي لبطلنا: طالب تجريبي");
    expect(body).toContain("✅ الحضور: حاضر");
    expect(body).toContain("📝 الواجب: تم التسليم");
    expect(body).toContain("💡 السلوك والمشاركة: ملتزم ومتفاعل أثناء الحصة");
    expect(body).toContain("🎯 نتيجة الاختبار: 18 / 20");
    expect(body).toContain("مع تحياتي،\nأ/ محمد أحمد");
  });

  it("omits homework, behavior and exam lines when the teacher unchecks them", () => {
    const input = parse({
      kind: "weekly_report",
      action: "preview",
      phone: "+201001234567",
      includeHomework: false,
      includeBehavior: false,
      includeExam: false,
    });
    const { body } = buildTestWhatsAppBody(input, CTX_AR);

    expect(body).not.toContain("📝 الواجب:");
    expect(body).not.toContain("السلوك والمشاركة");
    expect(body).not.toContain("🎯 نتيجة الاختبار:");
    // Attendance always renders in the real template.
    expect(body).toContain("✅ الحضور: حاضر");
  });

  it("renders the chosen homework status", () => {
    const input = parse({
      kind: "weekly_report",
      action: "preview",
      phone: "+201001234567",
      includeHomework: true,
      homeworkStatus: "not_completed",
      includeBehavior: false,
      includeExam: false,
    });
    const { body } = buildTestWhatsAppBody(input, CTX_AR);

    expect(body).toContain("📝 الواجب: لم يتم التسليم");
  });
});

describe("buildTestWhatsAppUrl", () => {
  it("builds a digits-only wa.me link with the encoded body", () => {
    const url = buildTestWhatsAppUrl("+20 100 123 4567", "hello world");
    expect(url).toBe("https://wa.me/201001234567?text=hello%20world");
  });
});

describe("isRealTestProvider", () => {
  it("never treats the fake adapter as a real provider, even though it is always enabled", () => {
    expect(isRealTestProvider({ name: "fake", isEnabled: () => true })).toBe(false);
  });

  it("treats an enabled real provider as configured", () => {
    expect(isRealTestProvider({ name: "wapilot", isEnabled: () => true })).toBe(true);
    expect(isRealTestProvider({ name: "whatsapp_cloud", isEnabled: () => true })).toBe(true);
  });

  it("treats a disabled real provider as not configured", () => {
    expect(isRealTestProvider({ name: "wapilot", isEnabled: () => false })).toBe(false);
  });
});

describe("previewTestWhatsAppMessage authorization", () => {
  it("rejects a scope without messages:write before touching the database", async () => {
    const scope: Scope = {
      workspaceId: "00000000-0000-4000-8000-000000000001",
      actorUserId: "00000000-0000-4000-8000-000000000002",
      actorDisplayName: "Assistant",
      role: "assistant",
      permissions: new Set(),
    };
    const input = parse({
      kind: "attendance",
      action: "preview",
      phone: "+201001234567",
    });

    await expect(previewTestWhatsAppMessage(scope, input)).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
  });
});
