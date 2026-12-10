# Student profile and progress

> **Category:** Students
> **Who this is for:** Owner and assistants with student permission
> **Last verified:** December 2026

## What you'll learn

- Everything the student profile shows.
- What each of the six tabs contains.
- How to read progress over time.
- How portal access fits into the profile.

## What this feature is

The student profile is one page that gathers a student's enrollment, attendance, assessment scores, homework, private notes, and portal access. It is the fastest way to understand one learner.

Progress over time turns real records into monthly trends. It never invents a month with no data.

## When to use it

- Before a parent meeting, to review the full picture.
- When a guardian asks about attendance or grades.
- When you want to see whether a student is improving.

## Before you start

- Permission to read students.
- Some recorded sessions, results, or homework for the data to be meaningful.

## Step by step

1. Open **Students** and choose **View student** on a row.
2. Read the header: name, status badge, grade, and **Joined** date.
3. Move through the tabs:
   - **Overview** — attendance rate, quiz average, consecutive absences, current and past groups.
   - **Attendance (n)** — every recorded session with present, late, absent, or excused, including correction history.
   - **Assessments (n)** — each graded assessment with the score and maximum.
   - **Homework** — homework status and feedback.
   - **Internal Notes (n)** — staff-only notes; add a new note at the top.
   - **Portal Access** — portal credentials and QR card.
4. Choose **Progress over time** to open the trend page.
5. Set **From** and **To**, then choose **Apply**.
6. Read the three series: **Attendance rate**, **Assessment average**, and **Homework completion**.

## What you should see

- The header buttons open **Message student**, **Message parent**, **Attendance**, **QR card**, **Preview parent portal**, and **Progress over time**. The buttons only appear when the data or permission exists.
- The overview shows a dash instead of a number when there is no data.
- On the progress page, each series shows its direction as **Improving**, **Steady**, **Declining**, or **Not enough data**, plus the change and the number of records used.
- A direction needs records in at least three months. With fewer, the page says **Not enough data**.
- Months with no records are not shown or invented.
- If a series needs a permission you do not have, it is hidden and the reason is stated.

## What the numbers mean

- **Attendance rate** counts recorded attendance only.
- **Assessment average** counts graded results only. Missing, excused, and not-taken results are excluded, not counted as zero.
- **Homework completion** counts homework marked as submitted compared with assigned.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Expecting a trend from one month of data | The page shows **Not enough data** | Record at least three months, or read the individual records |
| Thinking a missing result lowers the average | Missing results are excluded | Check the Assessments tab for what was actually graded |
| Adding sensitive family details to a note | Every staff member with student access can read it | Keep notes factual and minimal |
| Expecting the progress page to fill gaps | It deliberately does not invent months | Use real records only |

## Troubleshooting

- **A tab is empty.** Nothing has been recorded for that area yet.
- **The progress page hides a series.** Your role lacks the required permission.
- **Attendance shows corrections you did not make.** Corrections keep a visible history with the reason and the staff member who made them.
- **The profile will not open.** The student may belong to another workspace, in which case the app shows a not-found page.

## Related articles

- [Find and manage students](./02-find-and-manage-students.md)
- [Correct attendance and close a session](../attendance/03-correct-attendance-and-close-a-session.md)
- [Performance intelligence](../analytics/03-performance-intelligence.md)
- [Student portal](../portal/01-student-portal.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Student profile header | `/en/app/students/<id>` | Name, status, and action buttons |
| 2 | Overview tab | `/en/app/students/<id>` | Rates and enrollments |
| 3 | Attendance tab | `/en/app/students/<id>?tab=attendance` | Marks with one correction |
| 4 | Assessments tab | `/en/app/students/<id>?tab=assessments` | Several graded results |
| 5 | Progress over time | `/en/app/students/<id>/progress` | At least three months of records |
