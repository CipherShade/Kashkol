# Forms overview and editor

> **Category:** Forms
> **Who this is for:** Owner and assistants with forms permission
> **Last verified:** December 2026

## What you'll learn

- How to create a form and add sections and questions.
- The available question types.
- How logic rules work.
- When a form becomes read-only.

## What this feature is

Forms let you build custom questionnaires with sections, questions, conditional logic, and page breaks. You can publish a form, share it through a public link, and review responses in analytics.

A form is created as a **draft**. Only a draft can be edited. Once it is published and receives responses, it becomes read-only, and you duplicate it to make changes.

## When to use it

- A parent feedback survey.
- A registration or consent form.
- A readiness quiz for students.

## Before you start

- Permission to manage forms.
- Your questions and answer choices planned.
- A clear idea of who should respond.

## Step by step

### Create the form

1. Open **Forms** from the sidebar.
2. Create a new form and open its editor.
3. Set the **Form title** and **Description**.
4. Under **Form settings**, set the **Submission mode**: **Identified** or **Anonymous**.
5. Set the **Public link slug** if you plan to share it publicly.
6. Set the **Confirmation message** shown after submission.
7. Toggle **Public form** and **Accepting responses** as needed.
8. Optionally toggle **Allow multiple submissions**, **Shuffle question order**, and **Show progress bar**.
9. Choose **Save draft**.

### Add sections and questions

1. Under **Sections**, choose **Add section** and set **Section title** and **Section description**.
2. Toggle **Starts on a new page** for a page break.
3. Under **Questions**, choose **Add question**.
4. Set the **Question type**:
   - **Short answer**, **Long answer**,
   - **Multiple choice**, **Checkboxes**, **Dropdown**,
   - **Number**, **Date**, **Time**,
   - **File upload**, **Rating**, **Linear scale**.
5. Set the **Section**, **Required**, and other options for the type.
6. Use **Move up**, **Move down**, **Copy**, or **Delete** to arrange questions.

### Add logic rules

1. Choose **Add logic rule**.
2. Set **If question**, the **Condition**, and the **Value**.
3. Choose the **Action**: **Show**, **Hide**, or **Require**.
4. Choose the **Target type**: **Question** or **Section**, then the target.
5. Choose **Save draft**.

Conditions include **is answered**, **is not answered**, **equals**, **does not equal**, **contains**, **is greater than**, and **is less than**. A section that contains questions or is targeted by a rule cannot be deleted.

## What you should see

- The editor switches between **Edit mode** and **Preview mode**.
- **Save draft** confirms with **Draft saved successfully.**
- Validation messages name the problem, such as a missing title, an invalid slug, or a choice question without options.
- If another user changed the form, it says so and asks you to reload before saving.
- Once responses exist, the editor shows **This form can no longer be edited because responses have been received.**

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Publishing before adding questions | Respondents see no questions | Add questions before publishing |
| Using an invalid slug | The form refuses to save | Use lowercase letters, numbers, and hyphens |
| Trying to edit after responses | The form is read-only | **Duplicate** it to edit a copy |
| Deleting a section used by a rule | The editor blocks it | Remove or retarget the rule first |
| Making a logic rule target its own question | Validation rejects it | Target a different question or section |

## Troubleshooting

- **"The form needs a title."** Add a title before saving.
- **"Every question needs a prompt."** Fill in the question text.
- **"Choice questions need the minimum number of options."** Add options with labels.
- **"A logic rule cannot target its own source question."** Change the target.
- **The draft will not save.** Check highlighted fields and reload if the form changed elsewhere.

## Related articles

- [Publish, share, and review responses](./02-publish-share-and-review-responses.md)
- [Roles and permissions](../assistants/02-roles-and-permissions.md)
- [File upload problems](../troubleshooting/03-file-upload-problems.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Forms dashboard | `/en/forms` | Two forms, mixed statuses |
| 2 | Form editor | `/en/forms/<id>/edit` | Sections and questions |
| 3 | Form settings | `/en/forms/<id>/edit` | Anonymous mode and public slug |
| 4 | Logic rule | `/en/forms/<id>/edit` | A show/hide rule |
