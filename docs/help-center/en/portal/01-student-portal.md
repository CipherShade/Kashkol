# Student portal

> **Category:** Portals
> **Who this is for:** Students, and staff who support them
> **Last verified:** December 2026

## What you'll learn

- How a student signs in to the portal.
- What each tab shows.
- How to submit homework and take an online exam.
- How staff create credentials and portal invitations.
- What to expect when push notifications are not available.

## What this feature is

The student portal is a separate, authenticated area for students. A student signs in at **/portal** with the phone number recorded by the teacher and a password the teacher gives them.

The portal shows upcoming sessions, homework, assigned online exams, published grades, attendance, shared materials, and notifications. It is not the teacher application and cannot open teacher pages.

## When to use it

- A student wants to check the next session or homework.
- A student needs to submit scanned homework files.
- A student takes an online exam assigned by the teacher.
- A student checks published grades and attendance.

## Before you start

- A student account created by the teacher, with a phone number on file.
- The student portal password from the teacher.
- For staff: permission to manage **Student portal credentials**.

## Step by step

### Student sign-in

1. Open **/portal**.
2. Enter the **Phone number** the teacher recorded.
3. Enter the **Password** from the teacher.
4. Choose **Sign in**.
5. If the password is lost, ask the teacher to regenerate it. It is shown only once.

### Use the tabs

1. **Upcoming Sessions** — the next scheduled sessions, with **Cancelled** or **Rescheduled** labels where they apply.
2. **Homework** — active assignments, the due date, and your status.
3. **Online Exams** — assigned exams, the availability window, attempts used, and the time limit.
4. **Published Grades** — only finalized results the teacher released.
5. **My Attendance** — your attendance rate and session history.
6. **Shared Materials** — files shared with you and recorded video lessons.
7. **Notifications** — your in-app notification center.

### Submit homework

1. Open **Homework**.
2. Find the assignment and choose **Submit / Add Files**.
3. Attach files: up to **5 files**, **25 MB** each.
4. Choose the submit action.
5. Confirm your status changes to **Submitted**. A late submission shows **Submitted late**.

### Take an online exam

1. Open **Online Exams**.
2. Read the **Window** and **Attempts used**.
3. Choose **Start exam**, or **Continue attempt** if you already started.
4. Answer the questions. Use **Save draft answers** if you need to pause.
5. Choose **Submit final attempt**.
6. Read **Your submission is recorded. Detailed results will appear when released according to the teacher's publication settings.**

### Staff: create credentials and invitations

1. Open the student's profile and choose the **Student portal and parent** tab.
2. Under **Student portal credentials**, choose **Create login** if none exists.
3. Copy the username and password immediately. The password is shown only once.
4. Use **Regenerate password** if it is lost, **Disable access** to block sign-in, or **Enable access** to restore it.
5. To invite a parent or student viewer, use the portal invitation section: choose the **Portal Role**, enter the **Recipient Email Address**, choose the permitted sections, and choose **Generate 24h Verification Link**.
6. Share the link directly with the recipient. It is single-use and expires after 24 hours.

## What you should see

- The portal header shows **Student Portal** and **Student Access**.
- **Published Grades** says only finalized results appear.
- Attendance shows **Present**, **Absent**, **Late**, and **Excused** counts with a rate.
- Shared materials show a **Download** action. Video lessons show **Watch lesson** only when a provider is configured.
- If push notifications are not configured, the in-app notification center still works.
- A check-in link from the session QR marks **Present** only, and shows **You are marked present for this session.**

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Using the teacher email and password | It opens the teacher app, not the portal | Sign in with the student phone number and password |
| Losing the one-time password | It cannot be read again | Ask the teacher to regenerate it |
| Attaching more than 5 files | The submission is rejected | Remove extra files |
| Attaching a file over 25 MB | The upload fails | Compress the file |
| Expecting grades before release | Only published grades appear | Wait for the teacher to publish |
| Expecting an exam after the window | The server rejects the attempt | Check the availability window |

## Troubleshooting

- **"This code is not valid or has expired."** For check-in, ask the teacher to show the current QR code.
- **"You are already recorded for this session, or the session is no longer open."** The mark exists or the session closed.
- **"The submission could not be saved."** Check file count, size, and connection.
- **"This exam is outside its availability window."** Wait for the teacher or ask about the dates.
- **"You have reached the maximum number of attempts."** Contact the teacher.
- **Browser notifications are off.** The in-app center still receives updates. On iPhone and iPad, add the portal to the Home Screen first.

## Related articles

- [Parent portal](./02-parent-portal.md)
- [QR check-in](../attendance/02-qr-check-in.md)
- [Online exams](../exams/03-online-exams.md)
- [File upload problems](../troubleshooting/03-file-upload-problems.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Portal sign-in | `/en/portal` | Student sign-in form |
| 2 | Student portal home | `/en/portal/student` | Sessions and homework |
| 3 | Homework submit | `/en/portal/student` | Homework tab with file upload |
| 4 | Student exam list | `/en/portal/student` | Online exams tab |
| 5 | Credential card | `/en/app/students/<id>` | One-time password card |
