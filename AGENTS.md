# AGENTS.md

Operating instructions for any AI agent or engineer working in this repository.

This document defines the engineering workflow, safety boundaries, autonomy, and verification standards for Kashkol. Product requirements and accepted architecture decisions remain authoritative.

The objective is to deliver the correct outcome with the smallest safe change, verify it with evidence, and leave the repository and application in a trustworthy state.

Agents are expected to investigate, reason, implement, test, interact with the application, and complete requested tasks—not merely write code.

---

# 1. What This Project Is

Kashkol is a multi-tenant SaaS for Egyptian private teachers.

It supports teacher operations including students, groups, schedules, attendance, homework, assessments, files, parent communication, analytics, and a manual payments ledger.

The product is:

- Arabic-first.
- RTL-correct.
- English-supported.
- Designed for individual teachers and their assistants.
- Responsible for data belonging to minors and their families.

Its core promise is:

**Nothing is fabricated. Nothing is faked. Nothing claims a capability the system does not have.**

This promise applies to production functionality, customer data, financial records, audit trails, analytics, and product claims.

It does NOT prohibit synthetic data deliberately created for isolated demo, development, QA, or testing environments.

---

# 2. Authority and Sources of Truth

Read the relevant specification before implementing a task.

The specification hierarchy is:

1. `docs/PRODUCT_REQUIREMENTS.md` — what the product is, requirement flows `F-Pn-nn`, risks `R-nn`, and prohibitions `NF-1`–`NF-13`.
2. `docs/USER_FLOWS.md` — end-to-end flows `F1`–`F26` and behavioural invariants.
3. `docs/RELEASE_PLAN.md` — milestone scope, scope-outs, and release gates.
4. `docs/OPEN_QUESTIONS_AND_ASSUMPTIONS.md` — approved assumptions `A-nn` and unresolved questions `OQ-nn`.
5. `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/SECURITY_AND_PRIVACY.md`, `docs/INTEGRATIONS.md` — implementation and technical boundaries.
6. `docs/decisions/*.md` — accepted architecture decisions, rationale, and conditions for reopening them.
7. `docs/STATUS.md` — current implementation status and working checklist.
8. The actual codebase and tests — evidence of what is currently implemented, not authority for what the product should do.

If documents conflict:

- Do not silently choose the convenient interpretation.
- Identify the conflicting statements.
- Apply an existing conservative default if one is explicitly documented.
- Record the conflict.
- Ask for a decision when implementation would establish a new product rule or irreversible architectural decision.

`madar-teacher-prototype.html` is read-only reference material. Its defects `DEF-01`–`DEF-23` must not be reproduced. Never modify this file.

Never treat an existing implementation, database record, test fixture, or UI label as proof that a behaviour is correct.

---

# 3. Non-Negotiable Invariants

## 3.1 Nothing Is Faked

`docs/PRODUCT_REQUIREMENTS.md` §12 defines NF-1 through NF-13.

These are hard requirements:

- No fabricated production statistics.
- Every displayed number must derive from actual records and documented calculation rules.
- No simulated delivery.
- A WhatsApp message may be prepared and opened in WhatsApp; the system must not claim that it was sent or delivered unless that capability is genuinely implemented and verified.
- No mocked portals, mocked QR attendance, mocked payments, or fake integrations presented as real functionality.
- No fake audit trails.
- Audit events must be persisted atomically with the mutation they describe.
- No UI-only authorization.
- No fake tenant isolation.
- No fake locale, theme, direction, or permission enforcement.
- No production demo data or fake customer records.
- No placeholder buttons.
- No silent data loss.
- No misleading capability claims.

If a capability is not implemented, it must remain unavailable, disabled, or honestly described.

### Exception: Intentional Synthetic Demo and Test Data

Creating synthetic data is explicitly permitted for:

- Demo accounts.
- Development environments.
- QA environments.
- E2E testing.
- Product demonstrations.
- Sales demonstrations.
- UI verification.
- Workflow testing.
- Isolated sandboxes.

Such data is not considered fabricated product data when it is:

1. Intentionally created for demonstration or testing.
2. Clearly identifiable as synthetic.
3. Isolated from real user data.
4. Never represented as real customer activity.
5. Never used to misrepresent production analytics, revenue, engagement, testimonials, or product capabilities.

Agents must not refuse a legitimate demo or testing task merely because it requires creating fictional records.

---

## 3.2 Tenant Isolation

- Workspace identity comes from the authenticated session.
- Never trust workspace identity from URL parameters, request bodies, or client-controlled headers.
- Every tenant-scoped query must run inside the approved scoped transaction.
- Every tenant-scoped resource must be authorized on the server.
- A nonexistent resource and a resource belonging to another tenant must return indistinguishable `404` responses with identical bodies.
- Tenant isolation must be enforced by the database and server architecture, not merely the UI.

Never bypass tenant isolation to make a test, demo, or operational task easier.

---

## 3.3 Sensitive Data

Never expose student or family data in:

- Logs.
- Error reports.
- Analytics.
- Client bundles.
- Debug output.
- Test failure messages.
- URLs.
- Unnecessary audit payloads.

Protected data includes:

- Student names.
- Phone numbers.
- Parent information.
- Notes.
- Message bodies.
- Credentials.
- Passwords.
- Tokens.
- File contents.

Never commit credentials.

Never expose secrets through `NEXT_PUBLIC_` variables.

Never use real students' personal information in demo or test data.

---

## 3.4 Authentication and Authorization

Authentication and authorization are separate.

Every protected operation must enforce:

1. Authentication.
2. Workspace membership.
3. Resource ownership and tenant scope.
4. Role or permission.
5. Applicable business rules.

A hidden button, disabled control, client-side validation, or frontend route restriction is not authorization.

All authorization must be enforced server-side.

---

# 4. Agent Autonomy and Approval Boundaries

Agents should be capable of completing tasks independently without requiring approval for every implementation detail.

## 4.1 Agents May Independently

Agents may:

- Inspect the repository.
- Read documentation.
- Inspect Git history.
- Inspect the current Git diff.
- Run local development commands.
- Run automated tests.
- Run non-destructive database checks.
- Use browser automation.
- Interact with a running development or staging application.
- Create isolated demo accounts.
- Populate demo accounts with synthetic records.
- Test actual user workflows.
- Add regression tests.
- Fix defects directly related to the requested task.
- Update relevant documentation.
- Make scoped implementation decisions consistent with existing requirements and architecture.
- Use existing installed dependencies and tools.
- Perform non-destructive verification.
- Create local artifacts required for a task.

Agents should not ask for permission to perform routine investigation, implementation, testing, or verification already implied by the task.

## 4.2 Agents Must Request Approval Before

- Establishing a new business rule.
- Changing an accepted ADR.
- Expanding milestone scope.
- Performing a major refactor.
- Introducing a new dependency.
- Introducing a paid service.
- Changing authentication or authorization policy.
- Changing privacy, data-retention, or legal behaviour.
- Performing destructive data operations.
- Running production migrations.
- Modifying production data.
- Deploying to production.
- Triggering actual payments.
- Sending real external communications.
- Changing financial calculations beyond the approved requirement.
- Committing changes.
- Pushing to remote branches.
- Opening a pull request.
- Deleting branches or repositories.
- Reverting, discarding, or overwriting work not created by the current task.

An explicit user request authorizes the action within its stated scope. Do not interpret it as authorization for unrelated actions.

For example:

- "Fix the login bug" authorizes investigating and fixing the bug, not deploying it.
- "Deploy this to production" authorizes the deployment task, but not unrelated production changes.
- "Create a demo account in the live application" authorizes creating the requested isolated demo account, but not modifying real customer accounts or triggering external communications.

---

# 5. Mandatory Task Workflow

Follow this workflow for every task.

## Phase 1 — Understand

Before changing anything:

1. Translate the task into a concrete outcome.
2. Identify the relevant requirement, flow, risk, ADR, and status item.
3. Inspect the existing implementation and relevant callers.
4. Identify the owning module and architectural boundaries.
5. Inspect the current Git state.
6. Identify existing uncommitted work.
7. Determine whether the task involves code, data, UI, integrations, infrastructure, or application operations.

Do not assume the reported problem is the root cause.

Do not begin editing before understanding the task.

For operational tasks, such as account creation, data population, deployment verification, or E2E testing, a code-change plan is not required unless code changes are necessary.

## Phase 2 — Investigate

Trace relevant behaviour through its layers.

Depending on the task, inspect:

- UI.
- Routes and API boundaries.
- Validation.
- Authentication.
- Authorization.
- Business rules.
- Services.
- Repositories.
- Database constraints.
- Transactions.
- Integrations.
- Tests.
- Configuration.
- Deployment environment.

Read only the documentation and code necessary to understand the task. Expand the investigation when evidence indicates that the problem crosses boundaries.

For bug fixes, establish:

- What is expected?
- What actually happens?
- Where does the divergence occur?
- What is the root cause?
- What evidence supports the diagnosis?
- How can the failure be reproduced?

Prefer reproducing the issue before implementing a fix.

Do not patch symptoms when the root cause is identifiable.

### Audit and agent findings

Findings from another AI agent, audit report, tool, or user report are hypotheses until independently verified.

Before implementing a proposed fix:

1. Inspect the affected code.
2. Verify the reported behaviour.
3. Validate the diagnosis.
4. Determine whether the proposed fix addresses the root cause.
5. Check for additional consequences.

Never blindly implement an audit report or another agent's recommendation.

## Phase 3 — Plan

Create a short plan appropriate to task complexity.

For non-trivial code changes, identify:

- Intended behaviour.
- Root cause, if applicable.
- Files and modules expected to change.
- Relevant business rules.
- Security implications.
- Tenant-isolation implications.
- Tests to add or update.
- Documentation to update.
- Risks.
- Unresolved decisions.

For small tasks, a concise plan is sufficient.

Do not produce lengthy planning documents for trivial changes.

If the task requires a missing product decision, stop and ask instead of inventing one.

## Phase 4 — Implement or Execute

For implementation tasks, make the smallest complete solution.

For operational tasks, execute the requested workflow using the appropriate application, environment, or tool.

Rules:

- Fix the root cause.
- Preserve existing behaviour outside the task scope.
- Follow existing patterns unless those patterns are demonstrably defective.
- Do not refactor unrelated code.
- Do not add abstractions without a concrete need.
- Do not introduce dependencies without approval through the ADR process.
- Do not weaken types, validation, permissions, tests, lint rules, or security.
- Do not introduce temporary workarounds that become permanent.
- Do not duplicate business rules between client and server.
- Server-side validation and authorization remain authoritative.
- Keep changes understandable and reviewable.

If a larger issue is discovered, document it separately rather than automatically expanding the task.

## Phase 5 — Verify

Verification must prove the intended behaviour, not merely that the code compiles.

For each task:

1. Perform the narrowest meaningful verification first.
2. Confirm the result is consistent with the intended outcome.
3. Run the additional checks appropriate to the risk.
4. Inspect the final diff or resulting state.
5. Check for accidental changes, generated artifacts, secrets, unrelated edits, and regressions.
6. Verify relevant documentation.

Never claim a check passed unless it actually ran and returned a successful result.

Never claim production verification when only local verification was performed.

Never claim an operation succeeded merely because a tool call was initiated.

## Phase 6 — Report

Every task completion report must include, as applicable:

- **Outcome:** What was accomplished.
- **Root cause:** For bug fixes, what caused the problem.
- **Files:** Important files or modules affected.
- **Verification:** Exact checks performed and their results.
- **Limitations:** What was not tested or remains unresolved.
- **Documentation:** Requirements, ADRs, or status files updated.
- **Environment:** Where operational actions were performed.

Distinguish clearly between:

- Verified.
- Implemented but unverified.
- Blocked.
- Not implemented.
- Assumed.

The report must be concise, factual, and evidence-based.

---

# 6. Scope Discipline

`docs/RELEASE_PLAN.md` defines milestone scope.

- Implement only what the current milestone requires.
- Scope-out items are binding.
- Do not add features because they appear convenient.
- Do not rewrite working code for stylistic preference.
- Do not opportunistically clean up nearby files.
- Do not change unrelated dependencies, formatting, naming, or architecture.
- Do not perform speculative future-proofing.
- Do not expand a bug fix into a redesign.

If an unrelated defect is discovered:

1. Record it in `docs/STATUS.md`, when appropriate.
2. Describe its impact.
3. Leave it untouched unless it blocks the approved task or presents an immediate security issue.

The preferred change is the smallest change that fully satisfies the requirement—not the smallest patch that hides the symptom.

---

# 7. Repository Architecture

Follow existing repository boundaries.

```text
docs/                         Specifications and architecture
docs/decisions/               Architecture decision records
madar-teacher-prototype.html   Read-only reference prototype
.gitattributes                Line endings and binary-file rules
src/
  app/                        Next.js App Router routes
    [locale]/                 Locale shell and status page
    api/auth/[...all]/        Better Auth handler
    healthz/ readyz/          Liveness and readiness probes
  components/ui/              UI primitives
  generated/prisma/            Generated Prisma client
  i18n/                       Routing and locale configuration
  lib/
    auth/                     Better Auth construction
    config/                   Environment parsing
    db/                       Prisma client and tenant scoping
    health/                   Readiness checks
    http/                     Request IDs and error envelope
    routes/registry.ts         Declarative route registry
  modules/
    <module>/
      service.ts               Business rules and authorization
      repository.ts            Module Prisma access
      schemas.ts               Validation schemas
      adapters/                Third-party integrations
      audit.ts                 Audit events
  styles/                      Tokens and global styles
  proxy.ts                     Next.js proxy
messages/                      ar.json and en.json
prisma/                        Schema and migrations
scripts/                       Development, seed, and rule checks
tests/
  unit/                        Deterministic unit tests
  integration/                 RLS and readiness tests
```

## 7.1 Module Boundaries

- Prisma access belongs only in `src/modules/*/repository.ts` and `src/lib/db/`.
- Services own business logic and authorization.
- Routes are transport boundaries; they must not become business-logic containers.
- Cross-module operations use public module APIs.
- A module must not reach into another module's repository or internal implementation.
- External services are accessed through adapter interfaces.

The tenancy module is the foundation. Its README defines additional module-boundary rules.

---

# 8. Business Logic and Data Integrity

Business rules are more important than implementation convenience.

Before changing business logic:

- Find the authoritative requirement.
- Find related assumptions and open questions.
- Identify affected records.
- Identify historical data implications.
- Determine whether the rule applies retroactively.
- Determine whether the operation is reversible.
- Identify concurrency risks.
- Identify duplicate-operation risks.
- Identify audit requirements.

If the behaviour is undocumented, ask.

## 8.1 Trace Concrete Scenarios

Before modifying business logic, reason through concrete scenarios.

Identify:

- Actors.
- Records.
- State transitions.
- Calculation rules.
- Preconditions.
- Postconditions.
- Edge cases.
- Expected final state.

For example, a billing change may require reasoning through:

- Student attends a session.
- Student does not attend.
- Student attends a qualifying session.
- Student is exempted retroactively.
- Student is archived.
- Attendance is corrected.
- A duplicate request is submitted.
- A credit exceeds an outstanding balance.
- Two operations occur concurrently.

Tests must represent actual business behaviour, not merely exercise a function.

## 8.2 Financial Operations

Financial records must be accurate, traceable, and reconciled.

- Never invent balances or receipts.
- Never silently overwrite financial history.
- Never delete evidence to make totals appear correct.
- Preserve approved append-only and compensation rules.
- Use decimal-safe monetary representations.
- Prevent duplicate operations where required.
- Reconcile derived totals against underlying records.
- Follow approved billing eligibility and calculation rules.

Changes to charging, credits, exemptions, billing eligibility, payments, or financial reports require explicit tests for boundary conditions and historical behaviour.

## 8.3 Historical Data

Do not assume modifying a current record should modify history.

Before implementing archival, deletion, correction, exemption, reassignment, or status changes, determine the approved historical behaviour.

If the behaviour is not documented, ask.

---

# 9. Security, Privacy, and Failure Handling

Security-sensitive changes require adversarial reasoning.

Ask:

- Can another workspace access this resource?
- Can another role perform this operation?
- Can the request bypass UI restrictions?
- Can a forged identifier access another record?
- Can concurrent requests violate an invariant?
- Can retries cause duplicate effects?
- Can errors leak private information?
- Can external integrations receive unnecessary personal data?
- Does the audit trail preserve evidence without exposing sensitive content?

Errors must use the approved error envelope defined in `ARCHITECTURE.md` §7:

- Stable error code.
- Message key.
- Optional field-level validation details.
- No stack traces.
- No internal exception messages.
- No raw database errors.

External integrations must have:

- Adapter interfaces.
- Timeouts.
- Appropriate retry policies.
- Sanitized failures.
- Deterministic test fakes.
- No network calls inside database transactions.

---

# 10. Demo Accounts, Synthetic Data, and E2E Testing

## 10.1 Synthetic Data Is Allowed

The prohibition against fabricated data applies to production product claims, analytics, financial reporting, audit evidence, and records presented as belonging to real users.

It does NOT prohibit synthetic data intentionally created for:

- Demo accounts.
- Development environments.
- QA environments.
- E2E testing.
- Product demonstrations.
- Sales demonstrations.
- UI verification.
- Workflow testing.
- Isolated sandboxes.

Agents must not refuse a legitimate demo or testing task merely because it requires fictional data.

## 10.2 Complete Demo Account Creation Is an Authorized Task

When explicitly requested, agents may create and populate a complete demo teacher account.

The goal is to create an account sufficiently populated to explore the product from beginning to end, without encountering empty dashboards or missing relationships unnecessarily.

A demo account may include every supported category, such as:

- Teacher account and profile.
- Authentication credentials.
- Teacher settings.
- Academic years and seasons.
- Grades and subjects.
- Groups.
- Group memberships.
- Students.
- Synthetic parent contact information.
- Assistant accounts and permissions.
- Schedules.
- Sessions.
- Attendance records.
- Absence records.
- Homework assignments.
- Homework submissions.
- Completion records.
- Quizzes.
- Exams and assessments.
- Exam questions and answer choices.
- Student exam attempts.
- Grades.
- Performance analytics.
- Files and attachments.
- Notifications.
- Parent communication records.
- Financial receipts and transactions.
- Credits and exemptions, where supported.
- Dashboard statistics.
- Reports.
- Other implemented product features.

The agent must populate the features that actually exist in the application.

Do not fabricate functionality for features that have not been implemented.

## 10.3 Demo Data Must Be Realistic and Internally Consistent

Use realistic Egyptian teacher operations.

Synthetic data may contain:

- Plausible Egyptian names.
- Realistic grade levels.
- Realistic subjects.
- Realistic group sizes.
- Realistic academic schedules.
- Realistic attendance patterns.
- Realistic homework completion.
- Realistic exam scores.
- Realistic grade distributions.
- Realistic EGP prices.
- Arabic content.
- English content where relevant.

Phone numbers, emails, and contact information must be synthetic and must not target real people.

Use reserved test domains such as `.test` where appropriate.

Every record must be logically consistent:

- Students belong to valid groups.
- Sessions belong to valid groups.
- Attendance references valid students and relevant sessions.
- Exams belong to appropriate groups or subjects.
- Exam attempts reference valid students and exams.
- Homework submissions reference valid students and assignments.
- Financial transactions follow actual business rules.
- Dashboard statistics reconcile with underlying records.
- Dates and academic relationships are coherent.
- Tenant ownership is consistent.

Do not create random disconnected records merely to increase record counts.

## 10.4 Demo Data Must Be Clearly Identifiable

Demo identities must clearly distinguish them from real customers.

Use an explicit naming convention, such as:

- `DEMO — أحمد محمد`
- `Demo Workspace`
- `demo.teacher@example.test`

Never use real students' names, real parent contact details, actual credentials, private files, or data copied from production.

Synthetic contact numbers must not cause messages to be sent to real recipients.

## 10.5 Account Creation

When asked to create a usable demo account:

- Use the application's actual authentication and account-creation mechanisms whenever practical.
- Use the actual running application when the task requires live E2E verification.
- Create unique credentials for the demo account.
- Never reuse credentials from another account.
- Never hardcode credentials into source code.
- Never commit credentials.
- Provide the credentials to the user when requested.
- Verify the account is usable before claiming success.
- Verify login when feasible.
- Document the account environment and limitations.

The agent may use browser automation or supported tools to create and verify the account.

The agent should not require the user to manually perform routine steps that the agent is capable of safely performing.

## 10.6 Populate Through the Actual Application

When the objective is to test the product's real user experience, prefer application interaction.

A typical workflow:

1. Open the application.
2. Create or access the demo account.
3. Authenticate.
4. Navigate through actual application screens.
5. Populate records using the real UI.
6. Verify the records persisted.
7. Navigate through dashboards and reports.
8. Verify statistics and calculations against the underlying records.
9. Test major user workflows.
10. Identify broken, unavailable, or incomplete functionality.

Use browser automation, UI interaction, or available application tools when capable of performing the requested workflow.

Do not assume database insertion is equivalent to testing the application.

## 10.7 Database Population Is Permitted

Direct database population may be used when:

- UI creation is impractical for large datasets.
- The task explicitly requests a populated environment.
- A supported seed or fixture mechanism is appropriate.
- Data volume would make UI population unnecessarily slow.

However:

- Respect foreign keys and business invariants.
- Prefer supported seed, fixture, service, or repository mechanisms.
- Never insert data into real users' workspaces.
- Never modify real user records to create demo scenarios.
- Never bypass security in a way that hides defects.
- Verify resulting data through the application when feasible.

Database-generated data alone is not proof that the UI workflows work.

## 10.8 Environment Safety

Development, staging, isolated QA, and explicitly designated demo environments are appropriate targets.

Production requires special care:

- Never create demo data in a real user's workspace.
- Never create fake records in an existing teacher account.
- Never trigger external communications.
- Never trigger actual payments.
- Never interfere with real billing.
- Never perform destructive operations.
- Never bypass tenant isolation.
- Ensure demo accounts have an isolated tenant/workspace.

When a task explicitly requests a demo account in a deployed application, an agent may create an isolated demo workspace if the environment supports it and the operation has no uncontrolled external, financial, or destructive side effects.

If the environment cannot safely isolate demo data, stop and explain the blocker.

Do not use production data to populate a demo account.

## 10.9 Demo Data Is Not Production Evidence

Demo data must never be used to:

- Inflate production analytics.
- Claim actual customer usage.
- Claim actual revenue.
- Fabricate testimonials.
- Claim real attendance.
- Claim real engagement.
- Misrepresent product capabilities.
- Make production financial reports appear larger.
- Contaminate real billing.

Demo accounts must remain clearly distinguishable from real customers.

## 10.10 Demo Completion Report

When creating a demo environment, report:

- Login URL.
- Username/email.
- Password, if requested.
- Environment.
- Workspace name.
- Categories populated.
- Approximate record counts.
- Workflows verified.
- Features unavailable or not implemented.
- Whether creation occurred through UI, API, or database fixtures.
- Any limitations.

Never claim fully populated if important supported categories were skipped.

Never claim fully tested if only data creation was performed.

## 10.11 Demo Cleanup

Demo data may be removed when explicitly requested.

Before cleanup:

- Identify the exact demo account and workspace.
- Verify it is not a real user account.
- Verify cleanup is scoped to the demo environment.
- Preserve unrelated data.
- Use supported cleanup mechanisms when available.
- Report what was removed.

Never automatically delete a demo account after a task.

---

# 11. Testing Policy

Testing includes more than automated tests.

Agents are expected to verify software through appropriate means, including:

- Unit tests.
- Integration tests.
- Database tests.
- API tests.
- Browser-based E2E tests.
- Manual UI interaction.
- Demo account creation and population.
- Real application workflows in isolated environments.
- Regression testing.
- Visual verification.

Testing is not prohibited merely because it requires interacting with a running application, creating accounts, or creating records.

## 11.1 Automated Tests

Automated tests should be:

- Deterministic.
- Independent.
- Free of uncontrolled real network calls.
- Free of real clock dependencies unless the clock is injected.
- Free of ordering assumptions.
- Free of shared mutable fixtures.
- Representative of actual behaviour.

## 11.2 E2E Testing

E2E testing may interact with a running application through a browser, API, or other supported interface.

Agents may:

- Create accounts.
- Log in.
- Navigate screens.
- Submit forms.
- Create records.
- Edit records.
- Execute actual workflows.
- Verify persisted state.
- Test user-facing behaviour.

E2E testing must use appropriate environments and isolated test identities.

Never trigger actual payments, real external communications, destructive operations, or uncontrolled side effects without explicit authorization.

## 11.3 Regression Coverage

Every bug fix should include a regression test that reproduces the original failure whenever practical.

Every new behaviour should include appropriate coverage for:

- Happy path.
- Validation failures.
- Authorization failures.
- Boundary conditions.
- Failure conditions.
- Tenant-isolation implications.
- Concurrency and duplication, where relevant.

Tests must not be skipped, disabled, weakened, or rewritten merely to make a change pass.

If a test is genuinely incorrect, fix it in the same change and explain why.

## 11.4 Testing Must Match Risk

A small isolated UI change may require focused tests and linting.

A business-logic change requires relevant unit and integration tests.

A tenant-scoped query requires real database isolation testing.

An authorization change requires the permission matrix.

A schema or migration change requires database validation and migration testing.

A user-facing workflow may require browser-based verification.

A demo-account creation task requires verifying the account and created data through the application when feasible.

A release candidate requires the full release gate.

Risk-based verification does not waive release requirements.

---

# 12. Required Pre-Completion Gate

For code changes, run all required checks before declaring completion.

```bash
npm run lint
npm run typecheck
npm test
npm run test:integration
npm run build
```

A code change is not complete until the required gate passes or a blocker is explicitly reported.

For operational tasks that do not modify code, run only the checks relevant to the task. Do not require unrelated build or test commands for account creation, demo population, UI exploration, or operational verification.

## 12.1 Local Database

The local database is the pinned embedded PostgreSQL, not a globally installed server.

```bash
npm run db:dev:start
npm run db:migrate
npm run db:seed
npm run db:dev:stop
```

The seed must refuse execution unless:

- `APP_ENV=local`.
- The host is loopback.

Never add the seed command to a deployment command.

## 12.2 Additional Checks

| Change | Additional verification |
|---|---|
| Route added or changed | Registry entry and regenerated matrices |
| Table changed | Migration, schema validation, updated DATA_MODEL.md |
| Dependency added | ADR, version pin, lockfile |
| Tenant query changed | Real database isolation tests |
| Permission changed | Permission matrix for relevant roles |
| User-facing change | Arabic/English, RTL/LTR, light/dark, empty/loading/error states |
| Financial behaviour changed | Reconciliation, boundaries, duplication, history, compensation tests |
| Authentication changed | Session, authorization, and security tests |
| Logging/error changed | Redaction tests |
| External integration changed | Adapter tests, timeout, retry, sanitized failures |
| Demo account created | Login, data persistence, relationships, dashboard and workflow verification |
| UI workflow changed | Browser or equivalent E2E verification when feasible |

Never weaken a check, lint rule, test, or type constraint to make a task pass.

---

# 13. Engineering Conventions

## 13.1 Versions

Stack and versions are pinned in `docs/ARCHITECTURE.md` §3.

- Never install `latest`.
- Never move to a release candidate.
- Prisma 8 is not approved.
- Do not upgrade dependencies without a concrete requirement and ADR.

## 13.2 Prisma

- The project is ESM.
- The client is generated with an explicit output.
- `prisma.config.ts` imports `dotenv/config` explicitly.
- `prisma generate` is an explicit build step.
- Seed execution is explicit.
- `$use` middleware does not exist.

## 13.3 Next.js

This repository uses Next.js 16.

- Turbopack is the default.
- Request APIs are async.
- `src/proxy.ts` replaces `middleware.ts`.
- `next lint` is removed.
- ESLint runs independently.

Before writing Next.js code, consult the documentation bundled with the installed version:

`node_modules/next/dist/docs/`

Read the specific guide relevant to the task. Do not rely on remembered conventions from older versions.

## 13.4 Tenant-Scoped Database Access

Every tenant-scoped read or write must run inside the approved scoped transaction.

```ts
return db.$transaction(async (tx) => {
  await tx.$executeRaw`
    SELECT set_config('app.workspace_id', ${workspaceId}, true)
  `;

  return tx.student.findMany({
    where: { workspaceId },
  });
});
```

Never make network calls inside a database transaction.

## 13.5 Validation

- One Zod schema per operation.
- Schemas live beside the module.
- Shared schemas may be used by client and server.
- Client validation is advisory.
- Server validation is authoritative.

## 13.6 Styling

- Tailwind v4.
- CSS-first configuration.
- Colours come from design tokens.
- CSS uses logical properties only.
- Physical direction properties are prohibited by lint.

Use logical layout properties such as `ms-*`, `pe-*`, `start-*`, and `text-align: start`.

## 13.7 i18n

- Every user-facing string comes from the message catalogue.
- Arabic and English must remain complete.
- Missing keys must fail validation or build.
- Dates, numbers, and currency are formatted with `Intl` through `next-intl`.
- Never hardcode locale assumptions into business logic.

## 13.8 Errors

Use the approved error envelope defined in `ARCHITECTURE.md` §7.

Errors must contain:

- Stable error code.
- Message key.
- Optional field-level details.

Never expose:

- Stack traces.
- Internal exception messages.
- Raw database errors.
- Sensitive information.

## 13.9 Third-Party Integrations

All third-party calls must go through adapter interfaces.

Each integration must have:

- A timeout.
- An appropriate retry policy.
- Sanitized failures.
- Deterministic fakes for tests.
- No network calls inside database transactions.

Never expose credentials to the client.

Do not silently change provider behaviour, pricing, or data handling.

---

# 14. UI Quality Requirements

A feature is not complete because a page renders.

Every user-facing change must be evaluated for:

- Correct workflow.
- Mobile usability.
- Accessibility.
- Arabic RTL correctness.
- English LTR correctness.
- Loading state.
- Empty state.
- Error state.
- Success state.
- Permission-restricted state.
- Responsive layout.
- Dark and light themes.
- Data accuracy.
- Clear feedback.
- No misleading capability claims.

Prefer functional, consistent interfaces over decorative complexity.

Do not add visual elements that imply nonexistent functionality.

Do not use placeholder controls that look functional but do nothing.

---

# 15. Documentation Requirements

Documentation must describe the actual system.

- Every requirement has an identifier.
- Every flow has an identifier.
- Every assumption has an identifier.
- Every open question has an identifier.
- Every decision has an identifier.
- Every defect has an identifier.
- Diagrams use Mermaid and must render.

Update documentation when behaviour or architecture changes.

At minimum:

| Change | Documentation |
|---|---|
| Business rule change | Requirements, flows, assumptions, or relevant source |
| Schema change | DATA_MODEL.md |
| Architecture change | ARCHITECTURE.md and ADR |
| Milestone progress | STATUS.md |
| Integration change | INTEGRATIONS.md |
| Security change | SECURITY_AND_PRIVACY.md |
| New unresolved product decision | OPEN_QUESTIONS_AND_ASSUMPTIONS.md |

Do not document intended behaviour as implemented behaviour.

Do not mark an item completed in `STATUS.md` unless its exit condition has been met.

---

# 16. Git and Repository Safety

Before making changes, inspect the repository state.

```bash
git status --short
git diff
```

Rules:

- Preserve existing uncommitted changes.
- Never overwrite work you did not create.
- Never revert unrelated modifications.
- Never discard changes merely to obtain a clean working tree.
- Never use destructive Git commands without explicit approval.
- Never stage unrelated files.
- Never commit unless explicitly requested.
- Never push unless explicitly requested.
- Never create or delete branches unless explicitly requested.
- Never commit credentials, local environment files, generated secrets, or private data.

Before completing a code task, inspect the final diff.

The final diff must contain only intended changes.

If the repository was already dirty, report relevant pre-existing changes when they affect the task.

---

# 17. When You Are Unsure

1. Check the relevant specifications.
2. Check the implementation and tests.
3. Check relevant ADRs.
4. Consult official documentation for version-specific behaviour.
5. Identify conflicts or missing decisions.
6. Apply a documented conservative default only when it exists.
7. If a new product or business decision is required, stop and ask.
8. If a legal decision is required, stop and request legal review.

Never turn uncertainty into an undocumented assumption.

Do not ask the user questions whose answers can be determined through safe repository investigation.

Do not unnecessarily interrupt the user for routine implementation decisions already covered by the architecture.

---

# 18. Definition of Done

A task is complete only when:

- The correct outcome was delivered.
- The requirement was satisfied.
- The root cause was addressed where applicable.
- The change stayed within approved scope.
- Relevant tests or verification prove the behaviour.
- Tenant isolation and authorization remain intact.
- Required checks passed, or blockers are clearly reported.
- The final diff contains only intended changes.
- No secrets, generated artifacts, or unrelated changes were introduced.
- Documentation reflects the actual implementation.
- Known limitations are reported.
- No fake functionality or misleading claims remain.

For demo and operational tasks:

- The requested account or operation actually exists.
- The result is verified.
- Credentials are provided when requested.
- The environment is identified.
- Synthetic data is clearly distinguished.
- Limitations are reported.

The standard is not:

"The agent finished writing code."

The standard is:

**The requested outcome is correct, verified, secure, maintainable, and honestly reported.**

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
