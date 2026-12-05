# Architecture Decision Records

This directory holds the Architecture Decision Records (ADRs) for Kashkol. As of 2026-12-05 it
contains 56 ADRs plus this index.

An ADR captures a decision that is **expensive to reverse** and that a future engineer would
otherwise have to re-derive from the code. Anything that can be changed in an afternoon without
architectural consequence does not belong here — it belongs in the code.

## Format

Every ADR uses the same sections:

| Section | Contents |
|---|---|
| **Header** | Status, date, deciders, milestone scope |
| **Context** | The forces: requirements, constraints, and the problem being solved |
| **Decision** | What was decided, in the present tense, concretely |
| **Consequences** | Positive, negative, and neutral consequences, stated honestly |
| **Alternatives considered** | What was rejected and **why** |
| **Revisit when** | The concrete trigger that should reopen the decision |

## Index

| ADR | Title | Status | Scope |
|---|---|---|---|
| [0001](0001-modular-monolith-nextjs.md) | Modular monolith on Next.js App Router | Accepted | M0–M3 |
| [0002](0002-postgresql-prisma-7.md) | PostgreSQL with Prisma 7 | Accepted | M0–M3 |
| [0003](0003-better-auth-over-authjs.md) | Better Auth instead of Auth.js v5 | Accepted | M0–M3 |
| [0004](0004-tailwind-v4-shadcn-radix.md) | Tailwind v4 with Radix primitives and shadcn/ui patterns | Accepted | M0–M3 |
| [0005](0005-url-locale-routing-next-intl.md) | URL-prefixed locales with next-intl | Accepted | M0–M3 |
| [0006](0006-server-enforced-tenancy-rls.md) | Server-enforced tenancy with PostgreSQL RLS | Accepted | M0–M3 |
| [0007](0007-derived-state-is-computed.md) | Derived state is computed, not stored | Accepted | M0–M3 |
| [0008](0008-transactional-outbox-job-runner.md) | Transactional outbox and an in-deployment job runner | Accepted | M0–M3 |
| [0009](0009-object-storage-signed-urls-scan-pipeline.md) | Private object storage with signed URLs and a scan pipeline | Accepted | M1 |
| [0010](0010-whatsapp-deep-link-abstraction.md) | WhatsApp as a client-side deep link only | Accepted | M2 |
| [0011](0011-deploy-on-railway.md) | Deploy on Railway | Accepted | M0–M3 |
| [0012](0012-testing-and-isolation-matrix.md) | Generated testing and isolation matrices | Accepted | M0–M3 |
| [0013](0013-defer-redis-and-microservices.md) | Defer Redis, queues, and microservices | Accepted | M0–M3 |
| [0014](0014-audit-log-append-only.md) | Append-only audit log | Accepted | M0–M3 |
| [0015](0015-shared-zod-validation-schemas.md) | Shared Zod validation schemas | Accepted | M0–M3 |
| [0016](0016-spreadsheet-library-exceljs.md) | Spreadsheet processing with exceljs | Accepted | M1–M3 |
| [0017](0017-clamav-and-learning-materials.md) | ClamAV scanning and the learning-materials library | Accepted | M1 |
| [0018](0018-monthly-fees-and-cancelled-sessions.md) | Period-based fees and session cancellation | Accepted (partially superseded by ADR-0025 and ADR-0028) | M2 |
| [0025](0025-per-session-attendance-billing.md) | Per-session attendance-based billing | Accepted (partially superseded by ADR-0028) | M2 |
| [0020](0020-qr-rendering-library.md) | QR rendering uses `qrcode-generator`, pinned | Accepted | M2 |
| [0021](0021-forms-foundation.md) | Relational forms foundation with server-side conditional logic | Accepted (partially superseded by ADR-0022) | M3a |
| [0022](0022-forms-visual-builder.md) | Forms visual builder supersedes revision deferral | Accepted (approved 2026-11-04) | M4 / extension |
| [0023](0023-interface-visual-refresh.md) | Interface visual refresh — the Kashkol canvas | Accepted (approved 2026-11-08) | M0–M3 |
| [0024](0024-worker-cross-workspace-enumeration.md) | Worker workspace enumeration via a `SECURITY DEFINER` function | Accepted | M0–M3 |
| [0026](0026-student-portal-credentials.md) | Teacher-generated student portal credentials | Accepted (partially superseded by ADR-0027) | M2 |
| [0027](0027-student-qr-attendance-only.md) | Student QR codes are attendance identification only | Accepted | M2 |
| [0028](0028-session-scoped-finance.md) | Session-scoped finance (replaces per-student ledger) | Accepted (approved 2026-11-13) | M2 |
| [0029](0029-group-slots-and-session-modes.md) | Multiple weekly slots per group, and sessions beyond a group | Accepted (approved 2026-11-14) | M1–M2 |
| [0030](0030-social-auth-explicit-linking.md) | Google / Facebook social sign-in with explicit-only account linking | Accepted (approved 2026-11-15; Google live-verified 2026-11-29; Facebook not configured) | M1–M2 |
| [0031](0031-session-active-workspace-pointer.md) | Active workspace as a session-activity pointer | Accepted (approved 2026-11-17) | M2 |
| [0032](0032-headless-chromium-pdf-reports.md) | PDF report export through a headless-Chromium adapter | Accepted (approved 2026-11-18) | M2 |
| [0033](0033-academic-terms-only.md) | Academic-year handling ships terms only | Accepted (approved 2026-11-18) | M3a |
| [0034](0034-computed-performance-intelligence.md) | Performance intelligence is computed, evidence-backed, and rule-based | Accepted (approved 2026-11-19) | M3b |
| [0035](0035-evergreen-parchment-interface.md) | Evergreen-and-parchment interface language (supersedes ADR-0023 visual values) | Accepted (approved 2026-11-21) | M0–M3 |
| [0036](0036-two-step-signup-payment-page.md) | Two-step teacher sign-up with a separate payment page | Accepted (superseded in part by ADR-0045/0046, 2026-11-27) | M0 |
| [0037](0037-arabic-kaf-brand-mark.md) | Arabic ك brand mark and theme-aware icon | Accepted (approved 2026-11-23) | M0 |
| [0038](0038-workspace-notification-rules.md) | Workspace notification rules and a session-scoped overdue alert | Accepted (2026-11-24) | M2 |
| [0039](0039-workspace-archive-backup-and-restore.md) | Workspace JSON backup and validated in-app restore | Accepted (2026-11-24) | M2 |
| [0040](0040-computed-progress-series.md) | Computed per-student progress series | Accepted (2026-11-25) | M2 |
| [0041](0041-owner-only-collected-session-earnings.md) | Owner-only collected session earnings | Superseded in part by ADR-0043 and by ADR-0045/0046 for platform billing (2026-11-27) | M2 |
| [0042](0042-private-shell-and-no-truth-slogan.md) | Private readiness page and no truth slogan | Accepted (2026-11-25) | M0–M2 |
| [0043](0043-remove-legacy-money-storage.md) | Physical removal of legacy workspace money storage | Accepted (superseded in part by ADR-0045/0046 for platform billing, 2026-11-27) | M2 |
| [0044](0044-teacher-platform-landing-reference.md) | Teacher-platform landing reference with labelled sample visuals | Accepted (superseded in part by ADR-0045/0046 for pricing and routes, 2026-11-27) | M0 |
| [0045](0045-usage-based-platform-billing.md) | Usage-based platform billing with a manual InstaPay ledger | Accepted (approved 2026-11-27; rate superseded in part by ADR-0056, 2026-12-05) | M3b |
| [0046](0046-free-unlimited-teacher-access.md) | Free, unlimited teacher access | Accepted (approved 2026-11-27) | M1–M3 |
| [0047](0047-billing-exemptions-and-admin-verification.md) | Billing exemptions and narrow platform-admin billing access | Accepted (approved 2026-11-27; superseded in part by ADR-0048 for retroactive credits) | M3b |
| [0048](0048-billing-remediation-credits-and-reference-recovery.md) | Billing remediation credits and reference recovery | Accepted (remediation decision, 2026-11-28) | M3b |
| [0049](0049-second-audit-billing-followup.md) | Second-audit billing follow-up | Accepted (follow-up remediation decision, 2026-11-28) | M3b |
| [0050](0050-residual-hardening.md) | Residual hardening after the second audit | Accepted (hardening decision, 2026-11-28) | M3b |
| [0051](0051-final-billing-decisions.md) | Final billing decisions for OQ-23, OQ-24 and OQ-25 | Accepted (final product-owner decisions, 2026-11-28) | M3b |
| [0052](0052-required-teacher-phone-at-signup.md) | Required teacher phone at account creation | Accepted (product-owner decision, 2026-11-28) | M0 |
| [0053](0053-interactive-labelled-landing-preview.md) | Interactive labelled landing preview | Accepted (product-owner request, 2026-11-28; supersedes ADR-0044 static hero only) | M0 |
| [0054](0054-simplified-public-landing-billing-copy.md) | Simplified public landing billing copy | Accepted (product-owner request, 2026-11-28; supersedes ADR-0044 public wording only; rate wording superseded in part by ADR-0056) | M0 |
| [0055](0055-remove-landing-payment-assurance-copy.md) | Remove landing pricing payment-assurance copy | Accepted (product-owner request, 2026-11-29; supersedes ADR-0054 public payment footnotes only) | M0 |
| [0056](0056-platform-usage-rate-499.md) | Platform usage rate of 4.99 EGP per qualifying student | Accepted (product-owner decision, 2026-12-05; supersedes ADR-0045 item 4 rate only) | M3b |

## Conventions

- **Numbering** is sequential and never reused. A withdrawn ADR keeps its number and is marked
  `Superseded by ADR-XXXX`.
- **Status** is one of `Proposed`, `Accepted`, `Deprecated`, `Superseded`.
- **Immutability.** An accepted ADR is not edited to change a decision. A change creates a new ADR
  that supersedes the old one. Typo fixes are the only permitted edit.
- **Every ADR links** to the requirement or requirement flow it serves, so a reviewer can trace a
  decision to a source of truth.
- **Version pins** recorded here are exact. A dependency upgrade that changes a recorded pin
  requires a new ADR or an explicit amendment in this index.

## Requirement traceability

`F-Pn-nn` are the requirement flows in `PRODUCT_REQUIREMENTS.md` §5–§8. `R-nn` are entries in the
risk register (`PRODUCT_REQUIREMENTS.md` §11). `NF-n` are the hard prohibitions
(`PRODUCT_REQUIREMENTS.md` §12). `A-nn` and `OQ-nn` are the assumptions and open questions
(`OPEN_QUESTIONS_AND_ASSUMPTIONS.md`).

| ADR | Primary source references |
|---|---|
| 0001 | `R-04`, `R-11` |
| 0002 | `R-01`, `R-02`, `F-P0-09` |
| 0003 | `F-P0-02` |
| 0004 | `R-05`, `R-09`, `F-P0-05` |
| 0005 | `R-05`, `R-07`, `A-03` |
| 0006 | `R-01`, `NF-9`, `F-P0-01`, `F-P0-09` |
| 0007 | `R-02`, `NF-1`, `F-P1-06`, `F-P1-07`, `F-P1-09` |
| 0008 | `F-P0-08`, `F-P1-11`, `F-P2-10` |
| 0009 | `F-P1-11`, `F-P2-10`, `A-09` |
| 0010 | `F-P1-10`, `R-03`, `NF-2` |
| 0011 | `F-P0-09`, `R-11` |
| 0012 | `R-01`, `R-15`, `NF-9`, `F-P0-01`, `F-P2-01` |
| 0013 | `R-04`, `R-11`, `OQ-01` |
| 0014 | `F-P0-07`, `R-08`, `NF-7` |
| 0015 | `F-P1-02`, `F-P1-03`, `NF-13` |
| 0016 | `F-P1-03`, `F-P2-10`, `NF-13` |
| 0017 | `F-P1-11`, `F-P0-01`, `A-09` |
| 0018 | `F-P2-04`, `R-02`, `NF-1` |
| 0025 | `F-P2-04`, `R-02`, `NF-1` |
| 0020 | `F-P2-05`, `OQ-05` |
| 0021 | `F-P3-09`, `R-01`, `R-02`, `R-15`, `NF-1`, `NF-8`, `NF-9`, `NF-13` |
| 0022 | `F-P3-09`, `F-P3-12`, `NF-1`, `NF-12` |
| 0023 | `F-P0-04`, `F-P0-05`, `F-P1-01`, `F-P1-02`, `F-P1-15`, `NF-10`, `DEF-13` |
| 0024 | `F-P2-07`, `F-P2-10`, `R-01`, `NF-9` |
| 0026 | `F-P2-03`, `R-01`, `R-06`, `NF-1`, `NF-9`, `A-18`, `A-19`, `A-20`, `OQ-03`, `OQ-21` |
| 0027 | `F-P2-03`, `F-P2-05`, `R-01`, `R-06`, `NF-1`, `NF-9`, `A-21`, `OQ-22` |
| 0028 | `F-P2-04`, `D-14`, `R-02`, `NF-1`, `NF-2`, `ADR-0025` |
| 0029 | `D-03`, `F-P1-04`, `F-P1-05`, `F-P1-06`, `F-P1-07`, `F-P2-05`, `R-01`, `R-02`, `NF-1`, `NF-5`, `A-22` |
| 0030 | `F-P0-02`, `NF-1`, `NF-8`, `NF-11`, `NF-12`, `ADR-0003`, `ADR-0006` |
| 0034 | `F-P3-10`, `F27`, `R-02`, `NF-1`, `NF-6`, `NF-10`, `NF-12`, `ADR-0007`, `ADR-0032` |
| 0036 | `F1`, `F28`, `F-P0-02`, `NF-5`, `NF-10`, `ADR-0003` |
| 0037 | `F-P0-03`, `F-P0-04`, `NF-10`, `ADR-0035` |
| 0041 | `F-P2-04`, `D-14`, `OQ-17`, `NF-1`, `ADR-0028`, `ADR-0038` |
| 0042 | `F-P0-04`, `NF-1`–`NF-13` |
| 0043 | `F-P2-04`, `F-P2-11`, `D-14`, `NF-1`, `NF-7`, `ADR-0041`, `ADR-0014` |
| 0045 | `F-P3-04`, `A-04`, `OQ-04`, `NF-1`, `NF-5`, `NF-7`, `NF-8`, `NF-9`, `ADR-0006`, `ADR-0014` |
| 0046 | `F-P2-01`, `F-P3-03`, `F-P3-04`, `R-15`, `NF-8`, `ADR-0045` |
| 0047 | `F-P3-03`, `F-P3-04`, `R-01`, `A-12`, `NF-5`, `NF-8`, `NF-9`, `ADR-0045`, `ADR-0046` |
| 0048 | `F-P3-04`, `F28`, `R-01`, `R-15`, `NF-1`, `NF-5`, `NF-7`, `NF-8`, `NF-9`, `ADR-0045`, `ADR-0047` |
| 0049 | `F-P3-04`, `F28`, `R-01`, `R-15`, `NF-1`, `NF-5`, `NF-7`, `NF-8`, `NF-9`, `NF-13`, `ADR-0045`, `ADR-0047`, `ADR-0048` |
| 0050 | `F-P0-07`, `F-P3-03`, `F-P3-04`, `F28`, `R-01`, `R-08`, `R-15`, `NF-5`, `NF-7`, `NF-8`, `NF-9`, `ADR-0014`, `ADR-0045`, `ADR-0047`, `ADR-0048`, `ADR-0049` |
| 0051 | `F-P3-04`, `OQ-23`, `OQ-24`, `OQ-25`, `ADR-0045`, `ADR-0048`, `ADR-0049` |
| 0052 | `F-P0-02`, `F-P0-08`, `F1`, `F28`, `R-01`, `R-06`, `NF-1`, `NF-8`, `NF-11`, `NF-12`, `A-11`, `OQ-09`, `ADR-0003`, `ADR-0030`, `ADR-0036` |
| 0053 | `NF-1`, `NF-11`, `NF-12`, `ADR-0044` |
| 0054 | `F-P3-04`, `F28`, `NF-1`, `NF-11`, `ADR-0044`, `ADR-0045`, `ADR-0046`, `ADR-0051`, `ADR-0053` |
| 0055 | `F-P3-04`, `F28`, `NF-1`, `NF-11`, `ADR-0045`, `ADR-0046`, `ADR-0051`, `ADR-0054` |
| 0056 | `F-P3-04`, `F28`, `R-02`, `NF-1`, `ADR-0045`, `ADR-0046`, `ADR-0051`, `ADR-0054` |
