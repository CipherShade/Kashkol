# Correct attendance and close a session

> **Category:** Attendance
> **Who this is for:** Owner and assistants with attendance permission
> **Last verified:** December 2026

## What you'll learn

- How to close a session correctly.
- How to answer the homework and exam questions on close.
- How to correct a mark after closing.
- Why corrections need a reason.

## What this feature is

Closing a session finalises its attendance roster and prepares a guardian update. It also records whether the session had homework and/or an exam, which the weekly WhatsApp report uses later.

After a session is closed, changing a mark is still possible, but the app requires a reason and keeps a correction history.

## When to use it

- At the end of every class, after marking everyone.
- When you realise a mark was wrong after closing.
- When a guardian provides a late excuse.

## Before you start

- Permission to record and correct attendance.
- A session with the roster marked.
- A clear reason ready for any correction.

## Step by step

### Close a session

1. Open the session attendance page.
2. Review the roster and summary. Unmarked students are highlighted.
3. Choose **Close session**.
4. In the confirmation, read the explanation: closing records the roster as it stands and prepares a guardian update; unrecorded students stay unrecorded.
5. Answer the **WhatsApp weekly report for this session** questions:
   - **This session had homework** — choose **Yes** or **No**.
   - **This session had an exam** — choose **Yes** or **No**.
6. Choose **Close session**. You should see **Session closed**.
7. If you are not ready, choose **Keep open**.

### Correct a mark

1. Open the closed session again.
2. On the student whose mark is wrong, choose the new mark.
3. In **Correct an attendance mark**, enter the **Reason for the correction**.
4. Choose **Save correction**. You should see **Attendance corrected**.
5. The previous mark is kept in the correction history, visible on the student profile.

## What you should see

- A closed session shows its roster as final.
- The correction dialog explains that the previous mark is kept and the reason is required and audited.
- The student profile's attendance tab lists the correction with the old mark, new mark, reason, and date.
- The session's status reflects that it is closed.

## Why the close questions exist

The weekly WhatsApp report needs to know whether a session included homework or an exam. Only the sections you mark as present are checked before the report can be sent. You can change these answers later in **WhatsApp Reports**.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Closing with unmarked students | They stay unrecorded | Mark them first, or accept the warning |
| Answering **Yes** to homework or exam by habit | The report expects that section | Answer accurately; you can change it later |
| Correcting a mark without a real reason | The correction is audited as given | Write the actual reason |
| Expecting a correction to erase the old mark | The old mark stays in history | That is intentional for trust and audits |
| Reopening instead of correcting | The session state is not the problem | Use the correction flow for a wrong mark |

## Troubleshooting

- **"Reason is required."** Enter a reason before saving the correction.
- **"Session is already closed."** Use the correction flow to change a mark.
- **A guardian update was prepared but not sent.** Delivery depends on your WhatsApp configuration; open **WhatsApp Reports** to review and send.
- **You cannot close the session.** Your role lacks attendance write permission.

## Related articles

- [Take attendance](./01-take-attendance.md)
- [QR check-in](./02-qr-check-in.md)
- [WhatsApp weekly reports](../analytics/02-whatsapp-weekly-reports.md)
- [Student profile and progress](../students/03-student-profile.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Close confirmation | `/en/app/sessions/<id>` | Roster as it stands, **Close session** |
| 2 | Report options | `/en/app/sessions/<id>` | Homework and exam questions |
| 3 | Correction dialog | `/en/app/sessions/<id>` | New mark plus required reason |
| 4 | Correction history | `/en/app/students/<id>?tab=attendance` | Old and new mark with reason |
