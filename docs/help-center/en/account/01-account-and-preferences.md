# Account and preferences

> **Category:** Account & settings
> **Who this is for:** Owner and assistants
> **Last verified:** December 2026

## What you'll learn

- What your account page shows.
- How to change language and theme.
- How session security works.
- How to link or disconnect Google or Facebook.

## What this feature is

The account page holds your personal profile details, your interface preferences, your session controls, and your connected sign-in accounts. These preferences follow your account, not the workspace.

Profile editing is not available in this milestone. The account details are read-only.

## When to use it

- You want the interface in Arabic or English.
- You want light, dark, or system theme.
- You need to sign out of every device.
- You want to link Google or Facebook for password-free sign-in.

## Before you start

- You are signed in.
- For connected accounts: the social provider must be configured on this server, and its verified email must match your account email.

## Step by step

### Review your profile

1. Open **Account and preferences** from the top bar or the settings page.
2. Read **Email**, **Email status**, **Role**, **Workspace**, and **Member since**.
3. Note the read-only message: **Profile editing is not available in this milestone.**

### Change language and theme

1. Under **Preferences**, choose the **Interface language**: Arabic or English.
2. Choose the **Theme**: **System**, **Light**, or **Dark**.
3. The choice is stored on your account and applies before the first paint on your next visit.

### Manage sessions

1. Under **Sessions and security**, read the session policy:
   - A session stays valid for 30 days of activity.
   - A session expires after 12 hours without activity.
   - A session expires 90 days after sign-in even if it stays active.
2. Choose **Sign out everywhere** to revoke every server-side session, including this one.

### Connect or disconnect a social account

1. Under **Connected accounts**, read whether Google or Facebook is connected.
2. Choose **Connect Google** or **Connect Facebook**.
3. Complete the provider sign-in with an account whose verified email matches this account.
4. To remove one, choose **Disconnect** and confirm.
5. If social sign-in is not configured, the page says so plainly.

## What you should see

- Your email shows **Verified** or **Not verified**.
- The role shows **Owner** or **Assistant**.
- Language and theme changes apply immediately.
- **Sign out everywhere** asks for confirmation and then signs you out.
- Email and password is marked as your main sign-in method and cannot be removed.
- Kashkol never links a social account silently; you link it yourself.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Looking for profile editing | It is not available in this milestone | Keep account details as they are |
| Connecting a social account with a different email | The link is rejected | Use the same verified email |
| Signing out everywhere by accident | Every device is signed out | Sign in again |
| Expecting workspace language to change | Language is personal | Change it per account |
| Removing the main sign-in method | It cannot be removed | Keep email and password |
| Assuming social sign-in always exists | It depends on server configuration | Use email and password |

## Troubleshooting

- **"Social sign-in is not configured on this server."** Use email and password, or ask the instance operator.
- **"That social account is already linked to another account."** Use a different provider account.
- **"Sign in again to confirm this change, then try once more."** Sign in again and repeat.
- **Your linked accounts will not load.** Reload the page.
- **A session ended unexpectedly.** The idle or absolute session limit applied. Sign in again.

## Related articles

- [Workspace settings and terms](./02-workspace-settings-and-terms.md)
- [Sign-in problems](../troubleshooting/01-sign-in-problems.md)
- [Create your account](../getting-started/01-create-your-account.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Account page | `/en/app/account` | Profile, preferences, security |
| 2 | Connected accounts | `/en/app/account` | Google and Facebook states |
| 3 | Sign-out-everywhere dialog | `/en/app/account` | Confirmation dialog |
