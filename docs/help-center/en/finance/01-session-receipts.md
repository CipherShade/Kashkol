# Session receipts

> **Category:** Financial records
> **Who this is for:** Owner
> **Last verified:** December 2026

## What you'll learn

- What session receipts record.
- How to record a receipt in EGP.
- How totals and history work.
- Why assistants cannot open this screen.

## What this feature is

Session receipts is the owner's ledger of money actually collected for sessions. You record an amount in Egyptian pounds, a method, a payment date, an optional note, and optionally link the receipt to a session.

Totals are computed from recorded receipts only. The screen does not invent a balance, and it does not offer automatic payment collection.

## When to use it

- A student pays for a session in cash.
- A guardian sends a transfer.
- You want a per-session view of what was collected.

## Before you start

- You must be signed in as the workspace **Owner**.
- The amount actually received, the method, and the payment date.

## Step by step

1. Open **Session receipts** from the sidebar.
2. Read **Total collected** and the **Collected by session** summary.
3. Under **Record receipt**, optionally choose a **Session**. Choose **Independent session** if it was a one-off.
4. Enter the **Amount in EGP**.
5. Choose the **Method**: **Cash**, **Transfer**, or **Other configured method**.
6. If you chose the other method, enter the **Method name (for other)**.
7. Set the **Payment date**.
8. Optionally add a **Note**.
9. Choose **Record receipt**.

### Filter and review history

1. Use **Filter by session** to narrow the list, or keep **All sessions**.
2. Read **Receipt history** with the amount, method, date, and linked session.
3. Use **Previous** and **Next** to move through pages.

## What you should see

- **Total collected** updates from real receipts.
- Each session row shows **Present/late** and the **Session price** where available.
- The history shows **No session** when a receipt is not linked.
- A receipt appears with the entered amount and method.
- Assistants never see this screen. Opening its address directly returns a not-found page.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Entering the session price instead of the amount received | The total becomes wrong | Enter the actual amount collected |
| Linking a receipt to the wrong session | The per-session total is misleading | Check the session before saving |
| Expecting to edit an old receipt | The ledger is append-only | Record a new, accurate receipt; the screen has no edit action |
| Using another currency | Only EGP is supported | Convert to EGP before recording |
| Expecting an assistant to see money | Money is owner-only | Use the owner account |
| Assuming a receipt is a payment gateway | No money moves inside Kashkol | Receipts only record what you collected |

## Troubleshooting

- **"Only the workspace owner can view money."** Sign in with the owner account.
- **"The request could not be completed."** Check the amount, method, and date, then retry.
- **The total looks lower than expected.** Confirm receipts are linked to the right sessions and dates.
- **"The total exceeds the supported exact currency range."** Split or correct the entries.
- **A session is missing from the filter.** It may have no price or no linked attendance yet.

## Related articles

- [Platform billing](./02-platform-billing.md)
- [Take attendance](../attendance/01-take-attendance.md)
- [Reports and exports](../analytics/01-reports-and-exports.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Session receipts | `/en/app/payments` | Totals and receipt form |
| 2 | Receipt history | `/en/app/payments` | Paginated history |
| 3 | Per-session summary | `/en/app/payments` | Collected by session |
