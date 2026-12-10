# Online exams

> **Category:** Exams and assessments
> **Who this is for:** Owner and assistants with grades permission
> **Last verified:** December 2026

## What you'll learn

- How to build an online exam or quiz.
- The four question types and how each is graded.
- How to publish, share the link, and close the exam.
- How students take it and how you grade it.

## What this feature is

Online exams are question sets students answer in a web browser. The server enforces the availability window, time limit, and attempt limits. Grading is deterministic for objective questions, and essay answers are graded manually by you.

Kashkol is honest about limits: it enforces authenticated access, time windows, and attempt limits, but it does **not** provide lockdown-grade anti-cheat protection in a standard web browser.

## When to use it

- A short quiz with automatic marking.
- A take-home test with a fixed window.
- Practice questions with limited attempts.

## Before you start

- Permission to read students and grades.
- A group with students.
- Your questions, answer keys, and points ready.

## Step by step

### Create the exam

1. Open **Assessments** and choose the **Online exams & quizzes** tab.
2. Choose **Create online exam or quiz**.
3. Enter the **Exam title**, **Description**, and **Student instructions**.
4. Under **Assign to**, choose **Entire group** or **Selected students in group**, then pick the group.
5. Set **Available from** and **Available until**.
6. Optionally set a **Time limit (minutes)**.
7. Set the **Maximum attempts**.
8. Choose the **Result visibility policy**:
   - **After teacher manually publishes results**,
   - **Immediately after submission (auto-graded items)**,
   - **After availability window closes**.
9. Under **Questions**, choose **Add question** for each question.
10. For each question, set the **Question prompt**, **Question type**, **Points**, and an optional **Explanation** shown when results are visible.
11. Choose **Save draft exam**.

### Question types

| Type | How it is graded |
|---|---|
| Multiple choice (single answer) | Automatic |
| True / False | Automatic |
| Short answer (normalized match) | Automatic against accepted answers; optional case-sensitive match |
| Essay / open response | Manual by the teacher |

Add a **Topic** to a question if you want performance intelligence to use it later.

### Publish and share

1. Find the exam in the list with status **Draft**.
2. Choose **Publish exam**.
3. Choose **Copy exam link** and share it with students.
4. Explain that each student identifies themselves with the phone number registered with you.

### Review attempts and grade

1. Open the exam with **Preview & Manage**.
2. Use **Teacher preview & answer key** to check the questions and correct answers.
3. In **Student attempts & grading**, review each attempt:
   - **In progress**,
   - **Submitted (awaiting manual review)**,
   - **Graded**.
4. For essay answers, choose **Grade / Correct score** and enter **Points awarded** and **Teacher feedback**.
5. If you change an already-graded attempt, enter a **Correction reason**.
6. Choose **Save grades**.
7. When ready, choose **Publish results to portals**. The exam shows **Results published**.
8. Choose **Close exam** when the window should end.

## What you should see

- The exam list shows status **Draft**, **Published**, **Closed**, or **Archived**.
- Each exam shows **Attempts: submitted / started · Max score**.
- Publishing an exam with no questions is rejected.
- **Copy exam link** works after publishing and confirms **Exam link copied.**
- **Publish results to portals** changes the badge to **Results published**.
- Attempts appear under **Student attempts & grading** as **In progress**, **Submitted (awaiting manual review)**, or **Graded**.

## What students see

- They open the link and enter their phone number to identify themselves.
- They see the window, time limit, maximum score, attempts allowed, instructions, and the honesty notice.
- Their answers save as they go. The page shows how many questions are answered.
- After submitting, they see the result only according to your visibility policy.
- If the attempt expires before submission, the page says the attempt ended.

## Common mistakes

| Mistake | What happens | What to do |
|---|---|---|
| Sharing the link before publishing | Students see "Exam not available" | Publish first, then share |
| Setting attempts to 1 and expecting retries | Students cannot retry | Increase **Maximum attempts** |
| Expecting essay answers to auto-grade | Essay is manual | Grade them in **Student attempts & grading** |
| Publishing results too early | Manual questions look incomplete | Grade essay answers first |
| Assuming the browser locks the device | It does not | Rely on the honesty notice and supervision |

## Troubleshooting

- **"No student with this phone number was found for this exam."** The student is not assigned to the exam or the number is not registered.
- **"Time remaining: 00:00" mid-attempt.** The attempt expired; the student must contact you.
- **A score is not final.** Essay answers are still awaiting manual grading.
- **You cannot copy the link.** Copy it from the address bar instead.

## Related articles

- [Assessments overview](./01-assessments-overview.md)
- [Paper assessments](./02-paper-assessments.md)
- [Student portal](../portal/01-student-portal.md)
- [Performance intelligence](../analytics/03-performance-intelligence.md)

## Screenshots to capture

| # | Screen | Route | Action to capture |
|---|---|---|---|
| 1 | Create online exam | `/en/app/assessments` | Question builder with all types |
| 2 | Teacher preview | `/en/app/assessments` | Answer key |
| 3 | Public exam phone step | `/en/exam/<token>` | Phone identification screen |
| 4 | Public exam questions | `/en/exam/<token>` | A student mid-attempt |
| 5 | Attempt grading | `/en/app/assessments` | Essay grading with feedback |
