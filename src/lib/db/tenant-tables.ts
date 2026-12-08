/**
 * The tenant-table registry.
 *
 * Every table listed here carries a non-null `workspace_id`, an index on that
 * column, and a row-level-security policy. The workspace root is protected by
 * an id-based policy instead. `scripts/check-project-rules.mjs` compares this
 * list with the Prisma schema and the migration so they cannot drift.
 */
export const TENANT_TABLES = [
  "workspace_settings",
  "workspace_member",
  "workspace_invitation",
  "permission_grant",
  "onboarding_task",
  "audit_event",
  "student",
  "student_note",
  "portal_grant",
  "portal_invitation",
  "portal_push_subscription",
  "subject",
  "group",
  "group_schedule_slot",
  "enrollment",
  "teaching_session",
  "session_revision",
  "attendance_mark",
  "attendance_revision",
  "attendance_token",
  "session_attendee",
  "assessment",
  "assessment_score",
  "assessment_topic_result",
  "performance_risk_state",
  "performance_report_note",
  "homework",
  "homework_submission",
  "homework_submission_file",
  "homework_resource",
  "student_follow_up",
  "student_follow_up_event",
  "payment",
  "report_export",
  "workspace_archive_job",
  "file",
  "file_group_access",
  "file_student_access",
  "guardian",
  "notification",
  "message_outbox",
  "notification_settings",
  "notification_log",
  "weekly_parent_report",
  "video_lesson",
  "video_group_access",
  "video_student_access",
  "online_exam",
  "online_exam_student_assignment",
  "online_exam_question",
  "online_exam_attempt",
  "online_exam_response",
  "break_glass_grant",
  "form",
  "form_section",
  "form_question",
  "form_question_option",
  "form_question_logic",
  "form_submission",
  "form_answer",
  "form_answer_file",
  "form_upload",
  "homework_completion_mark",
  "academic_term",
  "workspace_billing_state",
  "billing_exemption",
  "billing_usage_snapshot",
  "billing_usage_student",
  "billing_ledger_entry",
  "billing_invoice",
  "billing_invoice_line_item",
  "billing_invoice_credit",
  "billing_payment_submission",
  "billing_review_event",
] as const;

export type TenantTable = (typeof TENANT_TABLES)[number];

/**
 * Tables that carry a `workspace_id` for referential integrity but are **not**
 * tenant-isolated reads.
 *
 * `report_export_queue` is drained by a worker that must claim queued jobs
 * across every workspace before it knows which tenant a job belongs to. It
 * stores only a job id, status, attempt count, and lock timestamps — never
 * report content, a student name, or a phone number. The report itself stays
 * in the RLS-protected `report_export` table and is reloaded through a
 * tenant-scoped repository once the job is claimed (`DATA_MODEL.md` §
 * `report_export` and `report_export_queue`).
 *
 * `billing_reference_fingerprint` is a platform-wide duplicate-reference index.
 * It stores only a SHA-256 fingerprint, the owning workspace id, the submission
 * id, and a timestamp. The raw reference stays in the RLS-protected
 * `billing_payment_submission` row, so a global uniqueness check never exposes
 * tenant content (ADR-0045).
 *
 * `scripts/check-project-rules.mjs` subtracts this list from the tenant-table
 * heuristic, so the table is not required to carry an RLS policy it would have
 * to fake.
 */
export const NON_TENANT_WORKSPACE_TABLES = [
  "report_export_queue",
  "billing_reference_fingerprint",
  // Append-only global history for the reference registry. It carries only a
  // keyed hash, opaque ids, and coded reasons; no raw reference or PII.
  "billing_reference_event",
] as const;

export const TENANT_ROOT_TABLE = "workspace" as const;

export const RLS_TABLES = [TENANT_ROOT_TABLE, ...TENANT_TABLES] as const;

/**
 * Identity tables that are global by design, not tenant-scoped.
 *
 * Better Auth owns `user`, `session`, `account`, `verification`, and
 * `rate_limit`. `portal_login` is Kashkol's student sign-in identity: it is
 * reachable before a workspace is known, so it stores no workspace or student
 * id and must never be queried by a tenant route. `user_phone` is the app-owned
 * teacher phone: global identity data, reachable before any workspace exists.
 */
export const IDENTITY_TABLES = [
  "user",
  "session",
  "account",
  "verification",
  "rate_limit",
  "user_phone",
  "portal_login",
] as const;
