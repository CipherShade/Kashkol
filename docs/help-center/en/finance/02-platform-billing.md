# Platform billing

> **Category:** Financial records
> **Who this is for:** Owner
> **Last verified:** December 2026

## What you'll learn

- How platform usage fees are calculated.
- What makes a student qualifying.
- How to record a manual InstaPay transfer.
- Why a submission is not a confirmation.

## What this feature is

Billing shows the usage-based platform invoice for your workspace. Fees are computed from real attendance: **4.99 EGP** for each student with two qualifying sessions inside a rolling 30-day period that includes a session in the billed Cairo month.

Present and late marks count. Absent, excused, and cancelled sessions do not.

Payment is a manual InstaPay transfer plus a WhatsApp screenshot to the number shown on the page. A submission is only a claim until a platform administrator verifies the transaction. There is no payment gateway and no automatic approval. Educational access is never removed because an invoice is unpaid.

## When to use it

- You want to see the current estimated charge.
- You are ready to pay an issued invoice.
- You want to check the status of a transfer you recorded.

## Before you start

- You must be the workspace **Owner**.
- The **InstaPay details** must appear on the page. Do not transfer before they do.
- The exact invoice total and your transaction reference.

## Step by step

### Read the invoice

1. Open **Billing** from the sidebar.
2. Read **Account** and **Cairo month**.
3. Read **Qualifying students** and **Estimated charge**.
4. Read **Carried balance** and **Available credit**.
5. Under **Summary**, read **Paid**, **Invoice credits**, and **Outstanding**.
6. Open the **Invoice** section to see **Total** and **State**.

### Submit a manual transfer

1. Under **InstaPay details**, read the destination and open the InstaPay link if one is shown.
2. Make the transfer in your banking app.
3. Send the transaction screenshot to the WhatsApp number shown on the page.
4. Back in Kashkol, under **Submit a manual transfer**, enter the **Transaction reference**.
5. Enter the **Amount (EGP)** exactly as the invoice total.
6. Set the **Transfer date/time**.
7. Optionally attach a **Payment screenshot (optional)**.
8. Choose **Record transfer**.
9. You should see **Submission recorded. This is not payment confirmation.**

### Check the result

1. Under **Payment submissions**, read the state: **Submitted — not confirmed**, **Under review**, **Verified**, **Rejected**, or **Flagged for review**.
2. Under **Ledger history**, read entries such as **Usage charge**, **Allocated to invoice**, **Verified payment**, and **Audited adjustment**.
3. Wait for a platform administrator to verify. The invoice becomes **Paid** only then.

## What you should see

- The page states **Free account · unlimited students**.
- If InstaPay details are not configured, the page says **InstaPay details have not been configured yet. Do not transfer until they appear here.**
- A verified payment reduces **Outstanding**.
- A rejected submission explains that the reference must be reviewed and resubmitted.
- A screenshot is treated as supporting evidence only, never as proof by itself.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Transferring before InstaPay details appear | You may send money to the wrong place | Wait for the details on the page |
| Submitting a different amount | The submission is rejected | Submit the exact invoice total |
| Reusing a transaction reference | The reference is rejected | Use the reference for this transfer only |
| Expecting instant approval | Approval is manual | Wait for administrator verification |
| Treating a screenshot as payment proof | It is supporting evidence only | Keep the transaction reference accurate |
| Thinking unpaid fees block teaching | Educational access is never removed | Pay when you can; access stays |

## Troubleshooting

- **"The submitted amount must exactly match the invoice total."** Recheck the invoice and correct the amount.
- **"This transaction reference has already been approved."** Use a new, unused reference.
- **"This invoice is already paid."** No further submission is needed.
- **"There is no invoice to attach a transfer to yet."** Wait for an invoice to be issued.
- **"InstaPay details have not been configured yet."** Do not transfer until they appear.
- **"This submission has already reached a final state."** Reload and check the state before retrying.

## Related articles

- [Session receipts](./01-session-receipts.md)
- [Take attendance](../attendance/01-take-attendance.md)
- [Message outbox and notifications](../communication/01-message-outbox-and-notifications.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Billing summary | `/en/app/billing` | Estimated charge and invoice |
| 2 | Manual transfer form | `/en/app/billing` | Reference, amount, screenshot |
| 3 | Submission states | `/en/app/billing` | A submitted and a verified transfer |
