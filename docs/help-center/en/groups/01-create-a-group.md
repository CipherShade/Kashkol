# Create a group

> **Category:** Groups
> **Who this is for:** Owner and assistants with group and session permission
> **Last verified:** December 2026

## What you'll learn

- How to create a teaching group with its weekly schedule.
- How capacity and conflict detection work.
- How to edit or archive a group later.

## What this feature is

A group is a teaching class. It has a name, subject, grade, weekly time slots, optional room, colour, capacity, and a roster of students. Groups are what sessions are generated from.

A group's weekly slots decide when its sessions appear on the calendar.

## When to use it

- You teach the same students on a regular weekly schedule.
- You want one roster to take attendance from.
- You want to schedule many sessions at once.

For a single extra class with no weekly pattern, use a one-off session instead of a new group.

## Before you start

- Permission to create groups.
- The subject and grade for the class.
- The days and times you teach it.
- Optionally, a room name.

## Step by step

1. Open **Groups** from the sidebar.
2. Choose **Create group**.
3. Enter **Group name**.
4. Choose a **Subject**, or choose **Add a new subject** and type **New subject name**.
5. Enter the **Grade**.
6. Optionally enter **Room / location**, for example `Room 3 - Main Hall`.
7. Set **Capacity**. Leave it empty for no limit. Capacity is a target, not a hard block.
8. Under **Weekly slots**, set the **Day**, **Start time**, and **End time**.
9. Choose **Add slot** for each additional weekly time.
10. Choose a **Colour** so the group stands out on the calendar.
11. Optionally write a **Teacher note**. It is private to staff.
12. Choose **Save**.
13. If a slot overlaps another group's schedule, a **Schedule conflict** warning names the conflicting group. Adjust the time, or tick **Create anyway** if the overlap is intentional.
14. Find the new group in the list with status **Active**.

## What you should see

- The group appears in the list with its subject, grade, student count, and capacity.
- Opening the group shows its **Enrolled students** roster and **Upcoming sessions**.
- Sessions for the weekly slots appear on the calendar according to your scheduling settings.
- A full group shows **Full** but still allows enrollment.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Adding no weekly slot | The form rejects it and asks for at least one slot | Add at least one day and time |
| Overlapping two slots in the same group on the same day | The form rejects it | Separate the times |
| Leaving capacity empty by accident | No capacity limit is applied | Enter a number if you want a target |
| Choosing **Create anyway** without reading the conflict | Two groups may run at the same time | Confirm the overlap is intended |
| Expecting capacity to block enrollment | Capacity is a target only | Remove students manually if the group is over capacity |

## Troubleshooting

- **"Add at least one weekly slot."** A group needs a schedule before it can generate sessions.
- **"Two slots overlap on the same day within the same group."** Fix the times.
- **The group is not on the calendar.** Check the slots and your calendar date range.
- **You cannot create a group.** Your role lacks the permission.

## Related articles

- [Enroll, transfer, and independent students](./02-enroll-transfer-and-independent-students.md)
- [Schedule and calendar views](../calendar/01-schedule-and-calendar-views.md)
- [Create, edit, reschedule, and cancel sessions](../calendar/02-create-edit-reschedule-cancel.md)
- [Take attendance](../attendance/01-take-attendance.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Groups list | `/en/app/groups` | Several demo groups with capacities |
| 2 | Create group form | `/en/app/groups` | Subject, grade, and two weekly slots |
| 3 | Conflict warning | `/en/app/groups` | A slot overlapping an existing group |
| 4 | Group details | `/en/app/groups/<id>` | Roster and upcoming sessions |
