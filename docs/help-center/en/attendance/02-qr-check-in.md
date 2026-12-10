# QR check-in

> **Category:** Attendance
> **Who this is for:** Owner and assistants with attendance permission
> **Last verified:** December 2026

## What you'll learn

- How to show a session QR code for students to scan.
- How to rotate the code and what expiry means.
- How a teacher scans student QR cards.
- What QR can and cannot do.

## What this feature is

QR check-in has two directions:

1. **Students scan the session code.** You show a code on your screen; students scan it with their phone in the student portal and mark themselves **Present**.
2. **You scan student QR cards.** Using the device camera, you scan a student's card to record them present and confirm admission.

Both only ever set the mark to **Present**. Absences, lateness, and excuses are always recorded manually.

## When to use it

- A large class where scanning is faster than tapping each name.
- You want students to check in on arrival.
- You want a quick way to confirm a student belongs to an active group.

## Before you start

- Permission to record attendance.
- A session that is not cancelled.
- For student scanning: students with access to the student portal.
- For camera scanning: a browser and device that support camera access, plus the student's QR card.

## Step by step

### Show a session code for students

1. Open the session attendance page.
2. In the **QR check-in** panel, choose **Show QR code**.
3. Display the code on your screen for students to scan.
4. Watch the roster fill in as **QR check-in** marks arrive.
5. Choose **Rotate code** at the start of a new session. The newest code replaces earlier ones immediately.
6. Note the **Expires in** countdown. When it says **Expired — rotate the code**, issue a new one.

### Scan student cards

1. On the attendance page, choose **Scan student QR**.
2. Allow camera access when the browser asks.
3. Hold the student's QR card in front of the camera.
4. A success message confirms attendance. If the student was already marked, the app says so.

## What you should see

- A scanned student shows **Present** with the source **QR check-in**.
- The QR panel notes that the code is **Valid for this session only**.
- **Expires in** counts down while the code is live.
- If the session is cancelled, QR shows **Not available**.
- Camera errors show a clear message instead of failing silently.

## What QR cannot do

- It cannot mark a student absent, late, or excused.
- It cannot identify a student without a valid, verified token.
- It cannot mark a student who is not enrolled in any active group.
- The camera scanner is not available on browsers or devices without camera support.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Forgetting to rotate the code | An old code may be reused | Rotate at each session start |
| Expecting a scan to mark an absence | Scans only mark present | Record absences manually |
| Scanning a card from another workspace | The scan is rejected | Use the correct workspace's cards |
| Blaming the app when the camera does not open | The browser blocked camera access | Allow camera permission and retry |
| Relying on QR when the session is cancelled | QR is not available | Reopen or create a valid session |

## Troubleshooting

- **"Invalid or unverified QR code."** The code is not valid or has expired. Ask the student to scan the current code.
- **"Student already checked in for this session."** No action needed; the student is already present.
- **"Student not enrolled in any active group."** Enroll the student before scanning.
- **"Too many scans — please wait a moment."** Scanning is rate-limited; pause briefly and retry.
- **Camera not supported.** Use manual entry or the student portal instead.

## Related articles

- [Take attendance](./01-take-attendance.md)
- [Correct attendance and close a session](./03-correct-attendance-and-close-a-session.md)
- [Student portal](../portal/01-student-portal.md)
- [Student profile and progress](../students/03-student-profile.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | QR panel | `/en/app/sessions/<id>` | Code shown with **Expires in** |
| 2 | QR expired | `/en/app/sessions/<id>` | Expired state with **Rotate code** |
| 3 | Camera scanner | `/en/app/sessions/<id>` | Scanner view |
| 4 | Student check-in | `/en/portal/student` | Check-in success message |
