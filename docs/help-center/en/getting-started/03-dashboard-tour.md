# Dashboard tour

> **Category:** Getting started
> **Who this is for:** All staff
> **Last verified:** December 2026

## What you'll learn

- What the dashboard shows and where each section lives.
- The difference between the **Today** and **Analytics & overview** tabs.
- Which numbers only the owner can see.
- How to reach the actions you use most often.

## What this feature is

The dashboard is the first screen after you sign in. It shows **only what exists in your workspace**. There are no sample statistics and no estimated numbers.

It combines four everyday questions: what is scheduled today, which students need attention, what work is still pending, and how the workspace is performing.

## When to use it

- At the start of your day to see today's sessions.
- Before planning a lesson to check who needs follow-up.
- At the end of the week to review pending grading and homework.

## Before you start

- A workspace with at least one group and a few students for the dashboard to be meaningful.
- Your role decides what you see. Assistants do not see money.

## Step by step

1. Sign in. The dashboard opens at `/app`.
2. Use the period filter to switch between **Today**, **This week**, **This month**, and **All time**.
3. Read the top KPI cards:
   - **Students** — active and inactive counts, plus newly enrolled.
   - **Collected earnings** — owner only. Shows money actually recorded.
   - **Attendance rate** — present versus absent, and sessions still awaiting attendance.
   - **Academic average** — computed from graded assessments, plus homework completion.
4. Open the **Today** tab to see today's sessions, the **Attention Center**, pending work, team activity, and recent activity.
5. Open the **Analytics & overview** tab to see financial trends (owner only), academic performance by group, and assessment trends.
6. Use **Open calendar** to schedule a session, or **Take attendance** on a session card.
7. Select a student in the **Attention Center** to open their profile.

## What you should see

- Sessions scheduled for today with a status: scheduled, in progress, completed, or cancelled.
- A session card shows the enrolled count and whether attendance is recorded or pending.
- The **Attention Center** lists students needing follow-up, filtered by absences, grades, or homework. If nobody needs attention, it says so clearly.
- **Pending work** counts homework awaiting review, exam attempts awaiting grading, essay answers awaiting a grade, and active forms.
- **Recent activity** is a real audit log, not a mock feed.

## What assistants see

- All operational sections except money.
- The **Collected earnings** card shows **"Only the workspace owner can view money"** instead of a number.
- Financial charts and the payments ledger are not available to assistants.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Expecting numbers before adding records | Cards show zero or "No sessions scheduled" | Add students, groups, and sessions first |
| Thinking an empty attention center means a bug | It means no student currently matches a flag | Check the **Student follow-up** page for detail |
| Looking for money as an assistant | The card explains it is owner only | Ask the owner for financial reports |
| Confusing the two tabs | Today is operational; Analytics is trends | Use Today for daily work and Analytics for review |

## Troubleshooting

- **A card says "Not visible to your role."** Your permissions do not include that data. This is intentional.
- **Attendance rate looks low.** It only counts recorded attendance. Sessions awaiting attendance affect the count shown on the card.
- **A session is missing from today.** Check its date and time zone, then open the calendar.

## Related articles

- [Set up your workspace](./02-set-up-your-workspace.md)
- [Schedule and calendar views](../calendar/01-schedule-and-calendar-views.md)
- [Student follow-up](../analytics/04-student-follow-up.md)
- [Roles and permissions](../assistants/02-roles-and-permissions.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Dashboard, Today | `/en/app` | Demo data with sessions and attention center |
| 2 | Dashboard, Analytics | `/en/app` | Switch to "Analytics & overview" |
| 3 | Setup checklist | `/en/app` | The setup progress card |
| 4 | Assistant dashboard | `/en/app` signed in as assistant | Money card shows the owner-only message |
