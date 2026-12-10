# Import and export students

> **Category:** Students
> **Who this is for:** Owner and assistants with student and export permission
> **Last verified:** December 2026

## What you'll learn

- How to import many students from a spreadsheet.
- How group mapping and import modes work.
- How to read and download the error report.
- How to export the current student list.

## What this feature is

**Import** reads a CSV or XLSX file, detects column names in Arabic or English, checks every row on the server, and then creates or updates students. **Export** downloads the current filtered student list.

Nothing is written until you confirm the preview.

## When to use it

- You are starting with an existing class list.
- You have many new students at once.
- You need a backup or a shareable copy of your directory.

## Before you start

- Permission to add students and, for export, permission to export.
- A spreadsheet with at least a first name and last name column, or a name column.
- A guardian phone column if you want contact details stored.

## Step by step

### Import

1. Open **Students** and choose **Import**.
2. Choose **Choose file** and pick a `.csv` or `.xlsx` file.
3. Choose **Upload and preview**.
4. Review the summary: **Total rows**, **Valid rows**, and **Skipped rows**.
5. Check **Group mapping**. For each group name found in the file you can:
   - **Create this group**,
   - **Map to an existing group**, or
   - **Do not assign**.
6. Choose an **Import mode**:
   - **All or nothing** — if any row is invalid, nothing is imported.
   - **Valid rows only** — valid rows are imported and invalid rows are skipped.
7. If the preview warns about **Matching name only**, tick **I reviewed the name-only matches** before continuing.
8. Choose **Import students**.
9. Read the **Import complete** summary: created, updated, and skipped counts.
10. If any rows were skipped, choose **Download error report** to see the reason for each one.

## What you should see

- A file that was saved as Windows-1256 is converted to UTF-8, and the preview says so.
- Each row is checked for a missing first or last name, an invalid student phone, an invalid guardian phone, a duplicate row in the file, a phone that belongs to a different student, and a name-only match.
- Rows with a matching phone update the existing student instead of creating a duplicate, unless the phone belongs to a different student.
- The imported students appear in the directory with status **Active**.

### Export

1. Open **Students** and apply any search or filters you want.
2. Choose **Export**.
3. Read the description: the file contains the **current** student list, and export files are protected against spreadsheet formula injection.
4. Download the file.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Choosing **All or nothing** with a few bad rows | Nothing imports | Fix the rows, or switch to **Valid rows only** |
| Wrong column headers | Columns are not detected | Use clear headers such as first name, last name, guardian phone |
| Ignoring the name-only warning | The wrong student may be updated | Review the matches before confirming |
| Expecting the export to include hidden filters | Only the current filtered view is exported | Clear or set filters first |
| Opening the error report in the wrong encoding | Arabic looks garbled | Open it as UTF-8 |

## Troubleshooting

- **"No valid rows found."** Check headers and phone formats, then re-upload.
- **Arabic text looks broken in the file.** Save the file with a clearer encoding, or rely on the automatic Windows-1256 conversion notice.
- **Import says a phone belongs to a different student.** That phone is already used by another student; correct the file.
- **Export downloads an empty file.** The current filters match no students. Clear them and try again.
- **You cannot see Import or Export.** Your role lacks the permission.

## Related articles

- [Add a student](./01-add-a-student.md)
- [Find and manage students](./02-find-and-manage-students.md)
- [Create a group](../groups/01-create-a-group.md)
- [File upload problems](../troubleshooting/03-file-upload-problems.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Import preview | `/en/app/students` | A demo file with valid and skipped rows |
| 2 | Group mapping | `/en/app/students` | A new group and an existing group in the mapping |
| 3 | Import complete | `/en/app/students` | Created and skipped counts |
| 4 | Export dialog | `/en/app/students` | Export description |
