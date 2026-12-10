# QA report — Kashkol Help Center

Internal document. It records what was reviewed, what was published, what remains unverified, and what should happen next.

Last reviewed: December 2026.
Scope: `docs/help-center/` only. No product code, schema, message catalogue, or production data was changed.

---

## 1. Corpus at a glance

| Item | Count |
|---|---|
| Customer articles in Arabic | 38 |
| Customer articles in English | 38 |
| Language indexes | 2 (`ar/README.md`, `en/README.md`) |
| Shared reference documents | 7 (root README, template, terminology, feature verification, documentation status, screenshot checklist, this report) |

Every customer article exists in both languages and follows the same template structure:

1. Title
2. What you'll learn
3. What this feature is
4. When to use it
5. Before you start
6. Step by step
7. What you should see
8. Common mistakes
9. Troubleshooting
10. Related articles
11. Screenshots to capture

Arabic articles use Egyptian Arabic and RTL formatting. English articles use plain English and LTR formatting. They are written independently, not translated word for word.

---

## 2. What is documented

| Category | Articles | Verification status |
|---|---|---|
| Getting started | Create your account and sign in · Set up your workspace · Dashboard tour | Live |
| Students | Add a student · Find and manage students · Student profile and progress · Import and export | Live |
| Groups | Create a group · Enroll, transfer, and independent students | Live |
| Calendar & sessions | Schedule and calendar views · Create, edit, reschedule, and cancel sessions | Live |
| Attendance | Take attendance · QR check-in · Correct attendance and close a session | Live |
| Homework | Homework overview | Live |
| Exams & assessments | Assessments overview · Paper assessments · Online exams | Live |
| Reports & analytics | Reports and exports · WhatsApp weekly reports · Performance intelligence · Student follow-up | Live; delivery and PDF are conditional |
| Forms | Forms overview and editor · Publish, share, and review responses | Live |
| Assistants & permissions | Invite an assistant · Roles and permissions | Live |
| Files | Upload and share learning materials | Live; storage, scanning, and video are conditional |
| Communication | Message outbox and notifications | Live; WhatsApp delivery is conditional |
| Portals | Student portal · Parent portal | Live |
| Financial records | Session receipts · Platform billing | Live; owner only; billing is manual |
| Account & settings | Account and preferences · Workspace settings and terms | Live; profile editing is unavailable |
| Troubleshooting | Sign-in · Permissions · File uploads · Data or numbers | Live |

Cross-links between articles were checked with a script. All relative Markdown links resolve to an existing file.

---

## 3. Deliberately not documented as working features

| Item | Why it is withheld |
|---|---|
| Parent updates (`التواصل مع أولياء الأمور`) | Navigation marks it **planned · M1**. It is not usable, so no article presents it as live. |
| Platform administration console | Restricted to platform operators, not teachers or assistants. |
| Online exam lockdown or anti-cheat | The product explicitly does not claim this capability. |
| Non-EGP currencies | Not supported in this release. |
| Unlimited video storage | Not offered; limits are per workspace. |
| Profile editing on the account page | Explicitly unavailable in this milestone. The account article states this. |
| Final legal terms | The Terms of Service and Privacy Notice are drafts pending legal review. The workspace article presents them as drafts. |

No article invents a button, route, permission, calculation, integration, or delivery guarantee.

---

## 4. Requires manual verification before screenshots are published

These flows are implemented and were verified by reading routes, services, and message catalogues, but were **not exercised end to end against a running instance** during this documentation pass:

1. Student import with a real CSV/XLSX file, including Windows-1256 encoding.
2. Excel and PDF export download from Reports.
3. WhatsApp test message and weekly report delivery.
4. QR camera scanning on a physical device. Manual token input is verifiable without a camera.
5. File upload, scan completion, and download.
6. Recorded video playback with a configured provider.
7. Data backup export and restore.
8. Parent portal invitation acceptance with a real email inbox.
9. Online exam attempt from a student account through the public link.
10. Assistant invitation acceptance end to end.

For each item, a human should confirm that the live screen matches the article before capturing screenshots.

---

## 5. Screenshot status

- The shared [screenshot checklist](./screenshot-checklist.md) defines **99 real screenshots**, each with a route and an action.
- **0 of 99 screenshots have been captured.** `docs/help-center/assets/` has not been created yet.
- Every article includes a screenshot table naming the screen, route, and action.
- No mockup, design file, or fabricated image is used anywhere.
- Screenshot rules require a demo workspace with fictional data, Arabic captured first, English second, and no visible passwords, tokens, or real phone numbers.

This is the largest remaining gap between the written documentation and a finished visual help center.

---

## 6. Arabic and English completeness

| Check | Result |
|---|---|
| Article parity | 38 Arabic and 38 English articles, matching paths |
| Required sections | All articles contain the full template |
| Internal links | All relative links resolve |
| Arabic tone | Egyptian Arabic, beginner-friendly, RTL-safe |
| English tone | Plain English, short sentences |
| Mixed-language leftovers | One Spanish word was found in `ar/groups/02-enroll-transfer-and-independent-students.md` and corrected to Arabic |
| Untranslated UI labels | Articles quote the real Arabic and English catalogue strings, not invented translations |

Known Arabic gaps: none in coverage. Some runtime-only states (for example a live scan transition or a provider delivery callback) are described from catalogue strings and need visual confirmation.

Known English gaps: none in coverage. The same runtime-only states need visual confirmation.

---

## 7. What was verified, and how

Verified by inspecting the current app and its source of truth:

- App Router pages and route structure.
- Sidebar navigation, including the **planned** status of Parent updates.
- Roles and permissions, including owner-only money, billing, and data tools.
- Settings tab visibility for workspace, team, terms, sessions, notifications, and data.
- Exact Arabic and English UI strings from `messages/ar.json` and `messages/en.json`.
- Form lifecycle: draft, published, archived, read-only after responses, anonymous public link.
- Portal invitation rules: single use, 24 hours, bound to the invited email.
- Student credential rules: phone number plus a one-time password shown once.
- File types, 25 MB limit, malware scan gate, and the video provider gate.
- Attendance marks, corrections with a reason, session close, and QR present-only check-in.
- Money rules: EGP only, append-only receipts, 4.99 EGP qualifying-student billing, manual verification.
- Report types, term defaulting, 5,000-row export limit, and conditional PDF.
- Sign-in error states, email verification, session limits, and portal-account rejection.

Not verified at runtime: the ten flows in section 4.

---

## 8. Honesty review

- Conditional capabilities are labelled as conditional: WhatsApp delivery, PDF export, video hosting, private storage, malware scanning, and social sign-in.
- Manual processes are described as manual: InstaPay transfer verification and WhatsApp report sending.
- No article claims automatic payment approval, SMS delivery, exam lockdown, unlimited storage, or fake analytics.
- No customer article exposes internal file paths, environment variable names, permission keys, or database details.
- No real student, guardian, or teacher data appears in any article.
- Screenshot instructions explicitly require synthetic demo data and forbid real credentials or phone numbers.

---

## 9. Known limitations stated in the articles

- WhatsApp delivery depends on configuration; **Open in WhatsApp** is the manual fallback.
- PDF export may be unavailable; CSV and XLSX remain available.
- File upload needs configured private storage and malware scanning.
- Recorded video needs an external provider and is bounded by workspace limits.
- Online exams are browser-based and provide no device lockdown.
- Platform billing is manual and is confirmed only after human verification.
- Profile editing is unavailable in this milestone.
- Legal pages are drafts pending legal review.
- Parent updates are planned for M1 and are not usable.
- Assistants cannot access money, billing, or data restore, by design.

---

## 10. Recommended next tasks

1. **Create the demo workspace and capture screenshots.** Start with getting started, students, groups, calendar, and attendance in Arabic, then repeat in English.
2. **Run the ten manual verification flows** and correct any article that differs from the live screen.
3. **Add the captured images** to the articles and update the screenshot tables to embed them.
4. **Write a dedicated audit-history article** if the audit page becomes a primary support topic. Today it is covered inside workspace settings and permission troubleshooting.
5. **Re-verify navigation and labels** whenever `nav.ts`, `messages/ar.json`, or `messages/en.json` change.
6. **Publish a Parent updates article** only after the M1 feature becomes usable.
7. **Replace legal draft notices** after legal review, and update the workspace article at the same time.
8. **Add a small screenshot index page** once images exist, so support staff can find them by category.

---

## 11. Method and evidence

Sources used:

- `src/app/[locale]/**` route and page structure.
- `src/lib/navigation/nav.ts` for sidebar items and planned status.
- `src/modules/tenancy/types.ts` for roles and permission resources.
- Settings, forms, portal, payments, billing, and account page components.
- `messages/ar.json` and `messages/en.json` for exact user-visible copy.
- `docs/PRODUCT_REQUIREMENTS.md`, `docs/USER_FLOWS.md`, `docs/ARCHITECTURE.md`, and related specifications for business rules.
- A scripted check of every relative link in `docs/help-center/`.

Verification performed:

- All 76 customer articles present and paired.
- All ten template sections present in both languages.
- All relative links resolve.
- No product code changed; only documentation files were added or edited.

---

## 12. Change log for this pass

- Added the complete Arabic and English article set.
- Added `ar/README.md` and `en/README.md` category indexes.
- Added shared template, terminology, feature verification, documentation status, and screenshot checklist.
- Corrected one stray Spanish word in the Arabic groups article.
- Added the missing teacher-facing expected-result section to the online exams article in both languages.
- Corrected the screenshot checklist so teacher alert rules point to the **Workspace** settings tab, matching the live settings page.
- Added this QA report.

Nothing in this pass was committed, pushed, or deployed.
