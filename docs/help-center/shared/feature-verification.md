# Feature verification matrix

Internal document. It records what Kashkol actually implements, the evidence used, and whether a public article was written.

**Status legend**

- **Live** — implemented and reachable in the current app.
- **Live (conditional)** — implemented, but only works when the environment is configured.
- **Partial** — present but limited; the article states the limit.
- **Planned** — shown in navigation as planned; not usable. Not documented as live.
- **Owner only** — hidden from assistants by design.
- **Not present** — not implemented; no article.

**Evidence** is the code or message catalogue that proves the behaviour. Documentation must be re-verified when these change.

---

## Navigation and access

| Area | Status | Evidence | Article |
|---|---|---|---|
| Dashboard (`/app`) | Live | `src/app/[locale]/app/page.tsx`, `Dashboard.*` | `getting-started/03-dashboard-tour` |
| Students | Live | `src/app/[locale]/app/students/page.tsx`, `Students.*` | `students/*` |
| Groups | Live | `src/app/[locale]/app/groups/page.tsx`, `groups/[groupId]` | `groups/*` |
| Sessions / schedule | Live | `src/app/[locale]/app/sessions/page.tsx`, `Sessions.*` | `calendar/*` |
| Calendar | Live | `src/app/[locale]/app/calendar/page.tsx`, `components/calendar/calendar-view.tsx` | `calendar/01` |
| Attendance | Live | `sessions/[sessionId]/page.tsx`, `Sessions.attendance.*` | `attendance/*` |
| Homework | Live | `app/homework/page.tsx`, `Academics.homework.*` | `homework/01` |
| Assessments (paper + online) | Live | `app/assessments/page.tsx`, `Academics.assessments.*`, `Academics.onlineExams.*` | `exams/*` |
| Forms & surveys | Live | `app/[locale]/forms/*`, `forms.*` | `forms/*` |
| Student follow-up | Live | `app/follow-ups/page.tsx`, `Academics.followups.*` | `analytics/04` |
| Reports | Live (conditional: PDF) | `app/reports/page.tsx`, `Reports.*` | `analytics/01` |
| WhatsApp weekly reports | Live (conditional: delivery) | `app/reports/whatsapp/page.tsx`, `WhatsappReportsPage.*` | `analytics/02` |
| Performance intelligence | Live | `app/performance/*`, `Performance.*` | `analytics/03` |
| Files / learning materials | Live (conditional: storage + scan) | `app/files/page.tsx`, `Files.*` | `files/01` |
| Parent updates | **Planned** | `nav.ts` status `planned`, milestone M1 | **Not documented** |
| Team | Live | `app/team/page.tsx`, `Team.*` | `assistants/*` |
| Audit / activity log | Live | `app/audit/page.tsx`, `Audit.*` | `account/02` (settings) + `troubleshooting` |
| Session receipts | Live, owner only | `app/payments/page.tsx`, `Payments.*` | `finance/01` |
| Settings | Live | `app/settings/page.tsx`, `Workspace.*`, `AcademicTerms.*` | `account/02` |
| Billing | Live, owner only, manual | `app/billing/page.tsx`, `TeacherBilling.*` | `finance/02` |
| Account & preferences | Live | `app/account/page.tsx`, `Account.*` | `account/01` |
| Student portal | Live | `portal/student/page.tsx`, `Portal.student.*` | `portal/01` |
| Parent portal | Live | `portal/parent/page.tsx`, `Portal.parent.*` | `portal/02` |
| Parent portal performance report | Live | `portal/parent/performance/page.tsx`, `Performance.parent.*` | `portal/02` |
| Public exam link | Live | `exam/[token]/page.tsx`, `PublicExam.*` | `exams/03` |
| Platform admin | Live, platform operators only | `platform-admin/page.tsx`, `PlatformAdmin.*` | Not customer-facing |

---

## Detailed verification notes

### Authentication and onboarding

- Sign up, sign in, verify email, forgot/reset password, and complete-phone exist under `src/app/[locale]/(auth)/`.
- Sign-up creates a free teacher account; payment does not gate access (see `sign-up/page.tsx` comment and `TeacherBilling.subtitle`).
- A signed-in teacher without a workspace is routed to `/workspace/new`.
- Social sign-in (Google/Facebook) only appears when configured; the account page states it is not configured otherwise.

### Students

- Add, edit, archive, restore, search, filter by group/grade/status, sort, paginate.
- Duplicate detection by phone or name with "Add anyway".
- Import from CSV/XLSX with column detection in Arabic or English, per-row validation, group mapping, "all or nothing" or "valid rows only", error report download, and Windows-1256 conversion notice.
- Export the current filtered list, protected against spreadsheet formula injection.
- Student profile tabs include enrollment, attendance history with correction revisions, assessment scores, notes, and portal access panel.
- Progress over time is computed from real attendance, assessment, and homework records; months without records are not invented.

### Groups

- Create/edit group with subject, grade, capacity, weekly slots, room, colour, teacher note.
- Schedule-conflict detection across groups with an explicit "create anyway".
- Enroll, remove (history kept), and transfer a student (previous enrollment closed, not deleted).
- Capacity is a target, not a hard block.

### Sessions and attendance

- Weekly/day/month/agenda calendar, Saturday-start week.
- Create one-off sessions, generate sessions, edit single occurrence or series, reschedule single/series, cancel single/series; reason required for cancel.
- Attendance marks: present, late, absent, excused. Unrecorded students remain unrecorded.
- QR check-in marks present only; codes can be issued and rotated; scanning via camera or manual token.
- Corrections after close require a reason and keep revision history.
- Closing a session finalises the roster and prepares a guardian update; it also captures whether the session had homework and/or an exam for the weekly WhatsApp report.
- Independent sessions support adding students, guest students, creating a new student, and per-session price.
- Session revenue is visible to the owner only.

### Homework

- Teacher creates homework for a group or selected students, with title, due date, instructions, optional max grade, and allowed resources.
- Per-student status: not submitted, submitted, late, excused; private feedback; optional score.
- Students can attach scanned files from the student portal; the teacher records status and feedback.

### Assessments and exams

- Paper assessments: group, title, type (paper exam, quiz, test, other), date, maximum, optional extra credit, teacher note.
- Result status: graded, missing grade, excused, not taken. Averages count graded results only; missing/excused/not-taken are excluded, not zero.
- Marks can be locked and unlocked (unlock requires a reason).
- Online exams: group or selected students, availability window, optional time limit, max attempts, result visibility policy (manual, immediate, after window), MCQ/true-false/short-answer/essay questions, deterministic grading, teacher preview and answer key, manual grading and correction reason.
- Public exam link identifies the student by registered phone number; result visibility follows the teacher policy. No lockdown claim is made anywhere.
- Bulk grade entry per group and student progress pages exist.

### Reports, performance, follow-up

- Report types available depend on permission: attendance, enrollment, academics, homework; payments and session revenue only for the owner.
- Reports default to the current term when terms exist; export includes the active filters only (not the comparison).
- Export formats CSV, XLSX, PDF; PDF may be unavailable if rendering is not configured. Export limit is 5,000 rows.
- WhatsApp reports: per-session report status; attendance auto-message toggle; Friday auto-send toggle (Egypt time GMT+2); "send ready", "force send all", per-student behavior and notes; report options (homework/exam included).
- Delivery depends on a configured WhatsApp provider. When not configured, the app directs the user to "Open in WhatsApp" for manual sending.
- Performance intelligence is computed from graded assessment records; shows "insufficient data" instead of inventing trends; thresholds are workspace settings.
- Student follow-up flags are deterministic (repeated absences, overdue homework, declining assessments), not AI judgements; follow-up tasks have an owner, due date, private note, and outcome.

### Forms

- Create form, add sections, add questions (short answer, long answer, multiple choice, checkboxes, dropdown, number, date, time, file upload, rating, linear scale), logic rules, page breaks.
- Settings: identified/anonymous submission, public slug, confirmation message, accepting responses, multiple submissions, shuffle questions, progress bar.
- Publish, duplicate, archive, copy public link.
- A form becomes read-only after responses are received; duplicate it to edit.
- Public share link only accepts anonymous responses.
- Analytics: total responses, average answers, mode split, responses over time, per-question breakdown.

### Files and video

- Upload PDF, PNG, JPG, DOCX, XLSX, PPTX up to 25 MB.
- Access scope: teacher only, selected groups, selected students.
- Uploads disabled when private storage is not configured or malware scanning (ClamAV) is unavailable.
- Files are blocked from download until scanned clean.
- Recorded video lessons require an external provider (Cloudflare Stream). When not configured, no videos are shown and the section says so.

### Team and permissions

- Owner invites assistants by email; invitations expire after 7 days and require a verified email.
- Permissions are per resource with read/write: students, student portal credentials, grades, groups, sessions, attendance, homework, learning materials, parent communication, exports, integrations/parent notifications, workspace settings, team, audit history, forms.
- No permissions are granted by default.
- Suspend, reactivate, revoke and remove an assistant; sessions are revoked on suspend/remove.
- An account with an active membership in another workspace cannot join a second one.

### Money

- Session receipts: record amount in EGP, method (cash, transfer, other with custom name), date, note, optional session link. Owner only; assistants get a not-found page.
- Platform billing: 4.99 EGP per qualifying student (two qualifying sessions in a rolling 30-day period including a session in the billed Cairo month). Present and late marks count; absent, excused, and cancelled do not.
- Payment is a manual InstaPay transfer plus a WhatsApp screenshot; a submission is only a claim until a platform administrator verifies it.
- Educational access is never removed for an unpaid invoice.

### Portals

- Student portal: sessions, homework submission with up to 5 files (25 MB each), online exams, published grades, attendance, shared materials, notifications, notification center, optional PWA install.
- Parent portal: schedule changes, upcoming/recent sessions, attendance, published grades, homework, materials, notifications, performance report (CSV/XLSX/PDF).
- Verified invitation links are single-use, valid 24 hours, and bound to the recipient email. Accounts are never linked by guessing name or phone.
- Student portal credentials: phone number plus a generated password shown once; can be enabled, disabled, regenerated.
- Teachers can preview the parent portal (clearly labelled as preview; no parent session).

### Notifications and settings

- In-app notification center with unread counts and mark-as-read.
- Teacher alert rules (at-risk, unrecorded session, homework due, pending grades) with cooldown and optional daily email digest.
- Parent notification preferences with quiet hours in the workspace timezone.
- Workspace settings: identity, at-risk/inactive thresholds, timezone, default language, theme, currency (EGP only).
- Academic terms: workspace-wide or per-grade, with overlap rejection.
- Data backup/restore (owner only): JSON archive export and guarded restore requiring typing `RESTORE`.

---

## Explicitly not available (do not document as working)

- **Parent updates** (`/app/parent-updates` style entry): nav shows `planned · M1`. Not usable.
- **Fake or simulated integrations**: no mocked WhatsApp, payments, QR, or video. When unconfigured, the app disables or explains.
- **Online exam lockdown / anti-cheat**: explicitly not claimed.
- **Non-EGP currency**: not supported in this release.
- **Unlimited video storage**: not offered; bounded per workspace.
- **Profile editing on the account page**: marked as not available in this milestone.
- **Automatic payment approval**: never; always manual verification.
