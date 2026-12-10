# Roles and permissions

> **Category:** Assistants & permissions
> **Who this is for:** Owner and assistants
> **Last verified:** December 2026

## What you'll learn

- The difference between an owner and an assistant.
- The available permissions and what each one unlocks.
- How to choose the minimum access that works.
- What stays owner-only.

## What this feature is

Kashkol separates the **Owner** from **Assistants**. The owner owns the workspace and has full access, including money and billing. An assistant is an invited member who receives only the permissions you select, with read and manage control per resource.

No permissions are selected by default. You must choose them.

## When to use it

- You are adding a new assistant and need to set their access.
- An assistant says a screen is missing.
- You want to review team access before handing over work.

## Before you start

- You must be the **Owner** to change permissions.
- You know what the assistant will actually do.

## Step by step

1. Open **Team and access** from the sidebar.
2. Under **Workspace members**, find the assistant.
3. For each resource, turn on **View** and/or **Edit / manage** as needed:
   - **Students**
   - **Student portal credentials**
   - **Grades**
   - **Groups**
   - **Sessions**
   - **Attendance**
   - **Homework**
   - **Learning materials**
   - **Parent communication**
   - **Exports**
   - **Integrations and parent notifications**
   - **Workspace settings**
   - **Team**
   - **Audit history**
   - **Forms and surveys**
4. Choose **Save permissions**.
5. Read the sensitive-access warning before saving.

## What you should see

- The owner shows full access that cannot be edited.
- An assistant sees only permitted screens. Screens they cannot access show a no-access state or are hidden from the sidebar.
- Money (**Session receipts**) and **Billing** never appear for assistants. Opening the link directly returns a not-found page.
- An assistant can view the member list, but cannot invite or change access unless they have the **Team** permission with manage.
- **Data** backup and restore in settings stay owner-only.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Granting **Edit / manage** without **View** | The resource is confusing to use | Grant **View** together with manage |
| Granting everything by default | More personal or financial data is exposed than needed | Grant the minimum |
| Expecting an assistant to see money | Money is owner-only | Use the owner account |
| Forgetting **Attendance** access | The assistant cannot record attendance | Enable **Attendance** view and manage |
| Granting **Workspace settings** by habit | The assistant can change workspace settings | Grant it only to the responsible person |

## Troubleshooting

- **An assistant cannot see a page.** Check the permission for that resource.
- **An assistant cannot edit.** They may have view-only access.
- **An assistant cannot invite others.** Invitations and permissions belong to the owner, or to a member with **Team** manage access.
- **An assistant sees a not-found page for money.** This is intended: money is owner-only.

## Related articles

- [Invite an assistant](./01-invite-an-assistant.md)
- [Permission and access issues](../troubleshooting/02-permission-and-access-issues.md)
- [Workspace settings and terms](../account/02-workspace-settings-and-terms.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Team page | `/en/app/team` | Owner and one assistant |
| 2 | Permission editor | `/en/app/team` | Assistant permission grants |
| 3 | Assistant restricted view | `/en/app/payments` signed in as assistant | No-access result |
