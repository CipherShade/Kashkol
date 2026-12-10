# WhatsApp weekly reports

> **Category:** Reports and analytics
> **Who this is for:** Owner and assistants with parent communication permission
> **Last verified:** December 2026

## What you'll learn

- What a weekly parent report contains.
- How to complete and send reports per session.
- How automatic sending works.
- How to test messages safely.

## What this feature is

Weekly reports summarise a session for each guardian: attendance, and optionally homework and exam score, plus an optional behavior line and teacher note. Reports are sent through WhatsApp.

Sending depends on your WhatsApp configuration. When a provider is not configured, Kashkol does not pretend to send; it offers **Open in WhatsApp** so you can send manually from your own WhatsApp.

## When to use it

- Every week, to keep guardians informed.
- Right after closing a session, when attendance and homework are fresh.
- To resend or force-send a report when needed.

## Before you start

- Permission to read and send parent messages.
- Sessions that have been closed with attendance recorded.
- Homework and exam data if you want those sections included.

## Step by step

1. Open **Reports** and choose the **WhatsApp Reports** tab, or open the weekly reports page.
2. Use the filters: **All sessions**, **Needs completion**, or **Sent / Ready**.
3. Read the session summary: **Sent**, **Ready**, and **Incomplete** counts.
4. Open a session to see its students.
5. For each student, check what is missing:
   - **Attendance missing**,
   - **Homework missing**,
   - **Exam missing**.
6. Optionally add **Behavior & participation** and **Teacher notes**. Both are optional.
7. Choose **Save** to keep changes, or **Send now** to queue that student's report.
8. Use **Send ready (n)** to send all ready reports, or **Force send all** to send everything.
9. To change which sections a session's report includes, open the session details and set **Homework** and **Exam score** to **Yes** or **No**.

## Automatic sending

- **Send attendance message to parents automatically when session finishes** sends an attendance message on close.
- **Send weekly parent reports automatically every Friday (Egypt time, GMT+2)** sends the weekly batch.
- Each toggle saves immediately and shows **Setting updated**.

## Testing messages

1. Open **Test WhatsApp messages**.
2. Enter your own phone number with country code.
3. Choose the attendance status, homework and exam options you want to preview.
4. Choose **Preview** to see the exact message, then **Send test**, or **Open in WhatsApp**.
5. Test messages use sample names, start with a test marker, and are never sent to a real parent.

## What you should see

- A session badge: **Sent**, **Incomplete (n)**, or **Ready for Friday**.
- Per-student status: **Sent**, **Ready**, or **Incomplete**.
- A confirmation when reports are queued, for example **Queued n WhatsApp report(s)**.
- If sending is not configured, **WhatsApp sending is not available right now — use "Open in WhatsApp"**.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Sending with missing attendance | The report is incomplete | Record attendance first |
| Expecting auto-send without a provider | Nothing is delivered | Use **Open in WhatsApp** or configure a provider |
| Leaving behavior empty by accident | The report has no behavior line | It is optional; add it if you want it |
| Changing report options after sending | Sent reports do not change | Options apply to reports not sent yet |
| Testing on a real parent's number | A real person could receive a test | Test your own number only |

## Troubleshooting

- **"Kashkol did not deliver this message."** No provider is configured. Use **Open in WhatsApp**.
- **A session is incomplete.** Open it and check attendance, homework, and exam completeness.
- **Friday auto-send did not run.** Confirm the toggle is on and the session was ready before Friday.
- **"You don't have permission to send test messages."** Ask the owner for parent communication permission.

## Related articles

- [Reports and exports](./01-reports-and-exports.md)
- [Correct attendance and close a session](../attendance/03-correct-attendance-and-close-a-session.md)
- [Message outbox and notifications](../communication/01-message-outbox-and-notifications.md)
- [Parent portal](../portal/02-parent-portal.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | WhatsApp reports | `/en/app/reports/whatsapp` | Session grid with mixed statuses |
| 2 | Session details | `/en/app/reports/whatsapp` | Students with missing items |
| 3 | Test panel | `/en/app/reports/whatsapp` | Preview of the exact message |
| 4 | Auto-send toggles | `/en/app/reports/whatsapp` | Both toggles visible |
