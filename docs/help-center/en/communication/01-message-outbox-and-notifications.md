# Message outbox and notifications

> **Category:** Communication
> **Who this is for:** Owner and assistants with parent communication or integrations access
> **Last verified:** December 2026

## What you'll learn

- Where queued parent messages and delivery logs live.
- How to retry a failed message.
- How teacher alerts and in-app notifications work.
- How quiet hours affect parent notifications.

## What this feature is

Communication has three parts:

1. **The in-app notification bell** — alerts for you and your groups.
2. **The message outbox and delivery logs** — parent messages queued by the system, with their delivery status.
3. **Notification settings** — teacher alert rules, parent notification preferences, and quiet hours.

Kashkol does not claim that a message was delivered unless the configured provider confirms it. When no WhatsApp provider is configured, delivery stays unavailable and the weekly report screen offers **Open in WhatsApp** for manual sending.

## When to use it

- A parent message failed and you want to see why.
- You want fewer or more teacher alerts.
- You need to stop parent notifications during late hours.
- You want to confirm what was actually sent.

## Before you start

- **Integrations** read access to see the outbox and settings.
- **Integrations** manage access to retry messages or change parent notification preferences.
- **Workspace settings** manage access to change teacher alert rules.
- A configured WhatsApp provider for automatic delivery. Otherwise the outbox shows the real state and manual sending is the fallback.

## Step by step

### Open the in-app notification center

1. Choose the **Notifications** bell in the top bar.
2. Read the unread count and the list.
3. Choose **Mark as read** on one alert, or **Mark all as read**.
4. Choose **View details** to open the related record.

### Review the outbox

1. Open **Settings**.
2. Open the **Notifications** tab.
3. Under **Message outbox**, filter by status: **Pending**, **Sending**, **Sent**, **Delivered**, **Failed**, or **Cancelled**.
4. Read the attempts count for each message.
5. If a message is **Failed**, choose **Retry now**.

### Review delivery logs

1. Inside the same **Notifications** tab, choose **Delivery logs**.
2. Read each attempt and its result.
3. Use this to confirm whether a provider accepted the message.

### Change report settings

1. Choose **Report settings** inside the outbox.
2. Toggle **Enable parent WhatsApp notifications**.
3. Toggle **Auto-send weekly parent reports when complete**.
4. Toggle **Notify teacher & assistant when weekly report is incomplete**.
5. Choose **Save settings**.

### Teacher alerts and quiet hours

1. Open **Settings** → **Workspace**.
2. Under **Teacher alerts**, turn rules on or off:
   - **Student crossed the at-risk threshold**
   - **Past session with unrecorded attendance**
   - **Homework due within 48 hours**
   - **Assessment marks not entered**
3. Set the **Cooldown (hours)** and optionally opt in to the **daily email digest**.
4. Under **Parent notifications**, choose whether notifications may be queued.
5. Set **Quiet hours start** and **Quiet hours end**. Quiet hours use the workspace time zone.
6. Choose **Save alert settings** and **Save preferences**.

## What you should see

- The bell shows an unread count and an empty state when there is nothing new.
- The outbox shows the true status of each message, including attempts.
- **Retry now** appears only on failed messages, and only with manage access.
- The settings card shows **WhatsApp sending: ready** or **WhatsApp sending: not available**.
- Quiet hours defer delivery inside the configured window.
- The daily digest contains alert types and counts only, never note bodies or phone numbers.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Treating **Sent** as delivered | Delivery is only confirmed when the provider says so | Check **Delivery logs** |
| Expecting delivery with no provider | Messages stay undelivered | Use **Open in WhatsApp** from the weekly report screen |
| Retrying without permission | The retry control is hidden or rejected | Ask for integrations manage access |
| Turning off all alerts | You miss at-risk or unrecorded sessions | Keep the alerts you act on |
| Setting quiet hours in the wrong time zone | Messages defer at the wrong hour | Check the workspace time zone first |
| Reading the digest as full content | It has types and counts only | Open the notification center for details |

## Troubleshooting

- **The Notifications tab is missing.** You need integrations read access.
- **"Notification preferences could not be loaded."** Check integrations permission and retry.
- **"WhatsApp sending: not available."** No provider is configured. Automatic delivery is off by design.
- **A message keeps failing.** Read the delivery log, fix the cause, then retry once.
- **No alerts arrive.** Confirm the rule is on, the cooldown has passed, and the notification center is not filtered.

## Related articles

- [WhatsApp weekly reports](../analytics/02-whatsapp-weekly-reports.md)
- [Roles and permissions](../assistants/02-roles-and-permissions.md)
- [Workspace settings and terms](../account/02-workspace-settings-and-terms.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Message outbox | `/en/app/settings` → Notifications | Queued and sent messages |
| 2 | Delivery logs | `/en/app/settings` → Notifications → Delivery logs | Attempts and statuses |
| 3 | Notification center | Top bar bell | Unread notifications |
| 4 | Alert rules | `/en/app/settings` → Workspace | Teacher alert rules and cooldown |
