# Paper assessments

> **Category:** Exams and assessments
> **Who this is for:** Owner and assistants with grades permission
> **Last verified:** December 2026

## What you'll learn

- How to create a paper assessment.
- How to enter each student's result.
- What the four result statuses mean.
- How to lock and unlock marks.

## What this feature is

A paper assessment records the result of an exam or quiz you held on paper. You set the group, title, type, date, maximum score, and an optional extra-credit allowance. Then you enter each student's result.

This is **not** an online exam system. There is no link for students to take it, and no automatic grading.

## When to use it

- You marked a paper exam and want the results in the system.
- You want averages and trends for a group.
- You want to publish final grades to the portals.

## Before you start

- Permission to read students and grades.
- The group that sat the assessment.
- The maximum score and the marked papers.

## Step by step

### Create the assessment

1. Open **Assessments** and choose **Create paper assessment**.
2. Choose the **Group**.
3. Enter the **Title**.
4. Choose the **Assessment type**: **Paper exam**, **Quiz**, **Test**, or **Other**.
5. Set the **Assessment date**.
6. Enter the **Maximum score**.
7. Optionally set an **Optional extra-credit allowance** for points above the maximum.
8. Optionally write a **Teacher-only assessment note**.
9. Choose **Create assessment**.

### Enter results

1. Open the assessment from the history.
2. For each student, set the **Result status**:
   - **Graded** — a real mark.
   - **Missing grade** — the paper is not marked yet.
   - **Excused** — the student was excused.
   - **Not taken** — the student did not sit the assessment.
3. For graded students, enter the **Score**.
4. Optionally add **Private feedback**.
5. Choose **Save result**.
6. Review the summary: **Graded**, **Average**, **Highest**, and **Lowest**.

### Lock marks

1. After checking the results, choose **Lock marks**.
2. The assessment shows **Marks are final**.
3. To change anything later, choose **Unlock marks** and enter a reason.

## What you should see

- The history shows each assessment with its summary.
- The average is computed from graded results only.
- Missing, excused, and not-taken results are excluded, not counted as zero.
- The group summary shows each student's **Average**, **Trend**, and **Graded** count.
- A locked assessment clearly says the marks are final.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Leaving a student at **Missing grade** | It is excluded from the average | Mark the paper or set it to **Not taken** |
| Entering a score above the maximum with no extra credit | The form rejects it | Set the extra-credit allowance or correct the score |
| Treating **Excused** as zero | The average is wrong | Excused is excluded by design |
| Locking before completing all results | Later edits need an unlock reason | Finish entry, then lock |
| Expecting students to take it online | Paper assessments have no online link | Use online exams for that |

## Troubleshooting

- **"The change could not be saved."** Check the score range, permissions, and lock status.
- **You cannot unlock.** Unlocking needs the grade write permission.
- **A student is not in the list.** They may not be enrolled in the group.
- **The average looks low.** Confirm how many results are graded versus missing.

## Related articles

- [Assessments overview](./01-assessments-overview.md)
- [Online exams](./03-online-exams.md)
- [Performance intelligence](../analytics/03-performance-intelligence.md)
- [Student profile and progress](../students/03-student-profile.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Create paper assessment | `/en/app/assessments` | Maximum and extra credit |
| 2 | Result entry | `/en/app/assessments` | Mixed statuses |
| 3 | Group summary | `/en/app/assessments` | Averages and trends |
| 4 | Locked marks | `/en/app/assessments` | **Marks are final** with unlock |
