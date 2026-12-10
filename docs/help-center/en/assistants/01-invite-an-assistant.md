# Invite an assistant

> **Category:** Assistants & permissions
> **Who this is for:** Owner
> **Last verified:** December 2026

## What you'll learn

- How to invite an assistant to your workspace.
- What the assistant must do to accept.
- How to resend or revoke an invitation.
- How to suspend, reactivate, or remove an assistant.

## What this feature is

Team lets the owner add assistants who help with daily teaching work. You invite an assistant by email. The invitation is valid for seven days, must be accepted with the same verified email address, and gives no permissions until you choose them.

An account that already belongs to another active workspace cannot join a second one.

## When to use it

- A co-teacher helps with attendance and homework.
- A front-desk assistant manages students and schedules.
- You need to give someone limited access without sharing your password.

## Before you start

- You must be the workspace **Owner**.
- The assistant's email address.
- A decision about the minimum permissions they need. See [Roles and permissions](./02-roles-and-permissions.md).

## Step by step

### Send the invitation

1. Open **Team** from the sidebar.
2. Under **Invite an assistant**, enter the **Assistant email**.
3. Under **Initial permissions**, tick only what the assistant needs. Nothing is selected by default.
4. Read the sensitive-access warning, then choose **Send invitation**.
5. You should see the invitation listed under **Invitations** with an expiry date.

### Accept the invitation (assistant)

1. Open the invitation link from the email.
2. Sign in, or create an account with the **same email address** that received the invitation.
3. Verify that email address if it is not verified yet.
4. Reopen the invitation link if needed.
5. Choose **Accept invitation**.

### Manage an invitation

1. Under **Invitations**, find the pending invitation.
2. Use **Resend invitation** if the email did not arrive. You can resend after one minute.
3. Use **Revoke invitation** to stop the link immediately.

### Manage an assistant

1. Under **Workspace members**, find the assistant.
2. Change permission ticks and choose **Save permissions**.
3. Use **Suspend access** to block sign-in and revoke active sessions.
4. Use **Reactivate access** to restore access.
5. Use **Revoke and remove** to remove the assistant. Their audit history stays.

## What you should see

- The assistant appears under **Workspace members** with role **Assistant** and status **Active** after accepting.
- A pending invitation shows status **Pending** and **Expires <date>**.
- Suspended assistants show status **Suspended** and cannot sign in.
- Only the owner can invite or change access. An assistant sees the membership list read-only with a note saying so.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Inviting the wrong email | The invited person cannot accept | Revoke and invite the correct address |
| Accepting with a different email | The invitation is rejected | Sign in with the invited email |
| Assuming access is granted | Nothing is selected by default | Tick permissions before sending |
| Resending too fast | The resend is blocked briefly | Wait one minute |
| Inviting an account that owns another workspace | It cannot join a second workspace | Use an account with no other active membership |
| Removing an assistant to "pause" them | Their membership is gone | Use **Suspend access** instead |

## Troubleshooting

- **"Invitation email is not configured in this environment."** Email delivery is not set up on this server, so no link is exposed. Ask whoever runs this Kashkol instance.
- **"The invitation email could not be delivered."** Retry after the cooldown.
- **"This invitation has expired."** Ask the owner to send a new invitation.
- **"This invitation has already been used or revoked."** Request a new link.
- **"This account already has an active workspace membership."** The assistant must use an account that is not in another active workspace.

## Related articles

- [Roles and permissions](./02-roles-and-permissions.md)
- [Workspace settings and terms](../account/02-workspace-settings-and-terms.md)
- [Permission and access issues](../troubleshooting/02-permission-and-access-issues.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Team page | `/en/app/team` | Owner and one assistant |
| 2 | Invite assistant | `/en/app/team` | Email plus permission checkboxes |
| 3 | Pending invitation | `/en/app/team` | Pending invitation with expiry |
| 4 | Remove confirmation | `/en/app/team` | Revoke-and-remove dialog |
