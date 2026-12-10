# Article template

Every Kashkol Help Center article follows this structure. Keep it complete and keep both languages in sync.

```markdown
# <Article title>

> **Category:** <category>
> **Who this is for:** Owner / Assistant / All staff
> **Last verified:** <date>

## What you'll learn
- 3–6 short outcomes.

## What this feature is
Plain-language explanation. No code, no internal implementation details.

## When to use it
Real situations a teacher or assistant will recognise.

## Before you start
Requirements, permissions, and anything that must exist first.

## Step by step
1. Numbered, concrete actions using the exact labels seen in the app.
2. One action per step.
3. Include what to click, type, or choose.

## What you should see
The expected result, in the user's words.

## Common mistakes
| Mistake | What happens | What to do |
|---|---|---|

## Troubleshooting
- Symptom → cause → fix. Only real, verified causes.

## Related articles
- Links to articles in the same language folder.

## Screenshots to capture
| # | Screen | Route | Action to capture |
|---|---|---|---|
```

## Rules

1. Write for a first-time user. Explain a term the first time it appears, then link the glossary.
2. Use the exact UI labels from `messages/ar.json` and `messages/en.json`.
3. Never invent a button, menu, integration, or result.
4. If a feature is planned, partial, or unavailable, do not present it as working. State the limitation.
5. Never include real student, guardian, or family data. Use obviously fictional examples.
6. Do not include internal identifiers, database names, file paths, or permission keys such as `grades:read` in customer-facing articles. Use the visible permission names instead.
7. Arabic must read naturally in Egyptian Arabic and must be correct in RTL. English must be simple and direct; it is not a word-for-word translation.
8. Where a screenshot is not captured yet, link to the route and action in `screenshot-checklist.md` instead of embedding a placeholder image.
