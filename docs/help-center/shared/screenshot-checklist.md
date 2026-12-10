# Screenshot checklist

Use this list to capture **real** screenshots from a running Kashkol instance. Do not use mockups, design files, or fabricated screens.

## Rules

- Use a demo workspace with clearly fictional data. Never capture real students or guardians.
- Capture Arabic first, then the same screen in English.
- Recommended size: 1440 × 900 desktop, plus one mobile width (390 × 844) for attendance, portals, and forms.
- Crop out browser chrome and any personal bookmarks.
- Save as PNG with the naming pattern below.
- Store in `docs/help-center/assets/screenshots/` (create the folder when capturing).
- Never show a password, token, one-time credential, or a real phone number.

Naming: `<category>-<article>-<screen>-<lang>.png`, for example `students-add-student-modal-ar.png`.

---

## Getting started

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 1 | Sign up | `/en/sign-up` and `/ar/sign-up` | Empty form with fields visible | `getting-started-signup-{lang}.png` |
| 2 | Verify email notice | `/en/verify-email` | After sign-up, before verification | `getting-started-verify-{lang}.png` |
| 3 | Sign in | `/en/sign-in` | Empty form | `getting-started-signin-{lang}.png` |
| 4 | Create workspace | `/en/workspace/new` | Filled with demo values (not submitted) | `getting-started-workspace-new-{lang}.png` |
| 5 | Dashboard, Today tab | `/en/app` | Demo workspace with today's sessions and attention center | `getting-started-dashboard-today-{lang}.png` |
| 6 | Dashboard, Analytics tab | `/en/app` | Switch to "Analytics & overview" | `getting-started-dashboard-analytics-{lang}.png` |
| 7 | Getting-started checklist | `/en/app` | The setup progress card | `getting-started-checklist-{lang}.png` |

## Students

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 8 | Students list | `/en/app/students` | At least 8 demo students | `students-list-{lang}.png` |
| 9 | Add student modal | `/en/app/students` | Click "Add student", fill first/last name and guardian phone | `students-add-modal-{lang}.png` |
| 10 | Duplicate warning | `/en/app/students` | Add a student with an existing phone | `students-duplicate-warning-{lang}.png` |
| 11 | Import preview | `/en/app/students` | Click "Import", upload a demo CSV, show row preview and group mapping | `students-import-preview-{lang}.png` |
| 12 | Export modal | `/en/app/students` | Click "Export" | `students-export-{lang}.png` |
| 13 | Student profile | `/en/app/students/<id>` | Demo student with enrollment and attendance | `students-profile-{lang}.png` |
| 14 | Progress over time | `/en/app/students/<id>/progress` | Date range with at least 3 months of records | `students-progress-{lang}.png` |

## Groups

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 15 | Groups list | `/en/app/groups` | 3–4 demo groups | `groups-list-{lang}.png` |
| 16 | Create group form | `/en/app/groups` | Click "Create group", show subject, grade, capacity, weekly slots | `groups-create-{lang}.png` |
| 17 | Conflict warning | `/en/app/groups` | Overlap a slot with an existing group | `groups-conflict-{lang}.png` |
| 18 | Group details / roster | `/en/app/groups/<id>` | Show enrolled students and upcoming sessions | `groups-details-{lang}.png` |
| 19 | Enroll student modal | `/en/app/groups/<id>` | Click "Enroll student" | `groups-enroll-{lang}.png` |
| 20 | Transfer student modal | `/en/app/groups/<id>` | Choose a destination group | `groups-transfer-{lang}.png` |

## Calendar and sessions

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 21 | Week view | `/en/app/calendar` | Week with several scheduled sessions | `calendar-week-{lang}.png` |
| 22 | Day view | `/en/app/calendar` | Switch to day view | `calendar-day-{lang}.png` |
| 23 | Agenda view | `/en/app/calendar` | Switch to agenda | `calendar-agenda-{lang}.png` |
| 24 | Create session | `/en/app/sessions` | Open "Create session", show one-off option and price | `sessions-create-{lang}.png` |
| 25 | Reschedule dialog | `/en/app/sessions` | Open a session, choose "Reschedule this occurrence" | `sessions-reschedule-{lang}.png` |
| 26 | Cancel dialog with reason | `/en/app/sessions` | Choose "Cancel this occurrence" | `sessions-cancel-{lang}.png` |
| 27 | Complete session | `/en/app/sessions` | Open "Complete session" and the report options | `sessions-complete-{lang}.png` |

## Attendance

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 28 | Attendance roster | `/en/app/sessions/<id>` | Mixed marks: present, late, absent, excused | `attendance-roster-{lang}.png` |
| 29 | Attendance summary | `/en/app/sessions/<id>` | Summary counters and "Close session" | `attendance-summary-{lang}.png` |
| 30 | QR panel | `/en/app/sessions/<id>` | Click "Show QR code" | `attendance-qr-{lang}.png` |
| 31 | Correction dialog | `/en/app/sessions/<id>` | Change a closed mark | `attendance-correction-{lang}.png` |
| 32 | Mobile roster | `/en/app/sessions/<id>` | 390 px width | `attendance-mobile-{lang}.png` |

## Homework

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 33 | Homework list | `/en/app/homework` | Show completion counts | `homework-list-{lang}.png` |
| 34 | Create homework | `/en/app/homework` | Fill group, title, due date, instructions | `homework-create-{lang}.png` |
| 35 | Submission status | `/en/app/homework` | Expand an assignment with per-student status | `homework-status-{lang}.png` |

## Exams and assessments

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 36 | Paper assessments tab | `/en/app/assessments` | History list with averages | `exams-paper-list-{lang}.png` |
| 37 | Create paper assessment | `/en/app/assessments` | Show maximum and extra credit | `exams-paper-create-{lang}.png` |
| 38 | Grade entry | `/en/app/assessments` | Results for a group with statuses | `exams-results-{lang}.png` |
| 39 | Locked marks | `/en/app/assessments` | Lock marks, then show final state | `exams-locked-{lang}.png` |
| 40 | Online exams tab | `/en/app/assessments` | Switch to "Online exams & quizzes" | `exams-online-list-{lang}.png` |
| 41 | Create online exam | `/en/app/assessments` | Question builder with types | `exams-online-create-{lang}.png` |
| 42 | Teacher preview / answer key | `/en/app/assessments` | Click "Preview & Manage" | `exams-online-preview-{lang}.png` |
| 43 | Public exam, phone step | `/en/exam/<token>` | "Access the exam" phone screen | `exams-public-phone-{lang}.png` |
| 44 | Public exam, questions | `/en/exam/<token>` | After identifying a demo student | `exams-public-questions-{lang}.png` |
| 45 | Bulk grade entry | `/en/app/performance/bulk-grades` | Group selected with rows | `exams-bulk-{lang}.png` |

## Reports and analytics

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 46 | Reports form | `/en/app/reports` | Attendance report with term selected | `analytics-reports-{lang}.png` |
| 47 | Report results | `/en/app/reports` | Run report with rows | `analytics-report-rows-{lang}.png` |
| 48 | Export controls | `/en/app/reports` | Show format selector | `analytics-export-{lang}.png` |
| 49 | WhatsApp reports | `/en/app/reports/whatsapp` | Session grid with sent/ready/incomplete | `analytics-whatsapp-{lang}.png` |
| 50 | Session report details | `/en/app/reports/whatsapp` | Expand a session with students | `analytics-whatsapp-details-{lang}.png` |
| 51 | WhatsApp test panel | `/en/app/reports/whatsapp` | Open "Test WhatsApp messages" | `analytics-whatsapp-test-{lang}.png` |
| 52 | Performance overview | `/en/app/performance` | Filters plus charts | `analytics-performance-{lang}.png` |
| 53 | Student performance profile | `/en/app/performance/students/<id>` | History and topic evidence | `analytics-performance-student-{lang}.png` |
| 54 | Class intelligence | `/en/app/performance/classes/<id>` | Comparable students | `analytics-performance-class-{lang}.png` |
| 55 | Follow-up flags | `/en/app/follow-ups` | Attention flags with sources | `analytics-followups-{lang}.png` |
| 56 | Create follow-up task | `/en/app/follow-ups` | Form with owner and due date | `analytics-followup-create-{lang}.png` |

## Forms

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 57 | Forms dashboard | `/en/forms` | Two forms, mixed statuses | `forms-dashboard-{lang}.png` |
| 58 | Form editor | `/en/forms/<id>/edit` | Sections and questions | `forms-editor-{lang}.png` |
| 59 | Form settings panel | `/en/forms/<id>/edit` | Anonymous mode and public slug | `forms-settings-{lang}.png` |
| 60 | Public form | `/en/public/forms/<slug>` | Respondent view | `forms-public-{lang}.png` |
| 61 | Form analytics | `/en/forms/<id>/analytics` | Responses and per-question breakdown | `forms-analytics-{lang}.png` |

## Assistants and permissions

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 62 | Team page | `/en/app/team` | Owner and one assistant | `assistants-team-{lang}.png` |
| 63 | Invite assistant | `/en/app/team` | Email plus permission checkboxes | `assistants-invite-{lang}.png` |
| 64 | Invitation pending | `/en/app/team` | Pending invitation with expiry | `assistants-invite-pending-{lang}.png` |
| 65 | Permission editor | `/en/app/team` | Assistant permission grants | `assistants-permissions-{lang}.png` |
| 66 | Assistant restricted view | `/en/app/payments` signed in as assistant | Not-found / no-access result | `assistants-restricted-{lang}.png` |

## Files

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 67 | Materials library | `/en/app/files` | Active materials with access scope | `files-library-{lang}.png` |
| 68 | Upload form | `/en/app/files` | Title, file, access scope | `files-upload-{lang}.png` |
| 69 | Scan state | `/en/app/files` | A material pending scan, then clean | `files-scan-{lang}.png` |
| 70 | Video section unconfigured | `/en/app/files` | Provider-not-configured notice | `files-video-unconfigured-{lang}.png` |

## Communication

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 71 | Message outbox | `/en/app/settings` → Notifications tab → Outbox | Queued and sent messages | `communication-outbox-{lang}.png` |
| 72 | Delivery logs | `/en/app/settings` → Notifications tab → Delivery logs | Attempts and statuses | `communication-logs-{lang}.png` |
| 73 | Notification center | Top bar bell | Unread notifications | `communication-notifications-{lang}.png` |
| 74 | Alert rules | `/en/app/settings` → Workspace tab | Teacher alert rules and cooldown | `communication-alert-rules-{lang}.png` |

## Portals

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 75 | Portal sign-in | `/en/portal` | Student sign-in form | `portal-signin-{lang}.png` |
| 76 | Student portal home | `/en/portal/student` | Sessions and homework | `portal-student-home-{lang}.png` |
| 77 | Student homework submit | `/en/portal/student` | Homework tab with file upload | `portal-student-homework-{lang}.png` |
| 78 | Student exam list | `/en/portal/student` | Online exams tab | `portal-student-exams-{lang}.png` |
| 79 | Parent portal home | `/en/portal/parent` | Schedule and updates | `portal-parent-home-{lang}.png` |
| 80 | Parent attendance | `/en/portal/parent` | Attendance tab | `portal-parent-attendance-{lang}.png` |
| 81 | Parent grades | `/en/portal/parent` | Published grades tab | `portal-parent-grades-{lang}.png` |
| 82 | Parent performance report | `/en/portal/parent/performance` | Report with export buttons | `portal-parent-performance-{lang}.png` |
| 83 | Portal invitation panel | `/en/app/students/<id>` | Portal access panel with generate link | `portal-invite-panel-{lang}.png` |
| 84 | Portal preview banner | `/en/app/students/<id>/portal-preview` | Preview-only banner | `portal-preview-banner-{lang}.png` |

## Finance

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 85 | Session receipts | `/en/app/payments` | Totals and receipt form | `finance-receipts-{lang}.png` |
| 86 | Receipt history | `/en/app/payments` | Paginated history | `finance-receipt-history-{lang}.png` |
| 87 | Billing summary | `/en/app/billing` | Estimated charge and invoice | `finance-billing-{lang}.png` |
| 88 | Manual transfer form | `/en/app/billing` | Reference, amount, screenshot | `finance-billing-transfer-{lang}.png` |

## Account and settings

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 89 | Account page | `/en/app/account` | Profile, preferences, security | `account-overview-{lang}.png` |
| 90 | Connected accounts | `/en/app/account` | Google/Facebook states | `account-connected-{lang}.png` |
| 91 | Workspace settings | `/en/app/settings` | Identity and thresholds | `account-workspace-settings-{lang}.png` |
| 92 | Academic terms | `/en/app/settings` → Terms | Term list with current badge | `account-terms-{lang}.png` |
| 93 | Data backup | `/en/app/settings` → Data | Backup and restore sections | `account-data-{lang}.png` |
| 94 | Audit history | `/en/app/audit` | Recent events table | `account-audit-{lang}.png` |

## Troubleshooting

| # | Screen | Route | Action to capture | Suggested file |
|---|---|---|---|---|
| 95 | Sign-in error | `/en/sign-in` | Wrong password message | `troubleshoot-signin-error-{lang}.png` |
| 96 | Permission empty state | `/en/app/settings` as assistant without settings read | No-access state | `troubleshoot-permission-{lang}.png` |
| 97 | Upload disabled | `/en/app/files` | Storage or scan unavailable notice | `troubleshoot-upload-disabled-{lang}.png` |
| 98 | Import error report | `/en/app/students` | Skipped rows with reasons | `troubleshoot-import-errors-{lang}.png` |
| 99 | Insufficient data state | `/en/app/performance` | Insufficient data message | `troubleshoot-insufficient-data-{lang}.png` |
