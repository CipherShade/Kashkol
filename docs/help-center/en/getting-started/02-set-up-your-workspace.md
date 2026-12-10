# Set up your workspace

> **Category:** Getting started
> **Who this is for:** New teachers
> **Last verified:** December 2026

## What you'll learn

- What a workspace is and why it matters.
- How to fill in the workspace setup form correctly.
- How the at-risk and inactive thresholds work.
- What to do after the workspace is created.

## What this feature is

A workspace is your private data boundary. Every student, group, session, file, and receipt belongs to one workspace and can never be seen by another teacher's workspace.

The setup form captures the identity shown across the app, the grades you teach, your follow-up thresholds, and your time zone.

## When to use it

- Right after you confirm your email and sign in for the first time.
- Only once per account. After that, these values are edited from **Settings**.

## Before you start

- A confirmed email address.
- Your phone number saved on your account.
- The grades you teach (for example: الصف الأول الثانوي، الصف الثاني الثانوي).

## Step by step

1. Sign in. If you have no workspace yet, Kashkol opens the **Create your workspace** page.
2. Enter **Workspace name**. This is the internal name of your workspace.
3. Enter **Teaching name**. This is the name students and guardians see, so use the name you want them to recognise.
4. Enter **Primary subject**.
5. Enter **Grades you teach**. Separate grades with a comma.
6. Set the **At-risk threshold** and **Inactive threshold**. Both are numbers of consecutive absences.
7. Choose your **Time zone**.
8. Choose the **Workspace default language**. This is the default language for parent notifications; each member can still choose their own interface language.
9. Check the **Currency**. Only Egyptian pounds (EGP) are supported in this release.
10. Choose **Create the workspace**.

## What you should see

- The dashboard opens with your teaching name and a **Getting started** checklist.
- The checklist tracks real setup steps: set the teaching name, set the grades you teach, create the first group, and add the first students. A step marked **Planned · M1** is not available yet and is shown honestly.
- The sidebar shows the sections your role can open.

## How the thresholds work

- **At-risk threshold** marks a student as at risk after that many consecutive absences.
- **Inactive threshold** marks a student as inactive after that many consecutive absences.
- The at-risk number must be **lower** than the inactive number. Both must be between 1 and 10.
- Example: at-risk = 2 and inactive = 4 means a student is flagged as at risk after two absences in a row and becomes inactive after four.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| At-risk threshold higher than the inactive threshold | The form rejects it | Make at-risk lower than inactive |
| A threshold outside 1–10 | The form rejects it | Enter a whole number from 1 to 10 |
| Leaving the teaching name empty | The form rejects it | Enter the name students should see |
| Trying to choose a currency other than EGP | Only EGP is accepted | Keep EGP |
| Using a comma-separated list without commas | Grades are read as one value | Separate each grade with a comma |

## Troubleshooting

- **"This account already belongs to a workspace."** Your account is already set up. Open **Settings** to change the values instead of creating a new workspace.
- **"The workspace could not be created. Nothing was saved."** Check the highlighted fields and try again. If it keeps failing, sign out and sign in again.
- **You belong to more than one workspace.** Use the workspace switcher in the sidebar to move between them. The page reloads so no data from the previous workspace stays on screen.

## Related articles

- [Create your account and sign in](./01-create-your-account.md)
- [Dashboard tour](./03-dashboard-tour.md)
- [Workspace settings and academic terms](../account/02-workspace-settings-and-terms.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Create workspace | `/en/workspace/new` | Filled with demo values, not submitted |
| 2 | Dashboard checklist | `/en/app` | Setup progress card |
| 3 | Workspace switcher | `/en/app` | Open the workspace menu in the sidebar |
