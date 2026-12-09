import crypto from "node:crypto";
import { AppError } from "@/lib/http/errors";
import { withScope } from "@/lib/db/scope";
import { newRequestId } from "@/lib/http/request-id";
import { createMessagingWorkerScope } from "@/lib/worker/system-actor";
import { writeAuditEvent } from "@/modules/audit/service";
import { createNotificationTx } from "@/modules/notifications/repository";
import { listActiveWorkspaceIdsForWorker } from "@/modules/tenancy/repository";
import { authorize, type Scope } from "@/modules/tenancy/types";
import {
  enqueueMessageTx,
  findNotificationSettings,
  getNotificationLocale,
  getNotificationTimezone,
} from "./repository";
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  nextDeliveryAt,
  type NotificationPreferences,
} from "./settings";
import { messagingAuditActions } from "./audit";
import {
  formatWeeklyParentReport,
  type WeeklyReportAttendanceStatus,
  type WeeklyReportExamItem,
  type WeeklyReportHomeworkStatus,
} from "./weekly-report-template";
import type { UpdateWeeklyReportInput } from "./schemas";
import type { RequestContext } from "./service";

/**
 * Fields that can block a (non-forced) weekly report send. Behavior &
 * participation is intentionally absent: it is optional, a teacher may add it
 * per student in the report screens, and a report without it still sends.
 */
export type WeeklyReportMissingField = "attendance" | "homework" | "exam";

export interface SessionReportRequirements {
  homeworkRequired: boolean;
  examRequired: boolean;
}

/**
 * Decide whether the homework / exam sections apply to a session's report.
 * The teacher's explicit per-session choice (set when attendance is closed)
 * wins; sessions closed before that choice existed (`null`) fall back to the
 * previous date-window heuristic over homework due dates and assessments.
 */
export function resolveSessionReportRequirements(input: {
  sessionHasHomework: boolean | null | undefined;
  sessionHasExam: boolean | null | undefined;
  heuristicHasHomework: boolean;
  heuristicHasExam: boolean;
}): SessionReportRequirements {
  return {
    homeworkRequired: input.sessionHasHomework ?? input.heuristicHasHomework,
    examRequired: input.sessionHasExam ?? input.heuristicHasExam,
  };
}

export function computeWeeklyReportMissingFields(input: {
  attendanceStatus: WeeklyReportAttendanceStatus | null;
  homeworkRequired: boolean;
  homeworkStatus: WeeklyReportHomeworkStatus | null;
  examRequired: boolean;
  examMissing: boolean;
}): WeeklyReportMissingField[] {
  const missingFields: WeeklyReportMissingField[] = [];
  if (!input.attendanceStatus) missingFields.push("attendance");
  if (input.homeworkRequired && !input.homeworkStatus) missingFields.push("homework");
  if (input.examRequired && input.examMissing) missingFields.push("exam");
  return missingFields;
}

export interface SessionWeeklyReportItem {
  reportId: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  weekLabel: string;
  status: string;
  attendanceStatus: WeeklyReportAttendanceStatus | null;
  homeworkStatus: WeeklyReportHomeworkStatus | null;
  homeworkRequired: boolean;
  behaviorSummary: string | null;
  examTotalScore: number | null;
  examTotalMaxScore: number | null;
  examRequired: boolean;
  examMissing: boolean;
  examDetails: WeeklyReportExamItem[];
  teacherNotes: string | null;
  missingFields: WeeklyReportMissingField[];
  sentAt: string | null;
}

export interface WeeklyReportSessionOverview {
  sessionId: string;
  groupName: string;
  startsAt: string;
  dateFormatted: string;
  weekLabel: string;
  sessionStatus: string;
  totalStudents: number;
  sentCount: number;
  readyCount: number;
  incompleteCount: number;
  /** Teacher's explicit per-session choices; null = not decided (heuristic fallback). */
  weeklyReportHasHomework: boolean | null;
  weeklyReportHasExam: boolean | null;
  items: SessionWeeklyReportItem[];
}

export const EGYPT_TIMEZONE = "Africa/Cairo";

/** True when the current wall-clock day in Egypt (`Africa/Cairo`) is Friday. */
export function isFridayInCairo(at: Date = new Date()): boolean {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: EGYPT_TIMEZONE,
    weekday: "short",
  }).format(at);
  return weekday === "Fri";
}

function context(req: RequestContext | undefined) {
  return {
    requestId: req?.requestId ?? newRequestId(),
    ipHash: req?.ipHash ?? null,
  };
}

function preferencesFrom(
  row:
    | {
        enabled: boolean;
        quietHoursEnabled: boolean;
        quietHoursStart: string | null;
        quietHoursEnd: string | null;
        weeklyReportAutoSend?: boolean;
        weeklyReportNotifyIncomplete?: boolean;
      }
    | null
    | undefined,
): NotificationPreferences {
  if (!row) return DEFAULT_NOTIFICATION_PREFERENCES;
  return {
    enabled: row.enabled,
    quietHoursEnabled: row.quietHoursEnabled,
    quietHoursStart: row.quietHoursStart,
    quietHoursEnd: row.quietHoursEnd,
    weeklyReportAutoSend: row.weeklyReportAutoSend ?? false,
    weeklyReportNotifyIncomplete: row.weeklyReportNotifyIncomplete ?? true,
  };
}

export function isoWeekLabel(date: Date, locale: "ar" | "en"): string {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
  return locale === "ar" ? `الأسبوع ${weekNo}` : `Week ${weekNo}`;
}

export function formatReportDate(date: Date, timezone: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(date);
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const year = parts.find((p) => p.type === "year")?.value ?? "";
  return `${day}/${month}/${year}`;
}

async function computeAndSyncSessionWeeklyReports(
  scope: Scope,
  sessionId: string,
  options: {
    sendReadyNow?: boolean;
    forceSend?: boolean;
    targetStudentId?: string;
    notifyIncomplete?: boolean;
    now?: Date;
    reqCtx?: RequestContext;
  } = {},
): Promise<{
  items: SessionWeeklyReportItem[];
  queuedCount: number;
  incompleteCount: number;
  weeklyReportHasHomework: boolean | null;
  weeklyReportHasExam: boolean | null;
  homeworkRequired: boolean;
  examRequired: boolean;
}> {
  const now = options.now ?? new Date();
  const ctx = context(options.reqCtx);
  const settingsRow = await findNotificationSettings(scope);
  const preferences = preferencesFrom(settingsRow);
  const [locale, timezone] = await Promise.all([
    getNotificationLocale(scope),
    getNotificationTimezone(scope),
  ]);
  const deliverAt = nextDeliveryAt(preferences, now, timezone);

  return withScope(scope, async (tx) => {
    const session = await tx.teachingSession.findFirst({
      where: { id: sessionId, workspaceId: scope.workspaceId },
      include: { group: true },
    });
    if (!session) throw new AppError("NOT_FOUND");

    let teacherName = scope.actorDisplayName;
    if (session.teacherId) {
      const teacherUser = await tx.user.findUnique({
        where: { id: session.teacherId },
        select: { name: true },
      });
      if (teacherUser?.name) teacherName = teacherUser.name;
    } else {
      const owner = await tx.workspaceMember.findFirst({
        where: { workspaceId: scope.workspaceId, role: "owner", status: "active", removedAt: null },
        select: { user: { select: { name: true } } },
      });
      if (owner?.user?.name) teacherName = owner.user.name;
    }

    const [attendees, enrollments, marks, existingReports] = await Promise.all([
      tx.sessionAttendee.findMany({
        where: { workspaceId: scope.workspaceId, sessionId },
        include: { student: { select: { id: true, firstName: true, lastName: true, archivedAt: true } } },
      }),
      session.groupId
        ? tx.enrollment.findMany({
            where: { workspaceId: scope.workspaceId, groupId: session.groupId, leftAt: null },
            include: { student: { select: { id: true, firstName: true, lastName: true, archivedAt: true } } },
          })
        : Promise.resolve([]),
      tx.attendanceMark.findMany({
        where: { workspaceId: scope.workspaceId, sessionId },
        include: { student: { select: { id: true, firstName: true, lastName: true, archivedAt: true } } },
      }),
      tx.weeklyParentReport.findMany({
        where: { workspaceId: scope.workspaceId, sessionId },
      }),
    ]);

    const studentMap = new Map<string, { id: string; name: string }>();
    for (const row of [...attendees, ...enrollments, ...marks]) {
      if (row.student.archivedAt) continue;
      studentMap.set(row.student.id, {
        id: row.student.id,
        name: `${row.student.firstName} ${row.student.lastName}`,
      });
    }

    const markByStudent = new Map(marks.map((m) => [m.studentId, m.mark as WeeklyReportAttendanceStatus]));
    const reportByStudent = new Map(existingReports.map((r) => [r.studentId, r]));

    const windowEnd = new Date(session.startsAt.getTime() + 24 * 60 * 60 * 1000);
    const windowStart = new Date(session.startsAt.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [sessionCompletionMarks, groupHomeworks, groupAssessments] = await Promise.all([
      tx.homeworkCompletionMark.findMany({
        where: { workspaceId: scope.workspaceId, sessionId },
      }),
      session.groupId
        ? tx.homework.findMany({
            where: {
              workspaceId: scope.workspaceId,
              groupId: session.groupId,
              archivedAt: null,
              status: "active",
              dueAt: { gte: windowStart, lte: windowEnd },
            },
            orderBy: { dueAt: "desc" },
            take: 1,
            include: {
              completionMarks: true,
              submissions: true,
            },
          })
        : Promise.resolve([]),
      session.groupId
        ? tx.assessment.findMany({
            where: {
              workspaceId: scope.workspaceId,
              groupId: session.groupId,
              date: { gte: windowStart, lte: windowEnd },
            },
            orderBy: { date: "asc" },
            include: {
              scores: true,
              topicResults: true,
            },
          })
        : Promise.resolve([]),
    ]);

    const sessionHwMarkByStudent = new Map(
      sessionCompletionMarks.map((m) => [m.studentId, m.status as WeeklyReportHomeworkStatus]),
    );
    const activeHomework = groupHomeworks[0] ?? null;

    // The teacher's explicit choice for this session (made when attendance
    // was closed, editable from the WhatsApp Reports section) overrides the
    // date-window heuristic below for sessions closed before that choice.
    const sessionReportRequirements = resolveSessionReportRequirements({
      sessionHasHomework: session.weeklyReportHasHomework,
      sessionHasExam: session.weeklyReportHasExam,
      heuristicHasHomework: sessionCompletionMarks.length > 0 || activeHomework !== null,
      heuristicHasExam: groupAssessments.length > 0,
    });

    const defaultWeekLabel = isoWeekLabel(session.startsAt, locale);
    const dateFormatted = formatReportDate(session.startsAt, timezone);

    const items: SessionWeeklyReportItem[] = [];
    let queuedCount = 0;
    let incompleteCount = 0;
    const fridayAutoSendDue = preferences.weeklyReportAutoSend && isFridayInCairo(now);

    for (const student of studentMap.values()) {
      const existing = reportByStudent.get(student.id);
      const attendanceStatus = markByStudent.get(student.id) ?? null;

      let homeworkStatus: WeeklyReportHomeworkStatus | null =
        sessionHwMarkByStudent.get(student.id) ?? null;
      const homeworkRequired = sessionReportRequirements.homeworkRequired;
      if (!homeworkStatus && activeHomework) {
        const mark = activeHomework.completionMarks.find((m) => m.studentId === student.id);
        if (mark) {
          homeworkStatus = mark.status as WeeklyReportHomeworkStatus;
        } else {
          const sub = activeHomework.submissions.find((s) => s.studentId === student.id);
          if (sub) {
            homeworkStatus = sub.status as WeeklyReportHomeworkStatus;
          }
        }
      }
      if (!homeworkRequired) homeworkStatus = null;

      const examRequired = sessionReportRequirements.examRequired;
      // Explicit "this session had an exam" with no assessment recorded yet
      // still counts as missing until a score exists for the student.
      let examMissing = examRequired && groupAssessments.length === 0;
      let examTotalScore: number | null = null;
      let examTotalMaxScore: number | null = null;
      const examDetails: WeeklyReportExamItem[] = [];

      if (examRequired) {
        let totalScore = 0;
        let totalMax = 0;
        let hasAnyScore = false;
        for (const assessment of groupAssessments) {
          const scoreRow = assessment.scores.find((s) => s.studentId === student.id);
          if (!scoreRow || scoreRow.status === "missing" || scoreRow.score === null) {
            examMissing = true;
            continue;
          }
          hasAnyScore = true;
          const numericScore = Number(scoreRow.score);
          const numericMax = Number(assessment.maxScore);
          totalScore += numericScore;
          totalMax += numericMax;

          const topics = assessment.topicResults.filter((t) => t.studentId === student.id);
          if (topics.length > 0) {
            for (const topic of topics) {
              const totalQ = topic.correctCount + topic.incorrectCount;
              if (totalQ > 0) {
                examDetails.push({
                  label: topic.topic,
                  score: topic.correctCount,
                  maxScore: totalQ,
                });
              }
            }
          } else {
            examDetails.push({
              label: assessment.title,
              score: numericScore,
              maxScore: numericMax,
            });
          }
        }
        if (hasAnyScore && !examMissing) {
          examTotalScore = totalScore;
          examTotalMaxScore = totalMax;
        }
      }

      const behaviorSummary = existing?.behaviorSummary ?? null;
      const teacherNotes = existing?.teacherNotes ?? null;
      const weekLabel = existing?.weekLabel ?? defaultWeekLabel;

      // Behavior is optional and never blocks a send.
      const missingFields = computeWeeklyReportMissingFields({
        attendanceStatus,
        homeworkRequired,
        homeworkStatus,
        examRequired,
        examMissing,
      });

      if (missingFields.length > 0) {
        incompleteCount += 1;
      }

      let status = existing?.status ?? "draft";
      let outboxId = existing?.outboxId ?? null;
      let sentAt = existing?.sentAt ?? null;

      const isTargeted = !options.targetStudentId || options.targetStudentId === student.id;
      const forceThisStudent = Boolean(options.forceSend && isTargeted);
      const sendReadyThisStudent = Boolean(
        isTargeted &&
          missingFields.length === 0 &&
          (options.sendReadyNow || fridayAutoSendDue),
      );

      if (status !== "sent" && preferences.enabled && (forceThisStudent || sendReadyThisStudent)) {
        const guardian = await tx.guardian.findFirst({
          where: {
            workspaceId: scope.workspaceId,
            studentId: student.id,
            isAuthorized: true,
            optOut: false,
          },
          orderBy: [{ isPrimary: "desc" }, { createdAt: "asc" }],
        });

        if (guardian) {
          const idempotencyKey = `weekly_report_${sessionId}_${student.id}`;
          const existingOutbox = await tx.messageOutbox.findFirst({
            where: { workspaceId: scope.workspaceId, idempotencyKey },
            select: { id: true },
          });

          if (!existingOutbox) {
            const effectiveHomeworkStatus: WeeklyReportHomeworkStatus | null = homeworkRequired
              ? homeworkStatus ?? "missing"
              : null;

            const body = formatWeeklyParentReport({
              studentName: student.name,
              weekLabel,
              dateFormatted,
              attendanceStatus,
              homeworkStatus: effectiveHomeworkStatus,
              behaviorSummary,
              examTotalScore,
              examTotalMaxScore,
              examMissing: examRequired && examMissing,
              examDetails,
              teacherNotes,
              teacherName,
            });

            const outbox = await enqueueMessageTx(tx, {
              workspaceId: scope.workspaceId,
              studentId: student.id,
              guardianId: guardian.id,
              type: "weekly_parent_report",
              templateKey: "weekly_parent_report",
              locale: "ar",
              to: guardian.phoneE164,
              body,
              idempotencyKey,
              nextRetryAt: deliverAt,
              metadata: { sessionId, weekLabel, forced: forceThisStudent },
            });

            await writeAuditEvent(tx, {
              workspaceId: scope.workspaceId,
              actorUserId: scope.actorUserId,
              actorDisplayName: scope.actorDisplayName,
              actorType: "user",
              entityType: "message_outbox",
              entityId: outbox.id,
              action: messagingAuditActions.notificationEnqueued,
              diff: {
                studentId: student.id,
                guardianId: guardian.id,
                type: "weekly_parent_report",
                channel: "whatsapp",
                forced: forceThisStudent,
              },
              requestId: ctx.requestId,
              ipHash: ctx.ipHash,
            });

            outboxId = outbox.id;
            sentAt = now;
            status = "sent";
            queuedCount += 1;
          } else {
            outboxId = existingOutbox.id;
            status = "sent";
            sentAt = sentAt ?? now;
          }
        }
      }

      const saved = await tx.weeklyParentReport.upsert({
        where: { sessionId_studentId: { sessionId, studentId: student.id } },
        create: {
          id: crypto.randomUUID(),
          workspaceId: scope.workspaceId,
          sessionId,
          studentId: student.id,
          weekLabel,
          behaviorSummary,
          teacherNotes,
          status,
          missingFields,
          outboxId,
          sentAt,
        },
        update: {
          weekLabel,
          status,
          missingFields,
          outboxId,
          sentAt,
        },
      });

      items.push({
        reportId: saved.id,
        sessionId,
        studentId: student.id,
        studentName: student.name,
        weekLabel,
        status: saved.status,
        attendanceStatus,
        homeworkStatus,
        homeworkRequired,
        behaviorSummary,
        examTotalScore,
        examTotalMaxScore,
        examRequired,
        examMissing,
        examDetails,
        teacherNotes,
        missingFields,
        sentAt: saved.sentAt ? saved.sentAt.toISOString() : null,
      });
    }

    if (
      incompleteCount > 0 &&
      options.notifyIncomplete !== false &&
      preferences.weeklyReportNotifyIncomplete
    ) {
      const staff = await tx.workspaceMember.findMany({
        where: {
          workspaceId: scope.workspaceId,
          status: "active",
          removedAt: null,
          role: { in: ["owner", "assistant"] },
        },
        select: { userId: true },
      });

      const groupLabel = session.group?.name ?? "";
      for (const member of staff) {
        await createNotificationTx(tx, scope.workspaceId, {
          recipientUserId: member.userId,
          type: "weekly_report_incomplete",
          severity: "warning",
          title:
            locale === "ar"
              ? `تقرير أسبوعي غير مكتمل (${groupLabel || dateFormatted})`
              : `Incomplete weekly report (${groupLabel || dateFormatted})`,
          body:
            locale === "ar"
              ? `يوجد ${incompleteCount} طالب ببيانات غير مكتملة في التقرير الأسبوعي للحصة. يرجى استكمالها للإرسال.`
              : `${incompleteCount} student(s) have incomplete weekly report fields for this session.`,
          entityType: "teaching_session",
          entityId: sessionId,
          dedupeKey: `weekly_report_incomplete:${sessionId}:${member.userId}`,
          metadata: { sessionId, incompleteCount },
        });
      }
    }

    return {
      items,
      queuedCount,
      incompleteCount,
      weeklyReportHasHomework: session.weeklyReportHasHomework ?? null,
      weeklyReportHasExam: session.weeklyReportHasExam ?? null,
      homeworkRequired: sessionReportRequirements.homeworkRequired,
      examRequired: sessionReportRequirements.examRequired,
    };
  });
}

export async function evaluateSessionWeeklyReports(
  scope: Scope,
  sessionId: string,
  reqCtx?: RequestContext,
) {
  return computeAndSyncSessionWeeklyReports(scope, sessionId, {
    notifyIncomplete: true,
    reqCtx,
  });
}

export async function listSessionWeeklyReports(scope: Scope, sessionId: string) {
  authorize(scope, "messages", "read");
  return computeAndSyncSessionWeeklyReports(scope, sessionId, {
    notifyIncomplete: false,
  });
}

/**
 * Return recent sessions (last 14 days) with their weekly parent report status
 * summary and student items for the simple WhatsApp Reports page.
 */
export async function listWeeklyReportSessionsOverview(
  scope: Scope,
): Promise<{ sessions: WeeklyReportSessionOverview[] }> {
  authorize(scope, "messages", "read");
  const [locale, timezone] = await Promise.all([
    getNotificationLocale(scope),
    getNotificationTimezone(scope),
  ]);

  const cutoff = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
  const recentSessions = await withScope(scope, async (tx) =>
    tx.teachingSession.findMany({
      where: {
        workspaceId: scope.workspaceId,
        status: { in: ["completed", "started"] },
        startsAt: { gte: cutoff },
      },
      orderBy: { startsAt: "desc" },
      take: 25,
      include: { group: { select: { name: true } } },
    }),
  );

  const sessions: WeeklyReportSessionOverview[] = [];
  for (const session of recentSessions) {
    const sync = await computeAndSyncSessionWeeklyReports(scope, session.id, {
      notifyIncomplete: false,
    });
    const sentCount = sync.items.filter((i) => i.status === "sent").length;
    const readyCount = sync.items.filter(
      (i) => i.status !== "sent" && i.missingFields.length === 0,
    ).length;
    const incompleteCount = sync.items.filter(
      (i) => i.status !== "sent" && i.missingFields.length > 0,
    ).length;

    sessions.push({
      sessionId: session.id,
      groupName: session.group?.name ?? (locale === "ar" ? "حصة فردية" : "Session"),
      startsAt: session.startsAt.toISOString(),
      dateFormatted: formatReportDate(session.startsAt, timezone),
      weekLabel: sync.items[0]?.weekLabel ?? isoWeekLabel(session.startsAt, locale),
      sessionStatus: session.status,
      totalStudents: sync.items.length,
      sentCount,
      readyCount,
      incompleteCount,
      weeklyReportHasHomework: session.weeklyReportHasHomework ?? null,
      weeklyReportHasExam: session.weeklyReportHasExam ?? null,
      items: sync.items,
    });
  }

  return { sessions };
}

export type UpdateSessionWeeklyReportOptionsInput = {
  sessionId: string;
  weeklyReportHasHomework?: boolean;
  weeklyReportHasExam?: boolean;
};

/**
 * Set (or correct) the teacher's session-level choices — whether this
 * session had homework / an exam — after the session was closed. Reports
 * already queued keep the body they were queued with; the choice applies to
 * every report for the session that has not been sent yet.
 */
export async function updateSessionWeeklyReportOptions(
  scope: Scope,
  input: UpdateSessionWeeklyReportOptionsInput,
  reqCtx?: RequestContext,
) {
  authorize(scope, "messages", "write");
  const ctx = context(reqCtx);

  await withScope(scope, async (tx) => {
    const session = await tx.teachingSession.findFirst({
      where: { id: input.sessionId, workspaceId: scope.workspaceId },
      select: {
        id: true,
        weeklyReportHasHomework: true,
        weeklyReportHasExam: true,
      },
    });
    if (!session) throw new AppError("NOT_FOUND");

    const updated = await tx.teachingSession.update({
      where: { id: input.sessionId, workspaceId: scope.workspaceId },
      data: {
        ...(input.weeklyReportHasHomework !== undefined
          ? { weeklyReportHasHomework: input.weeklyReportHasHomework }
          : {}),
        ...(input.weeklyReportHasExam !== undefined
          ? { weeklyReportHasExam: input.weeklyReportHasExam }
          : {}),
      },
    });

    await writeAuditEvent(tx, {
      workspaceId: scope.workspaceId,
      actorUserId: scope.actorUserId,
      actorDisplayName: scope.actorDisplayName,
      actorType: "user",
      entityType: "teaching_session",
      entityId: input.sessionId,
      action: messagingAuditActions.weeklyReportOptionsUpdated,
      diff: {
        sessionId: input.sessionId,
        weeklyReportHasHomework: {
          from: session.weeklyReportHasHomework,
          to: updated.weeklyReportHasHomework,
        },
        weeklyReportHasExam: {
          from: session.weeklyReportHasExam,
          to: updated.weeklyReportHasExam,
        },
      },
      requestId: ctx.requestId,
      ipHash: ctx.ipHash,
    });
  });

  return computeAndSyncSessionWeeklyReports(scope, input.sessionId, {
    notifyIncomplete: false,
    reqCtx,
  });
}

export async function updateStudentWeeklyReport(
  scope: Scope,
  input: UpdateWeeklyReportInput,
  reqCtx?: RequestContext,
) {
  authorize(scope, "messages", "write");
  if (!input.studentId) throw new AppError("VALIDATION_FAILED");
  const studentId = input.studentId;
  const ctx = context(reqCtx);

  await withScope(scope, async (tx) => {
    const now = new Date();
    await tx.weeklyParentReport.upsert({
      where: {
        sessionId_studentId: {
          sessionId: input.sessionId,
          studentId,
        },
      },
      create: {
        id: crypto.randomUUID(),
        workspaceId: scope.workspaceId,
        sessionId: input.sessionId,
        studentId,
        weekLabel: input.weekLabel ?? null,
        behaviorSummary: input.behaviorSummary ?? null,
        teacherNotes: input.teacherNotes ?? null,
        completedBy: scope.actorUserId,
        completedAt: now,
      },
      update: {
        ...(input.weekLabel !== undefined ? { weekLabel: input.weekLabel } : {}),
        ...(input.behaviorSummary !== undefined
          ? { behaviorSummary: input.behaviorSummary }
          : {}),
        ...(input.teacherNotes !== undefined ? { teacherNotes: input.teacherNotes } : {}),
        completedBy: scope.actorUserId,
        completedAt: now,
      },
    });

    // Behavior text and notes are about a minor: audit only that they were
    // set/edited (and whether behavior is present), never their content.
    await writeAuditEvent(tx, {
      workspaceId: scope.workspaceId,
      actorUserId: scope.actorUserId,
      actorDisplayName: scope.actorDisplayName,
      actorType: "user",
      entityType: "weekly_parent_report",
      entityId: input.sessionId,
      action: messagingAuditActions.weeklyReportStudentUpdated,
      diff: {
        sessionId: input.sessionId,
        studentId,
        behaviorSummaryProvided: input.behaviorSummary !== undefined,
        hasBehaviorSummary: Boolean(input.behaviorSummary?.trim()),
        teacherNotesProvided: input.teacherNotes !== undefined,
      },
      requestId: ctx.requestId,
      ipHash: ctx.ipHash,
    });
  });

  return computeAndSyncSessionWeeklyReports(scope, input.sessionId, {
    sendReadyNow: input.sendNow === true,
    forceSend: input.forceSend === true,
    targetStudentId: studentId,
    notifyIncomplete: false,
    reqCtx,
  });
}

export async function sendReadySessionWeeklyReports(
  scope: Scope,
  sessionId: string,
  options: { forceSend?: boolean; studentId?: string } = {},
  reqCtx?: RequestContext,
) {
  authorize(scope, "messages", "write");
  return computeAndSyncSessionWeeklyReports(scope, sessionId, {
    sendReadyNow: true,
    forceSend: options.forceSend === true,
    targetStudentId: options.studentId,
    notifyIncomplete: false,
    reqCtx,
  });
}

/**
 * Worker job: on Fridays in Egypt (`Africa/Cairo`), automatically evaluate and
 * enqueue ready weekly parent reports for completed sessions from the past 7 days.
 */
export async function drainFridayWeeklyReports(
  now: Date = new Date(),
): Promise<{ workspaces: number; queued: number }> {
  if (!isFridayInCairo(now)) {
    return { workspaces: 0, queued: 0 };
  }

  const workspaceIds = await listActiveWorkspaceIdsForWorker();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  let queued = 0;

  for (const workspaceId of workspaceIds) {
    const scope = createMessagingWorkerScope(workspaceId);
    try {
      const settings = await findNotificationSettings(scope);
      if (!settings?.enabled || !settings.weeklyReportAutoSend) continue;

      const sessions = await withScope(scope, async (tx) =>
        tx.teachingSession.findMany({
          where: {
            workspaceId,
            status: "completed",
            startsAt: { gte: weekAgo, lte: now },
          },
          select: { id: true },
        }),
      );

      for (const session of sessions) {
        const result = await computeAndSyncSessionWeeklyReports(scope, session.id, {
          sendReadyNow: true,
          notifyIncomplete: true,
          now,
        });
        queued += result.queuedCount;
      }
    } catch {
      // Never abort other workspaces if one workspace fails.
    }
  }

  return { workspaces: workspaceIds.length, queued };
}
