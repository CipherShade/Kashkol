# ADR-0055: Remove landing pricing payment-assurance copy

- **Status:** Accepted (product-owner request, 2026-11-29)
- **Date:** 2026-11-29
- **Deciders:** Product owner (public copy request); engineering records and implements
- **Scope:** M0 public landing page
- **Serves:** `F-P3-04`, `F28`, `NF-1`, `NF-11`
- **Supersedes in part:** `ADR-0054` only where the public pricing card carried the manual-InstaPay
  disclaimer, the no-card-charge note, and the post-sign-in billing navigation line. The student
  wording, worked calculation, sample-data rules, and unchanged billing policy from `ADR-0054`
  remain in force.

---

## Context

The product owner asked to remove three paragraphs from the public pricing card:

- "Payment is a manual InstaPay transfer. Kashkol never claims to detect, send, or settle a transfer
  automatically."
- "No automatic card charge."
- "Payment details and submission appear in Billing after you sign in."

They are removed from both locales. `ADR-0046` still governs free, unlimited access and `ADR-0045` /
`ADR-0051` still govern usage billing and manual InstaPay verification. Removing explanatory copy
from the landing page does not add a gateway, card charge, automatic transfer detection, or a new
route, and it does not change what the signed-in billing console does.

---

## Decision

1. **Delete the three paragraphs from the pricing card in both locales.** The `clarity`, `note`, and
   `paymentNote` keys are removed from `Landing.pricing` in `messages/ar.json` and `messages/en.json`.
   The corresponding `<p>` elements and their CSS hooks are removed from
   `src/components/landing/sections.tsx` and `src/styles/landing.css`.
2. **Keep the remaining truthful pricing copy.** The per-student rate, the two-session condition,
   the worked calculation, the manual-InstaPay verification sentence in the pricing subtitle, and the
   sign-in/CTA routes remain unchanged.
3. **Lock the removal with tests.** Unit tests assert that neither locale contains the removed
   strings, that the pricing component no longer reads the removed keys or renders their CSS hooks,
   and that the worked calculation still renders.

---

## Consequences

**Positive**

- The pricing card is shorter and contains only the copy the product owner asked to keep.
- Bilingual catalogue parity is preserved by deleting the keys from both locales.
- No product capability is invented: the site still does not claim automatic payment detection or a
  card gateway.

**Negative / trade-offs**

- A visitor no longer sees the explicit no-card-charge and manual-verification assurances on the
  public pricing card. Those assurances remain in the internal billing surface and the ADRs, not in
  the public copy.

**Neutral**

- No billing logic, rate, migration, route, permission, dependency, or tenant query changes.
- The manual InstaPay sentence in the pricing subtitle is not one of the requested removals and is
  unchanged.

---

## Alternatives considered

| Alternative | Rejected because |
|---|---|
| Keep the disclaimers but hide them visually | The product owner asked to remove the copy, not to hide it. |
| Rewrite them as shorter marketing lines | The request was removal, not replacement. |
| Remove the manual-InstaPay sentence from the pricing subtitle | It was not in scope and would leave the rate unexplained. |

---

## Revisit when

- The product owner asks to restore or replace public payment assurances.
- A real payment provider or card gateway ships; that requires a new ADR, not an inference from
  removed copy.
- Legal review requires a public payment disclaimer to be restored.
