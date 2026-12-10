# Take attendance

> **Category:** Attendance
> **Who this is for:** Owner and assistants with attendance permission
> **Last verified:** December 2026

## What you'll learn

- How to open a session's attendance roster.
- How to mark each student.
- How to use **All present**.
- What happens to students you do not mark.

## What this feature is

Attendance records what happened in one session. Each enrolled student gets one mark: **Present**, **Late**, **Absent**, or **Excused**. A student without a mark stays **Unrecorded** — the app never assumes they attended.

Attendance feeds attendance rates, at-risk flags, dashboards, and reports.

## When to use it

- At the start or end of every class.
- When a student arrives late or leaves early.
- When a guardian gives a reason for an absence.

## Before you start

- Permission to record attendance.
- A session that is not cancelled.
- Students enrolled in the group, or added to an independent session.

## Step by step

1. Open the session from the calendar or the dashboard, and choose **Open attendance**.
2. The **Attendance roster** lists every student in the session.
3. For each student, choose **Present**, **Late**, **Absent**, or **Excused**.
4. If everyone attended, choose **All present** to mark the whole roster at once, then adjust anyone who was late or absent.
5. Choose **Refresh** if another staff member is marking at the same time.
6. Your marks save as you go; a confirmation says **Attendance saved**.
7. Review the summary counters before closing the session.

## What you should see

- Each student row shows the mark and its source: **Marked by you** or **QR check-in**.
- **Unrecorded** students are clearly labelled.
- If some students have no mark, a warning tells you how many still need one.
- When the session is closed, the roster is finalised and attendance can only change with a reason.

## What the marks mean

| Mark | Meaning | Counts in the attendance rate? |
|---|---|---|
| Present | Attended | Yes |
| Late | Attended but arrived late | Yes |
| Absent | Did not attend | Yes, as an absence |
| Excused | Absence accepted with a reason | Tracked separately from unexcused absence |
| Unrecorded | No mark yet | No — until recorded |

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Closing the session with unmarked students | Those students stay unrecorded | Mark everyone first, or accept the warning knowingly |
| Using **All present** and forgetting a late student | The late student is marked present | Adjust that student's mark |
| Marking an absence as **Excused** without a real reason | The excuse is recorded as given | Only excuse genuine, explained absences |
| Expecting unrecorded to count as absent | It is excluded from rates | Mark the student |

## Troubleshooting

- **"No enrolled students."** Add students to the group, or add them to the independent session.
- **You cannot open attendance.** Your role lacks attendance permission.
- **A mark changed by itself.** Someone else marked the same student, or a QR check-in arrived. Check the source label.
- **A row is missing.** The student may have been removed from the group after the session was created.

## Related articles

- [QR check-in](./02-qr-check-in.md)
- [Correct attendance and close a session](./03-correct-attendance-and-close-a-session.md)
- [Schedule and calendar views](../calendar/01-schedule-and-calendar-views.md)
- [Student profile and progress](../students/03-student-profile.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Attendance roster | `/en/app/sessions/<id>` | Mixed marks |
| 2 | Unrecorded warning | `/en/app/sessions/<id>` | Some students still unmarked |
| 3 | Attendance summary | `/en/app/sessions/<id>` | Counters and **Close session** |
| 4 | Mobile roster | `/en/app/sessions/<id>` | 390 px width |
