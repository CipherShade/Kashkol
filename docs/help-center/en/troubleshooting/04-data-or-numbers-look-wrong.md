# Data or numbers look wrong

> **Category:** Troubleshooting
> **Who this is for:** Owner and assistants
> **Last verified:** December 2026

## What you'll learn

- How attendance numbers are calculated.
- Why assessment averages can differ from a simple average.
- Why reports default to the current term.
- Why performance may say "insufficient data".
- How to check a number before reporting a bug.

## What this feature is

Every number in Kashkol comes from real records and a documented rule. This article explains the common rules so you can verify a figure instead of guessing.

Kashkol does not invent trends or fill missing months with made-up values.

## When to use it

- An attendance rate does not match your expectation.
- A class average looks different from your own calculation.
- A report shows fewer rows than expected.
- Performance shows "insufficient data".
- A dashboard count seems out of date.

## Before you start

- The exact screen and date range.
- The underlying records you are comparing against.
- Your role and permissions, because some figures are owner-only.

## Step by step

### Check attendance

1. Open the session and read the roster.
2. Remember that unrecorded students stay unrecorded; they are not automatically absent.
3. Confirm each mark: **Present**, **Late**, **Absent**, **Excused**.
4. If the session is closed, corrections need a reason and keep revision history.
5. Recalculate the rate from the marks you see.

### Check assessment averages

1. Open the assessment results.
2. Count **Graded** results only. **Missing**, **Excused**, and **Not taken** are excluded, not treated as zero.
3. Confirm whether an extra-credit allowance applies.
4. If marks are locked, unlock with a reason before changing a result.
5. Compare your average with the graded rows.

### Check reports

1. Confirm the selected **Term**. Reports default to the current term when terms exist.
2. Confirm the active filters. Exports include the active filters only.
3. Remember the export limit is **5,000 rows**.
4. If **PDF** is unavailable, use CSV or XLSX.
5. Compare the exported rows with the on-screen rows.

### Check performance and follow-up

1. Performance uses graded assessment records only.
2. **Insufficient data** means there are not enough real records; it is not an error.
3. Follow-up flags are deterministic rules, such as repeated absences or overdue homework, not AI judgements.
4. Open the flag to see its source records.

### Check money

1. Session receipts count recorded receipts only.
2. Billing counts a student with two qualifying sessions in the rolling 30-day period that includes the billed Cairo month.
3. Present and late count; absent, excused, and cancelled do not.
4. A payment submission is not confirmed until an administrator verifies it.

## What you should see

- Attendance rates match the visible marks.
- Averages count graded results only.
- Reports match their filters and term.
- Performance shows **Insufficient data** instead of a fabricated trend.
- The billing page shows **Qualifying students** and the rule that produced the charge.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Counting unrecorded students as absent | The rate drops incorrectly | Record the roster or leave it unrecorded |
| Treating missing grades as zero | The average drops incorrectly | Use graded results only |
| Comparing terms with different date ranges | Numbers differ | Align the date range |
| Expecting all rows in a huge export | The export stops at 5,000 rows | Split the export |
| Expecting a trend from little data | Performance says insufficient data | Collect more graded results |
| Changing a locked mark directly | The change is refused | Unlock with a reason first |

## Troubleshooting

- **An attendance rate is lower than expected.** Check for unrecorded sessions and recent corrections.
- **A student is missing from a class average.** They may have no graded result.
- **A report is empty.** Check the term, filters, and whether records exist in that range.
- **A dashboard count looks stale.** Reload the page; counts are computed from current records.
- **Billing counts a student you did not expect.** Check their present and late marks in the billed month and the 30-day window.
- **A follow-up flag looks wrong.** Open its source records and confirm the rule inputs.

## Related articles

- [Take attendance](../attendance/01-take-attendance.md)
- [Correct attendance and close a session](../attendance/03-correct-attendance-and-close-a-session.md)
- [Reports and exports](../analytics/01-reports-and-exports.md)
- [Performance intelligence](../analytics/03-performance-intelligence.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Insufficient data state | `/en/app/performance` | Insufficient-data message |
| 2 | Report filters | `/en/app/reports` | Term and filters before running |
| 3 | Locked marks | `/en/app/assessments` | Locked assessment results |
