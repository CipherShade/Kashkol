-- AlterTable teaching_session
-- Per-session teacher choices for the WhatsApp weekly parent report, set when
-- attendance is closed (and editable later from the WhatsApp Reports section):
-- whether this session had homework and whether it had an exam. NULL means
-- "not decided for this session" and the weekly-report computation falls back
-- to its previous date-window heuristic for pre-existing sessions.
ALTER TABLE "teaching_session"
  ADD COLUMN IF NOT EXISTS "weekly_report_has_homework" BOOLEAN,
  ADD COLUMN IF NOT EXISTS "weekly_report_has_exam" BOOLEAN;
