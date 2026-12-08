-- AlterEnum
ALTER TYPE "notification_type" ADD VALUE IF NOT EXISTS 'weekly_parent_report';
ALTER TYPE "notification_type" ADD VALUE IF NOT EXISTS 'weekly_report_incomplete';

-- AlterTable notification_settings
ALTER TABLE "notification_settings"
  ADD COLUMN IF NOT EXISTS "weekly_report_auto_send" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "weekly_report_notify_incomplete" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable weekly_parent_report
CREATE TABLE "weekly_parent_report" (
    "id" UUID NOT NULL,
    "workspace_id" UUID NOT NULL,
    "session_id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "week_label" TEXT,
    "behavior_summary" TEXT,
    "teacher_notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "missing_fields" JSONB,
    "completed_by" TEXT,
    "completed_at" TIMESTAMPTZ(6),
    "outbox_id" UUID,
    "sent_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "weekly_parent_report_pkey" PRIMARY KEY ("id")
);

-- Indexes
CREATE UNIQUE INDEX "weekly_parent_report_workspace_id_id_key" ON "weekly_parent_report"("workspace_id", "id");
CREATE UNIQUE INDEX "weekly_parent_report_session_id_student_id_key" ON "weekly_parent_report"("session_id", "student_id");
CREATE INDEX "weekly_parent_report_workspace_id_idx" ON "weekly_parent_report"("workspace_id");
CREATE INDEX "weekly_parent_report_workspace_id_session_id_idx" ON "weekly_parent_report"("workspace_id", "session_id");
CREATE INDEX "weekly_parent_report_workspace_id_status_idx" ON "weekly_parent_report"("workspace_id", "status");

-- Foreign keys
ALTER TABLE "weekly_parent_report"
  ADD CONSTRAINT "weekly_parent_report_workspace_id_fkey"
  FOREIGN KEY ("workspace_id") REFERENCES "workspace"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "weekly_parent_report"
  ADD CONSTRAINT "weekly_parent_report_workspace_id_session_id_fkey"
  FOREIGN KEY ("workspace_id", "session_id") REFERENCES "teaching_session"("workspace_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "weekly_parent_report"
  ADD CONSTRAINT "weekly_parent_report_workspace_id_student_id_fkey"
  FOREIGN KEY ("workspace_id", "student_id") REFERENCES "student"("workspace_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Row-Level Security
ALTER TABLE "weekly_parent_report" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "weekly_parent_report" FORCE ROW LEVEL SECURITY;

CREATE POLICY "weekly_parent_report_tenant_isolation" ON "weekly_parent_report"
  USING ("workspace_id" = current_workspace_id())
  WITH CHECK ("workspace_id" = current_workspace_id());

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'kashkol_app') THEN
    GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "weekly_parent_report" TO kashkol_app;
  END IF;
END $$;
