# Publish, share, and review responses

> **Category:** Forms
> **Who this is for:** Owner and assistants with forms permission
> **Last verified:** December 2026

## What you'll learn

- How to publish and share a form.
- Why a public link only accepts anonymous responses.
- How to read form analytics.
- How to duplicate and archive a form.

## What this feature is

Publishing makes a form available to respondents. Sharing gives them a link. Analytics shows how many responses arrived and breaks them down per question.

Identified forms cannot be answered through the public link, because Kashkol does not guess who an anonymous visitor is.

## When to use it

- You finished building a form and want responses.
- You need a shareable link for parents or students.
- You want to review aggregate answers.

## Before you start

- A published, anonymous form that is **Accepting responses**.
- A valid **Public link slug**.
- Permission to manage forms.

## Step by step

### Publish and share

1. Open **Forms** and open your draft.
2. Confirm the **Submission mode** is **Anonymous** if you plan to use a public link.
3. Save the draft, then choose **Publish**. You should see **The form was published.**
4. Copy the public link and share it with respondents.
5. Toggle **Accepting responses** off when you have enough responses.

### What respondents see

1. They open the public link.
2. They answer the questions. Required questions are enforced.
3. If the form is identified-only, they see **This form requires identified responses** and cannot submit through the link.
4. They choose **Submit response**.
5. They see **Response submitted** and the confirmation message.

### Review analytics

1. From the form, choose **Analytics**.
2. Read **Total Responses**, **Avg. Answers / Response**, and **Submission Mode** (identified and anonymous counts).
3. Review **Responses Over Time**.
4. Under **Question Breakdown**, open each question to see response rate and value distribution.
5. For choice questions, review **Most frequent values**. For number questions, review average, min, max, and sum.

### Duplicate and archive

1. To edit a form that has responses, choose **Duplicate**. You get an editable copy.
2. To retire a form, choose **Archive**. You should see **The form was archived.**

## What you should see

- A form's status is **Draft**, **Published**, or **Archived**.
- The dashboard shows the response count per form.
- An unpublished or closed form shows **This form is not available** to visitors.
- Analytics shows an empty state when no responses exist.
- The question breakdown reports **No answers recorded for this question yet** when applicable.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Sharing a public link for an identified form | Visitors cannot submit | Switch to anonymous, or collect responses inside the portal |
| Forgetting to turn on **Accepting responses** | Visitors see the form as unavailable | Enable it and republish |
| Editing after responses | The form is read-only | Duplicate it |
| Expecting analytics before responses | The page is empty | Share the form and wait for responses |
| Deleting a form to stop responses | History would be lost | Use **Archive** instead |

## Troubleshooting

- **"This form is not available."** It may be unpublished, closed, or the link is wrong.
- **A required question blocks submission.** Fill it in, or remove the requirement in a draft.
- **A file upload fails.** Check the allowed file count, size, and that storage is configured.
- **Analytics will not load.** Retry; if it persists, check your permission.

## Related articles

- [Forms overview and editor](./01-forms-overview.md)
- [File upload problems](../troubleshooting/03-file-upload-problems.md)
- [Roles and permissions](../assistants/02-roles-and-permissions.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Published form | `/en/forms` | Status **Published** with response count |
| 2 | Public form | `/en/public/forms/<slug>` | Respondent view |
| 3 | Analytics | `/en/forms/<id>/analytics` | Responses and per-question breakdown |
| 4 | Archive confirmation | `/en/forms` | Archived form |
