import { z } from "zod";

export const NotificationTypeSchema = z.enum([
  "attendance_present",
  "attendance_absent",
  "attendance_late",
  "attendance_excused",
  "session_cancelled",
  "session_rescheduled",
  "homework_assigned",
  "homework_reminder",
  "exam_result",
  "student_at_risk",
  "session_unrecorded",
  "homework_due_soon",
  "assessment_pending_grades",
  "backup_ready",
  "export_ready",
  "billing_invoice_issued",
  "billing_submission_approved",
  "billing_submission_rejected",
  "billing_submission_flagged",
  "weekly_parent_report",
  "weekly_report_incomplete",
  "general",
]);

export const MessageChannelSchema = z.enum(["whatsapp", "sms", "email", "in_app"]);

export const EnqueueAttendanceNotificationSchema = z.object({
  studentId: z.string().uuid(),
  sessionId: z.string().uuid(),
  mark: z.enum(["present", "absent", "late", "excused"]),
  locale: z.enum(["ar", "en"]).optional(),
});

export type EnqueueAttendanceNotificationInput = z.infer<typeof EnqueueAttendanceNotificationSchema>;

export const ListOutboxSchema = z.object({
  status: z.enum(["pending", "prepared", "sending", "sent", "delivered", "failed", "cancelled", "retried"]).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export type ListOutboxInput = z.infer<typeof ListOutboxSchema>;

export const RetryOutboxSchema = z.object({
  outboxId: z.string().uuid(),
});

export type RetryOutboxInput = z.infer<typeof RetryOutboxSchema>;

const quietTime = z
  .string()
  .trim()
  .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "messaging.errors.quietTimeInvalid");

export const notificationSettingsSchema = z
  .object({
    enabled: z.boolean(),
    quietHoursEnabled: z.boolean(),
    quietHoursStart: quietTime.nullable().default(null),
    quietHoursEnd: quietTime.nullable().default(null),
    weeklyReportAutoSend: z.boolean().optional(),
    weeklyReportNotifyIncomplete: z.boolean().optional(),
  })
  .superRefine((value, ctx) => {
    if (!value.quietHoursEnabled) return;
    if (!value.quietHoursStart) {
      ctx.addIssue({
        code: "custom",
        path: ["quietHoursStart"],
        message: "messaging.errors.quietTimeRequired",
      });
    }
    if (!value.quietHoursEnd) {
      ctx.addIssue({
        code: "custom",
        path: ["quietHoursEnd"],
        message: "messaging.errors.quietTimeRequired",
      });
    }
    if (
      value.quietHoursStart &&
      value.quietHoursEnd &&
      value.quietHoursStart === value.quietHoursEnd
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["quietHoursEnd"],
        message: "messaging.errors.quietTimeSame",
      });
    }
  });

export type NotificationSettingsInput = z.infer<typeof notificationSettingsSchema>;

export const guardianQuerySchema = z.object({
  studentId: z.string().uuid(),
});

export const createGuardianSchema = z.object({
  studentId: z.string().uuid(),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  relation: z.enum(["mother", "father", "other", "legal_guardian"]).optional(),
  phoneE164: z.string().trim().regex(/^\+[1-9][0-9]{6,14}$/),
  email: z.string().email().max(254).optional(),
  isPrimary: z.boolean().optional(),
  isAuthorized: z.boolean().optional(),
  consentGiven: z.boolean().optional(),
});

export type GuardianQuery = z.infer<typeof guardianQuerySchema>;
export type CreateGuardianInput = z.infer<typeof createGuardianSchema>;

export const WeeklyReportQuerySchema = z.object({
  sessionId: z.string().uuid().optional(),
});

export const UpdateWeeklyReportSchema = z
  .object({
    sessionId: z.string().uuid(),
    // Present for a per-student update (behavior / teacher notes). Absent when
    // the caller only sets the session-level report options below.
    studentId: z.string().uuid().optional(),
    weekLabel: z.string().trim().min(1).max(60).optional(),
    behaviorSummary: z.string().trim().max(500).nullable().optional(),
    teacherNotes: z.string().trim().max(1000).nullable().optional(),
    sendNow: z.boolean().optional(),
    forceSend: z.boolean().optional(),
    // Session-level teacher choices for this report: whether the session had
    // homework / an exam. Set when attendance is closed; editable afterwards
    // from the WhatsApp Reports section.
    weeklyReportHasHomework: z.boolean().optional(),
    weeklyReportHasExam: z.boolean().optional(),
  })
  .refine(
    (value) =>
      value.studentId !== undefined ||
      value.weeklyReportHasHomework !== undefined ||
      value.weeklyReportHasExam !== undefined,
    {
      message: "studentIdOrReportOptionsRequired",
      path: ["studentId"],
    },
  );

export const SendSessionWeeklyReportsSchema = z.object({
  sessionId: z.string().uuid(),
  forceSend: z.boolean().optional(),
  studentId: z.string().uuid().optional(),
});

export type UpdateWeeklyReportInput = z.infer<typeof UpdateWeeklyReportSchema>;

/**
 * Teacher-triggered WhatsApp *test* messages (WhatsApp Reports page).
 *
 * The body is built with the same templates as real attendance / weekly
 * parent messages, but always with clearly synthetic sample names and a test
 * marker. The phone number is typed by the teacher (with country code) and
 * normalised server-side; it is never persisted in audit diffs or logs.
 */
export const TestWhatsAppAttendanceMarkSchema = z.enum(["present", "absent", "late", "excused"]);

export const TestWhatsAppHomeworkStatusSchema = z.enum([
  "submitted",
  "partial",
  "not_completed",
  "missing",
]);

const testWhatsAppBase = {
  action: z.enum(["preview", "send"]),
  phone: z.string().trim().min(1).max(30),
  locale: z.enum(["ar", "en"]).optional(),
};

export const TestWhatsAppMessageSchema = z.discriminatedUnion("kind", [
  z.object({
    ...testWhatsAppBase,
    kind: z.literal("attendance"),
    mark: TestWhatsAppAttendanceMarkSchema.default("present"),
  }),
  z
    .object({
      ...testWhatsAppBase,
      kind: z.literal("weekly_report"),
      attendanceStatus: TestWhatsAppAttendanceMarkSchema.default("present"),
      includeHomework: z.boolean().default(true),
      homeworkStatus: TestWhatsAppHomeworkStatusSchema.default("submitted"),
      includeBehavior: z.boolean().default(true),
      includeExam: z.boolean().default(true),
      examScore: z.number().finite().min(0).max(10000).optional(),
      examMaxScore: z.number().finite().min(0).max(10000).optional(),
    })
    .superRefine((value, ctx) => {
      if (!value.includeExam) return;
      if (value.examScore === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["examScore"],
          message: "testExamScoreRequired",
        });
      }
      if (value.examMaxScore === undefined || value.examMaxScore <= 0) {
        ctx.addIssue({
          code: "custom",
          path: ["examMaxScore"],
          message: "testExamMaxScoreInvalid",
        });
      }
      if (
        value.examScore !== undefined &&
        value.examMaxScore !== undefined &&
        value.examScore > value.examMaxScore
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["examScore"],
          message: "testExamScoreExceedsMax",
        });
      }
    }),
]);

export type TestWhatsAppMessageInput = z.infer<typeof TestWhatsAppMessageSchema>;

export function fieldErrorsFrom(error: z.ZodError): Record<string, string[]> {
  const fields: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (key) {
      if (!fields[key]) fields[key] = [];
      fields[key].push(issue.message);
    }
  }
  return fields;
}

