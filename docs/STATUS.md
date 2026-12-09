# Kashkol — Status

**Date:** 2026-12-05 · **Status:** Usage-based platform billing, free/unlimited teacher access, first-class billing exemptions, the audited remediation of F1–F21, the second-audit follow-up, the residual hardening, and the owner's final billing decisions are implemented (`ADR-0045`–`ADR-0051`); the public landing copy was simplified and its payment-assurance paragraphs removed under `ADR-0054` and `ADR-0055`, and the usage rate was raised to 499 piastres (4.99 EGP) by `ADR-0056`. Teacher accounts are free with unlimited students and all features; 499 piastres (4.99 EGP) per distinct qualifying student whose two qualifying sessions fall within a rolling 30-day period that includes a session in the billed `Africa/Cairo` month, from workspace activation, is recorded in an append-only ledger with immutable invoices and a manual InstaPay submission/review flow. Teachers send transaction screenshots to `+201004574178` for explicit administrator approval. Corrections are signed credits and reversals; invoices are never rewritten. `/app/billing` is teacher owner-only, `/platform-admin/billing` provides narrow verification, exemptions, evidence, adjustments, release/recovery and the admin-triggered cycle, and `/subscribe` plus the subscription panel are removed; `/app/payments` remains the separate owner-only session-receipt surface. Owner-only collected session earnings, the private status page and physical removal of legacy workspace money storage remain in force (`ADR-0041`–`ADR-0044`). Gate results from the 2026-11-28 run: lint, typecheck, `npm test` (630 unit tests across 92 files plus 36 UI tests across 5 files), `npm run test:ui` (36/5), `npm run test:integration` (185 across 32 files), build with `NEXT_BUILD_WORKERS=1`, `db:validate`, `db:status` (59 migrations, current), and `git diff --check` all pass. Passing gates are not approval or production readiness. Phase: M1/M2 core + P3 learning media, online assessments, forms, billing, and operational workflows

---

## 1. Where the project stands

The **specification phase** and the **architecture phase** are complete. The application foundation
now exists on top of them: the Next.js scaffold, the pinned toolchain, the Prisma 7 schema and 58
migrations found/applied locally, PostgreSQL row-level security, the scoped-tenancy helper, the
guarded local seed, Better Auth with the sign-up/sign-in/verification/recovery UI, workspace creation
and settings, the server-enforced role and permission model, the portal-link authorization design,
audit infrastructure, the core domain schema with Arabic search indexes, the bilingual shell,
health/readiness probes, the route registry, and the project-rule checks.

### 1.0 Platform usage rate raised to 4.99 EGP on 2026-12-05 — `ADR-0056`

- **Rate:** `billing_config` now appends an authoritative version with `rate_minor = 499`
  (4.99 EGP) per distinct qualifying student. The append-only migration copies the latest
  threshold, currency, timezone, InstaPay details, and QR key; existing snapshots and invoices keep
  the rate they were created under. `appendBillingConfigVersionTx` also writes 499 piastres for new
  admin-appended versions.
- **Copy:** landing metadata, hero note, pricing card, mobile CTA, platform notice, billing rule,
  and admin config note in `messages/en.json` and `messages/ar.json` now state 4.99 EGP /
  ٤٫٩٩ جنيه. The worked example is 20 × 4.99 = 99.80 EGP / ٩٩٫٨٠ جنيه.
- **Tests:** the landing test asserts the new bilingual amount, calculation, and CTA; an
  integration test reads the active config and asserts 499 piastres; the concurrent-cycle test
  asserts the charge equals the active rate instead of a hard-coded 99.
- **Verification:** `npm run lint`, `npm run typecheck`, `npm test` (1114 unit tests across 95 files
  plus 36 UI tests across 5 files), `npm run test:integration` (491 tests across 34 files, 1
  skipped), `npm run build`, and `npm run db:deploy` (61 migrations, current) all pass. No schema
  column, route, permission, dependency, or tenant query changed.

### 1.1 Completed on 2026-11-27 — usage-based billing and free access (`ADR-0045`, `ADR-0046`, `ADR-0047`)

- **Surfaces:** `/app/billing` is owner-only (assistants denied) and `/platform-admin/billing`
  provides versioned config, exemptions, submission review, evidence, signed balance adjustments,
  and the cycle trigger. Optional evidence upload/download is implemented. Teacher session receipts
  stay separate at `/app/payments`. `/subscribe` and the subscription panel are removed; sign-up
  leads to sign-in/verify-email.
- **Rules:** all accounts are free and unlimited with no paid tiers, quotas, feature gates, or
  payment-status write blocks; only a genuine `suspended`/`deleted` workspace blocks writes. Usage is
  499 piastres (4.99 EGP) per distinct qualifying student per `Africa/Cairo` month from activation
  (`ADR-0056` sets the rate); `ADR-0051` refined qualification to two qualifying `present`/`late`
  marks inside a rolling 30-day window that
  includes a session in the billed month (no absent, excused, cancelled, duplicate, or pre-activation
  attendance). Archival or deletion never removes earned qualification. The default `5000`-piastre
  threshold is versioned and admin-configurable; balances carry forward. The ledger is append-only,
  invoices and line items immutable, and writes are transactional, idempotent, concurrency-safe,
  RLS-scoped and audited.
- **Payments and exemptions:** InstaPay submissions carry a normalized reference, amount, and
  transfer time; `submitted` and `under_review` never credit payment, screenshots are optional
  evidence only, and no API/webhook/automatic detection or new production worker token/config is
  claimed. Exemptions have a reason, optional notes, start/expiration, status and admin modifier,
  keep the workspace fully functional and non-billable, never bill retroactively, and audit every
  lifecycle event. Admin billing access is metadata-only: no student names, phones, notes, message
  bodies, or session receipts.
- **Migrations:** `20261127010000_usage_based_platform_billing` and
  `20261127020000_billing_idempotency_and_review_state`; the second is the required readiness marker.
- **Gate evidence from this run:** `npm run lint` and `npm run typecheck` pass; `npm test` reports
  602 unit tests across 89 files and 32 UI tests across 4 files; `npm run test:integration` reports
  168 tests across 29 files against the pinned embedded PostgreSQL with both billing migrations
  applied; `npm run build` succeeds with `NEXT_BUILD_WORKERS=1`, an optional build-only override for
  memory-constrained hosts (`next.config.ts`). No commit, push, deploy, or production
  configuration/data change was made.

**Billing decisions:** `OQ-23`, `OQ-24` and `OQ-25` are **closed** by the product owner's final
decisions in `ADR-0051`. The lawyer's approval of the payment process is recorded only as reported
by the product owner; no name, opinion, licence, advice text, or legal-invoice conclusion is
invented. Exact bank-specific reference normalization, legal/tax invoice numbering, evidence
retention, and external-accountant involvement were not specified and remain explicitly
undecided details. No check is weakened.

### 1.1a WhatsApp test messages on the WhatsApp Reports page — 2026-12-09

- **Surface:** a collapsed "Test WhatsApp messages" button at the top of `/app/reports/whatsapp`
  expands to two sections — an attendance-message test (choose present / absent / late / excused)
  and a weekly-parent-report test (attendance, optional homework status, optional behavior line,
  optional exam score/max) — each taking a phone number with country code (existing server-side
  E.164 normalisation, Egyptian and international).
- **Truthfulness (`NF-2`):** bodies are rendered server-side by the same `renderTemplate` /
  `formatWeeklyParentReport` functions as the real flows, always with synthetic sample names and a
  leading test marker, so a test can never be mistaken for a real parent message. `POST
  /api/messaging/test-message` (`messages:write`, tenant-scoped, registered) either previews the
  exact body plus its `wa.me` deep link, or sends through the same adapter selection as the real
  outbox pipeline. When only the fake adapter is active, send is refused honestly
  (`provider_not_configured`): nothing is delivered and no "sent" state is recorded; the teacher
  can still open the message in their own WhatsApp. Real provider attempts are audited
  (`messaging.test_message.sent|failed`) without the phone number or body. No schema change: the
  outbox still requires a real student/guardian, so test messages are not outbox rows.
- **Verification:** `tests/unit/messaging-test-message.test.ts` covers both templates, section
  on/off rendering, schema bounds, the `wa.me` URL and the fake-provider gate; the full gate
  (lint incl. regenerated route matrices, typecheck, unit/UI tests, integration tests, build)
  passes; the opt-in weekly-reports browser smoke also exercises the panel against a local dev
  server (preview rendering, `wa.me` link, and the honest not-delivered outcome). Note: the local
  verification environment had WAPilot configured, so early smoke runs submitted test campaigns to
  the fictional example number `+201001234567`; the smoke now skips its send step whenever a real
  provider is configured, so it cannot fire a real campaign. No real student or guardian number
  was ever used.

### 1.2 Billing audit remediation on 2026-11-28 — `ADR-0048`

An independent read-only audit of the uncommitted billing implementation confirmed F1–F21. The
remediation keeps the approved business model unchanged: 99 piastres per qualifying student per
Cairo month, free and unlimited teacher access, manual InstaPay verification, no gateway, and no
change to owner-only session receipts.

- **Money and history:** retroactive exemptions append a signed `exemption_reversal` for unbilled
  usage and an `invoice_credit` plus `billing_invoice_credit` for already-invoiced usage. Credits
  reduce outstanding invoices oldest-first; a remainder is available credit, never a verified
  payment. Paid submissions can be cancelled by a signed `payment_reversal`. No invoice, line item,
  snapshot, or ledger row is rewritten.
- **Authorisation and safety:** platform-admin status is rechecked inside each billing mutation;
  review idempotency is action-specific; config links accept absolute HTTPS URLs on write and are
  revalidated when projected for display; the admin workspace selector is server-backed and shows
  name, slug, ID and owner name with a confirmation naming the target; review notes use coded
  reasons; money is formatted from integer piastres; and the evidence-view audit event is written
  only after the stored bytes are read successfully. The raw InstaPay reference stays in the tenant-scoped submission,
  while the global registry holds only a fingerprint, status and append-only events.
- **Reference recovery:** a disputed reference can be released by a platform administrator; its
  payment credit is reversed, and a later approved submission can reclaim it. Both transitions are
  audited and no history is deleted.
- **Schema and operations:** three forward-only migrations add the correction/reversal tables and
  fields, exemption revocation and review state, and the `file_scope_check` repair that lets
  `billing_evidence` be stored. The readiness marker is
  `20261128030000_billing_evidence_file_scope_check`. `billing_invoice_credit` is retained by
  workspace restore because it is append-only.
- **Tests:** unit coverage locks credit allocation, reversal amounts, HTTPS rejection, release
  schemas and revocation dates. PostgreSQL integration coverage exercises the exemption/invoice
  lifecycle, manual-credit allocation, reference release/reclaim, replay protection, in-transaction
  admin recheck, RLS on every tenant billing table, concurrent cycles, and evidence
  upload/download signing and audit ordering. No check was skipped or weakened.

**Not claimed:** these gates do not constitute product approval, legal/accounting sign-off, a
production migration, or a deployed release. A second independent audit was then performed and
returned **BLOCK**; its follow-up is recorded in §1.3.

### 1.3 Second-audit billing follow-up on 2026-11-28 — `ADR-0049`

A second independent read-only audit verified most F1–F21 fixes but returned **BLOCK**. Its two high
findings were an uncapped retroactive exemption credit that could manufacture available credit on an
already-settled invoice, and billing error keys missing from both message catalogues. Medium and low
findings concerned silent admin-list truncation, inaccurate `tenantScoped` metadata on two
cross-workspace platform routes, non-idempotent config appends, and money labels that appended a
literal `EGP` after a formatter-produced number.

- **Financial correction:** a retroactive invoice credit is now capped at the invoice's current
  outstanding balance, using the same verified-payment and existing-credit rule as manual credits.
  A settled invoice gets no new credit; a partially settled invoice gets only the remainder.
- **Replay safety:** a server-derived SHA-256 key over parsed config content and coded reason maps to
  one immutable `billing_config` version through the new append-only `billing_config_idempotency`
  table. A retry returns the original version; different content appends a new version.
- **Operational honesty:** platform-admin exemption and submission lists query every visible
  workspace in its own scoped transaction (sequentially, to bound the connection pool) and return
  an explicit `truncated` flag. The route registry truthfully marks the overview and cycle routes
  `tenantScoped: false` because they fan out into scoped transactions.
- **Exemption lifecycle:** a scheduled exemption revoked before its start date covers no day and no
  month, and an expired exemption is status-synced before an update so it cannot be extended back
  into billable days without compensation.
- **Localisation and UI:** every newly thrown billing error key exists in both catalogues; server
  money labels contain the currency from `Intl` and components no longer append `EGP`; reviewer
  confirmations name the workspace, invoice and action; high-impact money formatting is covered by
  unit and integration tests.
- **Migration:** `20261128040000_billing_second_audit_followup` adds only the new replay table with
  an append-only trigger and grants. It is forward-only and is the readiness marker in
  `src/lib/db/migration-state.ts`. It was applied locally with `npx prisma migrate deploy`; no
  production migration was run.

**Not claimed:** no third audit, release/production approval, legal/accounting sign-off, production
migration, deployed release, or production data change. `OQ-23`–`OQ-25` were closed later by the
product owner in `ADR-0051`; that decision is not release approval.

| Item | State |
|---|---|
| Reference prototype | Present at the repository root, **read only, unmodified** |
| Product specification | Complete — `docs/PRODUCT_REQUIREMENTS.md` |
| User flows | Complete — `docs/USER_FLOWS.md` |
| Release plan | Complete — `docs/RELEASE_PLAN.md` |
| Open questions and assumptions | Complete — `docs/OPEN_QUESTIONS_AND_ASSUMPTIONS.md` |
| System architecture | Complete — `docs/ARCHITECTURE.md` |
| Data model | Complete — `docs/DATA_MODEL.md` |
| Security and privacy | Complete — `docs/SECURITY_AND_PRIVACY.md` |
| Integration contracts | Complete — `docs/INTEGRATIONS.md` |
| Architecture decisions | Complete — `docs/decisions/` (49 ADRs + index) |
| Agent instructions | Complete — `../AGENTS.md` |
| Application foundation | **Implemented** — scaffold, DB/RLS, tenancy substrate, probes, locale shell |
| Authentication and workspace flows | **Implemented** — Better Auth UI, verification, recovery, workspace creation/settings, guarded shell |
| Authorization foundation | **Implemented** — owner/assistant roles, grants, owner-only operations, portal-link checks, generated-access tests |
| Core domain schema | **Implemented** — subjects, groups, enrollments, sessions, attendance, homework, assessments, follow-up, owner-only session receipts, files, Arabic search |
| Business screens | **Implemented** — students, groups, homework, assessments, follow-up, files, account, settings, scoped search, collected session earnings, and report/export flows are implemented; remaining in-progress work is outside the receipts/reporting scope |
| Outbound email provider | **Implemented, not live-verified** — console transport locally; SMTP transport implemented and unit-tested, but no live provider or deliverability setup has been verified. Production refuses to start without a configured transport |
| Git history | Six commits on `master` |

**Implemented in this foundation**

- Next.js 16.4.2 App Router, React 19.2, TypeScript 5.9, Tailwind v4, next-intl 4.14.9, Vitest 5.
- Prisma 7.10.1 with the PostgreSQL driver adapter and an explicit generated-client output.
- Fifty-eight migrations are found and applied locally, including academic records, the session
  receipt/report migrations, and all six usage-billing migrations: homework, assessment result details,
  follow-up records, transactional audit, forced RLS, billing idempotency/review state, remediation
  credits/reversals, exemption revocation state, the evidence file-scope repair, and the config replay
  guard.
- `withScope()`/`withUserScope()` transaction helpers and a tenant-table registry checked against the
  schema and SQL.
- Deterministic, idempotent local seed with a production/loopback guard.
- Better Auth at `/api/auth/[...all]` with sign-up, sign-in, sign-out, email verification, password
  reset, database-backed rate limits, account lockout, and a session-token-free JSON response.
- Session policy: 30-day sliding expiry, 12-hour idle timeout, 90-day absolute cap, server-side
  revocation on sign-out and membership change.
- Sign-in, sign-up, forgot-password, reset-password, verify-email, and complete-phone screens in Arabic
  and English. Every new teacher account requires a phone; existing accounts are grandfathered
  (`ADR-0052`).
- Workspace creation (atomic with the owner membership, settings, checklist, and audit event) and a
  settings screen for workspace identity, locale, timezone, attendance thresholds, theme defaults,
  and functional parent-notification preferences.
- Owner/assistant administration: owner-only invitations with zero-grant defaults, verified-email
  single-use acceptance, expiration/resend/revoke handling, per-member permission editing with
  sensitive-access warnings, suspension/reactivation/removal, and server-side authorization. Member
  removal, suspension, and permission changes revoke sessions.
- Access-controlled audit history for membership and permission operations, collected-earnings
  changes, and attendance corrections; the reader returns a redacted projection without event diffs
  and hides legacy payment events from assistants.
- Portal-link authorization and dedicated Parent & Student Portal areas (`/[locale]/portal/parent`,
  `/[locale]/portal/student`, `/[locale]/portal/link/[token]`):
  - Verified invitation/account linking/revocation (`portal_invitation` hashed tokens, verified-email match, granular per-link permissions, immediate revocation, and audit logging).
  - Parent portal scoped strictly to explicitly linked children, permitted attendance, published/locked grades (`assessment.lockedAt !== null`), assigned homework, clean shared resources, schedule changes, and private notifications — never exposing money, other students, other guardians, private teacher notes, or assistant activity.
  - Student portal scoped strictly to the linked student's own upcoming sessions, permitted attendance, assigned homework (with self-submission status marking and scanned file attachments), published grades, and clean shared learning materials.
  - Installable PWA (`/manifest.webmanifest`, `/manifest.json`, `/sw.js`, icons, iOS Home Screen guidance, offline indicator) and optional VAPID Web Push (`/api/portal/push`) with lock-screen-safe generic payload defaults (`includeSensitiveDetails = false`) and an always-available in-app notification center fallback (`/api/portal/notifications`).
- Append-only audit writer with field redaction, an atomicity test, and append-only revision chains.
- Core domain schema: subject, group, enrollment, teaching session, attendance mark and revision,
  assessment and score, homework/submissions/resources, follow-up/tasks/history, append-only
  session receipts, report exports, and files, with composite tenant foreign keys. Legacy adjustment,
  fee-rule, and revision tables remain physically present for history but are never read or exposed.
- Arabic search: `normalize_arabic`, `phonetic_arabic`, trigger-maintained search keys, and
  `pg_trgm` GIN indexes.
- M1 student and group screens: directory, filters, create/edit/archive, duplicate warning, notes,
  CSV/XLSX import and export, group configuration, roster, enrollment, transfer, conflict warning,
  and upcoming sessions.
- Scoped search (`F-P1-13`) over non-archived students and groups, with permission-filtered result
  types, five results per type, keyboard navigation, and a responsive top-bar control at
  `/api/search`.
- Learning Materials library (`F-P1-11`) with tenant-scoped metadata and recipient joins, local-only
  and S3-compatible storage, ClamAV fail-closed scanning, authorized short-lived downloads,
  archive/restore/delete, bilingual upload and retry states, and storage usage.
- Recorded Video Lessons (`F-P3-02`) via external provider adapter (`src/modules/videos/`):
  - `CloudflareStreamAdapter` using Cloudflare Stream's official v4 REST API, RS256 short-lived signed playback tokens with a signing key ID, provider-enforced `requireSignedURLs`, and `Webhook-Signature` verification (`POST /api/videos/webhook`), plus deterministic `FakeVideoProviderAdapter` for tests and `UnconfiguredVideoProviderAdapter` when `VIDEO_PROVIDER_DRIVER=none`.
  - Truthful setup state when no provider is configured (`VIDEO_PROVIDER_DRIVER=none`) — never showing simulated or fake hosted videos (`NF-1`–`NF-13`).
  - Workspace limits and cost-driver tracking (`videoCount`, `totalStorageBytes`, `totalDurationSeconds`, `totalPlaybacks`, `estimatedBandwidthBytes` bounded by `VIDEO_MAX_COUNT_PER_WORKSPACE`, `VIDEO_MAX_STORAGE_BYTES_PER_WORKSPACE`, `VIDEO_MAX_BANDWIDTH_BYTES_PER_MONTH`) without claiming unlimited storage.
  - Authorized short-lived signed playback for staff (`POST /api/videos/[videoId]/playback`) and entitled parent/student portal viewers (`POST /api/portal/videos/[videoId]/playback`).
- Online Exams & Quizzes (`F-P3-01`) (`src/modules/exams/`):
  - Question sets (`mcq_single`, `true_false`, `short_answer`, `essay`), group or selected-student assignment, server-enforced availability window (`availableFrom`, `availableUntil`, `durationMinutes`), `maxAttempts`, and teacher preview (`GET /api/exams/[examId]`).
  - Authenticated student portal entry remains (`requireStudentPortalContext` on `/api/portal/student/exams*`).
  - Additive public phone-identified flow (`F-P3-01`): a published exam exposes an HMAC-signed share link
    (only its SHA-256 hash is stored) and a mobile-first page at `/{locale}/exam/{token}`. A student
    identifies by phone against the exam roster; no account, password, login session, or OTP is created.
    Unmatched, ambiguous, malformed, and cross-workspace phones all receive the same neutral `404`.
    Attempt access uses a separately signed token whose lifetime covers the attempt deadline plus
    submission grace. The public question payload never includes `correctAnswerJson` or `explanation`.
  - Deterministic auto-grading (`mcq_single`, `true_false`, normalized Arabic/English `short_answer`), safe draft response saving (`PUT`), idempotent duplicate final submission protection (`POST`), publish-gated result visibility (`after_manual_publish` | `immediate_after_submit` | `after_window_close`), and audited manual grading / grade corrections (`exam.manually_graded` and `exam.grade_corrected` requiring a correction reason) synced to `Assessment` / `AssessmentScore`.
  - Expired in-progress attempts are marked `expired` (new `online_exam_attempt_status` value) and still count toward `maxAttempts`; an expired attempt cannot be submitted.
  - Conservative integrity notice explicitly stating that browser-based quizzes enforce server-side deadlines and attempt limits and do not provide lockdown-grade anti-cheat protection in a web browser.
- Platform Administration & Centralized Workspace Plans (`F-P3-03` & `F-P3-04`) (`src/modules/platform-admin/`, `scripts/platform-admin.ts`, `docs/SUPPORT_RUNBOOK.md`):
  - Non-public CLI provisioning (`npm run platform-admin -- grant|revoke|list`) requiring verified email and audit reason — never auto-promoting the first user or hardcoded emails.
  - Metadata-only workspace inspection (`/api/platform-admin/overview`, `/api/platform-admin/workspaces/[workspaceId]`, `/[locale]/platform-admin`) exposing high-level status, created date, plan/status metadata, integration readiness, and usage summaries (`isEstimate` badges on video bandwidth and outbox counts) without exposing student notes, grades, or guardian contact details.
  - Time-limited, reasoned, confirmation-gated break-glass support diagnostics (max 60 minutes, operational error codes only, visible to workspace owners in their activity log). Billing verification is a separate narrow metadata-only admin path (`ADR-0047`).
  - Legacy plan fields (`pilot`, `standard`, `expanded`) remain as metadata for exports and admin history only. All workspaces are free and unlimited: no quotas, feature gates, or payment-status write blocks; `assertWorkspaceWriteAllowedTx` checks only genuine `suspended`/`deleted` workspace states (`ADR-0046`).
- `/healthz`, `/readyz`, and a bilingual status shell at `/ar` and `/en`.
- Route registry, message-catalogue parity check, Prisma import boundary, logical-CSS check, and
  Railway build/start/migration configuration.

**Not claimed by this foundation**

- A production email provider has **not been verified live**. The console transport works locally and
  the SMTP transport is implemented and unit-tested, but no live mailbox, bounce handling, or
  deliverability setup (SPF/DKIM/DMARC) has been exercised. Production refuses
  `EMAIL_TRANSPORT=none`, so a real deployment must configure SMTP. Verification and recovery work
  locally.
- Live Cloudflare Stream credentials in this local checkout (`VIDEO_PROVIDER_DRIVER` defaults to `none`; live Cloudflare API calls require `VIDEO_PROVIDER_ACCOUNT_ID`, `VIDEO_PROVIDER_API_TOKEN`, `VIDEO_PROVIDER_SIGNING_KEY_ID`, and `VIDEO_PROVIDER_SIGNING_PRIVATE_KEY` as documented in `docs/VIDEO_PROVIDER.md`).
- No PDF renderer is configured in this checkout (`PDF_RENDERER_DRIVER` defaults to `none`). PDF export is implemented behind the adapter but fails closed with a translated error until a deployment supplies `PDF_CHROMIUM_EXECUTABLE_PATH` and an Arabic-capable font; CSV and XLSX exports work without a browser (`ADR-0032`, `docs/ENVIRONMENT.md`).
- The generated isolation/permission matrices. The registry, the missing-route gate, hand-written
  authorization tests, and permission-filtered navigation exist; matrix generators remain
  unimplemented. Workspace switching is implemented (`F-P2-08`, ADR-0031), so an invitation can now
  add a second membership and the new workspace becomes active for the verified session.
- Live WhatsApp delivery is not claimed. The prepared-message flow (`F-P1-10`) opens `wa.me` deep links, which the teacher sends from their own WhatsApp; Kashkol never asserts send or delivery. A separate, committed message-outbox subsystem contains SMTP and WhatsApp Cloud send transports (`src/modules/messaging/adapters/`) with `sent` status semantics and worker/admin-outbox surfaces. Whether that subsystem stays as a generic email/SMS transport or must be reconciled with the no-delivery-claim requirement is a product decision; it is recorded here rather than silently changed as part of another feature.
- CI, staging deployment, provisioned production object storage, and observability integrations. A
  long-running worker process exists (`npm run worker`, an in-image loop, see `docs/STATUS.md`
  §6 "Background worker"): it drains the message outbox per workspace and queued report exports
  across all workspaces with claim-then-complete (`FOR UPDATE SKIP LOCKED`), an atomic SECURITY
  DEFINER enumeration (`ADR-0024`), bounded retries with visible report-export failures, and
  SIGTERM/SIGINT graceful shutdown. The S3 adapter is implemented but needs configured
  private storage to serve durable production files.
- A public breached-password list integration. A local denylist and identity checks are implemented
  and documented as such; there is no live breach check.
- Google social sign-in is **live-verified in Railway production** (2026-11-29): `GOOGLE_*`
  credentials are configured, the registered callback is
  `https://kashkol.up.railway.app/api/auth/callback/google`, the button renders in Arabic and
  English, and a real sign-in was confirmed by the product owner. Facebook remains **implemented but
  not live-verified**: no `FACEBOOK_*` credentials exist, so its button is not rendered. Both use
  Better Auth's explicit `linkSocial` flow only, with implicit linking disabled. A first-time social
  account still completes the required phone at `/{locale}/complete-phone` (`ADR-0052`).

---

## 2. What was produced

### 2.1 Specification

| Document | Lines | What it contains |
|---|---|---|
| `docs/PRODUCT_REQUIREMENTS.md` | 1,723 | Product definition, roles, tenancy, language/RTL/theming rules, design tokens, domain model, requirement flows across P0–P3 with testable acceptance criteria (`F-P3-04` now specifies usage-based billing), a 16-entry risk register (`R-01`–`R-16`), privacy register, integration dependencies with no billing provider, 13 hard prohibitions (`NF-1`–`NF-13`), and three appendices: the observed prototype inventory, 23 prototype defects not to carry forward (`DEF-01`–`DEF-23`), and the decision index (`D-01`–`D-18`). |
| `docs/USER_FLOWS.md` | 1,203 | 28 end-to-end flows (`F1`–`F28`) with preconditions, step-by-step behaviour, error and edge cases, audit events, and a closing invariants appendix; F28 now covers free sign-up and manual usage billing. Every flow names the requirements it satisfies and the prototype defect it resolves. |
| `docs/RELEASE_PLAN.md` | 513 | Milestones M0–M3 with work packages, entry/exit criteria, scope-in and scope-out tables, a private-beta design, release gates, release cadence and hotfix policy, external dependencies with consequences, plan-level risks, a definition of done, and full requirement-to-milestone traceability; M3 billing has no provider contract. |
| `docs/OPEN_QUESTIONS_AND_ASSUMPTIONS.md` | 255 | 22 assumptions (`A-01`–`A-22`) and 25 open questions (`OQ-01`–`OQ-25`), each with options, a conservative default, the impact of a different answer, and a decision deadline; `OQ-04` resolved, `OQ-20` superseded, and `OQ-23`–`OQ-25` closed by the product owner in `ADR-0051`. |

### 2.2 Architecture

| Document | Lines | What it contains |
|---|---|---|
| `docs/ARCHITECTURE.md` | 809 | Architecture drivers, the pinned stack, system context, environments, repository layout, module boundaries, the request lifecycle, the error envelope, tenancy and RLS, authorisation, derived state, the audit substrate, validation, the outbox and job runner, files, messaging, i18n/RTL/theming, observability, the testing strategy, migrations, the Railway deployment, performance budgets, the milestone mapping, architecture risks, open questions, and a glossary. |
| `docs/DATA_MODEL.md` | 663 | Design rules and naming conventions, the core M0–M2 ERD, the reserved P3 ERD, the table reference, the RLS mechanics, the derived-value SQL, the index strategy, retention, the migration sequence, integrity checks, and data-model risks. |
| `docs/SECURITY_AND_PRIVACY.md` | 408 | Security objectives, the threat model and boundary map, authentication and session policy, rate limits, authorisation and tenancy rules, input validation, file-handling security, secrets management, log and error redaction, audit-log security, the privacy register with retention and data-subject rights, minors' data, a requirement-to-control matrix, the security test plan, incident response, known security risks, and the security prohibitions. |
| `docs/INTEGRATIONS.md` | 318 | Integration principles, the package-versioning policy, the integration inventory, the adapter contract pattern, and a contract for each integration: PostgreSQL, object storage, the antivirus scanner, email, the WhatsApp deep link, QR and token services, Railway, observability, and deferred payments — plus the failure matrix and the integration security checklist. |
| `docs/OPERATIONS_RUNBOOK.md` | 214 | Backup model (Railway-managed vs. logical encrypted archive), backup procedure, 35-day retention, alerting, what "verified" means, RTO/RPO, incident restore procedure, monthly drill checklist, what was done and what is unverified. |
| `docs/decisions/README.md` | 65 | The ADR format, the index, the conventions, and the requirement traceability table. |
| `docs/decisions/0001`-`0030` | 2,204 | Twenty-nine architecture decisions with context, decision, consequences, rejected alternatives, and a revisit trigger. |
| `docs/STATUS.md` | this file | Current state and the ordered implementation plan. |
| `../AGENTS.md` | 193 | The durable instructions an agent or engineer follows when working in this repository. |
| `../.gitattributes` | 15 | The line-ending convention (LF for every text file) and the binary-file rules. |

Line counts are **non-blank** lines.

### 2.3 Foundation implementation

| Area | Delivered |
|---|---|
| Toolchain | Next.js 16.4.2, React 19.2.9, TypeScript 5.9.3, Tailwind 4.3.3, next-intl 4.14.9, Prisma 7.10.1, Better Auth 1.7.12, Vitest 5.0.5, ESLint 9.39.5, Prettier 3.9.10 |
| Database | Prisma schema, one committed migration, forced RLS, audit append-only grant, embedded PostgreSQL 17.9.0-beta.16 |
| Tenancy | `withScope()`, tenant-table registry, tenancy repository/service, permission evaluation, RLS integration tests |
| HTTP and auth | Request-id ULID, error envelope, `/healthz`, `/readyz`, Better Auth handler |
| UI shell | Arabic/English routing, RTL/LTR layout, design tokens, light/dark/system theme script, bilingual **owner-only** status page (`ADR-0042`), `< 480px` mobile single-column CSS grid card stacking, and the `ADR-0023` floating frame: 16 px canvas gutter, 86 px icon rail with tooltips, and a focus-trapped full-label drawer below 980 px |
| Local development | Guarded seed, idempotent seed data, standalone start script, Railway configuration |
| Quality gates | Unit tests, RLS/readiness integration tests, message parity, route registry, Prisma import boundary, logical-CSS and secret-name checks |

---

## 3. What the prototype actually contains

The reference file is `madar-teacher-prototype.html` at the repository root — **not**
`reference/Madar-Prototype.html`, which does not exist. It is a single-file React 18 (UMD) +
Babel-standalone prototype of 4,750 lines. All state lives in `localStorage` under `ots_state_v1`,
and the language under `ots_lang`. It was read read-only; it was not modified.

**Observed and carried into the specification (33 sections):** design tokens and themes, typography
and layout CSS, mock data generators, a ~330-key bilingual catalogue, a hand-rolled thin-stroke SVG icon set (`Icon` + `ICN`), UI
primitives, the data store, language context, navigation, sidebar and topbar, auth screens, dashboard,
students list and profile, groups, sessions, attendance, homework, quizzes, results, reports, student
attention, parents/WhatsApp, student portal, parent portal, settings, online exams, online meetings,
files, team and permissions, activity log, 10 modal dialogs, and the app shell.

**Confirmed absent from the prototype** — each is now a requirement, not a gap:

| Absent capability | Now specified as |
|---|---|
| QR attendance | `F-P2-05` (P2), with capture flow open as `OQ-05` |
| Payment tracking | `F-P2-04` (P2), manual ledger, no settlement claim |
| Video recording | `F-P3-02` (P3), external provider, gated on `OQ-08` |
| Multi-workspace tenancy | `F-P0-01` (P0) |
| Attendance correction history | `F-P1-07` (P1), immutable revisions |
| Enforced permissions | `F-P2-01` (P2), server-side, deny by default |
| Dark-mode control | `F-P0-04` (P0) |
| Homework submission capture | `F-P1-08` (P1), explicit records |
| Computed derived statistics | `F-P1-06`/`F-P1-12`/`F-P2-06` — never seeded |
| Working student edit | `F-P1-02` (P1) |
| Working file open | `F-P1-11` (P1) |
| Working report export | `F-P2-10` (P2), asynchronous |
| Real authentication | `F-P0-02` (P0) |
| URL routing / deep links | `F-P0-05` (P0) |
| Global search beyond students and groups | `F-P1-13` (P1), scope in `OQ-07` |

**23 prototype defects** were catalogued as `DEF-01`–`DEF-23` with their exact locations, including
the malformed `wa.me/2` WhatsApp link, `toISOString()` date shifts, the Sunday/Saturday week-start
contradiction, the two conflicting mobile media-query blocks, the non-persisting student edit, the
toast-only export, the `window.alert` file opener, randomly seeded `attendancePct`/`quizAvg`/
`homeworkCompletion`/`trend`, the decorative permission checkboxes, the never-set `data-theme`, the
hardcoded student in both portals, and the hardcoded English placeholder.

---

## 4. Scope decisions in force

| Tier | Contains | Deliberately excludes |
|---|---|---|
| **P0** (M0) | Tenancy, auth, i18n/RTL, theming, design system, data model, audit, privacy groundwork, infrastructure, in-app notifications | Any user-facing data entry beyond the workspace profile |
| **P1** (M1) | Dashboard, students, import, groups, schedule, sessions, manual attendance, corrections, homework, paper assessments, parent updates, files, basic reports, search, account, quality gate | Second human roles, portals, money, camera/video, outbound integrations other than auth email, exports |
| **P2** (M2) | Assistants with enforced permissions, parent portal, student portal, owner-only collected session earnings, QR attendance, progress and follow-up, notifications, multi-workspace, exports, import/restore, session corrections | Online exams, video, billing, admin console |
| **P3** (M3) | Online exams, recorded video via an external provider, admin console, usage-based platform billing with a manual InstaPay ledger and exemptions, scale hardening, richer notifications, advanced reporting, duplicate detection | — |

**Never in scope, at any tier:** online live video meetings.

**Non-negotiable rule:** nothing may be faked. Thirteen prohibitions (`NF-1`–`NF-13`) cover fabricated
statistics, simulated delivery, mocked portals, mocked QR, mocked payments, mock video, fake audit
trails, UI-only authorisation, fake tenant isolation, fake theme/locale/direction, placeholder
buttons, seeded demo content in production, and silent data loss.

---

## 6. Phase status — P0 (Truth & security) completed on 2026-11-03

| Item | Status |
|---|---|
| Webhook signature verification (`X-Hub-Signature-256`) | Verified: real HMAC, constant-time comparison; 503 unconfigured, 401 invalid, 400 malformed, 200 `processed:false`. Inbound event handling deferred. |
| Webhook challenge verification | Real `hub.verify_token` handshake; returns challenge only when token matches in constant time. |
| Web Push dispatch (`web-push` with injectable transport) | Real `sendWithWebPush` against VAPID config; no in-memory history, no simulated delivery; `unconfigured` / `send_failed` reasons only. |
| Worker authentication | Dedicated `MESSAGING_WORKER_TOKEN`; report-export token never reused; UUID workspace id validation; system actor `system:messaging-worker`. |
| Guardians authorization/CSRF/audit | Routes use `requireStaffSession`, `students:read`/`students:write`, `assertTrustedOrigin`, and an audit event written in the same transaction. |
| Dead attendance notification outbox writer | Removed `enqueueNotificationOutbox` from `attendance/repository.ts`; its calls at close and QR check-in removed; bulk marking enqueues real guardian notifications through the messaging service. |
| Route registry updated | Descriptions updated for webhook (verification-only), worker (dedicated token), and guardians (students:read/write). |
| Docs updated | `.env.example`, `docs/NOTIFICATIONS_PROVIDER.md`, `docs/ENVIRONMENT.md`, `docs/STATUS.md`. |
| Tests added | `tests/unit/messaging-webhook-signature.test.ts`, `tests/unit/worker-auth.test.ts`, `tests/unit/push-dispatch.test.ts`, guardian authorization tests in `tests/integration/administration-routes.test.ts`, env validation tests. |

---

## 5. Verification performed

The tables and subsections below are historical records with the counts from their own dates. The
current gate and the current finance/status rules are in §5.26; the billing remediation evidence is
in §1.2 and §5.26. In particular, §5.10, §5.11, and the first §5.19 describe financial rules later
superseded by `ADR-0041` and `ADR-0043`.

| Check | Result |
|---|---|
| Targeted changed-file lint | **Passed** — workspace administration, session, attendance, payment/report, and related tests are lint-clean |
| Full lint | **Passed** — `npm run lint` (`eslint .` + `npm run lint:rules`) |
| Typecheck | **Passed** — `npm run typecheck` |
| Unit and UI tests | **Passed** — 53 unit files / 309 tests and 1 UI file / 21 tests |
| Payment integration tests | **Passed** — 2 PostgreSQL tests cover payment-ledger tenant isolation, duplicate retries, refund limits, and separate corrections |
| Full integration suite | **Resolved on 2026-11-07** — the pre-existing database/schema drift (missing `teaching_session.room` and eight related scheduling columns, plus the `started` session status) is reconciled; the suite now passes 15 files / 89 tests. See §5.1. |
| Prisma schema and tracked migration state | **Passed with caveat** — schema validates and `db:status` is current; `db:migrate` applies the two feature migrations but then prompts for another migration due existing local database/schema drift |
| Production build | **Passed** — `npm run build` |
| Production start | **Not re-verified** — build completes; deployment/runtime verification remains outside this feature validation |
| Bilingual shell | **Passed** — `/ar` rendered `lang="ar" dir="rtl"` and the Arabic title; `/en` rendered `lang="en" dir="ltr"` and the English title; `/` returned a 307 to `/ar` |
| Development seed | **Passed and idempotent** — 2 workspaces and 3 synthetic users; a second run succeeded |
| Arabic storage and search | **Passed** — PostgreSQL `server_encoding = UTF8`; Arabic names round-trip; `أَحْمَد` and `احمد` share a normalized search key; trigram GIN indexes exist |
| Local authentication | **Passed** — sign-in issued an `HttpOnly`, `SameSite=Lax` session cookie; sign-out deleted the server-side session; the JSON body contained no token |
| Sign-up and verification | **Passed** — sign-up created an unverified user with no session; the console verification link created a session and redirected to `/en/workspace/new` |
| Password recovery | **Passed** — reset link redirected to the reset screen, the reset server action changed the password, the token was single-use, and the new password signed in |
| Workspace creation (UI path) | **Passed** — the `/en/workspace/new` server action created the workspace atomically and redirected to `/en/app`; the settings API returned the new workspace |
| Theme persistence | **Passed** — a saved `dark` preference rendered `data-theme="dark"` and the matching pre-paint script; `system` resolves through `prefers-color-scheme`; the settings form applies the change immediately |
| Cross-tenant attempts (HTTP) | **Passed** — a `PATCH /api/workspace` body containing another workspace's id updated only the session's workspace; the other workspace was unchanged |
| Assistant authorization (HTTP) | **Passed** — the seeded assistant received `403` from the workspace API and the settings form showed the no-access state |
| Portal authorization (HTTP) | **Passed** — a linked student returned `200`; another student in the same workspace returned `403`; a random id returned `404`; the teacher app redirected to sign-in |
| Prototype read without modification | Confirmed — the file was read only and remains byte-identical |
| Document set complete | Confirmed — all specification and architecture documents exist under `docs/` |
| Stack versions | Pinned to `ARCHITECTURE.md` §3: Next.js 16.4.2, React 19.2.9, TypeScript 5.9.3, Node 24.x, Prisma 7.10.1, Better Auth 1.7.12, Tailwind 4.3.3, next-intl 4.14.9, Zod 4.6.7, Vitest 5.0.5 |
| Academic route, tenant-table, and catalogue rules | **Passed** — `npm run lint:rules` passes with full English/Arabic catalogue parity, tenant-table registry parity, and route-registry consistency |

### 5.1 Stabilisation on 2026-11-07 — public forms security and migration reconciliation

Four focused phases were completed against the existing implementation. No architecture was
replaced, no feature was removed, and no production database was touched.

**Phase 1 — public form and upload security (`F-P3-12`).** The public submit path now validates with
`safeParse` and returns `no-store`; a client-supplied `submittedByUserId` is rejected; uploads are
bound to a server-issued capability token that is hashed at rest and checked against the form,
question, and upload session before a claimed file is accepted; `form_upload` files are excluded from
materials and videos. Added `tests/unit/forms-public-upload.test.ts` (8 tests).

**Phase 2 — migration, RLS, and schema reconciliation.** The applied
`20261106120000_forms_public_lifecycle` migration had drifted from `prisma/schema.prisma`. Three
additive migrations reconcile the database without rewriting the applied migration:

| Migration | Change |
|---|---|
| `20261107120000_forms_public_rls_and_schema_reconcile` | Forces RLS on `form_upload`; changes `dedupe_key` UUID → TEXT; replaces the global submission indexes with `(form_id, submission_token)` and `(form_id, dedupe_key)`; adds the four `form_upload` tenant foreign keys, `UNIQUE (workspace_id, file_id)`, and four indexes; drops the unused `file.form_uploads` column; grants the application role SELECT/INSERT/UPDATE/DELETE on `form_upload` |
| `20261107121000_forms_file_scope_enum` | Adds `form_upload` to the `file_scope` enum |
| `20261107122000_forms_file_scope_check` | Extends `file_scope_check` so a `form_upload` file must have null group and student targets |

`FormSubmission.submissionToken` is now `@db.Uuid` and `dedupeKey` is TEXT, matching the shared Zod
schemas. Added `tests/integration/forms-public.test.ts` covering provenance binding,
anonymous public submission, unpublished-form hiding, and oversized-file rejection against
PostgreSQL.

**Phase 3 — remaining confirmed defects (items 3.1–3.3).**
- **3.1 — Teaching-session drift.** The `TeachingSession` model declared `room`, `location`,
  `notes`, `teacher_id`, `assistant_id`, `series_id`, `occurrence_no`, `started_at`, and
  `completed_at`, and the session service writes `status = 'started'`, but no migration ever
  created them. Two additive migrations
  (`20261107130000_session_status_started`, `20261107131000_teaching_session_schedule_fields`)
  apply the nine columns, the `series_id` index, and the enum value. With that drift removed the
  full integration suite passes for the first time in this checkout.
- **3.2 — Silent mock database fallback.** `src/lib/db/client.ts` no longer catches environment
  or connection failures and returns a no-op Prisma proxy. Failures now propagate.
- **3.3 — Rate limiting on public routes.** Public submit is limited to 10 requests/minute and
  public upload to 5 requests/minute, keyed per form and client IP (`src/lib/http/rate-limit.ts`).

**Phase 4 — identified public form submission identity safety.**
The public submit path (`submitFormResponsePublic` in `src/modules/forms/service.ts`) now rejects any client-supplied `studentId` on an identified form with `AppError("CONFLICT", { messageKey: "errors.formSubmissionIdentityMismatch" })`. Because public submissions have no authenticated actor, client-supplied student IDs cannot be verified; anonymous public submissions remain the only supported public mode, while authenticated identified submissions go through the workspace API. Extended `tests/integration/forms-public.test.ts` (now 9 tests).

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint and the cross-file project rules |
| `npm run typecheck` | **Passed** |
| `npm run test:unit` | **Passed** — 53 files / 309 tests |
| `npm run test:ui` | **Passed** — 1 file / 19 tests |
| `npm run build` | **Passed** — production build |
| `npm run db:deploy` | **Passed** — 24 migrations applied at the time; the tracked set is now 30, including the reconciliation and the worker workspace enumeration migrations. Live schema confirms forced RLS, the worker enumeration function (`20261110000000_worker_workspace_enumeration`), tenant foreign keys, form-scoped idempotency indexes, TEXT `dedupe_key`, no `file.form_uploads`, `file_scope` includes `form_upload`, the application role has write access to `form_upload`, and `teaching_session` has all scheduling columns plus the `started` status |
| Targeted integration (`forms-public`) | **Passed** — 9/9 |
| Full integration suite | **Passed** — 15 files / 91 tests, no failures |

**Remaining follow-ups recorded by this work (not shipped as claims):**

- The public upload and submit routes carry in-process rate limiting (Phase 3 item 3.3): `public_upload`
  at 5 requests/minute and `public_submit` at 10 requests/minute per form and client IP. Revisit if a multi-instance deployment topology is introduced.

**Not yet verified:** CI, a staging deploy, the generated isolation and permission matrices, and the
full M0 release gate. `npm audit` reports high-severity advisories in the dependency tree; they are
not yet triaged. A production email provider is not implemented, so verification and recovery are
local-only and production configuration intentionally refuses to start without one. The team-editing
and portal screens are P2 and are not present. These are open items, not foundation claims.

**Verification environment note:** this checkout is exercised under a Windows file sandbox that
denies the child-process pipes used by the default Vitest fork pool and the SWC native-cache
materialisation used by `next build`. `npm test`/`npm run test:integration` therefore run Vitest with
`--configLoader native` and `pool: "threads"`, and the production build was run once with the
sandbox's full-access approval. The application code does not depend on either workaround.

**Windows development note:** the embedded cluster must be initialised with `--encoding=UTF8`; the
Windows default code page (WIN1252) cannot store Arabic. `scripts/dev-db.mjs` pins this, and an
existing WIN1252 cluster must be recreated before seeding.

### 5.2 Interface visual refresh on 2026-11-08 — `ADR-0023`

The shell and the two implemented working screens (dashboard and students) were restyled to the
supplied reference language without changing behaviour, routes, or dependencies.

- `src/styles/tokens.css` now defines the paper/near-black canvas, the floating `--panel` surface, a
  blue primary, tinted success/warning/danger/accent tones, chart/avatar/inverted-card tokens, and a
  compatibility `--color-*` alias layer that resolves through the live palette. Light, dark, and the
  `prefers-color-scheme` fallback are hand-written per surface.
- `src/styles/ui.css` and `src/styles/shell.css` carry pill buttons, the larger radius, the `Stat`
  tone/interactive API, a 16 px floating frame, an 86 px icon rail with tooltips, and the full-label
  drawer below 980 px. All new CSS uses logical properties.
- The dashboard composition is a hero header, four computed statistics, workspace facts, a setup
  donut whose percentage is computed from onboarding records, and the members table.
- Students uses four real KPI filter buttons (total, active, at risk, inactive) whose percentages are
  computed from the current result set. The always-zero archived card is gone; an explicit “Show
  archived” toggle replaces it, and archived totals are claimed only when archived records are in view.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint and the project rules (catalogue parity, route registry, Prisma boundary, logical CSS) |
| `npm run typecheck` | **Passed** |
| `npm test` | **Passed** — 53 unit files / 309 tests and 1 UI file / 21 tests |
| `npm run test:integration` | **Passed** — 15 files / 91 tests against the local PostgreSQL |
| `npm run build` | **Passed** — production build |
| Route registry | **Unchanged** — no route was added, removed, or renamed |
| Dependencies | **Unchanged** — no package was added, removed, or upgraded |

**Visual review performed:** screenshots were captured at `/ar` and `/en` in light and dark at
1440 px (dashboard and students) and 390 px (dashboard and students). The floating frame, 86 px icon
rail with tooltips, KPI cards, tables, and the RTL layout render consistently in both themes at both
widths. `F-P1-15` still requires a final sign-off review on all remaining screens before the M1
quality gate can pass; screens beyond the dashboard and students resolve through the compatibility
`--color-*` aliases and need the same light/dark, RTL/LTR, and narrow-width review.

---

### 5.3 The background worker on 2026-11-10 (ADR-0008, ADR-0024)

A long-running worker process now exists. It is the same repository and build as the web application, started
with `npm run worker` (`railway.worker.json` runs it as a separate Railway service). It drains the message outbox
per workspace and queued report exports across all workspaces, with no new queue system — the claim protocols
already present in the code are the ones used (`FOR UPDATE SKIP LOCKED`), so jobs do not execute twice.

- **Entry point.** `src/worker/index.ts` is a thin composition ending in `process.exit(code)`. It fails fast
  and loudly on (a) an invalid configuration, (b) the newest applied migration differing from
  `REQUIRED_MIGRATION_NAME` (`REQUIRE_MIGRATIONS`, default true) — the same invariant `/readyz` enforces for the
  web tier, so an un-migrated deployment never launches a green-looking worker — and (c) `SIGTERM`/`SIGINT`.
- **Poll cadence.** `WORKER_POLL_INTERVAL_SECONDS` (default 30, range 1–300) controls the pass cadence. An idle
  pass sleeps `intervalMs` and costs nothing.
- **Fan-out.** Workspaces are enumerated via the `SECURITY DEFINER` function
  `list_active_workspace_ids_for_worker()` (`ADR-0024`): at most the uuid of every active, non-deleted workspace,
  never any other tenant field, never writable from anyone but `kashkol_app`. Drains happen only under a
  workspace-scoped transaction (`withScope`), respecting RLS.
- **Shutdown.** `SIGTERM`/`SIGINT` set the same shutdown flag: the in-flight bounded batch finishes, pooled
  Prisma connections drain via `disconnectDb()`, and the process exits 0 (or 1 on a fatal configuration/migration
  error) so `restartPolicyType: ON_FAILURE` restarts it honestly instead of leaving a silently dead deploy.
- **Health.** The worker has no HTTP listener (it is a process, not a service). Railway supervises it through
  `restartPolicyType=ON_FAILURE` plus restart-limited logs; every pass prints exactly one `[worker] cycle ok` line
  and every terminal state prints an actionable error — never a message body, never a guardian phone number, never
  a workspace name, never a job id. `/healthz` and `/readyz` remain the web tier's probes.
- **Logging rules.** Only one-line counts go out: processed / succeeded / failedOrDeferred / workspaces /
  elapsed_ms. Empty cycles repeat. OI-3 (the structured logger SDK) remains open; until then, lines are redacted
  at the call site.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint and the project rules (the migration-state expected-migration constant was updated) |
| `npm run typecheck` | **Passed** — `prisma generate` + `tsc --noEmit` |
| `npm test` | **Passed** — 61 unit files / 370 tests and 1 UI file / 21 tests |
| `npm run test:integration` | **Passed** — 16 files / 99 tests against the local PostgreSQL (added `worker-endpoints.test.ts`) |
| `npm run build` | **Passed** — Prisma generate + production build |
| New unit tests | **16** — `worker-drain.test.ts`, `worker-runner.test.ts`, `worker-main.test.ts` (claim exit code → `process.exit` coverage, fan-out merging, failing-workspace batch continuation, SIGTERM mid-run exit, redacted cycle line, start-up gates) |
| Report export failure path | unchanged — visible failure, never silent retry |
| Worker HTTP routes | deduped onto `hasValidWorkerBearerToken` (`src/lib/worker/system-actor.ts` owns `createMessagingWorkerScope`; outbox and reports routes share the same token check and the system actor) |
| Integration coverage | **Added** — `worker-endpoints.test.ts`: 401 for missing/wrong token, 401 for the wrong token per worker job type, 401 for an invalid workspace uuid even with the correct messaging token, 200 with an empty report queue (report token) and an empty outbox (messaging token) |
| Railway configuration | `railway.worker.json` — worker declares no `preDeployCommand`; the web service's pre-deploy owns `prisma migrate deploy`; the worker service polls with a 30 s default and `ON_FAILURE × 10` restarts |
| ADR created | `ADR-0024` — the migration now matches a recorded decision (previously a code comment referenced a nonexistent ADR) |

**Itemization of the pre-existing integration debt (resolved 2026-11-10):** before this work the suite had six failing tests, all rooted in two environment issues, now repaired:

- `tests/integration/setup.ts` pins `BETTER_AUTH_URL=http://localhost:3000` for the integration harness, so a developer's public tunnel URL in the git-ignored `.env.local` can no longer break the trusted-origin check. `.github/workflows/ci.yml` provides no `BETTER_AUTH_URL`, so the harness pin is what makes the four auth/portal tests deterministic.
- The local dev database had granted `kashkol_app` `UPDATE`/`DELETE` on every append-only table. The migrations declare those privileges revoked, but the grant-drift came from `scripts/grant-permissions.ts` granting `ALL PRIVILEGES ON ALL TABLES` (and default `GRANT ALL` on future tables). The script is now fixed to re-apply the same migration REVOKEs for the append-only tables (`audit_event`, `platform_audit_event`, `attendance_revision`, `payment_revision`, `session_revision`, `student_note`, `payment`, `payment_adjustment`, `fee_rule`), and the live dev database was brought back in line (verified via `has_table_privilege`). The two append-only tests now pass without being disabled, weakened, or skipped; no production grants were touched.

**Not claimed in this section:** production Railway deploy has not been re-verified in this checkout; the
observability SDK choice (OI-3) remains open; per-workspace report export claiming still runs inside a
non-request process, so a multi-instance worker deployment has not been load-tested here.

### 5.4 Operations — backup verification and the restore drill on 2026-11-10

`scripts/backup-db.mjs` (`npm run db:backup`) and `scripts/restore-drill.mjs` (`npm run db:restore:drill`)
were added as the F-P0-09 AC-3 database backup and monthly restore-drill mechanism, verified against the
local embedded PostgreSQL 17.9 on the seeded synthetic fixture.

- Backup is a single-file, AES-256-GCM encrypted dump (magic `KSHKBACKUP\x00` + IV + auth tag + ciphertext),
  compressed with zlib, containing every `public`-schema table including `_prisma_migrations`; the connecting
  role must bypass RLS or no artifact is produced at all; non-loopback/private hosts are refused unless
  `ALLOW_PRODUCTION_BACKUP=true`; artifacts are written `0600` into `.data/backups/` (`0700`) and swept after
  `BACKUP_RETENTION_DAYS` (default 35).
- Every backup self-verifies: decrypt, decompress, hash, and row-count against the source before printing
  `BACKUP_OK … verified=true`. Any mismatch prints `BACKUP_FAILED: …` and exits non-zero.
- The restore drill recreates an isolated scratch database (`kashkol_restore_drill`, never dev, never prod),
  applies every migration from repo migrations, bulk-restores with `session_replication_role='replica'`,
  then re-enables FKs and verifies counts, single-column FK integrity (0 orphans), tenant isolation under
  `kashkol_app` (workspace-scoped `student` counts + unset-GUC zero rows), and `prisma migrate status`.
  `--keepdb` (incident mode) restores as-is into an explicitly approved isolated replacement database; it
  fails loudly on FK/PK violations and never drops a non-loopback target.
- `/readyz` and `/healthz` were 200 against the restored database; `migrations.applied.30`.
- Production Railway-managed daily backups/PITR (ADR-0011) are **unverified**; file-storage backups are
  **unverified**; S3 sink path is implemented but not exercised against a live bucket; production-sized
  restore measurements are unknown. Details in §Unverified in `docs/OPERATIONS_RUNBOOK.md`.

| Check | Result |
|---|---|
| Backup (`npm run db:backup`) | **Passed** — `BACKUP_OK tables=71 rows=1319 bytes=78989 verified=true elapsed=0.7s`; manifest records per-table counts, archive SHA-256, redacted source host |
| Restore drill (`npm run db:restore:drill`) | **Passed** — `RESTORE_OK tables=70 migrationHistory=30 rows=1289 elapsed=19.0s`; fresh scratch DB from empty; 30 migrations applied; `FK scan: 67 single-column FK(s) verified, orphans=0`; 0 orphans |
| Migration history | **Passed** — 30 migrations recomputed by `prisma migrate deploy`, no duplication; `prisma migrate status` on restored DB: schema up to date (30/30) |
| Row-count verification | **Passed** — every table matches manifest; totals `1289 + 30 recomputed history = 1319` manifest rows |
| Tenant isolation post-restore | **Passed** — `kashkol_app` scoped to workspace `...0001` reads 34 `student` rows, workspace `...0002` reads 0, unset `app.workspace_id` reads 0 |
| Referential integrity | **Passed** — `FK scan: 67 single-column FK(s) verified, orphans=0` |
| App readiness against restored DB | **Passed** — `/readyz` `status=ready`, `database.reachable`, `migrations.applied.30`; `/healthz` 200 |
| `--keepdb` on empty isolated target | **Passed** — `RESTORE_OK … elapsed=13.5s` |
| `--keepdb` on non-empty target | **Failed loudly as required** — `duplicate key value violates unique constraint "account_pkey"`; drill exits non-zero |
| Production Railway backups/PITR | **Not verified** — cannot be reached from this environment; must be verified by opening the Railway project and executing a point-in-time restore into staging |
| File-storage backups (S3/IN-2) | **Not verified** — documented only in `docs/OPERATIONS_RUNBOOK.md` §7 |
| S3 sink for archives | **Implemented, untested** — do not rely on `BACKUP_STORE_DRIVER=s3` in production until a non-prod bucket is exercised and retrieved |
| Integration suite (`npm run test:integration`) | **Passed** — 99/99 tests across 16 files on the seeded dev fixture |
| Integration shared-fixture hygiene | **Fixed** — `tests/integration/workspace-authorization.test.ts` "keeps the revision chain append-only" created an active `Revision Group` in NILE and never cleaned it up; repeated test runs accumulated 8 active groups, saturating pilot `maxActiveGroups=12`. The test now archives its group in a `finally` block, and the eight accumulated rows were archived on 2026-11-10, returning the dev NILE fixture to the 4 seed groups |
| Test-order dependence | **Known risk (historical note)** — this 2026-11-10 fix recorded that the then-enforced pilot group quota made the shared NILE fixture order-dependent. Plan quotas are no longer enforced (`ADR-0046`); the fixture is still shared, so integration tests must run against the seeded dev database, not a shared external database |

**Procedure documented** in `docs/OPERATIONS_RUNBOOK.md` (procedure, 35-day retention, off-machine storage,
monthly drill checklist, restore runbook, unverified items, log-output reference). No production database,
credential, or existing backup was touched. The drill used only the git-ignored, seeded synthetic dev fixture.
The dev fixture itself was intentionally modified in-place — eight leaked active `Revision Group` rows in
`nile-academy` were archived by a one-off UPDATE before this session's final integration run; no dev rows
were deleted, and the shared-fixture hygiene fix prevents future saturation regardless of test order.

---

### 5.5 Demo ledger consistency and per-session billing on 2026-11-10 — `ADR-0025`

This work makes the demo tenant (`Nile Academy`) money-honest under the per-session model and supersedes ADR-0018's per-session prohibition.

- **Balance engine.** `calculateStudentBalances` accepts `sessionCharges` (expected = session price × `present`/`late` marks on non-cancelled sessions) **+** `sessionPricedGroupIds`. Session-priced groups never accrue monthly fee rules for their enrolled students. Dashboard, payments, reports, parent portal, and dashboard collection rate all pass the same computed charges.
- **Ledger wiring.** `attendance_mark.paymentVerified` is no longer a UI-only state: toggling it on a session screen writes or reuses a real session-linked `payment` row in the same transaction (advisory lock per `(session, student)`, price required, audited `payment.recorded` / `payment.voided`). Verified/unverified never diverges from the ledger. A price-unconfigured toggle is rejected with `Payment.errors.sessionPriceMissing`.
- **Session attendance screen.** Revenue card is visible only to members with `payments:read`; the client fetches `SessionRevenueSummary` from `/api/sessions/[sessionId]/revenue` with loading and retryable-error states; amounts are formatted from `sessions.price_per_student_minor`/group default, not from ad-hoc arithmetic.
- **Student profile.** Header quick actions deep-link to the attendance and Portal Access tabs using `?tab=` search params (`profile-tabs`-known list; the former `?tab=qr` now lands on Portal Access); the attendance QR card — now rendered inside the Portal Access tab, below the credential card — downloads SVG and 512px PNG cards alongside Print and Re-issue.
- **Demo seed.** The demo workspace is session-priced (four groups: 45 000 / 50 000 / 60 000 / 45 000 minor units per session). The stale monthly `fee_rule` rows were wiping the ledger (expected >> received for every student). The financial ledger is append-only **by trigger**, so resetting it uses `TRUNCATE` (row triggers do not fire) for the local-only reset; re-seeding recreates one real session-linked `payment` per eligible mark and retains the voided erroneous entry, the payment revision, and the two reasoned adjustments. `npm run db:seed:demo` was re-run idempotently afterward.
- **Zero-attendance pricing gap closed.** Reports balance and parent portal balance both now pass `extraSessionPricedGroupIds` (groups with `default_price_per_student_minor > 0`) so a session-priced group shows zero expected revenue pre-attendance rather than accruing phantom monthly fees.
- **Verification.** `npm run lint` (ESLint + project rules), `npm run typecheck` (Prisma generate + `tsc --noEmit`), `npm test` (374 unit / 21 UI tests passed), `npm run test:integration` (16 files / 99 tests passed) and `npm run build` all pass after the reseed.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint and the project rules |
| `npm run typecheck` | **Passed** — `prisma generate` + `tsc --noEmit` |
| `npm test` | **Passed** — unit 61 files / 374 tests; UI 1 file / 21 tests |
| `npm run test:integration` | **Passed** — 16 files / 99 tests against the local PostgreSQL. Note: the suite initially failed after the machine restarted because the embedded dev database was down; it was restarted (`npm run db:dev:start`) and the full suite then passed unchanged — no test was edited to obtain the result |
| `npm run build` | **Passed** — production build after fixing a `createPaymentTx` mock shape in `tests/unit/cross-season-attendance.test.ts` (`matches` was missing from the mock return) |
| `npm run db:seed:demo` | **Passed** — initial Nile Academy seed, then TRUNCATE + recreate; re-run succeeds idempotently |
| Demo ledger | **Verified by SQL** — 38 present/late non-cancelled marks; 34 session-linked payments; 4 deliberately unpaid marks (one per demo group) remain unpaid; `payment_verified` misalignment with the ledger: **0**; `fee_rule`: **0** |
| Visual re-review of demo screens | **Not performed** — screenshots not re-captured in this session; the ledger reality is verified, the look is not |

**Not claimed by this section:** a live production deployment, visual review of every demo screen, or camera capture behaviour on real hardware. `F-P2-05` remains `◐` as a result of the absent camera verification in this checkout.

### 5.6 Session attendance fast mode and per-student homework question on 2026-11-10 — F-P2-05 fast scanner, F-P1-08 AC-9

Part two of the session attendance work. No schema change, no new dependency, no fake behaviour.

- **Merged "Start attendance" button.** One tap on a `scheduled` session starts it (existing
  `PATCH /api/sessions/:id` action `start`) and opens the scanner immediately. Sessions already
  `started` open the scanner the same way.
- **Fast scan path.** `src/components/sessions/qr-scanner-panel.tsx` rewritten: the camera stream is
  acquired once and persists across scans (the previous code re-acquired it on every submit); decode
  frames downscaled to at most 480 px at ~15 fps; `BarcodeDetector` (hardware/OS-backed) where the
  browser exposes it, with a `jsQR` fallback on the same downscaled frame; a per-token ~4 s
  suppression window (`RecentTokenCache`, unit-tested) stops the camera re-POSTing a visible code;
  the server keeps the authoritative atomic duplicate rejection (`409 CONFLICT`). Success shows the
  student's name, a checkmark, beep, haptics, and an `aria-live=polite` banner. Manual entry remains
  as fallback.
- **Optimistic UI.** Mark buttons and homework yes/no flip instantly; the attendance POST returns
  ok/conflict only and wrong answers roll back with a toast. No full-roster refetch per tap; refresh
  happens only on structural events.
- **Cross-season highlight.** Students eligible only through a different group are appended on first
  mark and highlighted amber (`data-cross-season="true"`, `ui-attendance-row[data-cross-season]`,
  RTL-safe logical properties).
- **Per-student homework question.** When the session's group has an active homework (the latest by
  `createdAt`), each row shows yes/no chips bound to the latest homework. One tap writes an
  `homework_completion_mark` row (`completed` / `not_completed`) linked to the session, upserted per
  `(homework, student)`. Absent marks render unrecorded, never as a claimed answer. The chips are
  server-gated (`homework:write`) and render hidden without it; when there is no active homework the
  question is hidden.
- **Verification.** `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:integration`,
  `npm run build` all pass.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint + project rules |
| `npm run typecheck` | **Passed** — Prisma generate + `tsc --noEmit` |
| `npm test` | **Passed** — unit 62 files / 379 tests; UI 1 file / 21 tests |
| `npm run test:integration` | **Passed** — 17 files / 103 tests against the local PostgreSQL |
| `npm run build` | **Passed** — production build |
| Visual review of the attendance screen | **Passed** — six screens (ar/en × light/dark, desktop 1440×920; ar/en light, mobile 390×844) captured with headless Chrome via CDP on 2026-11-10 and inspected; RTL `dir=rtl` under `ar`, `dir=ltr` under `en`; no layout, contrast, overflow, or truncation defects found; demo data untouched (the screens show a `scheduled` session, which renders) |
| `F-P2-05` | **Unchanged status `◐`** — no camera/hardware capture test on real hardware; the fast decode path is code-reviewed and unit-tested, not device-verified |

**Maintenance note.** During this work the shared dev database accumulated 20 orphaned test groups
(from three failed test runs), pushing the workspace over the free-plan `maxActiveGroups = 12` limit
and breaking unrelated tests. The orphaned rows were deleted with direct SQL, after confirming they
carried the test timestamps/names; append-only rows (`attendance_mark` + initial `attendance_revision`)
were removed with their parents only as one-time local cleanup. Demo data (workspace `Nile Academy`,
its groups/students/sessions/ledger) was untouched; afterwards the integration suite passes 103/103
and the active-group count is back to 4.

**Visual verification note.** The screenshots were taken against the local production build
(`node scripts/start.mjs`) with `BETTER_AUTH_URL=http://localhost:3000` set in the process
environment (`.env.local` points at an expired trycloudflare quick-tunnel URL, which the origin
guard compares against); `.env.local` itself was not modified. No spec, code, or message changes
resulted from the review, so the gate was not re-run.

**Not claimed by this section:** the `started`-session visual state — the homework yes/no chips and
attendance marks do render for a `scheduled` session (so they are visible in the six screens) but
their checked/pressed state, the optimistic-toast rollback, the cross-season amber highlight, and
the scan-success banner are interactive states that were not visually verified (capturing them would
have required starting the demo session and marking demo rows, neither of which was acceptable); no
camera-capture test on real hardware; no `OQ-05` resolution; no load test of QR decode throughput;
and no deployment.

### 5.7 Online exam attempt expiry, submission atomicity, and grade-safety corrections on 2026-11-10 — `F-P3-01`

Three business-logic corrections in the online-exam module, none of which changes the API contract or erases teacher-entered data.

- **Automatic grade sync never downgrades an existing score.** `syncScoreToLinkedAssessmentTx` now updates the linked `AssessmentScore` only when no score exists, when the caller explicitly allows a downgrade (manual correction), or when the new score is at least the stored score; a teacher note supplied as `undefined` is no longer used to overwrite an existing note.
- **Submission is atomic at the database layer.** `submitStudentOnlineExamAttempt` transitions the attempt with `updateMany` gated on `status = in_progress`; idempotency keys are enforced, only the winning request upserts `online_exam_response` rows, and duplicate audit/grade-sync events are prevented.
- **Expired in-progress attempts are closed, not resumed.** `startStudentOnlineExamAttempt` marks any expired `in_progress` attempts as `expired` (new `online_exam_attempt_status` enum value, migration `20261111000000_expired_online_exam_attempt_status`), and `submitStudentOnlineExamAttempt` rejects expired attempts with `alreadySubmitted`. Expired attempts still count toward `maxAttempts`.
- The readiness gate (`REQUIRED_MIGRATION_NAME`) now expects the newest migration, keeping the machine check and CI honest.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint + project rules |
| `npm run typecheck` | **Passed** — Prisma generate + `tsc --noEmit` |
| `npm test` | **Passed** — unit 63 files / 389 tests; UI 1 file / 21 tests |
| `npm run test:integration` | **Passed** — 17 files / 103 tests against the local PostgreSQL (the tenant-isolation readiness assertion failed before `REQUIRED_MIGRATION_NAME` was updated to the new migration; after updating, the full suite passes) |
| `npm run db:deploy` | **Passed** — migration `20261111000000_expired_online_exam_attempt_status` applied to the local dev database |
| `npm run build` | **Passed** — production build completes after the migration-state update |

**Not claimed by this section:** exam cancellation/extension UI, a student-facing explanation of why an in-progress attempt is rejected after deadline, and any anti-cheat hardening.

### 5.8 Arabic short-answer normalization completed for online exams on 2026-11-10 — `F-P3-01`

`normalizeShortAnswer` (`src/modules/exams/grading.ts`) now applies the same deterministic fold documented in `docs/DATA_MODEL.md` §8 and implemented by the `normalize_arabic` SQL function (used by the derived search-key triggers). No other grading behavior changed; teacher free text remains stored exactly as entered.

- **Case sensitivity** is unaffected: lower-casing still happens only when `caseSensitive` is `false`; for `caseSensitive: true` the Arabic fold still runs (it has no case concept).
- **Letter folds applied:** `أ إ آ ٱ → ا`, `ى → ي`, `ة → ه`, `ؤ → و`, `ئ → ي` (previously only `أإآ → ا` was applied).
- **Digit folds applied:** Arabic-Indic digits `٠-٩` (U+0660–U+0669) and Eastern Arabic-Indic digits `۰-۹` (U+06F0–U+06F9) map to ASCII `0-9` (previously not applied at all).
- Idempotency: the fold is idempotent (`normalizeShortAnswer(normalizeShortAnswer(x)) === normalizeShortAnswer(x)`) and matches the SQL fold for these characters.
- One existing test assertion in `tests/unit/p3-videos-and-exams.test.ts` was updated to expect the new documented `ة → ه` fold (`الاجابة الصحيحة` → `الاجابه الصحيحه`); the documented rule already required it, and no value, score, or accepted-answer data was weakened.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** — ESLint + project rules |
| `npm run typecheck` | **Passed** — Prisma generate + `tsc --noEmit` |
| `npm test` | **Passed** — unit 64 files / 403 tests (14 new normalization regression tests); UI 1 file / 21 tests |
| `npm run build` | **Passed** — production build completes after the short-answer normalization change |

**Not claimed by this section:** changes to paper assessments, search behavior, or any other callers beyond the short-answer normalizer used by online exams; no change to how Latin custom transliterations are transliterated.

### 5.9 Known environmental integration failures — remediated on 2026-11-13 (fixture-isolation change); the original failure record follows on 2026-11-10

**Remediation (2026-11-13).** The dedicated fixture-isolation change the earlier entry called for landed. Integration fixtures no longer create records in the seeded NILE tenant:

- `tests/integration/helpers.ts` gained a disposable fixture workspace — slug `integration-fixtures`, fixed id `00000000-0000-4000-8000-000000000099`, with its own owner and assistant users (`...0099` / `...0098`) and members, `planTier: pilot`, `planStatus: pilot_active`, and the same assistant grant set the seeded NILE assistant holds (students, grades, attendance, homework, files read, messages — deliberately no `portal_access`). Its grants are reconciled to that baseline on every run (grants are mutable configuration, not append-only records).
- `ensureIntegrationFixtures()` runs from `tests/integration/setup.ts` once per test file (`setupFiles`). It upserts the workspace, its settings, and the two members, then **archives every active (`archivedAt IS NULL`) fixture student and group** in the fixture workspace — acting only on that workspace, never deleting a record and never touching NILE/DELTA. The pilot plan-cap counts start from zero for every file, so the fixture workspace is self-sustaining forever; archived fixture history is preserved.
- The six test files that create fixtures were repointed from NILE to the fixture workspace: `search.test.ts`, `students-groups.test.ts`, `academic-records.test.ts`, `portal-credentials.test.ts`, `student-qr-attendance.test.ts`, and `session-attendance-homework.test.ts` (the file whose leaked fixtures caused the original failure). `fixturesScope()` / `fixtureAssistantScope()` replaced `ownerScope()` / `assistantScope()` there; cross-tenant assertions against DELTA are unchanged; tests that exercise NILE assistant permissions (`assistantScope()`, `NILE_ASSISTANT_MEMBER`) keep pointing at NILE and are unaffected.

**Result: `npm run test:integration` — 19/19 files, 123/123 tests pass** (run twice in a row on 2026-11-13). The NILE demo database was not reset, its `planLimitOverrides` were not raised, no rows were deleted to make the suite green, and no test was weakened or skipped. Existing leaked NILE fixture rows from previous runs remain in place (they are append-only history and must not be deleted). Other integration files still deposit best-effort-deletable fixtures in NILE (e.g. `administration-routes.test.ts`, `files.test.ts`, `forms*.test.ts`, `payments-tenant-isolation.test.ts`, `portals-access.test.ts`, `workspace-authorization.test.ts`, `tenant-isolation.test.ts`); they use the direct-insert helper (no plan-cap enforcement) so they do not fail, and repointing them was not part of this fix.

**Original failure record (2026-11-10, kept for history).** The integration suite showed 101 passing / 3 failing out of 104:

| Failing test | Cause |
|---|---|
| `tests/integration/search.test.ts > matches normalized student and group names` | `CONFLICT` / `planGroupLimitReached` on `createGroup` |
| `tests/integration/search.test.ts > includes only the resource types the member may read` | same |
| `tests/integration/students-groups.test.ts > creates records and makes concurrent enrollment idempotent` | same |

Root cause then: the seeded NILE workspace held more than the pilot plan's 12-active-groups limit — 4 seeded demo groups plus **12 leaked test fixtures** (`Roster <uuid>` / `Other <uuid>` pairs created by `tests/integration/session-attendance-homework.test.ts`). That file's best-effort `afterEach` cleanup could not delete groups referenced by append-only attendance-mark revisions, so fixture groups accumulated on every gate run until the limit was reached; once reached, every workflow that creates a group in NILE threw. The enforcement behavior was correct and was not changed. By 2026-11-13 the same contamination had drifted the suite to **98/123 passing** (student cap also exhausted) — see §5.19. Resetting the database or raising NILE's `planLimitOverrides` was declined then and remains declined.

### 5.10 Focused financial regression tests and the session-priced billing rules on 2026-11-11 — `F-P2-04`, `ADR-0025`

Companion to the ADR-0025 work, with two financial source changes approved on 2026-11-11 (this section and §5.11 were corrected on the same date; earlier wording claiming no financial code was changed was incorrect and is superseded). The focused tests in `tests/unit/payments.test.ts` encode the confirmed session-priced billing rules:

- charges exactly the present/late marks passed to it (absent/excused filtering is upstream in the session callers, encoded as a contract test in `tests/unit/payments.test.ts` and verified via existing call sites)
- a single present mark charges exactly the session price; the group is marked session-priced even with no group default price
- direct student-level fee rules continue to accrue; session-priced groups receive no monthly group fee; mixing session charges with a monthly group enrollment yields both
- a group with a monthly rule, no enrollment, and no configured price yields zero expected (zero activity)
- a session's own price works even when the group has no default price — `buildSessionCharges` now marks the group session-priced

**Financial source changes approved on 2026-11-11 (documented truthfully here):**

- `src/modules/payments/session-revenue.ts` — a group is marked session-priced when either the session's own `pricePerStudentMinor` **or** the group's `defaultPricePerStudentMinor` is a positive number. Previously only a positive group default marked the group session-priced, so a session-level price override could not suppress the group's monthly fee.
- `src/modules/payments/calculations.ts` — direct student-level fee rules now always accrue for a student, including one enrolled in a session-priced group; the `hasSessionPricedEnrollment` suppression that silently dropped them was removed. Group-level monthly rules remain filtered to the non-session-priced enrolled group ids (`monthlyGroupIds`), so a session-priced group's monthly fee is still suppressed.

These implement the established session-priced billing rules (`ADR-0025`): direct student fees apply alongside session-priced billing, and a session-level price override makes a group session-priced. They are **not** a resolution of `OQ-20` (whether a direct student-level fee fully replaces, or stacks with, a group-level monthly fee for that month); `OQ-20` remains open with the M2 scope-freeze deadline, and the direct-fee vs group-monthly interaction — including for non-session-priced groups — is unchanged by this work. See `docs/OPEN_QUESTIONS_AND_ASSUMPTIONS.md` §4.3 and the traceability index.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** |
| `npm test` | **Passed** — unit 64 files / 412 tests (4 focused financial regression tests; the earlier 417 total included 5 simulated grading tests that no longer exist); UI 1 file / 21 tests |
| `npm run build` | **Passed** |

**Not claimed by this section:** that `OQ-20` is resolved; replacement or stacking semantics for the direct-fee vs group-monthly interaction; any change to the per-session attendance charging path or to its call sites; any change to mixing session charges with monthly enrollment in another group.

### 5.11 Issue #6 — direct student-level fee rules alongside session-priced group enrollment, fixed on 2026-11-11 — `F-P2-04`, `ADR-0025`

**Original issue:** Student-level fee rules were believed to be dropped whenever a student had a session-priced enrollment. Only group monthly fee rules should be suppressed for session-priced groups; the audit required that direct student-level fee rules must still apply.

**Finding: the audit was correct.** `calculateStudentBalances` previously dropped a student's direct fee rules entirely whenever any enrolled group was session-priced (`hasSessionPricedEnrollment ? [] : …`). An earlier version of this section recorded the belief that the existing logic already handled this — that no fix was needed and no financial logic had changed — that reading was wrong and is superseded by this correction.

**Fix (approved 2026-11-11, `src/modules/payments/calculations.ts`):** direct student-level rules are filtered only by `studentId`; the `hasSessionPricedEnrollment` suppression of direct rules was removed. Group-level monthly rules remain filtered to the non-session-priced enrolled group ids (`monthlyGroupIds`), so group monthly fees for session-priced groups stay suppressed; mixing session charges with a monthly enrollment in another group keeps both.

**Companion fix (approved 2026-11-11, `src/modules/payments/session-revenue.ts`):** `buildSessionCharges` marks a group session-priced when the session's own `pricePerStudentMinor` is a positive number, even if the group's `defaultPricePerStudentMinor` is null or zero. This prevents monthly group fees alongside session-priced billing driven by per-session prices.

**Regression tests (verified to fail pre-fix on 2026-11-11 via stash/re-run):**

- `tests/unit/payments.test.ts > manual payment currency and balances > keeps direct student fee rules alongside session-priced group enrollment` — direct fee (5,000 × 3 months = 15,000) + session charge (6,000) = expected balance **21,000**; group monthly fee suppressed.
- `respects session price even when group default price is not configured` — `buildSessionCharges` returns the session's own price and marks the group session-priced with no group default price.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** |
| `npm test` | **Passed** — unit 64 files / 412 tests (including the regression tests above); UI 1 file / 21 tests |
| `npm run build` | **Passed** |

**OQ-20 remains open.** Whether the direct fee rule fully replaces, or stacks with, a group-level monthly fee for that month is an open product decision, not a resolved business rule. The changes above implement only the confirmed session-priced billing behaviour — direct fees accrue alongside session-priced billing, and group monthly fees are suppressed for session-priced groups. They do not decide the direct-fee vs group-monthly interaction, including for non-session-priced groups; that is exactly `OQ-20`'s question. See `docs/OPEN_QUESTIONS_AND_ASSUMPTIONS.md` §4.3; deadline is M2 scope freeze (`F-P2-04`).

**Not claimed by this section:** that `OQ-20` is closed; stacking or per-rule precedence support; that the direct-fee vs group-monthly interaction is a decided rule.

### 5.12 Issue #7 — follow-up resolution audit history, fixed on 2026-11-11 — `F-P2-06`, `DM-4`, `D-10`

**Original issue:** re-resolving an already-resolved follow-up overwrote the recorded outcome while the audit trail stayed indistinguishable from the original resolution: `student_follow_up.resolved` was audited identically every time and the diff held only the new outcome. Two things were lost — the fact that a resolution was a correction, and the previously recorded outcome.

**Fix (minimal, no schema/route/component changes):** in `src/modules/followups/service.ts` `resolveFollowUp`:

- `existing.status === "resolved"` with the **same** outcome returns `existing` unchanged — idempotent retry, writes nothing.
- First resolution (`existing.status === "open"`) audits `student_follow_up.resolved` with `diff: { outcome }` and appends `student_follow_up_event` `action: "resolved"` — unchanged behaviour.
- Different-outcome re-resolution (a correction) audits `student_follow_up.outcome_corrected` with `diff: { previousOutcome, outcome }` and appends `student_follow_up_event` `action: "outcome_corrected"`. The previous outcome is read from the pre-update row before the update in the same scoped transaction.
- Message catalogue (`messages/en.json` / `messages/ar.json`) gained `Academics.followups.historyActions.outcome_corrected` so the existing history list can render the correction entry. **No page, component, route, or schema change.**

**Regression test:** `tests/integration/academic-records.test.ts > "audits the first resolution, stays idempotent on identical retry, and audits outcome corrections"` — first resolution audits `resolved` with `{ outcome: "contacted" }`; identical retry writes nothing; different-outcome re-resolution audits `outcome_corrected` with `{ previousOutcome: "contacted", outcome: "no_action" }`; the task event sequence reads `created → resolved → outcome_corrected`; a final identical retry leaves the event count unchanged.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** (tsc exit 0) |
| `npm test` | **Passed** — unit 64 files / 407 tests; UI 1 file / 21 tests (no unit tests changed; the new regression test is integration-level, matching house style for DB-backed correction audits) |
| `npm run build` | **Passed** (exit 0) |
| `npx vitest run --config vitest.integration.config.ts tests/integration/academic-records.test.ts` | **Passed** — 3/3 tests |

**Not claimed by this section:** whether a re-resolution with a different outcome should be *allowed at all* (current permissive behaviour is retained; tightening it requires a product decision); any reopening flow (not added); any change to the parent-portal treatment of follow-ups (none planned).

### 5.13 Issue #8 — worker drain merge mislabels job type on 2026-11-11 — `ADR-0008`, `ADR-0024`

**Original issue:** `merge()` in `src/worker/drain.ts` folded two reports and always returned `{ job: "message_outbox" }`, regardless of which job's counts were being merged — so a `report_export` total would ship mislabelled as outbox work and any observability built on `DrainReport.job` would see the wrong type. The reported counts were real; only the tag was invented.

**Fix (minimal, one function, no behavior to draining):**

- Removed the hardcoded `job: "message_outbox"` literal.
- Returned `count.job` so the merged report carries the shared job.
- Refused to merge reports of different jobs (`count.job !== other.job`), throwing `cannot merge drain reports for different jobs: <a> vs <b>` instead of silently summing them into one bucket. This turns a latent lie into an explicit programming error.
- Exported `merge` for unit testing only; `drainMessageOutboxes` is still its sole production caller and its output (`job: "message_outbox"`) is unchanged, so multi-workspace outbox behaviour is untouched. No schema, route, page, database, or migration changes.

**Regression test:** `tests/unit/worker-drain.test.ts > "merge"` — three cases: (1) merging two `report_export` reports yields a `report_export` report with summed counts; (2) merging two `message_outbox` reports yields a `message_outbox` report; (3) mixing types throws with the exact invariant message. Existing outbox multi-workspace tests keep passing unchanged (requirement 5) as the unchanged behaviour check.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** (tsc exit 0) |
| `npm test` | **Passed** — unit 64 files / 410 tests (3 new; the existing outbox suite plus runner unaffected) |
| `npm run build` | **Passed** (exit 0) |

**Not claimed by this section:** any observable drain visibility change to logs/metrics for report exports beyond corrected labeling; refactoring of `runner.ts`; changes to the worker entrypoint or startup gate.

### 5.14 Issue #9 — exam manual grading wipes an existing teacher note on the linked AssessmentScore, fixed on 2026-11-11 — `F-P3-01`

**Original issue:** "Exam auto-sync note `input.note ?? null` wipes existing teacher notes if note is undefined."

**Root cause (narrower than the report's phrasing after Issue #1):** `syncScoreToLinkedAssessmentTx` was already fixed to honour `undefined` as "leave the note alone" (Issue #1). The manual-grading caller `gradeOnlineExamAttempt` still pre-converted `undefined` to `null` (`note: input.gradingNote ?? null`), so the `!== undefined` guard inside the sync function could not tell "teacher omitted the note" apart from "teacher explicitly cleared it" — every grading action without `gradingNote` (including `exam.grade_corrected` entries) silently overwrote the linked `AssessmentScore`'s teacher note with `null`.

**Fix (one line, `src/modules/exams/service.ts`):** `note: input.gradingNote`. The pass-through now matches the function contract exactly:

- `undefined` (note omitted, e.g. a plain grading or a correction without a note) → the existing linked note is preserved.
- a `string` → the linked note is updated.
- explicit `null` → the linked note is cleared.

`syncScoreToLinkedAssessmentTx` is unchanged; the submit-path sync call is unchanged (passes no note and `allowDowngrade: false`); `setAssessmentResult` is unchanged (it is the explicit manual-scoring tool, where `input.note ?? null` is intentional); no schema, route, UI, or migration changes.

**Test harness:** the in-memory `assessmentScore` mock in `tests/unit/p3-videos-and-exams.test.ts` now persists and returns `note` (create stores `note ?? null`; update writes `score` / `status` / `note` only when supplied), so note preservation is observable to the suite.

**Regression test:** `tests/unit/p3-videos-and-exams.test.ts > "grading sync preserves an existing teacher note unless gradingNote is explicitly provided"` — a pre-existing linked `AssessmentScore` seeded with a teacher note survives: (1) first grading **without** `gradingNote` (score syncs 6 → 8, note preserved); (2) grading correction **with** `gradingNote` (note replaced); (3) grading correction **without** `gradingNote` (score syncs 9 → 10, updated note preserved).

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** (prisma generate + tsc exit 0) |
| `npm test` | **Passed** — unit 64 files / 411 tests (+1 regression test); UI 1 file / 21 tests |
| `npm run build` | **Passed** (exit 0) |

**Not claimed by this section:** that the exams grading flow is barred from ever writing the linked note — explicit `null` deliberately clears it; any change to `setAssessmentResult` (manual scoring tool) semantics; any new UI surface for `gradingNote`; any change to the integration-suite environmental failures recorded in §5.9.

### 5.15 Issue #10 — dashboard attendance streak ignores the selected period and is not session-chronological, fixed on 2026-11-11 — `F-P1-01`, `F-P1-06`

**Original issue:** "Dashboard attendance streak uses all history, not the selected dashboard period; also marks not chronologically sorted."

**Root cause:** `getDashboardData` grouped `raw.attendanceMarks` per student in the order returned by the repository — `recordedAt desc` — with no `[start, end]` filter. The consecutive-absence walk then counted the trailing run of absent marks in *recording order*, so (a) absences outside the selected window (`today` / `this_week` / `this_month` / `all`) inflated the streak and the `at_risk` / `inactive` classification, and (b) a student whose marks were entered out of session order (late-entered backfills, corrections appended after newer sessions) saw a streak computed against the wrong "trailing" marks.

**Fix (`src/modules/dashboard/service.ts` only):**

- Before grouping, marks are filtered to `mark.session.startsAt ∈ [start, end]` exactly as the attendance-rate KPI is scoped.
- The filtered marks are sorted by `session.startsAt` **descending** before the per-student map is built, so the trailing run is the current streak anchored on the most recent session.
- The existing skip-cancelled-sessions rule and the `atRiskAfter` / `inactiveAfter` thresholds are unchanged; `calculateFollowUpFlags` and the rest of the dashboard are unchanged; no schema, repository, route, or UI changes.

**Regression test:** `tests/unit/dashboard-streak.test.ts` — mocked repository, real `getDashboardData` calculation. Six cases: (1) absences outside `this_month` do not affect the streak; (2) `all` period still considers historical attendance; (3) late-entered marks evaluate by session date, not `recordedAt` (fails pre-fix); (4) cancelled sessions are skipped; (5) a present mark breaks the streak; (6) no in-period attendance yields a streak of zero. Cases (1) and (3) were verified to fail against the pre-fix implementation via a stash/re-run.

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** (prisma generate + tsc exit 0) |
| `npm test` | **Passed** — unit 65 files / 417 tests (+6 new); UI 1 file / 21 tests |
| `npm run build` | **Passed** (exit 0) |

**Not claimed by this section:** any change to the attendance-rate KPI, payments, grades, homework, or attention-center follow-up rules (they were already period-scoped or intentionally full-history); any change to what teachers can record or to historical attendance data; any change to the student-profile derivation (`students/repository.ts` already orders by session startsAt desc); period-renaming or threshold business rules.

---

### 5.16 Public bilingual landing page on 2026-11-11 - user-requested (release-plan conflict recorded)

> `ADR-0042` later made `/{locale}/status` private. The landing remains public; `/healthz` and
> `/readyz` remain public infrastructure probes.

- `/ar` and `/en` now render a public marketing landing page (Arabic-first, RTL; English second,
  LTR; light and dark) built from the existing token layer (`src/styles/tokens.css`, ADR-0023) and
  logical CSS only (`src/styles/landing.css`). The readiness/status page moved to
  `/{locale}/status` and no longer redirects to sign-in/app when the system is ready; `/healthz` and
  `/readyz` are unchanged.
- Scope decisions locked by the user:
  - `/{locale}` hosts the landing page; the readiness page moves to `/status`.
  - CTAs are "Try Now!" (Arabic: "جرّب دلوقتي!") + "Sign in" (signed-in visitors see "Open app"). This reverses
    `RELEASE_PLAN.md` § 3.4 (M1 had no self-signup) and § 3.5 (no public marketing). Both sections
    carry the recorded override.
  - The hero uses a **real screenshot** of the seeded demo workspace inside the Stitch-style frame;
    `public/landing/workspace-ar.png` and `workspace-en.png` are the captured artifacts (see the
    2026-11-12 verification below).
  - Indexable landing with localized metadata, `hreflang`, `robots.txt`, and `sitemap.xml` (only
    the two landing pages). The locale layout's `noindex` default is overridden only by the landing.
  - Arabic and English copy are single-language per route (no inline duplicates); Latin "Kashkol"
    wordmark kept.
  - "Start free / no credit card" claims were **rejected**; the CTA is "Try Now!" / "جرّب دلوقتي!".
  - No fabricated statistics, testimonials, logos, or pricing anywhere; the eight problem→solution
    pairs each map to a real, merged module (students, groups, session conflict detection,
    attendance/QR, homework, assessments, student follow-up, staff roles).
- **Open items recorded, not hidden:**
  - No public privacy notice or terms of service exist yet. Legal review (`F-P0-08` AC-7) is
    required before promoting the site; the landing collects no data and runs no analytics.
  - § 3.4 / § 3.5 override must be confirmed by the product owner before the M1 cohort launch.
  - The landing is `force-dynamic` because the header reads the session to choose between
    "Sign in" and "Open app"; that is why it is not a static route.
  - Screenshots must be re-captured whenever the sessions UI changes.
  - A stale `manifest.webmanifest` vs `public/manifest.json` mismatch (both exist; the layout points
    at `/manifest.webmanifest`) is noted and intentionally left out of scope.
- Verification on 2026-11-11 (after the first build):
  - `npm run lint`, `npm run typecheck`, `npm test` (445 passed), `npm run build` (67 pages;
    `/[locale]` dynamic, `robots.txt` and `sitemap.xml` static) — all pass.
  - `/ar`, `/en`, `/ar/status`, `/en/status`, `robots.txt`, `sitemap.xml` all served HTTP 200 from
    the production standalone build; the served `<head>` contains `canonical`, `hrefLang` alternates
    (`ar`, `en`, `x-default`), and the `noindex` default is overridden only on the landing page.

- Verification on 2026-11-12 (isolated integration database and real screenshots):
  - `npm run test:integration`: **123 of 123 pass** on a fresh, isolated `kashkol_integration`
    database on the embedded cluster (localhost:5433). The `kashkol_dev` demo workspace was left
    untouched, as were the plan limits. The earlier "dev-database contamination" diagnosis recorded
    above was wrong: the same 3 failures reproduced on a pristine database until the missing grant
    (below) was applied; after a full reset the suite passes 123/123. Note that each run leaks
    ~5–6 NILE groups (pilot plan cap is 12), so the suite degrades across re-runs on a reused
    database — the reset procedure is: drop and recreate `kashkol_integration`,
    `prisma migrate deploy`, re-apply the grant, `tsx scripts/seed.ts`, then run the suite.
  - **Pre-existing defect found:** `prisma/migrations/20261108000004_homework_completion_marks/migration.sql`
    creates `homework_completion_mark` with no `GRANT` to the app role (21 other migrations do
    grant). CI works around this only via `ALTER DEFAULT PRIVILEGES`. A forward-only migration
    adding the missing grant is the right fix — **not applied**, awaiting approval.
  - **`.github/workflows/ci.yml` cannot pass as written:** with a fresh database, CI-style default
    privileges and no seed step, 88 of 123 tests fail. The workflow never runs `npm run db:seed`
    before `npm run test:integration`. Proposal (not applied): add a seed step to `ci.yml` and
    commit the missing-grant migration.
  - **Landing screenshots disabled pending M1 recapture:** the previous `public/landing/workspace-ar.png`
    and `workspace-en.png` captures showed M2 UI (record payment, follow-up, guardian messaging) and
    are not truthful for the current M1 landing. `HAS_DEMO_SCREENSHOT` is now `false`, so the hero
    renders the structural illustration until M1-only screenshots are recaptured and verified.
  - **2026-11-25 challenges section refresh (uncommitted in this checkout):** the landing replaced the
    old 5-card benefits block with a 10-item challenges/solutions showcase (`Landing.challenges`)
    using the user-provided Arabic problem/solution/showcase copy, with English parity. The section
    uses in-code feature previews (CSS/SVG mock UI panels) for each capability rather than captured
    product screenshots; stale workspace screenshots remain disabled. Claims stay scoped to real
    Kashkol capabilities and do not present unavailable/fake flows as shipped. Full lint/typecheck/
    test/build gates still need to be run for this change.
  - **2026-11-26 trust section redesign (user-requested):** the `Landing.proof` band moved from an
    inverted dark panel to a soft green-gray token surface with a dominant headline and three equal
    cards. Each card carries a CSS-built product preview — records overview, an Arabic/English
    RTL/LTR switcher, and teacher/assistant permissions — with labels only, never invented student
    data or fabricated statistics. Both catalogues carry the new copy and all preview labels; the
    old inverted-band cascade assertion was replaced with soft-surface, subtle-hover, and
    reduced-motion assertions. Verified in Chrome at 1440/1024/820/640/390/320px in both locales
    and themes: three columns on desktop, side-by-side cards on tablet, stacked cards on mobile,
    equal 200px illustrations, no in-section overflow, and AA-or-better text contrast. The 320px
    page-level overflow comes from the pre-existing header/ticker, outside this section. All gates
    pass: lint, typecheck, 572 unit + 34 UI tests, 167 integration tests, and the production build.
  - **Migration `20261113000001_homework_completion_mark_grants` (approved 2026-11-11).** A
    forward-only migration grants the application role `SELECT, INSERT, UPDATE, DELETE` on
    `homework_completion_mark`; no historical migration was modified. Verified against a fresh,
    isolated `kashkol_integration` database: `prisma migrate deploy` applies it, the
    `kashkol_app` role holds the four privileges, and the suite passes 123/123 with no manual
    grant whatsoever. `REQUIRED_MIGRATION_NAME` in `src/lib/db/migration-state.ts` was bumped
    in the same change as the file's own doc comment requires â€” that constant lives in a file
    shared with the portal/QR changeset, and the edit is the one-line bump only.
  - **`ci.yml` integration path fixed (approved 2026-11-11).** The integration job now runs against
    a freshly provisioned, isolated `kashkol_test` database created by the CI postgres service and
    discarded when the job ends, and `npm run db:seed` runs between migrations and integration
    tests (deterministic fixtures: two synthetic workspaces, three synthetic users). It never
    connects to production and never seeds or modifies the NILE development workspace. Emulated the
    complete workflow locally on a fresh disposable database (fresh DB â†’ roles/default privileges â†’
    `db:deploy` â†’ `db:seed` â†’ `test:integration`): all steps pass, 123/123, and the YAML parses
    to the expected job structure. The GitHub-hosted run itself has not been executed; the earlier
    "88/123 fail without a seed" finding is what this fix addresses.
  - **robots.txt and sitemap.xml are now dynamic (approved 2026-11-11).** Both routes export
    `dynamic = "force-dynamic"`, so the origin comes from the runtime `BETTER_AUTH_URL`, not from
    whatever was present at build time. Verified with a deliberately mismatched setup: built with
    `BETTER_AUTH_URL=https://build-time-check.example.com`, served with
    `https://runtime-check.example.com` â€” robots `Host`/`Sitemap` and sitemap `loc`/alternates
    and the page canonical/`hrefLang` alternates all emit the **runtime** origin, with zero
    `localhost` or `trycloudflare` mentions anywhere in the responses. Trade-off: both routes
    render per request (trivial string building, no I/O) and sitemap `lastModified` is now request
    time, not build time. Build output confirms `/robots.txt` and `/sitemap.xml` as `Æ’` (dynamic).
  - **Screenshots kept as-is (decision 2026-11-11).** The Arabic and English captures remain; NILE
    demo data was not deleted, reset, or reseeded. Their content is the current smoke-test data and
    their visual quality still requires final human review before public launch.

### 5.17 Student portal credentials and attendance-only QR on 2026-11-12 — `F-P2-03`, `F-P2-05`, `F18`, `ADR-0026`, `ADR-0027`

**Original gaps.** The student sign-in page carried a QR **prefill** token (`/portal?t=<token>`,
`ADR-0026` item 8) — a second printed artifact for the student's portal and a confusing mix with
the attendance QR. The attendance QR hash was created lazily on first view rather than at student
creation. The Portal Access tab mixed the QR sign-in button into the credential actions without a
clearly separated attendance-QR operation group.

**Decisions and changes.**

- `ADR-0027` (Accepted 2026-11-12) supersedes the QR-access portion of `ADR-0026` (item 8) and
  assumption `A-20` (superseded by `A-21`). The `/{locale}/portal?t=<token>` prefill flow is
  removed end-to-end: the API route was deleted, the sign-in page/form no longer read `?t=`, the
  `portal_login.qr_token_hash` / `qr_token_expires_at` columns were dropped by migration
  `20261113000000_drop_portal_login_qr`, and the `qrPrefilledNotice` / `qrAction` /
  `qrInstructions` / `qrValidFor` / `qrHideAction` message keys are gone from both catalogues.
- The student QR is now **attendance identification only**: signed opaque token
  `kqr_v1.<studentId>.<nonce>.<signature>` (HMAC-SHA256), stored hashed as
  `student.qr_token_hash`, generated atomically with the student row inside the student-creation
  transaction (`createStudentQrForTx`, audit `student.qr_generated`). It never authenticates,
  resets, or enables anything; scanning runs the same `attendance:write` authorization as manual
  marking (assistant without the grant gets `403`), is rate-limited at the scan route
  (`attendance:scan:<ip>`, 10/minute), and rejects duplicates (`CONFLICT`) and foreign-workspace
  students (`FORBIDDEN`).
- **Credentials** (`ADR-0026` stands otherwise): permanent `KSH-XXXX-XXXX` password, phone as
  username, one-time reveal at creation/regeneration, no activation/OTP/self-set, regenerate only
  on explicit teacher action; the same phone may exist across workspaces independently and
  resolves by password at sign-in; a disabled login rejects sign-in with the generic error.
- **UI.** The QR tab was merged into the student profile **Portal Access** section as its own
  sub-section (heading, download/print/re-issue/revoke), kept as a fully separate operation from
  the credential card (username, regenerate, enable/disable). `?tab=qr` deep links land on Portal
  Access. Credential and QR management use separate handlers, separate API routes
  (`/api/students/[studentId]/portal-access/credential/*` vs `/api/students/[studentId]/qr`),
  and separate audit events.
- Test matrix extended: permanent password across repeated sign-ins (integration), auto-generated
  QR on creation (integration), QR cannot authenticate (integration), QR re-issue invalidates the
  previous token (integration), QR revocation rejects scans (integration), cross-workspace QR scan
  rejected (integration), duplicate scan safe (integration), assistant without
  `attendance:write` cannot scan (integration), student cannot read another student's portal
  record (integration). Unit coverage for the token format/signature/rotation unchanged.
- Docs updated: `DATA_MODEL.md` (portal_login QR columns removed; migration row added; count
  updated to thirty-three), `SECURITY_AND_PRIVACY.md` (§3.5 rewritten; attendance-QR paragraph),
  `OPEN_QUESTIONS_AND_ASSUMPTIONS.md` (`A-20` superseded by `A-21`, `OQ-22` added; counts 21/22),
  `decisions/README.md` (0026 marked partially superseded; 0027 indexed and traced),
  `STATUS.md` (this section).

**Result of the full gate (2026-11-12).**

| Check | Result |
|---|---|
| `npm run lint` | **Passed** |
| `npm run typecheck` | **Passed** |
| `npm test` | **Passed** — unit 66 files / 445 tests; UI 1 file / 21 tests |
| `npm run test:integration` | **3 pre-existing environmental failures** (`search.test.ts` ×2, `students-groups.test.ts` ×1 — `assertWorkspaceWriteAllowedTx` plan-limit conflicts, see §5.9); **all other 17 files passed, including the new `student-qr-attendance.test.ts` (9 tests) and the updated `portal-credentials.test.ts` (10 tests)** |
| `npm run build` | **Passed** (exit 0) |

**Not claimed by this section:** camera capture on real hardware; QR decode throughput load
testing; the `attendanceQrCopyFor` strings live outside the message catalogue (matching the
pre-existing `StudentAttendanceQr` component contract — both locales are present); `OQ-05`
remains open (the implemented flow is (b)-style staff scanning, recorded as `OQ-22` default (b)).

**Local production-build smoke (2026-11-12, same day).** Driven over HTTP against the standalone
production build (`npm run build` → `npm run start`) and the local embedded dev database, for the
DELTA Seeded workspace (`demo.owner2@kashkol.local`). The NILE workspace is at its manual-pilot
group cap (`assertWorkspaceWriteAllowedTx` → `errors.planGroupLimitReached`, the environmental
cause of the three §5.9 integration failures), so the smoke ran against DELTA, which was empty:

| Step | Result |
|---|---|
| owner sign-in (`POST /api/auth/sign-in/email`) | passed |
| group → student → classmate creation (credential one-time reveal, `portal_access` gated; QR auto-created in the student transaction) | passed |
| one-off session create → start | passed |
| `GET /api/students/[id]/qr` → scan (`POST /api/sessions/[sessionId]/attendance/scan`) | `mark=present source=qr` |
| duplicate scan | `409 CONFLICT` |
| roster shows the QR-sourced mark | passed |
| student portal sign-in (phone + permanent password) → portal overview | passed; contains own record |
| classmate record access | `403`, no name leak |
| wrong password | `401` (generic, logged as `auth.portal_sign_in_failed`) |

**15/15 smoke steps passed.** This exercised the scan endpoint and token round-trip end to end; it
did **not** and cannot exercise the camera decoder in `qr-scanner-panel.tsx` — verifying a printed
QR on physical hardware remains open. The DELTA smoke data (one group, two students, one session,
one attendance row) was left in the dev database; NILE was not touched.

**Security review outcome (2026-11-12, same change).** One finding, fixed in `633727a`: QR
signature and hash comparisons used plain string equality; they now use
`crypto.timingSafeEqual` via a `safeEqual` helper (`src/modules/attendance/student-qr.ts`).
Reviewed and judged sound: CSRNG-backed password/token generation, 40-bit password alphabet with
per-phone lockout (5 failures / 15 min, hashed identifiers), session invalidation inside the
regeneration transaction, `attendance:write` + IP rate limit on the scan route, CSRF origin checks
on mutations, service-identical audit events for credential and QR operations.

### 5.X QR attendance Phase 1, Phase 2 & Phase 3 (Verification) — 2026-11-16 — `F-P2-05`

Seven correctness gaps found during code review were fixed across Phase 1 and Phase 2, and verified with dedicated test coverage in Phase 3:

| # | Bug | Fix |
|---|---|---|
| 1 | **Revocation did not stick** — `getOrGenerateStudentQrToken` auto-created a new token whenever `qrTokenHash` was null, silently undoing any revoke on the next page load | Introduced `getStudentQrToken` (read-only, returns `{status:"active"\|"disabled"}`). The GET `/api/students/[id]/qr` route now calls it; `status:"disabled"` is returned to the client and the UI shows the "No QR / Create QR" state correctly. The deprecated `getOrGenerateStudentQrToken` is kept for integration-test call sites only. |
| 2 | **Late flag hardcoded to `false`** — `QrScannerPanel` always sent `markLate:false`, making AC-6 impossible | Added a "Mark as late" checkbox to the scanner UI; the state is included in every scan POST. `scanStudentQrSchema` and `scanStudentQrCode` accept and record `deviceId`. Both locales ship the new string (`markLateLabel`). |
| 3 | **RATE_LIMITED surfaced as "Invalid QR"** — scanner error handler had no branch for `RATE_LIMITED` | Added explicit branch mapping `RATE_LIMITED → scanRateLimited` message. Also raised the rate limit from **10/min to 60/min** per IP, accommodating a full class of 30 students with retries. |
| 4 | **Concurrent duplicate scan → 500** — a Prisma `P2002` unique-constraint violation escaped as `INTERNAL` | `scanStudentQrCode` catches `isUniqueViolation(error)` (Prisma P2002), audits `attendance.qr_rejected` with `{ reason: "duplicate_scan_race" }`, and maps to `409 CONFLICT` with `attendance.errors.alreadyScanned` key. |
| 5 | **Cancelled-session rejection not audited** (AC-9) | The cancelled-session branch now writes `attendance.qr_rejected` with `reason:"session_cancelled"` before throwing. |
| 6 | **Not-enrolled rejections not audited** (AC-8/AC-9) — two branches (no active enrollment anywhere; not on attendee roster) threw without logging | Both branches now write `attendance.qr_rejected` with specific reasons before throwing. |
| 7 | **Signed-out student lost check-in token (Phase 2)** — scanning session QR while unauthenticated dropped `?checkin=` during redirect to `/portal`, and sign-in action redirected without it | `/portal/student` unauthorized redirect now carries `?checkin=` forward to `/portal`. `/portal` accepts and passes `checkin` into `PortalSignInForm` as a hidden field (and forward-redirects already-signed-in students with it). `studentPortalSignInAction` validates the token format (`^[a-zA-Z0-9_.-]{1,128}$`) and redirects to `/${locale}/portal/student?checkin=...`, allowing the self-check-in on the student overview client to execute seamlessly. |

**Phase 3 Test Coverage Added:**
- `tests/unit/student-qr-identity.test.ts`: Expanded to 14 tests verifying `getStudentQrToken` returns `{ status: "disabled" }` on revoked/null hashes without regenerating, `revokeStudentQrToken` sets hash to null, and `rotateStudentQrToken` creates a fresh active token.
- `tests/unit/student-qr-scan.test.ts`: 7 new unit tests verifying audit rejections (`session_cancelled`, `invalid_or_revoked_student_qr`, `student_not_enrolled`, `student_not_on_attendee_roster`, `duplicate_scan`), concurrent duplicate scan race condition (Prisma P2002 mapped to 409 CONFLICT with `duplicate_scan_race` audit), and late toggle with `deviceId` persistence.
- `tests/integration/student-qr-attendance.test.ts`: Added integration tests verifying durable revocation persistence across multiple reads, concurrent duplicate scan resolution (`Promise.allSettled` resulting in 1 fulfilled present mark and 1 rejected 409 conflict, with exactly 1 DB record), and cancelled session rejection audit trail.

**Gate result (2026-11-16).**

| Check | Result |
|---|---|
| `npm run lint` | **Passed** (eslint + project rules) |
| `npm run typecheck` | **Passed** |
| `npm test` | **Passed** — 69 unit files / 459 tests; 2 UI files / 25 tests |
| `npm run build` | **Passed** (exit 0, 65 static pages, all routes compiled) |

**Still not claimed:** camera capture on real hardware; integration-test suite requires embedded PostgreSQL.

---

**Staging deploy is not done.** Railway access was subsequently restored through the CLI-backed MCP
and a production deploy was repaired and verified below, but no staging deploy has been run and
`.github/workflows/ci.yml` remains test-and-build only with no deploy job. Item `0.20` in the plan
below stays `◐`; a deploy must not be marked done until a health check passes on a real staging URL.

### 5.18 Theme-switch hydration loop on the public landing page, fixed on 2026-11-13 — `F-P0-04`

**Symptom.** While testing over a Cloudflare tunnel, the landing page (`/{locale}`) reloaded itself
roughly every 2.5 seconds in development, alternating between the dark and the light theme. Signed-in
surfaces were unaffected.

**Root cause.** `ThemeSwitch` initialised its state by reading `document.documentElement` during the
first client render (`initialThemeFromDocument`). The server cannot see localStorage or the resolved
OS preference, so for an anonymous visitor it rendered `aria-label="Theme: System"`, while the client
resolved the pre-paint script's `data-theme="dark"` and rendered `aria-label="Theme: Dark"`. React 19
treats that mismatch as fatal: it discards the hydrated tree, and Next.js Fast Refresh reloads the
document — the observed loop. Only the landing page passed `initialTheme={null}` (no session, no
theme cookie), which is why `/ar` and `/en` showed it and `/app` did not.

**Fix.** The switch no longer reads the document during render. `useSyncExternalStore` renders the
server-known preference as the hydration snapshot (`initialThemePreference`, pure) and the
browser-visible value afterwards (`initialThemeFromDocument`, through `subscribeThemeChanges`), so
the first client render always equals the server markup. A session-local `choice` keeps the user's
own selection responsive. No lint rule was disabled: `react-hooks/set-state-in-effect` is satisfied
by construction.

**Verification (headless Chrome over CDP, 20 s window, `--disable-extensions`).**

| Case | Documents loaded | Fatal hydration errors | Final state |
|---|---|---|---|
| `/en`, OS dark, no cookie | 1 | 0 | `data-theme="dark"`, "Theme: Dark" |
| `/en`, OS light, cookie `dark` | 1 | 0 | `data-theme="dark"`, "Theme: Dark" |
| `/ar`, OS light, cookie `light` | 1 | 0 | `data-theme="light"`, "المظهر: فاتح" |
| `/en`, OS dark, extensions enabled | 1 | 0 | `data-theme="dark"`, "Theme: Dark" |

Before the fix the same probe recorded 8–9 documents and 7–8 fatal hydration errors per 20 s. A
regression test (`tests/unit/theme.test.ts`) asserts that a preference only the browser can see never
reaches the hydrating render.

**Not claimed by this section.** A browser extension (Grammarly) still injects
`data-new-gr-c-s-check-loaded` / `data-gr-ext-installed` into `<body>` before hydration. React logs a
**non-fatal** attribute-mismatch warning for it and leaves the attributes in place; an A/B probe
showed `suppressHydrationWarning` on `<body>` changed neither the warning count nor the loop, so no
defensive change was made. The warning is caused by the extension, not by the application.

### 5.19 Session-scoped finance on 2026-11-13 - `ADR-0028`

> **Superseded on 2026-11-25 by `ADR-0041`.** Expected revenue, refunds, adjustments, group default
> prices, and money alerts are no longer product capability. This section records the historical
> state only; the current rules are in §5.24 and `ADR-0041`.

The manual ledger is no longer per-student. Teachers see, per session, the amount the session
should produce (price × present/late marks) and the amount they actually recorded (session-linked,
non-voided receipts). There is no outstanding, balance, credit, or per-student money figure
anywhere in the product, and the parent/student portals carry no payment data at all.

**What changed**

- Money is computed from session receipts only: `expected = price_per_student_minor (or the
  group's default) × count(mark in present, late)` for non-cancelled sessions; `collected` is
  the sum of non-voided, session-linked receipts. The ledger header nets refunds
  (`collected = gross − Σ refund adjustments`); per-session summaries show gross.
  Adjustments remain append-only and signed, linked to receipts.
- `balances` report replaced by `sessionRevenue` end-to-end (service, repository, schemas,
  exports with `expectedEgp` / `collectedEgp` headers in both locales, `reports-client`).
- Per-student fee rules removed for new rules (group-only); `attendance_mark.payment_verified`
  dropped by migration `20261113000002_session_scoped_finance`; `payment.student_id` and
  `payment_adjustment.student_id` nullable with `payment_session_required_check`
  (`student_id IS NOT NULL OR session_id IS NOT NULL`); partial index
  `payment(workspace_id, session_id) WHERE session_id IS NOT NULL` (non-unique by design).
- Student-profile Payments tab removed; student profile exposes no money surface.
- Parent/student portal payloads contain **no `payments` key at all** (previously a `null`
  placeholder); `portals-access` integration test asserts `not.toHaveProperty("payments")`.
- Export column `balanceImpactEgp` display renamed to `Adjustment impact (EGP)` /
  `أثر التعديل (جنيه)`; the dead `Payments.balanceImpactEgp` message key was removed from both
  catalogues (en/ar key parity re-verified: 1987 = 1987, no diff).

**Schema/DB drift found and fixed.** The migration had dropped `attendance_mark.payment_verified`
but `prisma/schema.prisma` still declared it — every `attendance_mark` read would have failed at
runtime. The field was removed and the client regenerated; zero code references remain.

**Verification (NILE demo workspace, local)**

- Sign-in `200`; `GET /api/payments` `200`: 89 sessions, 11 receipts (+1 legacy voided,
  session-linked); totals gross 1,435,000 / refunded 10,000 / collected 1,425,000 minor =
  14,250 EGP.
- `GET /api/sessions/{id}/revenue`: the deliberately unreceipted latest completed session returns
  `expected 90000 (2 present × 45,000), collected 0`; a receipted session returns
  `expected/collected 100000`.
- Direct DB (`withScope`): all 11 active receipts equal attended × price for their session; none
  is student-linked.
- `/en/app/payments` and `/ar/app/payments` return `200` and render only the new tiles and
  session-revenue table. Forbidden-label scan on the fetched HTML — EN: `Outstanding` 0,
  `Balance` 0, `Credit` 1 (Assessments catalogue `extraCreditAllowance`, unrelated), `Expected`
  9, `Collected` 10; AR: `المستحق` 0, `الرصيد` 0, `المتوقع` 8, `المحصّل` 9.
- Demo re-seed (`db:seed`, `db:seed:demo`) run after the change; demo receipts seeded one per
  qualifying session, the latest completed session per group intentionally left unreceipted.

**Gate**

- `lint` ✓, `typecheck` ✓ (exit 0), unit `423/423` + UI `21/21` ✓, `build` ✓ (exit 0).
- Integration: **19/19 files pass (123/123 tests)** — remediated on 2026-11-13 by the
  dedicated fixture-isolation change documented in §5.9. The suite had been at 14/19 files
  (98/123 tests); all 25 failing tests were `AppError: CONFLICT` plan-cap rejections in
  NILE (`planGroupLimitReached` / `planStudentLimitReached`), the same §5.9 fixture
  contamination. Fixtures now live in a disposable `integration-fixtures` workspace
  archived back to a zero-cap baseline per test file; NILE was not reset, its
  `planLimitOverrides` were not raised, no rows were deleted, and no test was weakened.
  Nothing finance-related was failing before or after.

**Environment notes (do not "fix" by hand)**

- `prisma migrate status` reports `20261113000002_session_scoped_finance` as not applied while
  `prisma migrate deploy` reports nothing to apply; a direct `_prisma_migrations` query shows
  `finished=true`, and `information_schema` shows the expected columns, CHECK, and index. The
  database is the authority; the migration is applied.
- `.next/standalone` is locked while the standalone server is running (`EBUSY` on rmdir during
  `npm run build`): stop the local verification server before rebuilding. Port 3000 belongs to a
  pre-existing process; do not stop it. The payments page HTML fetch under PowerShell
  `Invoke-WebRequest` intermittently hangs on this URL; the identical fetch via Node completes in
  milliseconds and the server logs no error — treated as a client-side quirk, not an app defect
  (both locales verified this way after a clean server restart).

**Not done here**

- Commit/push awaits owner direction; the change is uncommitted in the working tree.
- `.vitest/` reporter output was produced during verification and is now git-ignored.

### 5.20 Multiple weekly slots per group, three session modes, and any-time attendance on 2026-11-14 — `ADR-0029`

Three core requests from the beta teacher were implemented and verified together, resolving discrepancies
between the original specification and the reality of Egyptian tutoring operations:

1. **Any-time attendance and corrections on non-cancelled sessions.**
   - Attendance recording and corrections are permitted at any time, on any date, and in any status
     (`scheduled`, `started`, or `completed`).
   - "Close session" sets `status = completed`; it is an operational status marker, never a write lock.
   - Cancelled sessions remain strictly read-only and immutable for attendance, QR scan, and roster mutations.
   - Every mark mutation continues to record append-only, audited revisions (`ADR-0014`).

2. **Multiple weekly schedule slots per group (`group_schedule_slot`).**
   - Groups now have one or more weekly slots, each carrying its own `weekday` (0 = Saturday),
     `start_time`, `end_time`, `room`, and `capacity`.
   - Legacy single-slot columns on `group` (`weekday`, `start_time`, `end_time`, `room`, `capacity`) were dropped
     after data migration (`20261113000003_group_schedule_slots`, `20261113000004_group_slot_drop_legacy_columns`).
     `group_schedule_slot` is the sole source of truth for group schedules.
   - Group sessions are generated per slot independently.
   - The UI includes a bilingual `SlotsEditor` with dynamic slot additions, removals, validation, and overlap warnings.

3. **Three session modes: group, grade-level, and independent.**
   - Migration `20261114000000_session_attendee` made `teaching_session.group_id` nullable, added
     `teaching_session.grade_label`, and introduced the `session_attendee` join table (`origin` enum: `'manual' | 'grade'`).
   - **Group session:** `group_id` set, `grade_label` null. Roster derives from active enrollments; manual
     attendee add/remove is rejected (`groupSessionRosterFixed`).
   - **Grade-level session:** `group_id` null, `grade_label` set. At creation, the roster is snapshotted from
     all active enrollments across groups with that grade label (`origin = 'grade'`). Later enrollment changes
     do not silently modify the roster (`A-22`); teachers can manually add/remove students afterwards.
   - **Independent session:** `group_id` null, `grade_label` null. Roster starts empty and students are added
     explicitly (`origin = 'manual'`).
   - `group_id` and `grade_label` are mutually exclusive. Group conflict checking runs only when `group_id` is set.
   - Attendance screen includes a searchable student selector panel for group-less sessions, per-row removal
     with confirmation, and strict refusal to remove an attendee who already has recorded attendance marks.
   - All session consumers across payments, dashboard, followups, student profile, portals, and reports handle
     nullable groups with fallback to grade label or "Independent session".

**Migrations applied:**
- `20261113000003_group_schedule_slots`
- `20261113000004_group_slot_drop_legacy_columns`
- `20261114000000_session_attendee`
- `TENANT_TABLES` updated and verified with `npm run lint:rules`.

**Gate results:**
- `npm run lint`: passed (ESLint + project rules check).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (67 test files, 434 unit tests + 21 UI primitive tests).
- `npm run test:integration`: passed (20 test files, 130 tests including new `session-modes-attendance.test.ts`).
- `npm run build`: passed (Next.js production build succeeded).

**Not done here:**
- Commit and push await repository owner direction; all changes remain uncommitted in the working tree.

### 5.21 Google / Facebook social sign-in with explicit-only account linking on 2026-11-15

Social authentication was added as an optional, non-destructive layer on top of email/password.
**No end-to-end OAuth flow has been exercised: no Google or Facebook app credentials exist in this
environment, and none were invented.** Everything below is implemented, unit-tested, and gated, but
the first real login must happen after a provider app is created and its credentials are set.

- **Migration `20261115000000_social_auth_account_constraints`.** Two unique indexes were added to
  the existing Better Auth `account` table: `account_provider_id_account_id_key` on
  `(providerId, accountId)` (one OAuth identity is at most one account row) and
  `account_user_id_provider_id_key` on `(userId, providerId)` (a user holds at most one account per
  provider). A pre-check verified zero duplicate rows on both pairs before applying. The migration
  is hand-written SQL applied with `prisma migrate deploy` (`migrate dev` is interactive-only in
  this harness), and `REQUIRED_MIGRATION_NAME` was updated to match. No new table and no column
  changes were required.
- **Provider configuration** (`src/lib/auth/auth-options.ts` `socialProviderConfig`). Each provider's
  callback URL is pinned to Better Auth's canonical path derived from `BETTER_AUTH_URL`:
  `${BETTER_AUTH_URL}/api/auth/callback/google` and `${BETTER_AUTH_URL}/api/auth/callback/facebook`.
  A provider is registered only when **both** credentials are set, via a conditional spread of raw
  options — an unconfigured provider yields no button and never reaches the OAuth redirect. Missing
  credentials keep the `socialProviders` object empty; email/password is never affected.
- **Explicit linking only.** `account.accountLinking` is `{ enabled: true, disableImplicitLinking: true,
  allowDifferentEmails: false, allowUnlinkingAll: false }`, and `trustedProviders` is deliberately
  unset, so a link succeeds only when the identity provider asserts a verified email that exactly
  matches the account's email. A social sign-in that matches an existing email without an explicit
  link is rejected, never silently linked (`account_not_linked`).
- **Environment** (`src/lib/config/env.ts`). `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`,
  `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` are optional (min length 1). An empty string is
  rejected at startup rather than silently disabling a provider; local defaults set no stubs.
- **Server actions** (`src/app/actions/auth.ts`). `signInSocialAction` (anonymous, origin-guarded)
  starts the OAuth flow; `linkSocialAction` and `unlinkSocialAction` are staff-session-gated. Unlink
  refuses the `credential` row (email/password must remain the recovery path) and refuses to remove
  the last remaining account; Better Auth's own `allowUnlinkingAll: false` is the second line of
  defence, and `SESSION_NOT_FRESH` maps to an explicit re-authentication notice instead of an opaque
  failure. `redirect()` is never called inside a `try/catch` that would swallow `NEXT_REDIRECT`.
- **UI.** Sign-in and sign-up render "Continue with Google/Facebook" buttons only for providers the
  environment actually offers, followed by a generic failure notice on the error marker. The account
  page gains a "Connected accounts" card: the email/password method is shown as the non-removable
  primary method, each linked social account is labelled with its connection date, disconnect goes
  through a confirmation dialog, a load failure shows an honest error instead of a fake empty list,
  and the card explains that social sign-in is unavailable when neither provider is configured.
- **i18n.** Arabic and English catalogues were extended in parity (2044 keys each, 0 missing).
- **Tests.** `tests/unit/social-auth.test.ts` adds 12 tests: callback-URL pinning, provider on/off
  per credential pair, one-sided credentials refused, the explicit-only linking policy, no implicit
  provider trust in any environment, env parsing of absent/empty credentials, and provider/unlink
  schema validation.

**Gate results:**
- `npm run lint`: passed (ESLint + project rules).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (68 unit files / 446 tests + 1 UI file / 21 tests).
- `npm run test:integration`: passed (20 files / 130 tests against the local PostgreSQL).
- `npm run build`: passed (Prisma generate + production build, no warnings).
- Route registry / generated matrices: unchanged — no route was added, removed, or renamed.
- Dependencies: unchanged — Better Auth 1.7.12 as pinned; no package added.

**Not done here / not verified:**
- No Google or Facebook OAuth app has been created in this environment, and no credential set
  exists. The end-to-end sign-in and link flows have therefore **not been executed**, and no claim
  that social auth "works" is made until the manual setup in `docs/ENVIRONMENT.md`
  §"Social providers" has been completed and exercised.
- Callback URLs to register in each provider console — local:
  `http://localhost:3000/api/auth/callback/google` and `http://localhost:3000/api/auth/callback/facebook`;
  production: `${BETTER_AUTH_URL}/api/auth/callback/google` and `${BETTER_AUTH_URL}/api/auth/callback/facebook`.
- Per the repository rules, the work remains uncommitted in the working tree until the repository
  owner gives direction; nothing was committed or pushed here.

#### 5.21.1 Security audit of the social-auth surface — 2026-11-16

Three reported findings were reproduced against the installed `better-auth@1.7.12` before any change.
The reproduction is `tests/integration/social-auth-security.test.ts`, which ages `session.createdAt`
in PostgreSQL and calls the Better Auth handler directly (the same public router the browser uses).

| Finding | Verdict | Evidence |
|---|---|---|
| P0 — linking a social account accepted a session older than `freshAge` | **Confirmed** | A 13-hour-old session got `404 PROVIDER_NOT_FOUND` from `/link-social`, proving the request passed the middleware and reached the provider lookup. `unlink-account` returned `403 SESSION_NOT_FRESH` for the same session. |
| P1 — unlinking a social account did not enforce freshness / mishandled the error | **False positive** | `/unlink-account` already returns `403 SESSION_NOT_FRESH`; `unlinkSocialAction` already maps it to `?error=reauthRequired`. Both are now pinned by tests. |
| P1 — sign-up enumerated existing emails | **Confirmed, one configuration only** | With `EMAIL_TRANSPORT=none` (allowed outside production), a new address returned `200` while a duplicate returned `422 USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL`. With a transport configured the library already returned the synthetic `200` for both. |

**Fixes (minimal, no schema change, no new dependency):**

- `src/modules/identity/hooks.ts` — `hooks.before` now resolves the session for `/link-social` and
  rejects one at least `session.freshAge` (12 h) old with `403 SESSION_NOT_FRESH`, exactly as Better
  Auth's `freshSessionMiddleware` does for `/unlink-account`. Enforcing it on the endpoint (not only
  in the server action) is required because the route is publicly reachable (`NF-8`).
- `src/app/actions/auth.ts` — a freshness rejection from either action now redirects to
  `?error=reauthRequired`; the check is one shared `isSessionNotFresh` helper.
- `src/lib/auth/auth-options.ts` — `emailAndPassword.autoSignIn` is `false` in every environment.
  Better Auth returns a synthetic success for a duplicate email only when sign-up does not
  auto-sign-in, so this makes registration non-enumerable even where no email transport exists. It
  changes behaviour only for `EMAIL_TRANSPORT=none` (production already requires a transport; the
  local default is `console`, where verification already suppressed the session).
- `src/app/actions/auth.ts`, `src/app/[locale]/(auth)/sign-in/page.tsx`, `messages/{en,ar}.json` —
  after a sign-up without a transport, the person is sent to sign-in with an explicit
  `Auth.accountCreated` notice instead of a session that no longer exists.
- `docs/SECURITY_AND_PRIVACY.md` §3.1/§3.2 and `docs/decisions/0030-social-auth-explicit-linking.md`
  record the freshness rule and the non-enumerable registration invariant.

**Tests:** `tests/integration/social-auth-security.test.ts` (5 tests) fails on the pre-fix code for
the two confirmed findings and passes after the fix; `tests/unit/auth-options.test.ts` asserts the
non-enumerability precondition. Full gate after the change: `npm run lint` passed,
`npm run typecheck` passed, `npm test` passed (68 unit files / 447 tests + 21 UI tests), and
`npm run test:integration` passed (21 files / 135 tests). `npm run build` passed.

**Residual risks not fixed here:**

- No live Google/Facebook flow was exercised (still no credentials), so the OAuth redirect, state,
  and callback legs remain unverified end-to-end.
- A duplicate sign-up with a transport configured receives the generic "check your email" screen,
  but Better Auth does not send a message to an existing address (`onExistingUserSignUp` is unset).
  The screen's copy is therefore slightly optimistic for that case; adding an "account already
  exists" email is a product/email-template decision, not a code fix made here.
- The OAuth callback appends `error=account_not_linked` to the sign-in URL when implicit linking is
  refused. It is visible only to the person who controls that provider identity (they authenticated
  as that address), so it is not a general enumeration oracle; the page renders a generic failure.

### 5.22 Social buttons submitted the credential form instead of starting OAuth, fixed on 2026-11-16

**Symptom.** With live Google credentials configured, clicking "Continue with Google" (or "تابع عبر
Google") did nothing. The browser sent no request to the OAuth start endpoint; the server log showed
only repeated `POST /{locale}/sign-up`.

**Root cause.** `SocialSignInButtons` was rendered *inside* `SignInForm`/`SignUpForm`'s `<form>`, and
it rendered a nested `<form>` per provider. Nested forms are invalid HTML: the parser drops the inner
`<form>` tags, so the hidden `provider=google` input and the submit button became part of the
credential form. The click therefore submitted `signInAction` (or `signUpAction`) with an empty
email and password, and the resulting validation message read as "nothing happened". The provider
input was already correct and the OAuth configuration was already reachable — only the DOM was wrong.

**Fix.** The social block and the alternative links render as siblings of the credential form, inside
a `.auth-tail` wrapper that reproduces the old `.form-stack` gap (`.auth-tail` in
`src/styles/auth.css`), so the card is visually unchanged. No server, schema, or provider change.

**Tests.** `tests/ui/auth-forms.test.tsx` renders the real `SignInForm` and `SignUpForm` and asserts
the maximum `<form>` nesting depth is 1, that each enabled provider yields its own top-level form,
that the hidden `provider` input sits in an opening form rather than after a closing one, and that no
social block is emitted when no provider is configured. The pre-fix markup measures depth 2, so the
first two assertions fail without the fix. The UI suite gained `next/navigation` and `next/link`
stubs (`tests/stubs/`) and inlines `next-intl` so the locale-aware `Link` resolves under Node.

**Verified end to end (local, through the Cloudflare quick tunnel).**
- `/en/sign-in` and `/ar/sign-in` now render maximum form depth 1, with the Google form as a sibling.
- Replaying the exact progressive-enhancement multipart POST that the browser makes returns
  `303` with `Location: https://accounts.google.com/o/oauth2/v2/auth?...` and sets the
  `kashkol.state` cookie.
- Google serves its real consent page for that URL (no `redirect_uri_mismatch`), so the callback URI
  is registered for the configured client.

**Gate results:**
- `npm run lint`: passed (ESLint + project rules).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (68 unit files / 447 tests + 2 UI files / 25 tests).
- `npm run build`: not run in this pass — the dev server owns `.next` while the tunnel is serving, so
  the production build must be run in a window where `next dev` is stopped.

**Not claimed here.** A real Google account has not completed the chooser → callback → `/app` leg, so
"sign-in succeeds" is not asserted; what is verified is that the click now reaches Google with the
correct client, callback URI, scope, and state. Credentials live only in the git-ignored `.env.local`.
The quick-tunnel hostname is ephemeral: a tunnel restart requires registering the new
`…/api/auth/callback/google` URI in the provider console before OAuth works again.


### 5.19 Railway production migration recovery, fixed on 2026-11-23 — deploy pipeline

**Symptom.** Seven consecutive Railway deployments failed in the pre-deploy migration command. The
last failure was `P3018 / 42P07: relation "session_revision" already exists`.

**Root cause.** An earlier deployment failed after creating `session_revision` but before finishing
the migration ledger row. `scripts/migrate-deploy.mjs` then marked every unfinished row as rolled
back, so Prisma tried to re-run DDL that was already present. A later correction used a Prisma 6
`success` column that Prisma 7.10 does not have.

**Fix.** The runner now refuses to guess: a migration that is neither finished nor rolled back
requires `--applied <name>` or `--rolled-back <name>`; `--applied` is guarded by a `to_regclass`
check. It reads the Prisma 7 ledger columns only (`finished_at`, `rolled_back_at`). The one-off
production pre-deploy command marked `20261025110000_session_revision` applied, then was reset to
the plain runner so future deploys fail closed instead of repeating a stale resolution.

**Follow-up defect, fixed in the same change.** The two documentation-only pushes after the recovery
re-triggered deploys and failed with `Unresolved migrations ... (rolledBack=true)`. Prisma treats a
row with `rolled_back_at` as resolved and reapplies that migration on the next `migrate deploy`; the
runner was incorrectly treating it as unresolved. `unresolvedMigrations()` now selects only rows
with neither `finished_at` nor `rolled_back_at`. A regression test asserts that a rolled-back row is
not reported. The production pre-deploy command stays `node scripts/migrate-deploy.mjs`.

**Verification.** Railway deployment `b9180d79-6776-4074-983f-968cf7024068` reached `SUCCESS` after
`All migrations have been successfully applied`. The service is online at
`https://kashkol.up.railway.app/healthz`, which returned
`{"status":"ok","service":"kashkol",...}`. Deployment
`0f0c96ac-013f-4f6a-8aa0-9fdf15d0d5c8` (commit `d274481`) then reached `SUCCESS` with the plain
pre-deploy command: `No unresolved migrations — proceeding.` followed by
`No pending migrations to apply.` This confirms the live ledger no longer blocks later deploys.

**Gate result (2026-11-23).** `npm run lint`, `npm run typecheck`, `npm test` (78 unit files /
530 tests + 3 UI files / 30 tests), `npm run test:integration` (24 files / 155 tests against the
pinned embedded PostgreSQL), and `npm run build` all passed.

**Not claimed.** No staging deploy was run, so item `0.20` remains `◐`. The live `session_revision`
table was not structurally compared column-by-column with the migration; the recovery relied on the
matching `to_regclass` relation check and the successful full migration deploy.


### 5.23 Owner-only collected session earnings and private status on 2026-11-25 — `ADR-0041`, `ADR-0042`

> The product rules in this section remain in force. Physical storage was later reduced further by
> `ADR-0043`; see §5.24 for the current schema and gate evidence.

The finance surface was reduced to the one amount the teacher actually received. It is visible and
recordable only by the workspace owner. No assistant, parent, student, platform administrator, or
public visitor receives a money screen, a locked money placeholder, a money notification, or a money
field in a report or portal payload. Platform subscription and billing (`ADR-0036`) were later
superseded by `ADR-0045`/`ADR-0046`; see §1.1 for the current billing model.

**Money rules now in force**

- The only financial record is a session-linked receipt with an integer EGP amount, method, date,
  optional note, and authenticated owner. Every displayed total is the sum of real, non-reversed
  receipts. There is no expected revenue, outstanding amount, balance, credit, collection rate,
  projection, or attendance multiplication.
- The session price lives on `teaching_session.price_per_student_minor`. It is edited from the
  session screen each time the session is opened and is never inherited from a group. Group reads no
  longer expose a default price.
- `payments` is non-grantable in `src/modules/tenancy/types.ts`; owner-only checks run in the
  payments, session-revenue, and money-report services before any tenant query.
- Adjustment, fee-rule, and group-price service code and routes were removed. Their physical tables
  and rows were deleted by `ADR-0043`; see §5.24.
- The four remaining notification rules are at-risk attendance, unrecorded attendance, homework due
  soon, and pending assessment grades. The `payment_overdue` enum value, rows, and stored rule keys
  were deleted by `ADR-0043`; see §5.24.
- Dashboard KPIs, financial overview, reports, exports, and recent activity hide money from
  assistants. The audit reader also filters legacy payment events unless the actor is the owner.
- The local demo seed no longer creates voided receipts, revisions, discounts, refunds, fee rules,
  or group default prices.

**Shell rules now in force**

- The removed tagline is absent from both catalogues, the app shell, the landing footer, the agent
  instructions, and the ADRs. `NF-1`–`NF-13` are unchanged; only the claim was removed.
- `/{locale}/status` is owner-only and returns the same `404` as an unknown page for anonymous,
  portal, and assistant actors. The landing footer no longer links to it, and it stays out of the
  sitemap. `/healthz` and `/readyz` remain public infrastructure probes with no tenant data.

**Documents and tests**

- New `ADR-0041` supersedes the expected-revenue, assistant-grant, fee-rule, adjustment, and money
  alert parts of `ADR-0028` and `ADR-0038`. New `ADR-0042` records the slogan removal and private
  status page. `PRODUCT_REQUIREMENTS.md`, `USER_FLOWS.md` (`F19`), `DATA_MODEL.md`, `ARCHITECTURE.md`,
  `RELEASE_PLAN.md`, `OPEN_QUESTIONS_AND_ASSUMPTIONS.md`, both message catalogues, and the decision
  index were reconciled.
- Unit, UI, integration, and PostgreSQL tests cover owner-only access, collected-only totals,
  variable session prices, non-grantability, removed routes, absence of assistant money surfaces,
  legacy notification filtering, private status, and audit-event filtering. No check, lint rule, or
  type constraint was weakened.

**Gate results (2026-11-25)**

- `npm run lint`: passed (ESLint + project rules).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (86 unit files / 565 tests + 4 UI files / 34 tests).
- `npm run test:integration`: passed (29 files / 167 tests against the pinned embedded PostgreSQL).
- `npm run build`: passed (Next.js 16 production build).

**Not claimed in this pass.** No physical legacy table or historical row was deleted in §5.23;
that owner-approved deletion is recorded in §5.24. No platform billing or card flow was changed. No
real device, live email provider, or staging deploy was exercised.


### 5.24 Physical removal of legacy workspace money storage on 2026-11-25 — `ADR-0043`

The product owner explicitly approved permanent deletion of the legacy workspace money concepts.
They were removed from the physical schema, not merely hidden behind product surfaces.

**What was removed**

- The `payment_adjustment`, `fee_rule`, and `payment_revision` tables and all their rows were
  dropped, together with the `payment_adjustment_kind` enum.
- `payment` was reduced to collected session receipts: rows without a session or marked void were
  deleted, `session_id` became non-null, and `student_id`, `period`, `purpose`, `reference_number`,
  `voided_at`, `void_reason`, and the old constraints and indexes were dropped. The append-only
  trigger remains.
- `group.default_price_per_student_minor` was dropped. The only price is
  `teaching_session.price_per_student_minor`, edited on the session.
- `payment_overdue` rows were deleted from `notification`, `notification_log`, and `message_outbox`;
  the enum value and the stored `paymentOverdueEnabled` / `paymentOverdueDays` rule keys were removed.
- `payments` grant rows were deleted and the value was removed from `permission_resource`. Owner-only
  money access is enforced with `assertOwner(scope)` before any tenant query.
- Stale `balances` report-export rows were deleted and the check now allows the four non-money
  reports plus the owner-only `payments` and `sessionRevenue` receipts reports.

**Boundaries**

- The append-only audit log is retained; payment events remain owner-only and redacted for the owner.
- Platform subscription and billing (`ADR-0036`) were superseded by `ADR-0045`/`ADR-0046` on
  2026-11-27; the current usage-billing model and migrations are recorded in §1.1.
- The local seed no longer truncates dropped tables or writes legacy money fields.
- The tenant-table registry, workspace-backup retained tables, grant script, route registry, message
  catalogues, specification documents, and tests were reconciled in the same change.

**Migration and verification**

- Migration `20261125010000_legacy_money_storage_removal` was applied to the local pinned
  PostgreSQL. `REQUIRED_MIGRATION_NAME` and the readiness integration test match it.
- New unit tests assert the registry, schema, permission, notification, and migration removals.
  Integration receipts were repointed from students to sessions and clean up through a local
  privileged fixture helper that respects the append-only trigger.
- `npm run lint`: passed (ESLint + project rules).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (87 unit files / 570 tests + 4 UI files / 34 tests).
- `npm run test:integration`: passed (29 files / 167 tests against the pinned embedded PostgreSQL).
- `npm run build`: passed (Next.js 16 production build).

**Not claimed.** No provider snapshot, staging deploy, or old-archive restore was exercised. The
deletion is irreversible from the application and requires the normal operator backup before deploy.

### 5.25 Teacher-platform landing reference alignment on 2026-11-27 — `ADR-0044`

The product owner asked for `/ar` and `/en` to match the teacher-platform landing reference at
`stitch_kashkol_teacher_platform_landing_page`. The requested structure was adopted; the reference's
unverified commercial claims were not.

**What changed**

- Added a slim announcement strip with the existing language switch, a compact sticky header, and a
  fixed small-screen CTA for signed-out visitors. The header keeps only routes that exist.
- Rebuilt the page in reference order: hero with a CSS product illustration, problems, mapped
  solutions, an intelligence spotlight, four capability pillars, three onboarding steps, four
  teacher personas, one pricing card, four FAQs, and a final CTA.
- Replaced the old `Landing` catalogue in both locales with the new section copy. Every figure on a
  mock panel is labelled as synthetic sample data; the sample student has no phone number.
- Published the approved usage model, not a monthly subscription price: free account and unlimited
  students with all features; 99 piastres per distinct qualifying student per `Africa/Cairo` month
  from activation, paid by manual InstaPay transfer and confirmed by the platform team
  (`ADR-0045`, `ADR-0046`). No trial, unlimited-capacity, support-channel, migration, or
  automatic-delivery claim was published. The earlier 249 EGP/month subscription copy (`ADR-0036`)
  is superseded.
- Added `landing-v2-*` CSS built only from existing tokens and logical properties, with 1100/980/720/
  640px breakpoints. No dependency, route, tenant query, or finance code changed.

**Verification**

- New unit tests lock section order and anchors, catalogue parity, sample-data labels, the
  usage-billing copy, the absence of rejected claims and subscription pricing, and the responsive CSS
  hooks. Existing contrast tests still pass.
- `npm run lint`: passed (ESLint + project rules).
- `npm run typecheck`: passed (`prisma generate` + `tsc --noEmit`).
- `npm test`: passed (87 unit files / 572 tests + 4 UI files / 34 tests).
- `npm run test:integration`: passed (29 files / 167 tests against the pinned embedded PostgreSQL).
- `npm run build`: passed (Next.js 16 production build, 73 static pages plus dynamic landing).
- The production standalone server returned HTTP 200 for `/ar` and `/en`; both responses contain every
  section anchor, the announcement/mobile CTA, a synthetic-data label, `dir="rtl"` / `dir="ltr"`, and
  the correct `lang`.

**Not claimed.** No real product screenshots were recaptured, no new plan or support promise was
made, and no hosted/deployed page was checked. The hero remains an illustrative CSS mockup, not a
live account.

### 5.26 Billing remediation verification on 2026-11-28 — `ADR-0048`

This subsection is the current gate record and the evidence for §1.2. It covers the confirmed
audit findings F1–F21 in the uncommitted billing implementation. No commit, push, deploy,
production migration, production configuration change, or production data change was made. The
pre-existing untracked `scripts/tmp-db-check.mjs` was preserved.

**Migration safety**

- `20261128010000_billing_remediation` adds signed correction entry types, `billing_invoice_credit`,
  action-specific review keys, reference status/revocation fields, and the append-only reference
  event table with RLS, triggers, indexes and grants.
- `20261128020000_billing_exemption_revocation_and_review_state` adds `revoked_on`, `review_action`,
  overlap prevention and the state needed for scoped review.
- `20261128030000_billing_evidence_file_scope_check` drops and rebuilds `file_scope_check` with the
  same five prior predicates plus `billing_evidence`; no scope rule is weakened and no data row is
  rewritten. It is the readiness marker in `src/lib/db/migration-state.ts`.
- All three were applied to the pinned local PostgreSQL with `npx prisma migrate deploy`;
  the latest follow-up migration is recorded in §5.27 and `npm run db:status` reports 58 migrations
  found and the schema up to date. `db:migrate` was deliberately not used because it proposed
  resetting the local database over historical drift.

**Gates**

| Check | Exact result |
|---|---|
| `npm run lint` | Passed — ESLint and project rules (`Project rules passed.`) |
| `npm run typecheck` | Passed — `prisma generate` and `tsc --noEmit` |
| `npm test` | Passed — 89 unit files / 611 tests and 4 UI files / 32 tests |
| `npm run test:ui` | Passed — 4 files / 32 tests |
| `npm run test:integration` | Passed — 31 files / 181 tests against the pinned embedded PostgreSQL |
| `npm run build` | Passed with `NEXT_BUILD_WORKERS=1`; build-only override, runtime unchanged |
| `npm run db:validate` | Passed — `prisma/schema.prisma` is valid |
| `npm run db:status` | Passed — 58 migrations found, database schema up to date |
| `git diff --check` | Passed — no whitespace errors |

**Test evidence**

- `tests/unit/billing-core.test.ts` locks credit allocation, signed payment reversal, HTTPS URL
  rejection on write and on projection, release schema, revoked-exemption dates, and totals computed
  from more than 200 ledger rows and 100 invoices/submissions;
  `tests/unit/billing-access.test.ts` includes the release route.
- `tests/integration/billing-remediation.test.ts` exercises the exemption-to-credit lifecycle,
  oldest-first manual credit allocation, reference release/reversal/reclaim, action-specific replay
  protection, in-transaction admin revocation, RLS on every tenant billing table, global registry
  redaction, and concurrent cycles with one charge per qualifying student.
- `tests/integration/billing-evidence.test.ts` exercises scoped upload and authenticated streaming,
  and confirms the view audit event is appended only after the stored bytes are read; no bearer URL
  is issued (`ADR-0050`).
- Fixed clock values and per-test fixtures are used; no network, real-clock dependency, skipped
  test, weakened assertion, or shared mutable fixture was introduced in this remediation.

**Decisions after these gates:** `OQ-23`–`OQ-25` were closed by the product owner in `ADR-0051`.
Passing these gates is not release approval, legal sign-off, or a declaration of production
readiness. A second independent audit returned **BLOCK** and was followed up in §5.27; no third
audit was performed.


### 5.27 Second-audit follow-up verification on 2026-11-28 — `ADR-0049`

This subsection records the follow-up to the second independent audit, which returned **BLOCK**.
The remediations are forward-only and preserve the immutable-ledger rule. No commit, push, deploy,
production migration, production configuration change, or production data change was made. The
pre-existing untracked `scripts/tmp-db-check.mjs` was preserved.

**Migration safety**

- `20261128040000_billing_second_audit_followup` creates `billing_config_idempotency` with a
  primary-key replay fingerprint, a unique reference to one immutable `billing_config` version, an
  append-only trigger and least-privilege grants. It changes no existing row and weakens no scope
  rule.
- It is the new readiness marker in `src/lib/db/migration-state.ts` and was applied to the pinned
  local PostgreSQL with `npx prisma migrate deploy`. `npm run db:status` reports 58 migrations found
  and the schema up to date. `db:migrate` was not used because of historical local drift.

**Gates**

| Check | Exact result |
|---|---|
| `npm run lint` | Passed — ESLint and project rules (`Project rules passed.`) |
| `npm run typecheck` | Passed — `prisma generate` and `tsc --noEmit` |
| `npm test` | Passed — 89 unit files / 611 tests and 4 UI files / 32 tests |
| `npm run test:ui` | Passed — 4 files / 32 tests |
| `npm run test:integration` | Passed — 31 files / 181 tests against the pinned embedded PostgreSQL |
| `npm run build` | Passed with `NEXT_BUILD_WORKERS=1`; build-only override, runtime unchanged |
| `npm run db:validate` | Passed — `prisma/schema.prisma` is valid |
| `npm run db:status` | Passed — 58 migrations found, database schema up to date |
| `git diff --check` | Passed — no whitespace errors |

**New test evidence**

- `tests/integration/billing-remediation.test.ts` proves that a fully settled invoiced usage gets
  no retroactive credit, a partially credited invoice receives only the outstanding remainder, the
  same logical config change replays one immutable version, and bounded admin lists report
  `truncated` while the workspace selector remains complete.
- `tests/unit/billing-core.test.ts` proves the server-provided currency label and that all newly
  thrown billing error keys plus the truncation label exist in both catalogues.
- `tests/unit/billing-core.test.ts` also proves that a scheduled exemption revoked before its start
  date covers neither the date nor the month. A PostgreSQL test in
  `tests/integration/billing-remediation.test.ts` proves that an already-expired exemption cannot be
  extended into billable days.
- `tests/unit/billing-access.test.ts` locks the truthful `tenantScoped` values for all eleven billing
  routes, including `false` for the two cross-workspace platform routes.
- One unit run timed out under concurrent gate load and one integration run hit a transaction-start
  timeout during parallel admin fan-out. The first was rerun serially without changing a test; the
  second was fixed by replacing parallel per-workspace transactions with sequential scoped reads in
  both admin list functions. No test was skipped, disabled or weakened.

**Not claimed:** no third independent audit, release/production approval, legal/accounting sign-off,
production migration, deployed release, or production data change. `OQ-23`–`OQ-25` were closed by
the product owner in `ADR-0051`; that decision is not release approval.


### 5.28 Residual hardening verification on 2026-11-28 — `ADR-0050`

This subsection records the engineering-side items left after the audits: the CSRF origin policy,
billing-evidence bearer URLs, platform-admin audit-diff redaction, and Cairo DST convergence. The
gate counts below supersede the earlier counts in §5.26 and §5.27. No schema, migration, dependency,
production configuration, or production data change was made; `db:status` still reports the same 58
migrations.

**Changes**

- `src/lib/http/csrf.ts` accepts only the configured `BETTER_AUTH_URL` origin and exact origins in
  `BETTER_AUTH_TRUSTED_ORIGINS`. Wildcards, paths, and malformed values are ignored rather than
  trusted, and the same filter is used by `src/lib/auth/auth-options.ts` so Better Auth cannot
  trust an entry the application guard rejects. `.env.example` documents the exact format. The
  former blanket `*.trycloudflare.com` trust is removed; an existing local wildcard entry is now
  inert without editing `.env.local`.
- `src/modules/billing/service.ts` and the evidence API route no longer issue a signed URL. The route
  re-authenticates the platform admin, resolves evidence inside the target workspace's scoped
  transaction, streams the bytes with `private, no-store`, and appends the view audit only after a
  successful read. `src/modules/files/service.ts` exposes `readStoredFileForDownload` for that path;
  generic material downloads keep their existing scoped signed-URL flow.
- `src/modules/platform-admin/repository.ts` writes tenant audit events through `writeAuditEvent` and
  passes both tenant and platform diffs through `redactedPlatformDiff`. Structured `reason` and
  `statusReason` fields are stripped. `writeAuditEvent` now accepts an injected `createdAt` so the
  repository keeps deterministic audit timestamps.
- `src/modules/billing/time.ts` derives Cairo UTC offsets from `Intl` on both sides of a target.
  Ambiguous wall times resolve to the earliest matching instant; skipped wall times resolve forward.
  No fixed offset or unbounded loop remains.

**Gates**

| Check | Exact result |
|---|---|
| `npm run lint` | Passed — ESLint and project rules (`Project rules passed.`) |
| `npm run typecheck` | Passed — `prisma generate` and `tsc --noEmit` |
| `npm test` | Passed — 90 unit files / 617 tests and 4 UI files / 32 tests |
| `npm run test:ui` | Passed — 4 files / 32 tests |
| `npm run test:integration` | Passed — 31 files / 181 tests against the pinned embedded PostgreSQL |
| `npm run build` | Passed with `NEXT_BUILD_WORKERS=1`; build-only override, runtime unchanged |
| `npm run db:validate` | Passed — `prisma/schema.prisma` is valid |
| `npm run db:status` | Passed — 58 migrations found, database schema up to date |
| `git diff --check` | Passed — no whitespace errors |

**New test evidence**

- `tests/unit/csrf.test.ts` accepts an explicitly configured exact tunnel origin and rejects an
  unconfigured tunnel, wildcards, paths, and prefix attacks.
- `tests/unit/auth-options.test.ts` proves Better Auth receives only the exact base origin and valid
  configured tunnel origins; wildcard and path entries are filtered out.
- `tests/unit/platform-admin-audit-redaction.test.ts` proves typed reasons and embedded personal
  identifiers are removed from platform structured diffs.
- `tests/unit/billing-core.test.ts` proves deterministic handling of an ambiguous fall-back wall
  time and a nonexistent spring-forward wall time in Cairo.
- `tests/integration/billing-evidence.test.ts` proves the evidence download returns bytes rather
  than a URL and that a storage read failure leaves no false view audit event.
- `tests/integration/notification-rules.test.ts`, `tests/integration/billing-remediation.test.ts`,
  and `tests/integration/workspace-archive.test.ts` now use disposable workspaces, so bounded rule
  queries, exemption-date uniqueness, and archive size cannot depend on earlier runs. All original
  assertions remain unchanged; the integration suite passed 31 files / 181 tests from this state.

**Not changed by this subsection:** exact bank reference normalization, legal/tax invoice numbering,
evidence retention, large-workspace ledger scale, and restricting global billing-config reads to a
dedicated database role. At the time those were recorded under `OQ-23`–`OQ-25`; the questions were
later closed by `ADR-0051`, which decided archived-student inclusion but explicitly did not specify
the other details. They still require a product/legal assignment or a production database/load-test
decision. No third independent audit was performed, and passing gates are not approval,
legal/accounting sign-off, or production readiness.

### 5.29 Final billing decisions and qualification alignment on 2026-11-28 — `ADR-0051`

- The product owner closed `OQ-23`, `OQ-24` and `OQ-25`. `ADR-0051` records the lawyer's approval of
  the payment process **only as reported by the product owner**; no lawyer identity, legal opinion,
  licence detail, advice text, retention term, legal/tax invoice conclusion, or external accountant
  is invented. Bank-specific reference normalization and legal/tax invoice numbering remain
  unspecified details.
- The teacher billing UI and both message catalogues now state the designated WhatsApp number
  `+201004574178`. The copy still says screenshot evidence is shown to an administrator for manual
  approval and never claims a transfer was detected, sent, delivered, or settled.
- `src/modules/billing/qualification.ts` now requires two distinct qualifying `present`/`late` marks
  on non-cancelled sessions within 30 × 24 elapsed hours, with at least one mark in the billed Cairo
  month. The lookup range is clamped to workspace activation, and qualification reads attendance
  without filtering student status, so archival or a blocked hard delete cannot erase an earned
  charge. `repository.ts` and `service.ts` share the same rule for the cycle and the teacher preview.
- `ADR-0045` is superseded only on the qualification rule; `ADR-0048` and `ADR-0049` carry explicit
  product-owner approval notes under `OQ-25` without changing their append-only credit and
  reference-recovery policies.
- `tests/unit/billing-core.test.ts` covers the exact-30-day boundary, a 31-day gap, cross-month
  pairs, and activation clamping. `tests/integration/billing-qualification.test.ts` proves the stored
  attendance path, month-boundary qualification, >30-day rejection, and charge preservation after
  archival. The three `billing-remediation.test.ts` cases that still used the shared fixture
  workspace now use disposable workspaces; no assertion was removed or weakened.
- Final gate results: lint, typecheck, `npm test` (620 unit tests across 90 files plus 32 UI tests
  across 4 files), `npm run test:ui` (32/4), `npm run test:integration` (184 across 32 files), build
  with `NEXT_BUILD_WORKERS=1`, `db:validate`, `db:status` (58 migrations, current), and
  `git diff --check` all pass.

**Not claimed:** no third independent audit, release/production approval, legal/accounting sign-off,
production migration, deployed release, or production data change. Passing gates are not approval.

### 5.30 Sign-in visual refresh — 2026-11-28 — `F-P0-02`

- Reworked the teacher sign-in surface into a centered responsive card based on the supplied
  reference. Email/password authentication, configured social providers, recovery links, locale,
  theme, server validation, and honest pending/error states remain connected to their existing flows.
- The card and trust note use translated content and the existing evergreen tokens in both themes.

### 5.31 Sign-up visual refresh — 2026-11-28 — `F-P0-01`

- Applied the same centered responsive card, book mark, and translated security note to teacher
  account creation while keeping the existing registration and configured social-auth flows.

### 5.32 Required teacher phone at account creation — 2026-11-28 — `F-P0-02`, `F1`, `ADR-0052`

- New teacher accounts must supply email and phone. The phone is normalised to E.164, stored on the
  app-owned global `user_phone` table, is not unique, and carries no SMS, OTP, or verification claim.
- Credential sign-up is guarded by a Better Auth `user.create` database hook so the public
  `/api/auth/sign-up/email` endpoint cannot bypass the requirement. First-time social accounts are
  sent to `/complete-phone`, which writes the phone from the verified session before `/app` access.
- Accounts created before the rollout cutoff are grandfathered. No real account is backfilled and no
  phone verification is faked. Local-only synthetic seed users and disposable integration users carry
  synthetic contact rows so the new gate is exercised rather than bypassed.
- Deterministic unit tests cover schema validation, normalisation, the cutoff, and the hook; UI tests
  cover the required phone field on sign-up and completion; integration tests cover direct endpoint
  rejection and persisted E.164 storage.
- Final gate results: lint, typecheck, `npm test` (624 unit tests across 91 files plus 33 UI tests
  across 4 files), `npm run test:integration` (185 across 32 files), build with
  `NEXT_BUILD_WORKERS=1`, `db:validate`, `db:status` (59 migrations, current), and `git diff --check`
  all pass. `prisma migrate dev` refuses because eight older local migrations were modified after
  application; the new migration was applied with `prisma migrate deploy` without resetting data.

### 5.33 Interactive labelled landing preview — 2026-11-28 — `ADR-0053`

- The hero product illustration is now a client-side demo with three labelled sample screens:
  overview, attendance, and sessions. Tabs support click and keyboard navigation; changing a sample
  attendance status recomputes the displayed count and rate. Nothing is persisted or sent, and the
  caption states in both locales that the data is synthetic and not a real workspace.
- The old fixed `94.8%` sample figure was removed. The stale `workspace-ar.png` / `workspace-en.png`
  captures remain disabled because they show M2 UI; they are not re-enabled or given clickable
  hotspots. Feature cards and the intelligence spotlight remain labelled static previews.
- Unit tests cover the pure attendance calculation and the bilingual demo catalogue; UI tests cover
  the accessible tab/panel structure, the synthetic roster controls, and the computed default rate.
- Final gate results: lint, typecheck, `npm test` (628 unit tests across 92 files plus 36 UI tests
  across 5 files), `npm run test:integration` (185 across 32 files), build with
  `NEXT_BUILD_WORKERS=1`, `db:validate`, `db:status` (59 migrations, current), and `git diff --check`
  all pass. No migration, route, permission, or dependency changed. One earlier integration run was
  invalidated when the local embedded PostgreSQL process was stopped by a background shell timeout;
  the clean rerun against a live database passed 185/185.

### 5.34 Simplified public landing billing copy — 2026-11-28 — `ADR-0054`

- Removed "المنصة المتكاملة للمدرسين المستقلين في مصر" and its English equivalent from the landing
  metadata. Removed the hero pill that displayed the phrase in both locales.
- Replaced every public "qualifying student" / "طالب مؤهل" with "student" / "طالب" in the hero note,
  pricing card, metadata, FAQ and small-screen CTA. The billing rule itself is unchanged: the count
  still requires two `present`/`late` sessions in a rolling 30-day window that includes the billed
  `Africa/Cairo` month (`ADR-0051`).
- Removed the "Free account" / "حساب مجاني" badge and labels from the public landing copy. Teacher
  access remains free, unlimited and un-gated as required by `ADR-0046`.
- The pricing card now explains the two-session rule and shows a worked calculation:
  `20 students × 0.99 EGP = 19.80 EGP for the month`. The example is arithmetic, not a fabricated
  workspace statistic.
- Unit tests lock bilingual catalogue parity, the absence of the removed phrases and labels, the
  per-student period wording, the worked calculation, and the absence of the removed pill/badge
  translations from the rendered components.
- Final gate results: lint, typecheck, `npm test` (630 unit tests across 92 files plus 36 UI tests
  across 5 files), `npm run test:integration` (185 across 32 files), build, `db:validate`,
  `db:status` (59 migrations, current), and `git diff --check` all pass. No migration, route,
  permission, dependency, or tenant query changed.

### 5.35 Removed landing payment assurance copy — 2026-11-28 — `ADR-0055`

- Removed the three manual-transfer assurance paragraphs from the pricing card in both locales:
  "Payment is a manual InstaPay transfer. Kashkol never claims to detect, send, or settle a transfer
  automatically.", "No automatic card charge.", and "Payment details and submission appear in
  Billing after you sign in." (with their Arabic equivalents).
- The remaining short sentence still says truthfully that payment is made by manual InstaPay
  transfer and reviewed by an administrator; no automatic detection, sending, settlement, or card
  charge is claimed. The billing implementation and rate are unchanged.
- Unit tests lock the removal of the three paragraphs from both catalogues and from the rendered
  pricing section, while preserving the remaining accurate sentence and the worked calculation.
- Final gate results: lint, typecheck, `npm test` (630 unit tests across 92 files plus 36 UI tests
  across 5 files), `npm run test:ui` (36/5), `npm run test:integration` (185 across 32 files),
  build, `db:validate`, `db:status` (59 migrations, current), and `git diff --check` all pass. No
  migration, route, permission, dependency, or tenant query changed.

## 6. Implementation plan

The plan below is the working checklist. It is ordered so that the expensive, load-bearing work
happens first. **No item may be marked done unless the exit condition stated for it is met.**

### M0 — Foundation (P0)

**State legend:** ☑ exit condition met · ◐ partial, exit condition not met · ☐ not started. The
foundation task is complete as a slice; these rows track the full M0 milestone, not the foundation
task.

| # | Item | Exit condition | State |
|---|---|---|---|
| 0.1 | Confirm the data-model assumptions (`A-01`, `A-05`, `A-10`, `A-14`, `OQ-10`, `OQ-15`, `OQ-18`) | Each is confirmed or amended in `OPEN_QUESTIONS_AND_ASSUMPTIONS.md` | ☐ |
| 0.2 | Start the legal review of minors'-data handling | A named reviewer and a written first response | ☐ |
| 0.3 | Recruit the beta cohort (5–10 Egyptian private teachers) | Named participants with a consent form | ☐ |
| 0.4 | Secure an Arabic native-speaker reviewer | A named reviewer with an availability window | ☐ |
| 0.5 | Choose the email provider | An ADR entry under `docs/decisions/` and a working staging send | ☐ |
| 0.6 | Choose the logger and error-tracker SDKs | An ADR entry and a working staging pipeline | ☐ |
| 0.7 | Choose the E2E and accessibility test tooling | An ADR entry and a smoke test in CI | ☐ |
| 0.8 | Scaffold the repository: Next.js 16 App Router, TypeScript, ESLint, Tailwind v4, Vitest | `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` all pass on a clean checkout. `.gitattributes` already pins LF line endings and UTF-8; keep it | ☑ |
| 0.9 | Set up CI: lint, typecheck, test, build, dependency audit, secret scan, bundle secret scan | A failing check blocks the merge | ☐ |
| 0.10 | Stand up PostgreSQL, Prisma 7, the migration pipeline, and the seed | `prisma migrate deploy` succeeds in staging | ◐ local pipeline, migration, and seed pass; staging pending |
| 0.11 | Apply the full M0 schema with RLS policies (16-step migration, `DATA_MODEL.md` §10) | Every tenant table has an RLS policy and appears in `src/lib/db/tenant-tables.ts` | ◐ all thirteen tracked migrations, including homework, messaging, notifications, outbox, job, payment, and report tables, are applied locally; clean-schema/staging gate remains |
| 0.12 | Implement the tenancy substrate: session-derived scope, repository scoping, the scoped-transaction helper | A query outside a scoped transaction returns zero rows | ☑ integration test proves it; `withUserScope` and safe RLS helper added |
| 0.13 | Build the route registry and the generated isolation and permission matrices | `F-P0-01` AC-6 passes: a route missing from the registry fails CI, and the matrices run against a real database | ◐ registry, missing-route gate, and hand-written isolation/authorization tests exist; generators pending |
| 0.14 | Implement authentication: Better Auth, email verification, session policy, rate limits, sign-out, reset | `F-P0-02` AC-1…AC-10 all pass | ◐ all flows work and are tested; a live breached-password list and a distinct unverified sign-in state remain |
| 0.15 | Implement workspace creation and the workspace profile | `F-P0-06` passes | ☑ atomic creation, settings, thresholds, audit, and UI tested |
| 0.16 | Implement the audit substrate and the notification substrate | The fault-injection test proves atomicity (`NF-7`); `F-P0-10` passes | ☑ audit writer, redaction, atomicity, append-only grants, auth events, and in-app notification substrate with recipient isolation, deduplication, and topbar bell UI are complete |
| 0.17 | Implement i18n: locale routing, the bilingual catalogue, RTL layout, theming | `F-P0-03` and `F-P0-04` pass; a missing translation fails the build | ◐ routing, RTL shell, tokens, and parity check exist; full catalogue pending |
| 0.18 | Build the design system primitives on Radix | `F-P0-05` passes; keyboard and screen-reader checks pass on every primitive | ☑ |
| 0.19 | Implement the privacy groundwork: data minimisation, redaction, retention configuration, the export schema | `F-P0-08` AC-1 (minimisation) and AC-6 (no PII in logs) pass; AC-2 (export) and AC-3 (deletion) are scheduled for M1/M2 | ☐ |
| 0.20 | Deploy to Railway: web, worker, database, secrets, health checks, staging and preview environments | A staging deploy passes the health check and the production-config guard | ◐ `railway.json` (web) and `railway.worker.json` (worker), `npm run worker` with claim-then-complete drains, a migration gate, and Railway restart policy exist; production deploy was repaired and `/healthz` passes, but no staging deploy has been run yet |
| 0.21 | Run the M0 release gate (§3 of `RELEASE_PLAN.md`) | Every gate item is checked with evidence | ☐ |

### M1 — Core product (P1)

| # | Item | Exit condition | State |
|---|---|---|---|
| 1.1 | Dashboard | Comprehensive 8-section teacher workspace dashboard implemented; every number computed from real records with zero fabrication | ☑ |
| 1.2 | Students: directory, create, edit, archive | `F-P1-02` passes | ◐ directory, CRUD, archive, duplicate warning, notes, computed metrics, and top-bar search pass; the session/homework-backed profile tabs depend on 1.5–1.9 |
| 1.3 | CSV import of students | `F-P1-03` passes, including the preview and the partial-failure report | ☑ preview/commit, group mapping, UTF-8/BOM/Windows-1256, 5,000-row limit, duplicate-in-file, name-only acknowledgment, per-row and batch audit, downloadable error report, Arabic round-trip test |
| 1.4 | Groups and roster | `F-P1-04` passes | ◐ groups CRUD/archive, capacity, roster, multi-group enrollment, and transfer history pass; one-off session creation and generated sessions land with 1.5 |
| 1.5 | Schedule and sessions | `F-P1-05` passes, including the explicit workspace timezone | ☐ |
| 1.6 | Sessions and manual attendance | `F-P1-06` passes, including the single-transaction requirement (AC-6) | ☐ |
| 1.7 | Attendance corrections with immutable revisions | `F-P1-07` passes | ☐ |
| 1.8 | Homework | `F-P1-08` implemented for group/selected-student assignment, permitted resources, manual status, feedback, and optional grade; tests and gates pending | In progress |
| 1.9 | Paper assessments and grade entry | `F-P1-09` implemented with result statuses, normalized averages, extra-credit allowance, and audited corrections; tests and gates pending | In progress |
| 1.10 | Parent updates via the WhatsApp deep link | `F-P1-10` passes; the UI never claims "sent" | ☐ |
| 1.11 | Files: private storage, signed URLs, scan pipeline | `F-P1-11` implemented and focused tests pass; full project gates remain blocked by unrelated baseline failures | ◐ |
| 1.12 | Basic reports | `F-P1-12` passes | ☐ |
| 1.13 | Scoped search | `F-P1-13` passes; the search set is students and groups (`OQ-07` default (b)) | ☑ `/api/search`, five results per type, permission-filtered, workspace-scoped, keyboard and mobile UI; normalization mirrors the existing derived Arabic keys, which fold more variants than the P1 minimum and remain governed by `OQ-07` |
| 1.14 | Account, profile, sign-out, and the workspace deletion request | `F-P1-14` passes; `F-P0-08` AC-3 and AC-4 (deletion) pass | ☐ |
| 1.15 | Accessibility, performance, and responsive quality gate | `F-P1-15` passes; both locales, both directions, both themes, 320 px | ☐ |
| 1.16 | Run the M1 release gate | Every gate item is checked with evidence | ☐ |

### M2 — Roles and portals (P2)

| # | Item | Exit condition | State |
|---|---|---|---|
| 2.1 | Assistants with server-enforced permissions | `F-P2-01` passes; the generated permission matrix covers every role | ◐ owner administration UI, safe invitations, granular server checks, audit history, direct-request authorization tests, and permission-filtered navigation implemented; generated matrix pending |
| 2.2 | Parent portal with scoped access | `F-P2-02` passes; a parent can view only explicitly linked children, permitted attendance, locked grades, homework, clean resources, schedule changes, and notifications, with no money surface, and cannot reach another child or private notes | ☑ |
| 2.3 | Student portal and enrolment tokens | `F-P2-03` passes; invitation tokens are hashed, single-use, email-verified, expiry-checked, and revocable; student portal shows only own upcoming sessions, permitted attendance, homework (with scanned file attachments), locked grades, and shared clean materials | ☑ |
| 2.4 | Owner-only collected session earnings | `F-P2-04` passes for real, session-linked EGP receipts only (`ADR-0041`, `ADR-0043`); no assistant, portal, expected figure, adjustment, fee rule, or group default price exists in the schema | ☑ |
| 2.5 | QR attendance | `F-P2-05` passes | ◐ student QR identity tab with SVG/PNG/print download on the student profile and a session-page QR scanner panel exist; integration and unit tests exist; camera capture was not exercised on real hardware in this checkout |
| 2.6 | Academic progress and follow-up | `F-P2-06` passes: computed attendance/assessment/homework series, visible directions and rules, permission-filtered sources, explicit attention rules, audited follow-up tasks, and the empty state are implemented (`ADR-0040`) | ☑ |
| 2.7 | Notifications expansion | `F-P2-07` passes; the email digest is opt-in and contains no note content | ☑ |
| 2.8 | Multi-workspace switching | `F-P2-08` passes; the current workspace is explicit in the sidebar | ☑ |
| 2.9 | Teacher-side preview of the portals | `F-P2-09` passes; the preview is labelled as a preview and is not a portal | ☑ |
| 2.10 | Reports and export | Filtered tenant-scoped asynchronous CSV, XLSX, and PDF exports for attendance, enrollment, academics, homework, and owner-only collected session earnings pass; `balances` is removed from the physical check and PDF fails closed unless a renderer is explicitly configured | ☑ |
| 2.11 | Data import/export and backup (server-side) | `F-P2-11` passes; the export includes the audit log and a schema version | ☑ |
| 2.12 | Session correction workflow | `F-P2-12` passes; a correction requires a reason and is audited | ☑ |
| 2.13 | Publish the privacy notice (Arabic and English) | Signed off by the legal reviewer (`F-P0-08` AC-7) | ☐ |
| 2.14 | External penetration test | A third-party report with no open critical or high findings | ☐ |
| 2.15 | Run the M2 release gate | Every gate item is checked with evidence | ☐ |

**2.7 — Notifications expansion (`F-P2-07`, `ADR-0038`, `ADR-0041`).** Four workspace-configurable
rules now produce staff alerts from real records: at-risk absence streaks, past sessions with no
attendance, homework due within 48 hours, and assessments with no marks. Money alerts were removed;
`ADR-0043` deleted the `payment_overdue` enum value, rows, and stored rule keys from the physical
schema. Each alert has a stable `conditionKey` in metadata and a bucketed
dedupe key, so the cooldown is enforced both in the tenant transaction and by the database unique
constraint. Settings live in `workspace_settings.notification_rule_config`; the server-owned digest
cursor is stripped from API responses, and the UI exposes the four rule switches, the cooldown, and
the explicit digest opt-in. Deep links open the relevant student, session, homework, or assessment
screen. The hourly worker evaluates rules and drains digests; the digest contains localized type
labels and counts only, is skipped when no email transport is configured, and never calls a provider
inside a tenant transaction. Unit and PostgreSQL tests cover all four rules, disabled switches,
cooldown, deep-link fields, malformed and legacy settings, cursor stripping, redaction, and audited
settings changes. Full gate passed on 2026-11-25 (565 unit + 34 UI tests, 167 integration tests,
lint, typecheck, build).

**2.11 — Workspace backup and restore (`F-P2-11`, `F22`, `ADR-0039`).** Settings → Data offers an
owner-only JSON export with an exact schema version (`2026-11-24.1`) and a generated-at timestamp.
The archive covers every registered tenant table, including the append-only audit log, and lists
private file-object keys instead of embedding file bytes. `POST /api/workspace/backup` queues a
scoped worker job; the worker reads all tenant rows in one transaction, writes the archive to private
storage, then records the storage key, two audit events, and a staff notification atomically. Restore
requires a pre-flight preview that rejects an incompatible version, a foreign workspace, an unknown
table, a malformed row, or a missing file object and returns entity counts plus explicit retained and
conflict lists. Confirmation requires the exact phrase `RESTORE` and the fingerprint of the previewed
bytes; a non-owner receives `403` before any archive is read. The worker revalidates the staged file,
then replaces mutable rows in one transaction, retaining the audit log, financial/attendance history,
note history, the job table, and published assessment marks because triggers and grants make those
rows immutable. A row-count and orphan-foreign-key integrity check runs before commit; any failure
rolls back the whole workspace and exposes only a stable failure code. A `workspace.restored` event
is appended in the same transaction as the restored data. Unit and PostgreSQL tests cover topology,
parsing, fingerprinting, owner-only enforcement, schema rejection, cross-tenant isolation, exact
state restoration, audit append, queued backups, and storage-key safety. Full gate passed on
2026-11-25 (568 unit + 34 UI tests, 166 integration tests, lint, typecheck, build).

**2.6 — Academic progress and follow-up (`F-P2-06`, `ADR-0040`).** Each student now has a progress
view with attendance-rate, graded-assessment-average, and homework-completion series computed at
read time from tenant-scoped records. Populated monthly buckets carry their source count; direction
uses the same visible `mean(latest half) - mean(previous half)` rule for all three series, and a
series with fewer than three months is labelled insufficient rather than guessed. No stored trend,
rollup, or cached value is written. The route requires `students:read` and returns `null` for any
source whose `attendance:read`, `grades:read`, or `homework:read` grant is absent, so hidden data
cannot be inferred from an empty series. The existing explicit flag rules, source-record evidence,
audited follow-up tasks, and Arabic/English empty state remain in place. Unit and PostgreSQL tests
cover bucketing, directions, excluded states, tenant isolation, and permission-filtered omission.
Full gate passed on 2026-11-25 (573 unit + 34 UI tests, 167 integration tests, lint, typecheck,
build).

**2.12 — Session correction workflow (`F-P2-12`, `F10`).** Rescheduling and cancelling a session
require a reason and append a `session_revision` row plus an audit event in the same scoped
transaction. Recorded attendance stays attached to the same session id after a move; cancelling a
session with attendance keeps the marks in history and excludes the session from attendance rates.
The session dialog shows the required confirmation copy, and conflicting slots and past times are
warnings rather than server-side blocks. Unit and integration tests cover revisions, audits,
attendance retention, rate exclusion, and the warning mapping. Full gate passed on 2026-11-23
(547 unit + 32 UI tests, 159 integration tests, lint, typecheck, build).

**2.9 — Teacher-side portal preview (`F-P2-09`, `F17`).** A teacher with `students:read` and
`portal_access:read` can open `/app/students/[studentId]/portal-preview`. The page builds an
in-memory parent grant from the teacher's tenant scope, reuses `getParentPortalOverview` and the
real `ParentPortalClient` tree, and writes a `portal.previewed` audit event in the same scoped
transaction. It creates no parent account, grant, login, or portal session; playback, mark-read,
push, and child-switching controls are disabled in preview. A persistent Arabic/English banner
states that it is not the real portal and no parent session is involved. The link is hidden from
staff without `portal_access:read`, and direct requests fail closed. UI and PostgreSQL tests cover
the projection, audit event, no account creation, permission denial, banner, and disabled
mutations. Full gate passed on 2026-11-24 (547 unit + 34 UI tests, 161 integration tests, lint,
typecheck, build).

**2.8 — Multi-workspace switching (`F-P2-08`, ADR-0031).** The active workspace is stored on
`session_activity.active_workspace_id`, never in a URL or a request body. A stale pointer falls back
deterministically to the earliest active membership. `POST /api/workspace/switch` validates the
target inside a transaction scoped to that workspace, writes the pointer and the `workspace.switched`
audit event together, and the client reloads so no workspace-scoped component state survives the
switch. Workspace creation and invitation acceptance now permit an account with an existing
membership elsewhere and activate the newly entered workspace for a verified session. Unit and
integration tests cover the pointer, the fallback, cross-workspace creation, invitation acceptance,
and the audit transaction. Full gate passed on 2026-11-17.

**2.3 — Online homework file submissions (`F-P2-03`).** A verified student can attach up to five
scanned files (PDF, PNG, JPEG, DOCX, XLSX, PPTX; 25 MB each) when submitting homework from the
student portal. Validation, ClamAV fail-closed scanning, and private-object storage all complete
before the transaction opens; the `File` row, the `homework_submission_file` join, the submission
status change, and the `homework.submitted` audit event are written atomically inside one scoped
transaction. On any later failure the stored objects are deleted, so a failed attempt leaves no
residue. Files use the `homework_submission` file scope and are excluded from the learning-materials
library. The student reauthorizes against their own submission via
`GET /api/portal/student/homework/[homeworkId]/files/[fileId]/download` before a short-lived signed
download; the teacher views the same attachments through the existing authorized file route. The
parent portal remains read-only and never exposes submission files. A new enum value and a new
tenant table are added in two migrations (`...010000_homework_submission_file_scope`,
`...020000_homework_submission_files`); `homework_submission_file` carries RLS enable/force, a
tenant policy, composite tenant FKs, indexes, grants, and a `TENANT_TABLES` entry. Unit and
PostgreSQL integration tests cover scan/storage ordering, failure cleanup, the file limit,
own-file reauthorization, and tenant isolation. Full gate passed on 2026-11-17.

**2.10 — CSV, XLSX, and PDF report exports (`F-P2-10`, ADR-0032).** The reports screen offers an export
format selector; the requested `format` is validated by `reportExportSchema` and stored in the existing
`ReportExport.query` JSONB column, so no migration is required. One shared table builder loads and
serializes the filtered rows; CSV keeps its BOM and formula sanitisation, XLSX uses the pinned `exceljs`
`4.4.0` with RTL sheet view and formula sanitisation (`ADR-0016`), and PDF escapes the same rows into a
self-contained RTL HTML document rendered through `PdfRendererAdapter`. The driver defaults to `none`,
which fails closed with a translated conflict error and writes no file; `chromium` uses a configured
executable path with a bounded timeout and two attempts and sanitises every failure; `fake` is a
deterministic test double refused outside `APP_ENV=local`. Filename extension, storage-key extension
(`ws/<workspace>/reports/<uuid>.(csv|xlsx|pdf)`), and signed-download content type all derive from the
stored format. Unit tests cover each format, HTML escaping, storage-key validation, fail-closed PDF,
and the new environment rules. Full gate passed on 2026-11-18.

**2.11 — Real-device QR camera verification protocol (`F-P2-05`).** `docs/QR_CAMERA_VERIFICATION_PROTOCOL.md`
is a human-executable procedure for the one acceptance path this checkout cannot exercise: real
`getUserMedia` capture, `BarcodeDetector`/`jsQR` decoding of a printed QR, one-scan suppression,
late marking, the documented rejection states, and the Arabic pass. It records the device/browser,
the decoder branch actually used, a case-by-case result table, and a sign-off. **It was not executed
here** — no camera hardware or real device is available — so `F-P2-05` remains `◐` until a human
fills in and signs the evidence table. No simulated camera result is claimed.

### M3 — Advanced (P3)

| # | Item | Exit condition | State |
|---|---|---|---|
| 3.1 | Online exams | `F-P3-01` passes | ☑ |
| 3.2 | Recorded video through an external provider | `F-P3-02` passes, gated on `OQ-08` | ☑ |
| 3.3 | Admin console: metadata only, break-glass access | `F-P3-03` passes; no bulk tenant export exists | ☑ |
| 3.4 | Usage-based platform billing and free access | `F-P3-04` and `F28`: 499 piastres (4.99 EGP) per qualifying student per Cairo month from activation (`ADR-0056`), immutable invoices and append-only ledger, manual InstaPay verification, exemptions, audited credits/reversals, and free/unlimited access with no paid tiers or payment-status write blocks (`ADR-0045`–`ADR-0049`) | ☑ implemented (`ADR-0045`–`ADR-0049`); evidence in §1.1–§1.3 and §5.26–§5.27; second-audit follow-up done, no approval claimed |
| 3.5 | Scale, performance, and reliability hardening | `F-P3-05` passes; the budgets in `ARCHITECTURE.md` §21 are met with evidence | ☐ |
| 3.6 | Rich notification channels | `F-P3-06` passes; every channel states only what it can observe | ☐ |
| 3.7 | Advanced reporting and academic-year handling | `F-P3-07` passes | ☐ |
| 3.8 | Duplicate-student detection and roster hygiene | `F-P3-08` passes; a merge is irreversible only by re-creating the record | ☐ |
| 3.9 | Forms and surveys foundation | `F-P3-09` passes; server-side complete; no visual builder; public response route deferred (08C) | ☑ |
| 3.10 | Forms HTTP API (`F-P3-09`) | 10 service routes exposed; registry updated; integration verified | ☑ |
| 3.11 | Forms visual builder (`F-P3-09` extension / M4) | Dashboard, `/forms/new`, and editor (all 11 types, sections/page breaks, conditional logic, preview); explicit save with `updatedAt` concurrency guard; Arabic/English and light/dark; no autosave and no public submission | ☑ |
| 3.12 | Student performance intelligence | `F-P3-10` and `F27` pass: computed overview, student profile, evidence-backed topics and risks, class intelligence, bulk grades, and parent report | ☑ |
| 3.13 | Run the M3 release gate | Every gate item is checked with evidence | ☐ |

**3.7 — Terms-only academic-year handling (`F-P3-07`, ADR-0033).** AC-1 and AC-2 are implemented:
a forced-RLS `academic_term` table stores workspace-wide and grade-specific term boundaries; grade
terms override workspace-wide terms; overlap is rejected in the scoped transaction; reports default
to the current term when one exists and can fetch the same authorized report for the previous term.
There is no report-schema or export-format change. **"Terms only for now" is the explicit scope:**
the printable Arabic report card (AC-3) and its reproducibility (AC-4) are not built and remain open
exit conditions; rollover/copy of prior-year data is also excluded and has no `F-P3-07` acceptance
criterion. None is shown as an available capability. Item 3.7 therefore stays `☐`. Unit and
PostgreSQL integration tests passed, the migration was applied with
`npm run db:deploy`, and the full gate passed on 2026-11-18.

**3.12 — Student performance intelligence (`F-P3-10`, `F27`, ADR-0034).** All figures are recomputed
at read time from tenant-scoped assessment, response, attendance, and follow-up rows. Topic weaknesses
come only from resolved question-level records or explicitly entered paper-exam counts; an overall
grade never implies a topic. Risks are deterministic, evidence-keyed, configurable per workspace, and
only teacher actions are persisted. Bulk grade entry writes one scoped transaction with per-row
results. Parent reports require a linked child with `showGrades` and expose only published grades and
explicitly shareable notes. The PDF adapter fails closed. All performance routes are declared in the
route registry. Unit, UI, and PostgreSQL integration tests cover calculations, insufficient data,
missing results, topics, risks, bulk grades, duplicates, tenant isolation, permissions, parent
privacy, exports, and PDF fail-closed behavior. Migration `20261119000000_performance_intelligence`
was applied and the full gate passed on 2026-11-19. No charting library, external AI client, key, or
network call was introduced.

---

## 7. Engineering rules that carry from here

- No screen ships without its empty, loading, and error states.
- No statistic is displayed that is not computed from records.
- Every mutating path writes an audit event in the same transaction.
- Every tenant-scoped query is covered by an isolation test, and the coverage is generated rather
  than hand-maintained.
- Arabic is the default; English is not optional. Both directions are checked on every screen.
- No outbound network call happens inside a database transaction.
- No third-party credential, session token, or personal datum reaches a log, an analytics event, or
  a client bundle.

---

## Visual Refresh — Evergreen & Parchment (ADR-0035) — 2026-11-21

**Decision:** [ADR-0035](decisions/0035-evergreen-parchment-interface.md) supersedes the visual values of ADR-0023. The interface now uses the evergreen-and-parchment language from the reference design at `stitch_kashkol_workspace_landing_page`.

**Completed**

- `src/styles/tokens.css` — new palette (parchment `#F3F2EB`, evergreen `#153F2A`, gold `#C9A84C`, leaf `#2E7D32`), typography (Outfit display, Hanken Grotesk body, Cairo Arabic), geometry (16 px inner / 24–32 px outer radii, pill buttons/chips), and dark theme.
- `src/styles/shell.css` — 272 px labelled sidebar with `NAV_GROUPS` suites, flush canvas main column, white sticky topbar with hairline border, two-column dashboard grid.
- `src/styles/ui.css` — metric tiles (`ui-stat`) with white base and tinted icon/number, 16 px inputs with visible border, 24 px card radii, 32 px section shells.
- `src/app/[locale]/layout.tsx` — font preconnects updated; viewport theme colors.
- `src/app/[locale]/app/_components/DashboardHeader.tsx` — greeting panel with date, workspace context, session/attention summary, period pill tabs.
- `src/app/[locale]/app/_components/GlobalOverview.tsx` — four truthful KPI tiles (attendance, revenue, students, academic) with progress meters and tone variants.
- `src/app/[locale]/app/page.tsx` — dashboard composition: greeting → four KPIs → 12-column split (main: today, attention, academic, team; side: pending work, financial, recent activity).
- `src/lib/db/migration-state.ts` — `REQUIRED_MIGRATION_NAME` updated to `20261121092000_report_queue_status_check`.

**Migration repair (2026-11-21)**

The auto-generated `20261120224045_visual_refresh_adr35` migration reconciled schema drift
destructively: it dropped the `report_export_queue` worker table, the `file_scope_*` indexes, and the
Arabic trigram GIN indexes because they were not declared in `prisma/schema.prisma`. The objects are
now modelled in the schema so Prisma manages them, and three follow-up migrations restore the lost
state:

- `20261120233942_restore_trigram_search_indexes` — `student`/`subject`/`group` `search_key` and
  `phonetic_key` GIN indexes, declared with `@@index([…(ops: raw("gin_trgm_ops"))], type: Gin)`.
- `20261121091904_restore_report_queue_and_file_indexes` — `report_export_queue` (with its composite
  FK to `report_export`), `file_scope_group_id_idx`, `file_scope_student_id_idx`.
- `20261121092000_report_queue_status_check` — the `status IN ('queued', 'processing')` CHECK that
  Prisma does not model.

`report_export_queue` is documented as a non-tenant table in `src/lib/db/tenant-tables.ts`
(`NON_TENANT_WORKSPACE_TABLES`): it stores only job/workspace ids, status, attempts, and lock
timestamps, and the worker must claim jobs across every workspace before it knows the tenant. The
report content stays in the RLS-protected `report_export` table. The project-rules check subtracts
this documented list from its tenant-table heuristic, so the queue is not forced to carry a fake RLS
policy.

**Gates**

- `npm run lint` ✅
- `npm run typecheck` ✅
- `npm test` ✅ (520 unit + 30 UI tests)
- `npm run test:integration` ✅ **155/155 across 24 files** (worker report export and Arabic trigram
  search now pass; no test was edited, skipped, or weakened)
- `npm run build` ✅

**Explicit omissions from the reference** (per `NF-1`–`NF-13`)

- Cashbox closing UI and "close the till" action — Kashkol has a collected receipts ledger, not a live cashbox.
- "Student AI radar" with fabricated 280-student / 97.2% / 6-intervention figures — all dashboard numbers come from real computed records.
- WhatsApp "delivered/sent" claims — Kashkol prepares and opens deep links only (`F-P1-10`, ADR-0010).
- Demo names, phones, and money totals — replaced with real workspace data.
- Quick-quiz launcher — not in current milestone.

---

## 8. Document map

| I want to… | Read |
|---|---|
| Know what a feature must do | `PRODUCT_REQUIREMENTS.md` §5–§8, then the `F-nn` flow in `USER_FLOWS.md` |
| Know exactly what happens on a screen | `USER_FLOWS.md` (steps, errors, audit events) |
| Know how the system is built | `ARCHITECTURE.md`, then `DATA_MODEL.md` |
| Know what a table and an index are for | `DATA_MODEL.md` §5 and §8 |
| Know the security posture and the controls | `SECURITY_AND_PRIVACY.md` |
| Know how an external system is called | `INTEGRATIONS.md` |
| Know why a technology was chosen | `decisions/README.md` and the relevant ADR |
| Know what ships when | `RELEASE_PLAN.md` §2–§5, then §12 traceability |
| Know what is still unknown | `OPEN_QUESTIONS_AND_ASSUMPTIONS.md` §3–§4 |
| Know what is forbidden | `PRODUCT_REQUIREMENTS.md` §12 (`NF-1`–`NF-13`) |
| Know what the prototype already does, and what is wrong with it | `PRODUCT_REQUIREMENTS.md` §13–§14 |
| Know the current state and the next task | `STATUS.md` (this file) |
| Know the rules for working in this repository | `../AGENTS.md` |
| Know how to back up, restore, and verify the database | `OPERATIONS_RUNBOOK.md` |

### 2026-11-29 — Google sign-in live-verified in Railway production (ADR-0030)

- Production `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` were added to the `Kashkol` service in the
  `sublime-stillness` project's `production` environment. The values were redacted from all tool
  output; no credential was committed, logged, or prefixed `NEXT_PUBLIC_`.
- Google Cloud Console has the exact callback URI
  `https://kashkol.up.railway.app/api/auth/callback/google`, derived from `BETTER_AUTH_URL`. No
  staged Railway work remained at verification time.
- `/en/sign-in` and `/ar/sign-in` now render "Continue with Google" / "تابع عبر Google" as a sibling
  of the credential form. The product owner confirmed that a real Google account completes sign-in.
- Nothing was faked: no simulated provider, no silent account linking, and no claim that Facebook
  works. Explicit-only linking and the 12-hour re-authentication rule remain in force. A first-time
  Google account still completes an E.164 phone at `/{locale}/complete-phone` before `/app`
  (`ADR-0052`).
- No source, schema, route, dependency, or test changed. Documentation only: this section,
  `docs/ENVIRONMENT.md` §"Social providers", `ADR-0030`'s status and checklist, and the ADR index were
  brought in line with the live state.
- Gate after the documentation update: `npm run lint`, `npm run typecheck`, `npm test` (92 unit files
  / 630 tests + 5 UI files / 36 tests), `npm run test:integration` (32 files / 185 tests against the
  pinned embedded PostgreSQL), and `npm run build` all passed. The first build attempt was blocked by
  a local `npm run start` process holding `.next\standalone`; that process was stopped, the build was
  rerun successfully, and no check was weakened.

### 2026-11-29 — Production demo account with real data: blocked (`OQ-26`)

- The product owner requested a production demo account with a username/password and "real live data"
  covering students, groups, sessions, exams, and everything else. The request was made twice and the
  production-data option was explicitly selected after safer alternatives were offered.
- It was **not created**. Doing so would put a shared credential in production, fabricate records and
  audit history, mix real teachers'/students'/families' data into a test identity, and contradict
  `PRODUCT_REQUIREMENTS.md` §12 (`NF-1`, `NF-3`, `NF-7`, `NF-11`) and `AGENTS.md` §2.1–§2.3. No legal
  review or consent record exists for reusing minors' data in a demo.
- Recorded as `OQ-26`. The conservative default applies until answered: **no demo content or
  demo credential in production**. A-to-Z testing uses the local-only seed (`scripts/seed-demo.ts`,
  `APP_ENV=local` + loopback database) or a temporary Railway fork. The fork opened during this
  request was released unused, including its generated branch.
- Any different answer requires a new ADR, written legal/privacy review, explicit consent from every
  affected teacher and family, a tenant-isolation design for the demo workspace, and honest
  labelling. No simulated delivery, fake file, fake payment, or fake capability may be added.

### 2026-11-28 — Required teacher phone at account creation (ADR-0052)

- Teacher registration now requires both email and phone. The phone is E.164-normalised, stored on
  the new app-owned `user_phone` table, deliberately non-unique, and never claimed as verified or as
  an SMS channel.
- Credential sign-up stores it through a Better Auth database hook; first-time Google/Facebook
  accounts complete it at `/{locale}/complete-phone` from a verified session before `/app` is usable.
- Earlier accounts are grandfathered. `PRODUCT_REQUIREMENTS.md`, `USER_FLOWS.md`, `DATA_MODEL.md`,
  `SECURITY_AND_PRIVACY.md`, and `OPEN_QUESTIONS_AND_ASSUMPTIONS.md` were updated with the new rule.

### 2026-11-23 — Two-step sign-up and Arabic ك identity (ADR-0036, ADR-0037) — billing steps superseded

> `ADR-0045`/`ADR-0046` supersede the payment step on 2026-11-27. `/subscribe` and the subscription
> panel were removed; successful sign-up leads to sign-in/verify-email, and manual InstaPay
> submissions belong to the owner-only `/app/billing` flow (F28, §1.1).

- `/{locale}/sign-up` contains only the account form. A successful sign-up leads to sign-in /
  verify-email; no session is started by sign-up and no payment instructions are shown. Verification
  rules are unchanged.
- The former `/{locale}/subscribe` step and shared subscription panel were removed with `ADR-0046`.
  Manual InstaPay instructions now appear only in owner-only billing; no automatic activation,
  transfer detection, or settlement is claimed (`NF-5`).
- The shared `BrandMark` now renders the Arabic letter ك as a vector path in the existing rounded
  frame. It paints with `currentColor`, so light and dark variants come from the token layer. The
  landing header, auth layout, portal sign-in, workspace creation, and app sidebar all use it.
- `/icon.svg`, `/pwa-192x192.png`, `/pwa-512x512.png`, `/pwa-maskable-512x512.png`, and
  `/apple-touch-icon.png` were regenerated with the same ك path and the ADR-0035 evergreen palette.
- `USER_FLOWS.md` F28 was repurposed from the payment step to free sign-up plus manual usage billing,
  and the F1 sequence note was updated accordingly.

### 2026-11-23 — Landing page light/dark contrast repair

A rendered-style audit of `/en` in both themes found text that resolved to the same colour as its
background, and fixed it:

- The inverted "proof" band paints headings with `--card-invert-ink`; the global `h1`–`h4` rule was
  overriding that with `--ink`, which equals the band background in both themes. Added an explicit
  `.landing-truth h1..h4` override.
- `.landing-calculator__stat-card--hero` declared its dark fill *before* the base
  `.landing-calculator__stat-card` rule, so the base `background: var(--surface)` won the cascade and
  left white `--primary-contrast` text on a white card in light mode. The modifier now carries a
  second class so its fill wins.
- `.landing-step__number` used the `--border-strong` token as a text colour; it now uses `--muted`,
  and its hover state uses `--primary-strong`.
- Hardcoded reds in the feature cards and `--primary` text on dark surfaces were replaced with
  `--danger` / `--danger-ink` / `--primary-strong`; the light `--accent-ink` was darkened to keep the
  decorative note above 4.5:1.

`tests/unit/landing-theme.test.ts` locks the token contrast pairs and the cascade rules. A headless
recheck reported zero low-contrast text nodes and zero backgrounds that fail to change in both
`light` and `dark`. All gates pass (lint, typecheck, 539 unit + 32 UI tests, 155 integration, build).
