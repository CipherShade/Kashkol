# Permission and access issues

> **Category:** Troubleshooting
> **Who this is for:** Owner and assistants
> **Last verified:** December 2026

## What you'll learn

- Why a screen or action is missing.
- The difference between hidden and forbidden.
- Which areas are owner-only.
- How to fix access safely.

## What this feature is

Kashkol enforces access on the server. Hiding a button is not the security boundary. When you lack access, the app either hides the entry or shows a clear no-access state, and direct links do not bypass the rule.

## When to use it

- An assistant cannot see a page.
- A button is missing.
- An action is read-only.
- A direct link shows not found.
- Settings appear unavailable.

## Before you start

- Know your role: **Owner** or **Assistant**.
- Know which action you are trying to perform.
- For changes: the owner must be available to adjust permissions.

## Step by step

### Identify what kind of problem it is

1. Check whether the item is missing from the sidebar. Missing usually means no view permission.
2. Check whether the page opens but the action is disabled. Disabled usually means view-only permission.
3. Check whether a direct link shows **not found**. Owner-only areas return not found for assistants.
4. Check whether the page shows a no-access message. That means authentication worked but permission did not.

### Fix access through the team page

1. Ask the owner to open **Team and access**.
2. Find the assistant under **Workspace members**.
3. Grant the matching resource permission with **View** and, if needed, **Edit / manage**.
4. Choose **Save permissions**.
5. Ask the assistant to reload the page.

### Confirm owner-only areas

1. **Session receipts** and **Billing** are owner-only. Assistants get not found by design.
2. **Data** backup and restore in settings are owner-only.
3. The owner's permissions cannot be changed.

## What you should see

- A missing entry appears after the correct view permission is granted.
- A disabled action becomes available only with manage permission.
- A no-access state names what is needed, such as **You do not have permission to view team membership.**
- A direct link to an owner-only page shows not found for an assistant.
- Settings show **Settings are not available to this account** when settings read is missing.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Granting manage without view | The screen is still confusing or inaccessible | Grant both |
| Sharing the owner password | Breaks accountability and audit | Invite an assistant instead |
| Assuming hidden means allowed | Server rules still apply | Ask for the permission |
| Trying to reveal money to an assistant | Money is owner-only | Use the owner account |
| Editing permissions as an assistant | The change is rejected | Ask the owner |
| Reloading without saving | Nothing changed | Save permissions first |

## Troubleshooting

- **A page is missing.** Ask for the resource's view permission.
- **You can view but not change.** You need manage permission.
- **"You do not have permission to view audit history."** Ask for **Audit history** read access.
- **"Only the workspace owner can do that."** The action is owner-only.
- **A direct link returns not found.** The resource is outside your permissions.
- **Team changes do not apply.** Confirm the owner saved the permissions and reload.

## Related articles

- [Roles and permissions](../assistants/02-roles-and-permissions.md)
- [Invite an assistant](../assistants/01-invite-an-assistant.md)
- [Workspace settings and terms](../account/02-workspace-settings-and-terms.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Permission empty state | `/en/app/settings` as assistant without settings read | No-access state |
| 2 | Restricted money page | `/en/app/payments` as assistant | Not-found result |
| 3 | Permission editor | `/en/app/team` | View and manage checkboxes |
