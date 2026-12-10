# Performance intelligence

> **Category:** Reports and analytics
> **Who this is for:** Owner and assistants with grades permission
> **Last verified:** December 2026

## What you'll learn

- What performance intelligence shows.
- How it avoids inventing numbers.
- How to compare students fairly.
- How to read insufficient-data states.

## What this feature is

Performance intelligence turns your **real graded assessment records** into trends and topic-level insight. It deliberately shows **Insufficient data** instead of guessing when there is not enough evidence.

It includes a workspace overview, a per-student performance profile, and a class intelligence view.

## When to use it

- To spot a group that is declining.
- To see which topics students answer incorrectly most often.
- To prepare evidence for a parent conversation.

## Before you start

- Permission to read grades.
- Graded assessment results, ideally with topics attached to questions.
- Filters set to the period you care about.

## Step by step

1. Open **Performance** from the sidebar.
2. Set the **Filters**: **From**, **To**, **Group**, **Subject**, and optionally **Search student**.
3. Choose **Apply filters**. The filters apply to every value and chart on the page.
4. Read the overview:
   - **Graded results**,
   - **Average**,
   - **Trend**,
   - **Students with risks**,
   - **Students with insufficient data**,
   - **Students in scope**.
5. Review the charts: **Graded results by assessment**, **Incorrect rate by topic**, and **Average by group**.
6. In the student summaries, choose **Open profile** for one student, or **Open class intelligence** for a group.

## What you should see

- Every value is computed from the active filters, and the page says so.
- A trend is **Improving**, **Steady**, **Declining**, or **Insufficient data**.
- The class view compares **only students who share the same graded assessment set**.
- If fewer than two students are comparable, the class view says a comparison is unavailable.
- Topic and question insight appears only when evidence exists.

## How to read the numbers

- Averages use graded results only.
- "Insufficient data" is not an error; it means the records do not support a reliable conclusion.
- Class comparisons avoid mixing students who sat different assessments, so the comparison is fair.
- The incorrect rate by topic comes from graded question-level evidence, where available.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Expecting a trend from one assessment | The page shows **Insufficient data** | Collect more graded results |
| Comparing two students who sat different exams | The class view excludes them from direct comparison | Use the same assessment set |
| Ignoring filters | You read stale numbers | Apply the filters you need |
| Treating insight as a diagnosis | It is evidence, not a judgement | Discuss with the student and guardian |
| Forgetting to add topics to questions | Topic insight is limited | Add topics in online exam questions |

## Troubleshooting

- **"No students in scope."** Widen the filters or the date range.
- **"No comparable assessment averages exist."** Students did not share the same graded assessments.
- **A chart is empty.** There is no evidence for that dimension yet.
- **You cannot open Performance.** Your role lacks grade read permission.

## Related articles

- [Reports and exports](./01-reports-and-exports.md)
- [Student follow-up](./04-student-follow-up.md)
- [Assessments overview](../exams/01-assessments-overview.md)
- [Student profile and progress](../students/03-student-profile.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Performance overview | `/en/app/performance` | Filters plus charts |
| 2 | Student performance | `/en/app/performance/students/<id>` | History and topic evidence |
| 3 | Class intelligence | `/en/app/performance/classes/<id>` | Comparable students |
| 4 | Insufficient data | `/en/app/performance` | Insufficient-data state |
