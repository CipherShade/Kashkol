-- F-P3-01: phone-identified public online exam link.
-- Adds a secret share token hash to online exams and the minimal read policies
-- needed to render a published exam before a workspace scope exists. A request
-- exposes only the exam selected by the transaction-local
-- app.public_exam_share_token_hash GUC. No GUC => helper returns NULL =>
-- policies match zero rows, preserving closed-by-default tenant isolation.
--
-- Everything else in the public flow (phone matching, attempt creation,
-- response saving, submission, status) runs inside the ordinary workspace
-- scope derived from the HMAC-signed share token, so no broader public write
-- policies are granted here.

ALTER TABLE "online_exam"
  ADD COLUMN "share_token_hash" TEXT,
  ADD COLUMN "share_token_created_at" TIMESTAMPTZ(6);

CREATE UNIQUE INDEX "online_exam_share_token_hash_key"
  ON "online_exam" ("share_token_hash")
  WHERE "share_token_hash" IS NOT NULL;

CREATE OR REPLACE FUNCTION "current_public_exam_share_token_hash"()
RETURNS text
LANGUAGE sql
STABLE
PARALLEL SAFE
AS $$
  SELECT nullif(current_setting('app.public_exam_share_token_hash', true), '')
$$;

COMMENT ON FUNCTION "current_public_exam_share_token_hash"()
  IS 'F-P3-01: transaction-local SHA-256 hex hash for public online exam share link scope; NULL when unset.';

-- ---------------------------------------------------------------------------
-- online_exam: public share read for the exact published exam.
-- Existing tenant policies remain; permissive policies are OR-combined.
-- ---------------------------------------------------------------------------
CREATE POLICY "online_exam_public_share_read" ON "online_exam"
  FOR SELECT
  USING (
    "status" = 'published'
    AND "share_token_hash" IS NOT NULL
    AND "share_token_hash" = "current_public_exam_share_token_hash"()
  );

-- ---------------------------------------------------------------------------
-- online_exam_question: public read scoped through the published exam.
-- Only prompt/options/points are selected by the public payload; answers and
-- explanations never leave the server.
-- ---------------------------------------------------------------------------
CREATE POLICY "online_exam_question_public_share_read" ON "online_exam_question"
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM "online_exam" oe
      WHERE oe."workspace_id" = "online_exam_question"."workspace_id"
        AND oe."id" = "online_exam_question"."exam_id"
        AND oe."status" = 'published'
        AND oe."share_token_hash" IS NOT NULL
        AND oe."share_token_hash" = "current_public_exam_share_token_hash"()
    )
  );

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'kashkol_app') THEN
    EXECUTE 'GRANT EXECUTE ON FUNCTION "current_public_exam_share_token_hash"() TO kashkol_app';
  END IF;
END $$;
