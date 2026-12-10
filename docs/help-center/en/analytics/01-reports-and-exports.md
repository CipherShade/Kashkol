# Reports and exports

> **Category:** Reports and analytics
> **Who this is for:** Owner and assistants with report permissions
> **Last verified:** December 2026

## What you'll learn

- The report types and who can see them.
- How to choose a period or term.
- How comparison and export differ.
- What to do when an export fails.

## What this feature is

Reports turn your records into a table you can review and export. Records are filtered in your workspace's time zone, and the export contains exactly the active filters.

Available report types depend on your permission:

| Report | What it shows | Who can see it |
|---|---|---|
| Attendance | Attendance records by date and group | Anyone with attendance read |
| Enrollment | Who joined and left, and when | Anyone with student read |
| Academic results | Assessment scores and statuses | Anyone with grades read |
| Homework completion | Homework status per student | Anyone with homework read |
| Session receipts | Recorded money | Owner only |
| Collected session earnings | Session revenue | Owner only |

## When to use it

- Review a month of attendance before a parent meeting.
- Check enrollment changes across a term.
- Export grades to a spreadsheet.

## Before you start

- Permission to read at least one report type.
- A date range, or academic terms defined in workspace settings.

## Step by step

1. Open **Reports** from the sidebar.
2. Choose the **Report** type.
3. Choose a **Period**:
   - **Current term**,
   - **Previous term**,
   - **Custom range** and set **From** and **To**.
4. Optionally filter by **Group** or **Student**.
5. Optionally tick **Compare with the previous term**.
6. Choose **Run report**.
7. Review the rows and the pagination controls.
8. To export, choose a **Export format**: **CSV**, **Excel (.xlsx)**, or **PDF**, then choose **Export filtered report**.
9. Download the file when it is ready.

## What you should see

- The row count and the page controls.
- When comparing, a **Previous term** section with its own record count and the change in records.
- The export hint: the export contains the selected period only, not the comparison.
- An empty state when no records match, instead of a blank table.

## Export limits and conditions

- Exports are limited to **5,000 rows**. Narrow the date range or filters if you exceed it.
- **PDF** may not be configured in your environment. If it fails, CSV and XLSX still work.
- If export processing is not configured, the export is **queued** until the report worker runs.
- Export files are protected against spreadsheet formula injection.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Expecting the export to include the comparison | Only the selected period is exported | Run the previous term separately |
| Exporting a full year without filters | You hit the 5,000-row limit | Narrow the range |
| Choosing PDF when it is not configured | The PDF export fails | Use CSV or XLSX |
| Looking for money as an assistant | Payments reports are owner only | Ask the owner |
| Ignoring the time zone | Dates may look shifted | Records use the workspace time zone |

## Troubleshooting

- **"Your role does not have permission to read any report."** Ask the owner for a report permission.
- **"This report exceeds the 5,000-row export limit."** Narrow the date range or filters.
- **"PDF rendering may not be configured."** Download CSV or XLSX instead.
- **"Export queued."** Wait for the report worker, or ask whoever runs your instance.
- **"No records match."** Adjust the period, group, or student filter.

## Related articles

- [WhatsApp weekly reports](./02-whatsapp-weekly-reports.md)
- [Performance intelligence](./03-performance-intelligence.md)
- [Workspace settings and academic terms](../account/02-workspace-settings-and-terms.md)
- [Platform billing](../finance/02-platform-billing.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Reports form | `/en/app/reports` | Attendance report with a term |
| 2 | Report rows | `/en/app/reports` | A report with rows |
| 3 | Export controls | `/en/app/reports` | Format selector |
| 4 | Comparison section | `/en/app/reports` | Previous-term comparison |
