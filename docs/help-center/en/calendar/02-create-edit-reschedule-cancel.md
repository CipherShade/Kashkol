# Create, edit, reschedule, and cancel sessions

> **Category:** Calendar and sessions
> **Who this is for:** Owner and assistants with session permission
> **Last verified:** December 2026

## What you'll learn

- How to create a one-off session.
- How to generate sessions from group schedules.
- How to edit, reschedule, or cancel one occurrence or a whole series.
- What happens to attendance when you move or cancel a session.

## What this feature is

Sessions are single dated classes. You can create a **one-off session** for a single class, or let group schedules generate recurring sessions. A session can be edited in place, rescheduled to a new time, or cancelled with a required reason.

Moving or cancelling never deletes recorded attendance. The app keeps it and tells you exactly how it will be treated.

## When to use it

- You add an extra revision class with no group.
- A class needs a new date or time.
- A class is cancelled and guardians should not be told it happened.

## Before you start

- Permission to manage sessions.
- For group sessions, an existing group with weekly slots.
- A reason ready for any cancellation.

## Step by step

### Create a one-off session

1. Open **Schedule & Sessions** or **Calendar**.
2. Choose **Create session**.
3. Choose a **Group**, or leave it as **Independent (no group)**.
4. For a grade-level session, enter the **Grade label**.
5. Set **Start time** and optional **End time**.
6. Optionally enter **Room** and **Location**.
7. Optionally write **Notes**.
8. If you can manage prices, optionally set **Session price (EGP)**. It is optional and can differ per session.
9. Choose **Save**. You should see **Session created**.

### Generate group sessions

1. Open the schedule page.
2. Choose **Generate sessions** to create upcoming occurrences from the group's weekly slots.
3. Confirm the range and generate. You should see **Sessions generated**.

### Edit a session

1. Select the session.
2. Choose **Edit Session**.
3. Change the room, location, notes, or price.
4. Choose **Save**. You should see **Session updated**.
5. If the session belongs to a series, choose whether to **Edit this occurrence** or **Edit series**.

### Reschedule

1. Select the session and choose **Reschedule**.
2. Set the new **Start time** and **End time**.
3. Choose the scope: **Reschedule this occurrence** or **Reschedule series**.
4. Enter a **reason** if required.
5. If attendance is already recorded, a warning explains that attendance stays attached and the change is recorded.
6. If the new time overlaps another session in the group, a warning says the move is allowed but you should review the timetable afterwards.
7. If the new time is in the past, the move is still allowed so you can record late changes.
8. Confirm. You should see **Session rescheduled**.

### Cancel

1. Select the session and choose **Cancel session**.
2. Enter the **Reason**. It is required.
3. Choose the scope: **Cancel this occurrence** or **Cancel series**.
4. Confirm. You should see **Session cancelled**.
5. If attendance was recorded, a warning explains that the attendance stays in the history but the session is excluded from attendance rates.

## What you should see

- The session status changes to **Cancelled** and stays visible on the calendar.
- Rescheduled sessions move to the new time and keep their attendance.
- The series options appear only for sessions that belong to a recurring series.
- The number of expected students is shown as **Expected** on the session.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Cancelling without a reason | The form refuses | Enter a reason |
| Choosing **Cancel series** for a single change | Multiple occurrences are cancelled | Use **Cancel this occurrence** |
| Expecting a cancelled session to vanish | It stays visible as cancelled | That is intentional for history |
| Rescheduling into an overlapping slot | The move is allowed with a warning | Check the timetable afterwards |
| Forgetting to generate sessions | Future group classes do not exist yet | Use **Generate sessions** |

## Troubleshooting

- **"Scheduling conflict."** The new time overlaps another session. The move may still be allowed; review the timetable.
- **"Invalid status transition."** You tried an action that does not fit the current status, such as completing a cancelled session.
- **Attendance does not match after a move.** Open the session and view its attendance; the marks moved with it.
- **You cannot cancel.** Your role lacks session write permission.

## Related articles

- [Schedule and calendar views](./01-schedule-and-calendar-views.md)
- [Take attendance](../attendance/01-take-attendance.md)
- [Correct attendance and close a session](../attendance/03-correct-attendance-and-close-a-session.md)
- [Create a group](../groups/01-create-a-group.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Create session | `/en/app/sessions` | Independent session with price |
| 2 | Generate sessions | `/en/app/sessions` | Group selected with a date range |
| 3 | Reschedule dialog | `/en/app/sessions` | Scope and reason |
| 4 | Cancel dialog | `/en/app/sessions` | Reason and scope |
