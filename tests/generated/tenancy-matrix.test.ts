/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it } from "vitest";
import { ROUTES } from "@/lib/routes/registry";
import { getDb } from "@/lib/db/client";
import { withScope } from "@/lib/db/scope";
import { NILE, DELTA } from "../integration/helpers";

// Generated from src/lib/routes/registry.ts and src/lib/db/tenant-tables.ts
// by scripts/generate-tenancy-matrix.ts. Do not edit by hand.
// Regenerate with: npm run matrix:generate

const RLS_TABLES = ["workspace","workspace_settings","workspace_member","workspace_invitation","permission_grant","onboarding_task","audit_event","student","student_note","portal_grant","portal_invitation","portal_push_subscription","subject","group","group_schedule_slot","enrollment","teaching_session","session_revision","attendance_mark","attendance_revision","attendance_token","session_attendee","assessment","assessment_score","assessment_topic_result","performance_risk_state","performance_report_note","homework","homework_submission","homework_submission_file","homework_resource","student_follow_up","student_follow_up_event","payment","report_export","workspace_archive_job","file","file_group_access","file_student_access","guardian","notification","message_outbox","notification_settings","notification_log","weekly_parent_report","video_lesson","video_group_access","video_student_access","online_exam","online_exam_student_assignment","online_exam_question","online_exam_attempt","online_exam_response","break_glass_grant","form","form_section","form_question","form_question_option","form_question_logic","form_submission","form_answer","form_answer_file","form_upload","homework_completion_mark","academic_term","workspace_billing_state","billing_exemption","billing_usage_snapshot","billing_usage_student","billing_ledger_entry","billing_invoice","billing_invoice_line_item","billing_invoice_credit","billing_payment_submission","billing_review_event"] as const;

describe("generated tenancy matrix (registry coverage)", () => {
  it("covers every registered route", () => {
    expect(ROUTES).toHaveLength(149);
  });

  it("declares the required tenant metadata on every route", () => {
    for (const route of ROUTES) {
      expect(route.actorKinds.length).toBeGreaterThan(0);
      if (route.tenantScoped) expect(route.tenantResource).toBeTruthy();
    }
  });

  describe("/healthz", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/healthz");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/readyz", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/readyz");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/auth/[...all]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/auth/[...all]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/workspace", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/workspace/switch", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/switch");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/team", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/invitations/accept", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/invitations/accept");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/invitations/[invitationId]/resend", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/invitations/[invitationId]/resend");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/invitations/[invitationId]/revoke", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/invitations/[invitationId]/revoke");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/members/[memberId]/permissions", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/members/[memberId]/permissions");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/members/[memberId]/suspend", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/members/[memberId]/suspend");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/members/[memberId]/reactivate", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/members/[memberId]/reactivate");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/team/members/[memberId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/members/[memberId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace_member");
    });
  });
  describe("/api/audit", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/audit");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("audit_event");
    });
  });
  describe("/api/search", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/search");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("search");
    });
  });
  describe("/api/portal/students/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/students/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/students", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/qr", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/qr");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/import/preview", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/import/preview");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/import/commit", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/import/commit");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/export", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/export");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/payments", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/payments");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("payment");
    });
  });
  describe("/api/billing", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/billing");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("billing");
    });
  });
  describe("/api/billing/evidence", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/billing/evidence");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("billing");
    });
  });
  describe("/api/reports", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/reports");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("report");
    });
  });
  describe("/api/reports/export", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/reports/export");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("report");
    });
  });
  describe("/api/reports/exports/[exportId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/reports/exports/[exportId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("report");
    });
  });
  describe("/api/reports/exports/[exportId]/download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/reports/exports/[exportId]/download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("report");
    });
  });
  describe("/api/worker/reports", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/reports");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/workspace/backup", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/backup");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/workspace/archive/[jobId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/archive/[jobId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/workspace/archive/[jobId]/download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/archive/[jobId]/download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/workspace/restore/preview", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/restore/preview");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/workspace/restore", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/restore");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/worker/archive", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/archive");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/students/template", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/template");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/terms", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/terms");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("term");
    });
  });
  describe("/api/terms/[termId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/terms/[termId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("term");
    });
  });
  describe("/api/performance/overview", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/overview");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/settings", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/settings");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/bulk-grades/form", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/bulk-grades/form");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/students/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/students/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/classes/[groupId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/classes/[groupId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/risks/acknowledge", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/risks/acknowledge");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/students/[studentId]/progress", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/students/[studentId]/progress");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/students/[studentId]/topic-results", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/students/[studentId]/topic-results");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/report-notes", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/report-notes");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/performance/bulk-grades", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/performance/bulk-grades");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("performance");
    });
  });
  describe("/api/portal/parent/performance", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent/performance");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/groups", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/groups");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("group");
    });
  });
  describe("/api/groups/[groupId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/groups/[groupId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("group");
    });
  });
  describe("/api/groups/[groupId]/enroll", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/groups/[groupId]/enroll");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("group");
    });
  });
  describe("/api/groups/[groupId]/transfer", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/groups/[groupId]/transfer");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("group");
    });
  });
  describe("/api/sessions", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/attendance", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/attendance");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/attendees", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/attendees");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/attendance/qr", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/attendance/qr");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/attendance/scan", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/attendance/scan");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/revenue", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/revenue");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/sessions/[sessionId]/homework/[homeworkId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/sessions/[sessionId]/homework/[homeworkId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("session");
    });
  });
  describe("/api/files", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("file");
    });
  });
  describe("/api/files/[fileId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files/[fileId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("file");
    });
  });
  describe("/api/files/[fileId]/scan", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files/[fileId]/scan");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("file");
    });
  });
  describe("/api/files/[fileId]/download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files/[fileId]/download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("file");
    });
  });
  describe("/api/files/local-download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files/local-download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("capability");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/portal/files/[fileId]/download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/files/[fileId]/download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/homework", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/homework");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("homework");
    });
  });
  describe("/api/homework/resources", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/homework/resources");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("homework");
    });
  });
  describe("/api/homework/[homeworkId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/homework/[homeworkId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("homework");
    });
  });
  describe("/api/homework/[homeworkId]/submissions/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/homework/[homeworkId]/submissions/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("homework");
    });
  });
  describe("/api/assessments", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/assessments");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("assessment");
    });
  });
  describe("/api/assessments/[assessmentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/assessments/[assessmentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("assessment");
    });
  });
  describe("/api/assessments/[assessmentId]/results/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/assessments/[assessmentId]/results/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("assessment");
    });
  });
  describe("/api/follow-ups", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/follow-ups");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("follow_up");
    });
  });
  describe("/api/follow-ups/[followUpId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/follow-ups/[followUpId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("follow_up");
    });
  });
  describe("/api/attendance/scan", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/attendance/scan");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("attendance");
    });
  });
  describe("/api/messaging/outbox", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/outbox");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/outbox/[id]/retry", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/outbox/[id]/retry");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/guardians", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/guardians");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/logs", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/logs");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/attendance/notifications/enqueue", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/attendance/notifications/enqueue");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("attendance");
    });
  });
  describe("/api/notifications", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/notifications");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("notification");
    });
  });
  describe("/api/notifications/rules-settings", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/notifications/rules-settings");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("notification");
    });
  });
  describe("/api/notifications/[notificationId]/read", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/notifications/[notificationId]/read");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("notification");
    });
  });
  describe("/api/notifications/read-all", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/notifications/read-all");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("notification");
    });
  });
  describe("/api/worker/outbox", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/outbox");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/worker/notifications", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/notifications");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/messaging/settings", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/settings");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/weekly-reports", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/weekly-reports");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/test-message", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/test-message");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("message");
    });
  });
  describe("/api/messaging/webhook", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/webhook");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/students/[studentId]/portal-access", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/portal-access/credential", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access/credential");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/portal-access/credential/regenerate", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access/credential/regenerate");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/portal-access/credential/status", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access/credential/status");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/portal-access/invitations/[invitationId]/revoke", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access/invitations/[invitationId]/revoke");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/students/[studentId]/portal-access/grants/[grantId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/students/[studentId]/portal-access/grants/[grantId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("student");
    });
  });
  describe("/api/portal/invitations/[token]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/invitations/[token]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("capability");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/invitations/accept", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/invitations/accept");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/parent", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/parent/children/[studentId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent/children/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/student", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/student/homework/[homeworkId]/submit", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/homework/[homeworkId]/submit");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/student/homework/[homeworkId]/files/[fileId]/download", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/homework/[homeworkId]/files/[fileId]/download");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/attendance/checkin", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/attendance/checkin");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/notifications", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/notifications");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/notifications/[notificationId]/read", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/notifications/[notificationId]/read");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/push", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/push");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/videos", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/videos");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("video");
    });
  });
  describe("/api/videos/[videoId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/videos/[videoId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("video");
    });
  });
  describe("/api/videos/[videoId]/playback", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/videos/[videoId]/playback");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("video");
    });
  });
  describe("/api/videos/webhook", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/videos/webhook");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("videos");
    });
  });
  describe("/api/portal/videos/[videoId]/playback", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/videos/[videoId]/playback");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/forms", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/settings", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/settings");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/publish", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/publish");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/archive", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/archive");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/duplicate", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/duplicate");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/submissions", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/submissions");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/submissions/[submissionId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/submissions/[submissionId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/[formId]/analytics", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/[formId]/analytics");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("form");
    });
  });
  describe("/api/forms/public/[formId]/submit", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/public/[formId]/submit");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/forms/public/[formId]/upload", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/public/[formId]/upload");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/exams", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("exam");
    });
  });
  describe("/api/exams/[examId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/[examId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("exam");
    });
  });
  describe("/api/exams/[examId]/attempts/[attemptId]/grade", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/[examId]/attempts/[attemptId]/grade");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("exam");
    });
  });
  describe("/api/exams/public/[token]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/[token]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/exams/public/identify", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/identify");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/exams/public/responses", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/responses");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/exams/public/submit", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/submit");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/exams/public/status", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/status");
      expect(route).toBeDefined();
      expect(route?.access).toBe("public");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/portal/student/exams", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/student/exams/[examId]/attempts", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams/[examId]/attempts");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/portal/student/exams/[examId]/attempts/[attemptId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams/[examId]/attempts/[attemptId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("portal");
    });
  });
  describe("/api/workspace/subscription", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/subscription");
      expect(route).toBeDefined();
      expect(route?.access).toBe("workspace");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("workspace");
    });
  });
  describe("/api/platform-admin/overview", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/overview");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/platform-admin/workspaces/[workspaceId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/workspaces/[workspaceId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/platform-admin/billing", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/platform-admin/billing/config", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/config");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
  describe("/api/platform-admin/billing/exemptions", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/exemptions");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/exemptions/[exemptionId]", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/exemptions/[exemptionId]");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/adjustments", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/adjustments");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/review", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/review");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/evidence", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/evidence");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/release", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/release");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(true);
      expect(route?.tenantResource).toBe("platform_admin");
    });
  });
  describe("/api/platform-admin/billing/cycle", () => {
    it("is registered with its declared tenant metadata", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/cycle");
      expect(route).toBeDefined();
      expect(route?.access).toBe("session");
      expect(route?.tenantScoped).toBe(false);
    });
  });
});

// Live verification: the database, not the registry, is the authority for RLS.
describe("generated tenancy matrix (live row-level security)", () => {
  it("registers every table that has row-level security enabled", async () => {
    const rows = await getDb().$queryRaw<Array<{ relname: string }>>`
      SELECT c.relname
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind = 'r' AND c.relrowsecurity
    `;
    const databaseTables = rows.map((row) => row.relname).sort();
    expect(databaseTables).toEqual([...RLS_TABLES].sort());
  });

  describe("workspace", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace" WHERE "id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("workspace_settings", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace_settings') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace_settings'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace_settings" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("workspace_member", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace_member') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace_member'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace_member" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("workspace_invitation", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace_invitation') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace_invitation'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace_invitation" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("permission_grant", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'permission_grant') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'permission_grant'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "permission_grant" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("onboarding_task", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'onboarding_task') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'onboarding_task'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "onboarding_task" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("audit_event", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'audit_event') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'audit_event'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "audit_event" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("student", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'student') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'student'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "student" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("student_note", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'student_note') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'student_note'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "student_note" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("portal_grant", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'portal_grant') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'portal_grant'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "portal_grant" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("portal_invitation", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'portal_invitation') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'portal_invitation'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "portal_invitation" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("portal_push_subscription", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'portal_push_subscription') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'portal_push_subscription'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "portal_push_subscription" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("subject", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'subject') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'subject'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "subject" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("group", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'group') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'group'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "group" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("group_schedule_slot", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'group_schedule_slot') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'group_schedule_slot'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "group_schedule_slot" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("enrollment", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'enrollment') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'enrollment'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "enrollment" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("teaching_session", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'teaching_session') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'teaching_session'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "teaching_session" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("session_revision", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'session_revision') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'session_revision'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "session_revision" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("attendance_mark", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'attendance_mark') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'attendance_mark'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "attendance_mark" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("attendance_revision", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'attendance_revision') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'attendance_revision'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "attendance_revision" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("attendance_token", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'attendance_token') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'attendance_token'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "attendance_token" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("session_attendee", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'session_attendee') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'session_attendee'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "session_attendee" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("assessment", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'assessment') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'assessment'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "assessment" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("assessment_score", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'assessment_score') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'assessment_score'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "assessment_score" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("assessment_topic_result", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'assessment_topic_result') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'assessment_topic_result'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "assessment_topic_result" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("performance_risk_state", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'performance_risk_state') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'performance_risk_state'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "performance_risk_state" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("performance_report_note", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'performance_report_note') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'performance_report_note'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "performance_report_note" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("homework", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'homework') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'homework'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "homework" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("homework_submission", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'homework_submission') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'homework_submission'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "homework_submission" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("homework_submission_file", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'homework_submission_file') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'homework_submission_file'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "homework_submission_file" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("homework_resource", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'homework_resource') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'homework_resource'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "homework_resource" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("student_follow_up", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'student_follow_up') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'student_follow_up'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "student_follow_up" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("student_follow_up_event", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'student_follow_up_event') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'student_follow_up_event'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "student_follow_up_event" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("payment", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'payment') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'payment'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "payment" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("report_export", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'report_export') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'report_export'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "report_export" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("workspace_archive_job", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace_archive_job') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace_archive_job'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace_archive_job" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("file", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'file') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'file'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "file" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("file_group_access", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'file_group_access') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'file_group_access'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "file_group_access" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("file_student_access", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'file_student_access') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'file_student_access'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "file_student_access" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("guardian", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'guardian') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'guardian'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "guardian" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("notification", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'notification') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'notification'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "notification" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("message_outbox", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'message_outbox') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'message_outbox'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "message_outbox" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("notification_settings", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'notification_settings') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'notification_settings'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "notification_settings" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("notification_log", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'notification_log') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'notification_log'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "notification_log" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("weekly_parent_report", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'weekly_parent_report') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'weekly_parent_report'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "weekly_parent_report" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("video_lesson", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'video_lesson') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'video_lesson'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "video_lesson" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("video_group_access", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'video_group_access') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'video_group_access'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "video_group_access" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("video_student_access", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'video_student_access') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'video_student_access'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "video_student_access" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("online_exam", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'online_exam') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'online_exam'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "online_exam" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("online_exam_student_assignment", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'online_exam_student_assignment') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'online_exam_student_assignment'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "online_exam_student_assignment" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("online_exam_question", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'online_exam_question') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'online_exam_question'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "online_exam_question" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("online_exam_attempt", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'online_exam_attempt') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'online_exam_attempt'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "online_exam_attempt" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("online_exam_response", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'online_exam_response') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'online_exam_response'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "online_exam_response" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("break_glass_grant", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'break_glass_grant') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'break_glass_grant'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "break_glass_grant" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_section", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_section') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_section'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_section" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_question", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_question') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_question'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_question" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_question_option", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_question_option') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_question_option'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_question_option" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_question_logic", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_question_logic') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_question_logic'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_question_logic" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_submission", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_submission') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_submission'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_submission" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_answer", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_answer') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_answer'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_answer" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_answer_file", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_answer_file') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_answer_file'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_answer_file" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("form_upload", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'form_upload') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'form_upload'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "form_upload" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("homework_completion_mark", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'homework_completion_mark') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'homework_completion_mark'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "homework_completion_mark" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("academic_term", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'academic_term') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'academic_term'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "academic_term" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("workspace_billing_state", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'workspace_billing_state') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'workspace_billing_state'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "workspace_billing_state" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_exemption", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_exemption') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_exemption'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_exemption" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_usage_snapshot", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_usage_snapshot') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_usage_snapshot'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_usage_snapshot" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_usage_student", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_usage_student') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_usage_student'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_usage_student" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_ledger_entry", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_ledger_entry') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_ledger_entry'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_ledger_entry" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_invoice", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_invoice') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_invoice'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_invoice" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_invoice_line_item", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_invoice_line_item') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_invoice_line_item'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_invoice_line_item" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_invoice_credit", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_invoice_credit') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_invoice_credit'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_invoice_credit" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_payment_submission", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_payment_submission') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_payment_submission'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_payment_submission" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

  describe("billing_review_event", () => {
    it("has forced row-level security and at least one policy", async () => {
      const rows = await getDb().$queryRaw<
        Array<{ relrowsecurity: boolean; relforcerowsecurity: boolean; policies: number }>
      >`
        SELECT c.relrowsecurity,
               c.relforcerowsecurity,
               (SELECT count(*)::int FROM pg_policies p
                 WHERE p.schemaname = 'public' AND p.tablename = 'billing_review_event') AS policies
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        WHERE n.nspname = 'public' AND c.relname = 'billing_review_event'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0].relrowsecurity).toBe(true);
      expect(rows[0].relforcerowsecurity).toBe(true);
      expect(rows[0].policies).toBeGreaterThan(0);
    });

    it("hides other-workspace rows inside a scoped transaction", async () => {
      await withScope({ workspaceId: NILE }, async (tx: any) => {
        const rows: Array<{ count: number }> = await tx.$queryRawUnsafe(
          `SELECT count(*)::int AS count FROM "billing_review_event" WHERE "workspace_id" = $1`,
          DELTA,
        );
        expect(rows[0].count).toBe(0);
      });
    });
  });

});
