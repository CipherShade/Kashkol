# Sign-in problems

> **Category:** Troubleshooting
> **Who this is for:** All staff and portal users
> **Last verified:** December 2026

## What you'll learn

- What each sign-in message means.
- How to recover a password.
- Why a portal account cannot open the teacher app.
- What to do when email delivery is not configured.

## What this feature is

This article covers the real sign-in states in Kashkol: wrong credentials, unverified email, rate limiting, missing phone number, portal accounts, expired sessions, and social sign-in that is not configured.

Kashkol does not send SMS. A phone number is stored for account contact only.

## When to use it

- You cannot sign in to the teacher app.
- A student or guardian cannot sign in to a portal.
- A recovery email never arrives.
- You are sent back to sign-in repeatedly.

## Before you start

- The exact email address or phone number on the account.
- Access to the email inbox for verification or recovery.
- Confirmation of whether you are using the teacher app or a portal.

## Step by step

### Fix a wrong email or password

1. Check the email address for extra spaces.
2. Re-enter the password carefully. It is case-sensitive.
3. Choose **Sign in**.
4. If it still fails, choose **Forgot your password?** and request a recovery link.
5. Open the link from the email and set a new password.
6. Sign in again.

### Verify your email

1. If you see **Confirm your email address first**, open the verification email.
2. Open the one-time link.
3. If the link expired, choose **Resend the confirmation link**.
4. After verification, sign in again.

### Use the right door

1. Staff use the teacher application at **/sign-in**.
2. Students and guardians use **/portal**.
3. If a portal account opens the teacher sign-in, Kashkol says it cannot open the teacher application. Use the portal address instead.
4. If a staff account opens the portal, use the teacher application address.

### Handle an expired session

1. If you see **Your session expired. Sign in again.**, sign in with your current password.
2. If you changed your password or chose **Sign out everywhere**, every device must sign in again.

## What you should see

- A wrong password shows **The email address or password is incorrect.**
- Too many attempts show **Too many attempts. Try again shortly.**
- An unverified email shows **Confirm your email address first.**
- A portal account shows that it cannot open the teacher application.
- If email is not configured, the app says verification and recovery cannot complete until a provider is selected.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Using a portal password in the teacher app | Sign-in fails | Use the correct door and credentials |
| Waiting for an email that was never sent | Outbound email may be unconfigured | Ask the instance operator |
| Retrying many times quickly | You are rate-limited | Wait, then try once |
| Assuming a phone number receives SMS | Kashkol does not send SMS | Use email and password |
| Ignoring the verification step | The account stays unverified | Open the verification link |
| Using another person's invitation email | The invitation is rejected | Use the invited address |

## Troubleshooting

- **"The email address or password is incorrect."** Recheck both. If needed, reset the password.
- **"Confirm your email address first."** Verify the email, then sign in.
- **"Too many attempts. Try again shortly."** Wait before retrying.
- **"This account is a parent or student account."** Open **/portal** instead.
- **"Outbound email is not configured in this environment."** Verification and recovery cannot complete. Ask whoever runs this Kashkol instance.
- **A social sign-in button is missing or fails.** Social sign-in depends on server configuration. Use email and password.
- **You are sent to add a phone number.** Complete the phone step, then continue.

## Related articles

- [Create your account](../getting-started/01-create-your-account.md)
- [Account and preferences](../account/01-account-and-preferences.md)
- [Permission and access issues](./02-permission-and-access-issues.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Sign-in error | `/en/sign-in` | Wrong password message |
| 2 | Verify email notice | `/en/verify-email` | Verification instructions |
| 3 | Portal account notice | `/en/sign-in` | Portal-account message |
