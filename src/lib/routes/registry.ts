/**
 * The declarative route registry (ADR-0012).
 *
 * Every `src/app/**\/route.ts` file must have one entry here. The generated
 * permission and tenant-isolation matrices are derived from this list, so a
 * route that skips the registry fails `npm run lint:rules`.
 */
export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export type RouteAccess = "public" | "session" | "workspace" | "capability";

export type RouteEntry = {
  /** The Next.js route path, including dynamic segments. */
  path: string;
  methods: HttpMethod[];
  access: RouteAccess;
  /** True when the handler must run inside a tenant transaction. */
  tenantScoped: boolean;
  /** True when only the workspace owner may call the route (ADR-0041). */
  ownerOnly?: boolean;
  description: string;
};

export const ROUTES: RouteEntry[] = [
  {
    path: "/healthz",
    methods: ["GET"],
    access: "public",
    tenantScoped: false,
    description: "Liveness probe. Checks no dependency and never restarts on a database outage.",
  },
  {
    path: "/readyz",
    methods: ["GET"],
    access: "public",
    tenantScoped: false,
    description: "Readiness probe. Checks configuration, database reachability, and migrations.",
  },
  {
    path: "/api/auth/[...all]",
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
    access: "public",
    tenantScoped: false,
    description: "Better Auth handler. Sessions are resolved by the auth service, not by the URL.",
  },
  {
    path: "/api/workspace",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Workspace overview and profile. The workspace id comes from the session; the body and query cannot name one.",
  },
  {
    path: "/api/workspace/switch",
    methods: ["POST"],
    access: "session",
    tenantScoped: false,
    description:
      "Bind the verified session to another active workspace membership. The target is validated inside its own scoped transaction, and the pointer change is audited.",
  },
  {
    path: "/api/team",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List workspace members and invitations, or send an owner-authorized assistant invitation.",
  },
  {
    path: "/api/team/invitations/accept",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Accept a single-use invitation after verified sign-in with the invited email.",
  },
  {
    path: "/api/team/invitations/[invitationId]/resend",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Rotate and resend a pending invitation token.",
  },
  {
    path: "/api/team/invitations/[invitationId]/revoke",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Revoke a pending invitation before it is accepted.",
  },
  {
    path: "/api/team/members/[memberId]/permissions",
    methods: ["PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Replace an assistant permission set and revoke stale sessions.",
  },
  {
    path: "/api/team/members/[memberId]/suspend",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Suspend an assistant and revoke their active sessions.",
  },
  {
    path: "/api/team/members/[memberId]/reactivate",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Reactivate a suspended assistant without restoring removed grants.",
  },
  {
    path: "/api/team/members/[memberId]",
    methods: ["DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Remove a member, revoke sessions, and retain immutable audit history.",
  },
  {
    path: "/api/audit",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read a redacted audit projection when the caller has audit:read.",
  },
  {
    path: "/api/search",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Search the session workspace's students and groups. Each result type requires its own read permission.",
  },
  {
    path: "/api/portal/students/[studentId]",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Portal student projection. Access is checked against the linked student ids before any read.",
  },
  {
    path: "/api/students",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List, filter, paginate and create students within the session workspace.",
  },
  {
    path: "/api/students/[studentId]",
    methods: ["GET", "PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Get profile details, update, or archive a student.",
  },
  {
    path: "/api/students/[studentId]/qr",
    methods: ["GET", "POST", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Get, rotate, or revoke a student's permanent QR identity token.",
  },
  {
    path: "/api/students/import/preview",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Parse and validate a CSV/XLSX spreadsheet without committing mutations.",
  },
  {
    path: "/api/students/import/commit",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Atomically commit validated students from spreadsheet import.",
  },
  {
    path: "/api/students/export",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Export student list to sanitized CSV or XLSX.",
  },
  {
    path: "/api/payments",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    ownerOnly: true,
    description: "Owner-only: read collected session receipts, or append a receipt. No projections.",
  },
  {
    path: "/api/billing",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    ownerOnly: true,
    description:
      "Owner-only: read computed platform usage billing and submit a manual InstaPay payment for verification.",
  },
  {
    path: "/api/billing/evidence",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    ownerOnly: true,
    description:
      "Owner-only: validate, scan, and store optional evidence for a manual InstaPay submission. Evidence is never proof of payment.",
  },
  {
    path: "/api/reports",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read a filtered and paginated tenant-scoped report.",
  },
  {
    path: "/api/reports/export",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Queue an authorized, filtered tenant-scoped CSV, XLSX, or PDF export.",
  },
  {
    path: "/api/reports/exports/[exportId]",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read a report-export job and issue a short-lived download link when ready.",
  },
  {
    path: "/api/reports/exports/[exportId]/download",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Redirect to the signed download URL for a completed export.",
  },
  {
    path: "/api/worker/reports",
    methods: ["POST"],
    access: "public",
    tenantScoped: false,
    description: "Process queued report exports using the dedicated worker token.",
  },
  {
    path: "/api/workspace/backup",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Queue a full workspace JSON backup. Owner-only at the service layer.",
  },
  {
    path: "/api/workspace/archive/[jobId]",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read the status of an owner-requested workspace backup or restore job.",
  },
  {
    path: "/api/workspace/archive/[jobId]/download",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Redirect to the signed URL of a completed workspace backup.",
  },
  {
    path: "/api/workspace/restore/preview",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Validate a workspace archive and return a pre-flight report without mutating data.",
  },
  {
    path: "/api/workspace/restore",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Queue a validated workspace restore after the exact typed confirmation.",
  },
  {
    path: "/api/worker/archive",
    methods: ["POST"],
    access: "public",
    tenantScoped: false,
    description: "Process owner-requested workspace backup and restore jobs using the worker token.",
  },
  {
    path: "/api/students/template",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Download CSV or XLSX sample import template in Arabic or English.",
  },
  {
    path: "/api/terms",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List workspace academic terms or create a workspace-wide or grade-specific term.",
  },
  {
    path: "/api/terms/[termId]",
    methods: ["GET", "PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Read, update, or delete one academic term owned by the session's workspace.",
  },
  {
    path: "/api/performance/overview",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read computed performance overview metrics for the session's workspace.",
  },
  {
    path: "/api/performance/settings",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Read or update the workspace's deterministic performance risk thresholds.",
  },
  {
    path: "/api/performance/bulk-grades/form",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read the active roster and assessments needed for one bulk grade entry form.",
  },
  {
    path: "/api/performance/students/[studentId]",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read one student's computed performance profile and evidence-backed risks.",
  },
  {
    path: "/api/performance/classes/[groupId]",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read comparable-group class intelligence for one teaching group.",
  },
  {
    path: "/api/performance/risks/acknowledge",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Acknowledge one computed risk evidence snapshot and optionally create a follow-up.",
  },
  {
    path: "/api/performance/students/[studentId]/progress",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read one student's computed attendance, assessment and homework progress series.",
  },
  {
    path: "/api/performance/students/[studentId]/topic-results",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Save teacher-entered topic observations for a paper assessment.",
  },
  {
    path: "/api/performance/report-notes",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Save a teacher note explicitly marked as shareable in a parent report.",
  },
  {
    path: "/api/performance/bulk-grades",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Create or update one group assessment with explicit per-row bulk grade results.",
  },
  {
    path: "/api/portal/parent/performance",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description: "Read or export a parent report for the authenticated parent's linked child.",
  },
  {
    path: "/api/groups",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List, filter, and create teaching groups within the workspace.",
  },
  {
    path: "/api/groups/[groupId]",
    methods: ["GET", "PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Get group details, update configuration, or archive group.",
  },
  {
    path: "/api/groups/[groupId]/enroll",
    methods: ["POST", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Enroll or remove a student from the group.",
  },
  {
    path: "/api/groups/[groupId]/transfer",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Transfer student to another group with historic records preserved.",
  },
  {
    path: "/api/sessions",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List sessions by range, create one-off sessions, or generate recurring sessions.",
  },
  {
    path: "/api/sessions/[sessionId]",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Get session details, reschedule, or cancel a session with an audit trail.",
  },
  {
    path: "/api/sessions/[sessionId]/attendance",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Get session roster and manage attendance marks for a session.",
  },
  {
    path: "/api/sessions/[sessionId]/attendees",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Add a student to the roster of a group-less session.",
  },
  {
    path: "/api/sessions/[sessionId]/attendees",
    methods: ["DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Remove a student from the roster of a group-less session.",
  },
  {
    path: "/api/sessions/[sessionId]/attendance/qr",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Issue or rotate QR attendance tokens for a session.",
  },
  {
    path: "/api/sessions/[sessionId]/attendance/scan",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Scan student QR code for live session attendance.",
  },
  {
    path: "/api/sessions/[sessionId]/revenue",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    ownerOnly: true,
    description: "Owner-only: get the collected total of receipts recorded for a session.",
  },
  {
    path: "/api/sessions/[sessionId]/homework/[homeworkId]",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Get session homework completion roster and bulk record completion status.",
  },
  {
    path: "/api/files",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List and upload workspace learning materials; metadata is scoped to the session workspace.",
  },
  {
    path: "/api/files/[fileId]",
    methods: ["PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description: "Rename, organize, archive, restore, or delete one workspace material.",
  },
  {
    path: "/api/files/[fileId]/scan",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Scan a pending private object with the configured ClamAV service.",
  },
  {
    path: "/api/files/[fileId]/download",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Reauthorize staff access and issue a short-lived private download URL.",
  },
  {
    path: "/api/files/local-download",
    methods: ["GET"],
    access: "capability",
    tenantScoped: false,
    description: "Development-only download endpoint for a signed, expiring local-storage token.",
  },
  {
    path: "/api/portal/files/[fileId]/download",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description: "Reauthorize the linked parent/student against a shared file before signing.",
  },
  {
    path: "/api/homework",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List, create, and record teacher-managed homework and per-student status.",
  },
  {
    path: "/api/homework/resources",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "List clean, permitted workspace files that can be attached to homework.",
  },
  {
    path: "/api/homework/[homeworkId]",
    methods: ["PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Edit or archive a homework assignment without deleting its record history.",
  },
  {
    path: "/api/homework/[homeworkId]/submissions/[studentId]",
    methods: ["PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Record one student's homework status, private feedback, or grade.",
  },
  {
    path: "/api/assessments",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "List paper assessments, student results, and create assessments.",
  },
  {
    path: "/api/assessments/[assessmentId]",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Read a paper assessment roster or lock/unlock its marks.",
  },
  {
    path: "/api/assessments/[assessmentId]/results/[studentId]",
    methods: ["PUT"],
    access: "workspace",
    tenantScoped: true,
    description: "Set or correct one student's paper-assessment result.",
  },
  {
    path: "/api/follow-ups",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description: "View source-backed attention flags and follow-up history, or create a task.",
  },
  {
    path: "/api/follow-ups/[followUpId]",
    methods: ["PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Resolve a follow-up with an explicit outcome.",
  },
  {
    path: "/api/attendance/scan",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Scan a QR token to mark attendance.",
  },
  {
    path: "/api/messaging/outbox",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "List message outbox entries for inspection and retry.",
  },
  {
    path: "/api/messaging/outbox/[id]/retry",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Retry a failed message in the outbox.",
  },
  {
    path: "/api/messaging/guardians",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List a student's guardians (students:read) or add one (students:write) with an audit event in the same transaction.",
  },
  {
    path: "/api/messaging/logs",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Inspect message delivery and audit logs for workspace.",
  },
  {
    path: "/api/attendance/notifications/enqueue",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Enqueue attendance notification to guardian.",
  },
  {
    path: "/api/notifications",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Staff in-app notification center for teacher and assistants (F-P0-10).",
  },
  {
    path: "/api/notifications/rules-settings",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "F-P2-07 workspace notification rule switches and digest opt-in. Read requires settings:read; write requires settings:write.",
  },
  {
    path: "/api/notifications/[notificationId]/read",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Mark one staff notification as read (F-P0-10).",
  },
  {
    path: "/api/notifications/read-all",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Mark all staff notifications as read for the authenticated user (F-P0-10).",
  },
  {
    path: "/api/worker/outbox",
    methods: ["POST"],
    access: "session",
    tenantScoped: false,
    description:
      "Process a workspace message outbox batch, authenticated by a staff session or the dedicated messaging worker token.",
  },
  {
    path: "/api/worker/notifications",
    methods: ["POST"],
    access: "session",
    tenantScoped: false,
    description:
      "Background notification rule evaluator. Runs the rule engine for all workspaces (worker token) or the caller's own workspace (staff session). Produces alerts for unrecorded sessions, homework due soon, and pending assessment grades (F-P0-10, F-P2-07).",
  },
  {
    path: "/api/messaging/settings",
    methods: ["GET", "PUT"],
    access: "workspace",
    tenantScoped: true,
    description: "Notification settings and provider config status.",
  },
  {
    path: "/api/messaging/webhook",
    methods: ["GET", "POST"],
    access: "public",
    tenantScoped: false,
    description:
      "Verify Meta webhook signatures and challenges. Verified events are acknowledged but not processed yet.",
  },
  {
    path: "/api/students/[studentId]/portal-access",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List active portal grants and pending invitations for a student, or issue a verified single-use portal invitation link.",
  },
  {
    path: "/api/students/[studentId]/portal-access/credential",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Read the teacher-generated student credential state (username, status), or provision a new one. The plaintext password is returned once, only to portal_access:write holders.",
  },
  {
    path: "/api/students/[studentId]/portal-access/credential/regenerate",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Regenerate the student portal password. The old password stops working immediately and every active session for the account is invalidated.",
  },
  {
    path: "/api/students/[studentId]/portal-access/credential/status",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Enable or disable the student portal sign-in account. Disabling invalidates every active session.",
  },
  {
    path: "/api/students/[studentId]/portal-access/invitations/[invitationId]/revoke",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Revoke a pending parent or student portal invitation before it is accepted.",
  },
  {
    path: "/api/students/[studentId]/portal-access/grants/[grantId]",
    methods: ["PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Update granular portal visibility permissions or immediately revoke a parent/student portal grant and invalidate active sessions.",
  },
  {
    path: "/api/portal/invitations/[token]",
    methods: ["GET"],
    access: "capability",
    tenantScoped: true,
    description:
      "Inspect a single-use portal verification token via its SHA-256 hash before acceptance.",
  },
  {
    path: "/api/portal/invitations/accept",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Accept a single-use parent or student portal invitation after verified sign-in with the invited email.",
  },
  {
    path: "/api/portal/parent",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Parent portal overview and linked children list. Restricted strictly to verified parent grants.",
  },
  {
    path: "/api/portal/parent/children/[studentId]",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Parent portal single-child projection (permitted attendance, published grades, homework, clean resources, schedule changes, notifications). No financial data is ever exposed.",
  },
  {
    path: "/api/portal/student",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Student portal self-projection (upcoming sessions, own attendance, homework, published grades, shared clean materials). Restricted strictly to verified student grants.",
  },
  {
    path: "/api/portal/student/homework/[homeworkId]/submit",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Attach scanned files and mark the authenticated student's own active homework assignment as submitted.",
  },
  {
    path: "/api/portal/student/homework/[homeworkId]/files/[fileId]/download",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Reauthorize the linked student against their own submitted homework file before signing a download.",
  },
  {
    path: "/api/portal/attendance/checkin",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Self check-in against a short-lived session QR token (`F-P2-05`; OQ-05 default (a)). Authorized by the student-kind portal grant; marks present only and audits rejected scans.",
  },
  {
    path: "/api/portal/notifications",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "In-app portal notification center fallback for linked parent and student grants.",
  },
  {
    path: "/api/portal/notifications/[notificationId]/read",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Mark one portal notification as read for the authenticated parent or student.",
  },
  {
    path: "/api/portal/push",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    access: "session",
    tenantScoped: true,
    description:
      "Manage Web Push subscriptions and explicit lock-screen detail opt-in preferences for the portal user.",
  },
  {
    path: "/api/videos",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List recorded video lessons, provider setup state, and storage/bandwidth usage, or register an external provider asset.",
  },
  {
    path: "/api/videos/[videoId]",
    methods: ["PATCH", "DELETE"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Update recorded video lesson metadata, scope, or publication state, or soft-delete.",
  },
  {
    path: "/api/videos/[videoId]/playback",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Verify staff permission and workspace bandwidth limits before issuing a short-lived signed video playback token.",
  },
  {
    path: "/api/videos/webhook",
    methods: ["POST"],
    access: "public",
    tenantScoped: true,
    description:
      "Verify signed external video provider webhooks and update recorded video asset status.",
  },
  {
    path: "/api/portal/videos/[videoId]/playback",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Verify portal grant entitlement and publication status before issuing a short-lived signed video playback token.",
  },
  {
    path: "/api/forms",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List workspace forms, or create a new draft form with sections, questions, and conditional logic.",
  },
  {
    path: "/api/forms/[formId]",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Read a form definition, or update a draft form's sections, questions, and logic.",
  },
  {
    path: "/api/forms/[formId]/settings",
    methods: ["PATCH"],
    access: "workspace",
    tenantScoped: true,
    description: "Update form settings such as public flag, slug, submission mode, and acceptance window.",
  },
  {
    path: "/api/forms/[formId]/publish",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Publish a draft form so it can receive responses.",
  },
  {
    path: "/api/forms/[formId]/archive",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Archive a form so it no longer accepts responses.",
  },
  {
    path: "/api/forms/[formId]/duplicate",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description: "Duplicate a form as a new draft, copying its definition without submissions.",
  },
  {
    path: "/api/forms/[formId]/submissions",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "List response submissions for a form.",
  },
  {
    path: "/api/forms/[formId]/submissions/[submissionId]",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read one form submission and its answers.",
  },
  {
    path: "/api/forms/[formId]/analytics",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description: "Read aggregated response analytics for a form.",
  },
  {
    path: "/api/forms/public/[formId]/submit",
    methods: ["GET", "POST"],
    access: "public",
    tenantScoped: false,
    description: "Public form viewing and submission endpoint.",
  },
  {
    path: "/api/forms/public/[formId]/upload",
    methods: ["POST"],
    access: "public",
    tenantScoped: false,
    description: "Public form file upload endpoint.",
  },
  {
    path: "/api/exams",
    methods: ["GET", "POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "List online exams and attempts or create a teacher-authored online exam.",
  },
  {
    path: "/api/exams/[examId]",
    methods: ["GET", "PATCH"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Preview an online exam as a teacher without creating a student attempt, or update exam lifecycle and availability window.",
  },
  {
    path: "/api/exams/[examId]/attempts/[attemptId]/grade",
    methods: ["POST"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Manually grade or correct an online exam attempt with required audit reason on corrections.",
  },
  {
    path: "/api/exams/public/[token]",
    methods: ["GET"],
    access: "public",
    tenantScoped: false,
    description:
      "Read the published online exam behind a signed share link. The workspace is derived from the token inside a public scoped transaction; questions exclude correct answers and the response never lists the roster.",
  },
  {
    path: "/api/exams/public/identify",
    methods: ["POST"],
    access: "public",
    tenantScoped: false,
    description:
      "Identify an exam taker by the E.164 phone on the exam roster. Phone identification is not authentication: no account, password, or OTP exists, and an unknown phone receives the same neutral not-available error. The workspace is derived from the signed share token.",
  },
  {
    path: "/api/exams/public/responses",
    methods: ["PUT"],
    access: "public",
    tenantScoped: false,
    description:
      "Save draft answers for the current public attempt using the deadline-scoped attempt access token; the workspace is derived from the signed share token and the write runs inside the ordinary tenant-scoped transaction.",
  },
  {
    path: "/api/exams/public/submit",
    methods: ["POST"],
    access: "public",
    tenantScoped: false,
    description:
      "Submit the phone-identified public attempt idempotently, auto-grade objective questions, and flag manual grading where required.",
  },
  {
    path: "/api/exams/public/status",
    methods: ["GET"],
    access: "public",
    tenantScoped: false,
    description:
      "Read one public attempt's status and released results using the deadline-scoped attempt access token; no roster, answer key, or other student data is returned.",
  },
  {
    path: "/api/portal/student/exams",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "List online exams assigned to the authenticated student portal user.",
  },
  {
    path: "/api/portal/student/exams/[examId]/attempts",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Start or resume an online exam attempt for the authenticated student after server-side window and attempt-limit checks.",
  },
  {
    path: "/api/portal/student/exams/[examId]/attempts/[attemptId]",
    methods: ["PUT", "POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Save draft responses or submit the authenticated student's online exam attempt with duplicate-submission protection.",
  },
  {
    path: "/api/workspace/subscription",
    methods: ["GET"],
    access: "workspace",
    tenantScoped: true,
    description:
      "Read free/unlimited plan metadata, descriptive utilization, and any active break-glass support banner. Plan metadata never gates access.",
  },
  {
    path: "/api/platform-admin/overview",
    methods: ["GET"],
    access: "session",
    tenantScoped: false,
    description:
      "Platform administration overview: system integration readiness, metadata-only workspace list, usage summaries, and platform audit log.",
  },
  {
    path: "/api/platform-admin/workspaces/[workspaceId]",
    methods: ["GET", "PATCH"],
    access: "session",
    tenantScoped: false,
    description:
      "Platform administration workspace detail, legacy plan metadata, account status change, and time-limited reasoned break-glass support grant.",
  },
  {
    path: "/api/platform-admin/billing",
    methods: ["GET"],
    access: "session",
    tenantScoped: false,
    description:
      "Narrow cross-workspace platform-admin billing verification metadata. Each tenant read runs in its own scoped transaction; no student or session-receipt data.",
  },
  {
    path: "/api/platform-admin/billing/config",
    methods: ["POST"],
    access: "session",
    tenantScoped: false,
    description: "Append a versioned platform billing configuration with an audited reason.",
  },
  {
    path: "/api/platform-admin/billing/exemptions",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Create a first-class, time-bounded, audited workspace billing exemption.",
  },
  {
    path: "/api/platform-admin/billing/exemptions/[exemptionId]",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Update or revoke a workspace billing exemption with an audited reason.",
  },
  {
    path: "/api/platform-admin/billing/adjustments",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Append an audited balance adjustment for one workspace without rewriting history.",
  },
  {
    path: "/api/platform-admin/billing/submissions/[submissionId]/review",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description: "Approve, reject, or flag a manual InstaPay submission with an audited decision.",
  },
  {
    path: "/api/platform-admin/billing/submissions/[submissionId]/evidence",
    methods: ["GET"],
    access: "session",
    tenantScoped: true,
    description:
      "Short-lived, audited admin access to a scanned InstaPay evidence file. No student or session-receipt data is exposed.",
  },
  {
    path: "/api/platform-admin/billing/submissions/[submissionId]/release",
    methods: ["POST"],
    access: "session",
    tenantScoped: true,
    description:
      "Release a disputed transaction reference from the global registry with an audited compensating ledger reversal. The reference is never client-supplied.",
  },
  {
    path: "/api/platform-admin/billing/cycle",
    methods: ["POST"],
    access: "session",
    tenantScoped: false,
    description:
      "Run one usage-billing cycle for all active workspaces, each in its own scoped transaction, from a verified platform admin.",
  },
];

export function findRoute(path: string): RouteEntry | undefined {
  return ROUTES.find((route) => route.path === path);
}

