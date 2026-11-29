# ADR-0054: Simplified public landing billing copy

- **Status:** Accepted (product-owner request, 2026-11-28)
- **Date:** 2026-11-28
- **Deciders:** Product owner (public copy request); engineering records and implements
- **Scope:** M0 public landing page
- **Serves:** `F-P3-04`, `F28`, `NF-1`, `NF-11`
- **Supersedes in part:** `ADR-0044` and its 2026-11-27 annotation only where the public landing copy
  uses "qualifying student", "Free account", or the removed hero pill/meta phrase. `ADR-0044`
  remains in force for structure, labelled sample visuals, tokens, and section order. The billing
  rules in `ADR-0045`, `ADR-0046`, and `ADR-0051` are unchanged.

---

## Context

The product owner asked to remove the phrase "المنصة المتكاملة للمدرسين المستقلين في مصر" from the
landing page, to replace every public use of "qualifying student" / "طالب مؤهل" with "student" /
"طالب", to remove "Free account" from the public copy, and to make the pricing section explain and
show the per-student monthly calculation after at least two attended sessions in a month.

The existing landing copy came from `ADR-0044` as annotated after `ADR-0045`/`ADR-0046` and refined
by `ADR-0051`. The billing rule itself is final: a student is chargeable after two `present` or
`late` marks on non-cancelled sessions inside a rolling 30-day window that includes at least one
session in the billed `Africa/Cairo` calendar month, and is charged at most once per month at 99
integer piastres. A public simplification that claimed "exactly two sessions inside one calendar
month" would contradict that accepted decision and `NF-1`, so the public text uses the exact 30-day
rule in plain language while giving the requested worked calculation.

---

## Decision

1. **Remove the requested tagline from the public surface.** The Arabic phrase
   "المنصة المتكاملة للمدرسين المستقلين في مصر" and its English equivalent are removed from the
   landing metadata, and the hero pill that displayed them is removed from the rendered page in
   both locales.
2. **Use "student" wording in all public billing copy.** No public landing string in either locale
   says "qualifying student", "qualified student", "طالب مؤهل", or "الطلاب المؤهلين". The rate reads
   `0.99 EGP per student / month` / `٠٫٩٩ جنيه لكل طالب / شهرياً`.
3. **Remove "Free account" from the public copy.** The pricing badge and the "free account" labels
   in the hero note, plan name, and small-screen CTA are removed. This changes public wording only;
   teacher access remains free, unlimited, and un-gated as required by `ADR-0046`.
4. **Explain and show the calculation in the pricing section.** The pricing text states that a
   student is counted once in the billed Cairo month after at least two attended sessions in a
   30-day window that includes that month, and shows a worked example:
   `20 students × 0.99 EGP = 19.80 EGP for the month`. The calculation is synthetic arithmetic for
   explanation, not a fabricated workspace statistic.
5. **Lock the copy with tests.** Unit tests assert bilingual catalogue parity, the absence of the
   removed phrases, the per-student period wording, the worked calculation, and the absence of the
   removed pill/badge translations from the rendered components.

---

## Consequences

**Positive**

- The landing page uses the product owner's preferred plain wording in both locales.
- A visitor can see the monthly charge and a concrete example without reading the billing ledger.
- The published explanation remains consistent with the implemented rolling 30-day rule and does not
  claim a payment gateway, card charge, or automatic transfer detection.

**Negative / trade-offs**

- "At least two attended sessions in one month" is expressed as a rolling 30-day window that
  includes the billed Cairo month, so the sentence is longer than the product owner's shorthand but
  remains truthful under `ADR-0051`.
- Removing the "Free account" badge removes a visible reassurance; the unlimited-access fact remains
  in the plan note and FAQ without the label.

**Neutral**

- No billing logic, rate, migration, route, permission, dependency, or tenant query changes.
- Internal billing screens and documentation keep the precise "qualifying student" term because they
  describe the rule rather than public marketing copy.

---

## Alternatives considered

| Alternative | Rejected because |
|---|---|
| Keep "qualifying student" in the pricing card | The product owner explicitly asked to publish only "student". |
| Say "two sessions in one calendar month" | It would contradict `ADR-0051`, which permits a rolling 30-day window including the billed month, and would break `NF-1`. |
| Remove free/unlimited access from the product | The product owner asked to remove a public label, not to change the approved commercial model in `ADR-0046`. |
| Replace the badge with another marketing label | The request was to remove the label, not to add a new one. |

---

## Revisit when

- The product owner changes the rate, the qualification window, or the public wording again.
- `ADR-0051` is superseded by a different billing rule; the pricing explanation must then be updated
  in the same change.
- Legal or accessibility review requires a different disclosure of the billing condition.
