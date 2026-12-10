# Parent portal

> **Category:** Portals
> **Who this is for:** Guardians, and staff who support them
> **Last verified:** December 2026

## What you'll learn

- How a guardian gets access to the parent portal.
- What a guardian can see.
- How to open the performance report and export it.
- How teachers preview and revoke access.

## What this feature is

The parent portal is a read-only view for guardians. It shows schedule changes, upcoming and recent sessions, attendance, published grades, homework, shared materials, notifications, and a performance report for the linked child.

Access is never guessed. A teacher issues a verified invitation link, valid for 24 hours and usable once, bound to the guardian's email address.

## When to use it

- A guardian wants to check attendance and published grades.
- A guardian needs the weekly schedule and any cancellations.
- A guardian reviews the performance report.
- A teacher wants to confirm what a guardian will see.

## Before you start

- A verified invitation from the teacher.
- An account with the same email address that received the invitation.
- For staff: permission to manage **Student portal credentials** or parent portal access.

## Step by step

### Accept the invitation (guardian)

1. Open the invitation link from the teacher.
2. If asked, choose **Sign in** or **Create account** with the **same email address** that received the invitation.
3. Verify the email address if it is not verified yet.
4. Reopen the invitation link if needed.
5. Confirm the invited email and choose **Confirm & Open Portal**.

### Use the portal

1. **Schedule & Updates** — recent cancellations and reschedules, plus upcoming and recent sessions.
2. **Attendance** — attendance rate, present, absent, late, and excused counts, and the session log.
3. **Published Grades** — only finalized results the teacher released.
4. **Homework** — assignments, due dates, and statuses.
5. **Resources** — shared files and recorded video lessons.
6. **Notifications** — the in-app notification center.
7. Choose **Open performance report** for the linked child's report.

### Open the performance report

1. Choose **Open performance report**.
2. Set the **From** and **To** dates, or choose **All records**.
3. Choose **Apply period**.
4. Read the **Overview**, **Grade history**, **Topic evidence**, **Shareable notes**, and **Suggested actions**.
5. Choose **Download CSV**, **Download XLSX**, or **Download PDF**.

### Staff: invite, preview, and revoke

1. Open the student's profile and choose the **Student portal and parent** tab.
2. To invite a guardian, choose **Parent Portal** as the **Portal Role**, enter the **Recipient Email Address**, optionally pick the **Authorized Guardian**, choose the permitted sections, and choose **Generate 24h Verification Link**.
3. Copy the link and give it to the guardian. It is single-use and expires after 24 hours.
4. To check what a guardian sees, choose **Preview parent portal** from the student profile. The page shows **Preview only — this is not the real parent portal and no parent session is involved.**
5. To stop access, find the linked account under **Linked Parent & Student Accounts** and choose **Revoke Access**.

## What you should see

- The portal header shows **Parent Portal** and **Parent Access**.
- Only finalized and published grades appear.
- Cancelled and rescheduled sessions are labelled.
- The performance report says **Only finalized and published grades are included.**
- When evidence is insufficient, the report says **Insufficient data** instead of inventing a trend.
- In preview mode, write actions show **Disabled in preview**.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Opening the invitation with a different email | The link is rejected | Sign in with the invited email |
| Reusing an old invitation link | It is single-use and expires | Ask the teacher for a new link |
| Expecting drafts or hidden grades | Only published grades appear | Wait for the teacher to publish |
| Looking for money or receipts | The parent portal does not show money | Ask the teacher directly |
| Treating preview as a real parent session | Preview has no parent account | Use it only to check the layout |
| Sharing the invitation publicly | Anyone with the link could accept it | Send it only to the guardian |

## Troubleshooting

- **"This verification link is invalid or has expired."** Ask the teacher for a new 24-hour link.
- **"This single-use verification link has already been used."** Request a new link.
- **"Your signed-in email does not match the email address on this invitation."** Sign in with the invited address.
- **"This report is not available for this child."** The account is not linked to that student, or grades visibility is not permitted.
- **"Browser notifications are turned off."** The in-app notification center still works.
- **A video will not play.** The video provider may be unconfigured, or the workspace reached its streaming limit.

## Related articles

- [Student portal](./01-student-portal.md)
- [WhatsApp weekly reports](../analytics/02-whatsapp-weekly-reports.md)
- [Student profile and progress](../students/03-student-profile.md)
- [Roles and permissions](../assistants/02-roles-and-permissions.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Parent portal home | `/en/portal/parent` | Schedule and updates |
| 2 | Parent attendance | `/en/portal/parent` | Attendance tab |
| 3 | Parent grades | `/en/portal/parent` | Published grades tab |
| 4 | Parent performance report | `/en/portal/parent/performance` | Report with export buttons |
| 5 | Portal invitation panel | `/en/app/students/<id>` | Generate-link panel |
| 6 | Preview banner | `/en/app/students/<id>/portal-preview` | Preview-only banner |
