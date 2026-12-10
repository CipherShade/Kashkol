# Student follow-up

> **Category:** Reports and analytics
> **Who this is for:** Owner and assistants with student permission
> **Last verified:** December 2026

## What you'll learn

- What attention flags mean and where they come from.
- How to create a follow-up task.
- How to record an outcome.
- Why flags are not AI judgments.

## What this feature is

Student follow-up shows **attention flags** based on real records: repeated absences, overdue homework, and declining assessment results. Flags are deterministic reminders, not diagnoses or AI opinions, and each one lists the records behind it.

You can create private follow-up tasks with an owner, due date, and note, then record an outcome.

## When to use it

- At the start of the week, to see who needs attention.
- When a guardian asks why the school flagged their child.
- To track that someone contacted a family.

## Before you start

- Permission to read students.
- Attendance, homework, and assessment records for flags to appear.

## Step by step

1. Open **Student follow-up** from the sidebar.
2. Read **Attention flags**. Each flag names its type and the evidence, for example consecutive absences in a group with the threshold shown.
3. Check **Source access** to see which sources your role can read.
4. Choose **Create follow-up task**.
5. Choose the **Student**.
6. Choose the **Owner**.
7. Enter the **Task** and set a **Due date**.
8. Add a **Private note**. It is not visible to parents.
9. Choose **Create task**.
10. In **Follow-up history**, record the **Outcome** when done: **Contacted**, **No answer**, **Monitoring**, **No action**, or **Other**.

## What you should see

- Flags are grouped by type: **Repeated absences**, **Overdue homework**, and **Declining assessment results**.
- If nobody needs attention, the page says **Nobody needs urgent attention today.**
- A flag that depends on a source your role cannot read is marked **not available to your role**.
- Tasks show **Open** or **Resolved**, with the owner and due date.
- The history shows whether a task was created, resolved, or its outcome restated.

## How each flag is computed

| Flag | Evidence |
|---|---|
| Repeated absences | Consecutive absences reaching the workspace threshold, per group |
| Overdue homework | Not submitted after the due date |
| Declining assessment results | Average dropped across the latest two sets of three graded assessments |

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Treating a flag as an accusation | It is a reminder from records | Review the evidence with the student |
| Creating a task without an owner | Nobody is responsible | Assign an owner |
| Putting sensitive family details in the private note | It stays internal but is still sensitive | Keep it factual and minimal |
| Expecting flags to disappear without new records | The underlying records still match | Resolve by recording new data or an outcome |
| Thinking flags are AI-generated | They are deterministic rules | Trust the listed evidence |

## Troubleshooting

- **"Nobody needs urgent attention today."** No student currently matches a flag.
- **A source says "not available to your role".** Ask the owner for that permission.
- **A task will not save.** Check your permission and try again.
- **A flag seems stale.** Correct the underlying attendance or homework record; flags are recomputed from records.

## Related articles

- [Performance intelligence](./03-performance-intelligence.md)
- [Take attendance](../attendance/01-take-attendance.md)
- [Homework overview](../homework/01-homework-overview.md)
- [Workspace settings and academic terms](../account/02-workspace-settings-and-terms.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Attention flags | `/en/app/follow-ups` | Flags with evidence |
| 2 | Create task | `/en/app/follow-ups` | Owner and due date |
| 3 | Follow-up history | `/en/app/follow-ups` | Open and resolved tasks |
| 4 | Record outcome | `/en/app/follow-ups` | Outcome selector |
