# Enroll, transfer, and independent students

> **Category:** Groups
> **Who this is for:** Owner and assistants with group permission
> **Last verified:** December 2026

## What you'll learn

- How to enroll a student in a group.
- How to remove a student without losing history.
- How to transfer a student to another group.
- How students join a one-off (independent) session.

## What this feature is

Enrollment connects a student to a group. A student can belong to more than one group at a time. Removing or transferring never deletes history: the previous enrollment is closed, and attendance stays attached to the student.

Independent sessions are single classes not tied to a weekly group schedule. You can add enrolled students, a guest, or a brand-new student to them directly.

## When to use it

- A student joins your class and needs to appear in the roster.
- A student moves from one group to another.
- A student stops attending a group.
- You run a one-off revision class for a few students.

## Before you start

- Permission to manage groups and enroll students.
- The group and the student must already exist.
- For a transfer, a second active group must exist.

## Step by step

### Enroll a student

1. Open **Groups** and open the target group.
2. Under **Enrolled students**, choose **Enroll student**.
3. Choose the student from **Select a student**. Only students not already in this group are listed.
4. Choose **Enroll**.
5. The student appears in the roster with an **Enrolled since** date.

### Remove a student

1. In the group roster, choose **Remove from group** on the student.
2. Confirm. The message explains that the enrollment history is kept.
3. Choose **Remove**.

### Transfer a student

1. In the group roster, choose **Transfer student**.
2. Confirm the **Student** and choose a **Destination group**.
3. Choose **Transfer**.
4. The previous enrollment is closed, not deleted, so attendance and history stay attached to the student.

### Add students to a one-off session

1. Open **Sessions** and create or open a one-off session, or open the session from the calendar.
2. Add a student from the workspace, add a guest, or create a new student on the spot.
3. Optionally set a per-session price if the session is paid.
4. Take attendance as usual.

## What you should see

- The group roster updates immediately and shows the enrolled count.
- A full group shows a capacity notice but still allows enrollment.
- If no other active group exists, **Transfer** explains there is nowhere to transfer to.
- A transferred student appears in the new group and keeps their attendance and grade history.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Trying to enroll a student who is already in the group | The student is not in the selectable list | Open the roster to confirm they are already enrolled |
| Removing a student to "delete" them | Only the enrollment closes; the student record remains | Archive the student separately if they are leaving entirely |
| Transferring to an archived group | The group is not offered as a destination | Restore the destination group first |
| Expecting a one-off session to follow a weekly schedule | It does not; it is a single class | Use a group for recurring classes |
| Ignoring capacity during enrollment | The group can exceed its target | Remove students manually if needed |

## Troubleshooting

- **"Every available student is already enrolled."** All eligible students are in this group.
- **"There is no other active group to transfer to."** Create or restore another group first.
- **A student vanished from the roster.** Check whether they were removed or transferred; the profile still shows past enrollments.
- **Attendance for a transferred student looks empty in the new group.** Past attendance stays with the previous group; the student profile shows the full history.

## Related articles

- [Create a group](./01-create-a-group.md)
- [Student profile and progress](../students/03-student-profile.md)
- [Create, edit, reschedule, and cancel sessions](../calendar/02-create-edit-reschedule-cancel.md)
- [Take attendance](../attendance/01-take-attendance.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Group roster | `/en/app/groups/<id>` | Several enrolled students |
| 2 | Enroll student | `/en/app/groups/<id>` | The enrollment modal |
| 3 | Transfer student | `/en/app/groups/<id>` | Destination group selector |
| 4 | Remove confirmation | `/en/app/groups/<id>` | The history-preserved message |
