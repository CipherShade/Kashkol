# ADR-0056: Platform usage rate of 4.99 EGP per qualifying student

- **Status:** Accepted (product-owner decision, 2026-12-05)
- **Date:** 2026-12-05
- **Deciders:** Product owner (explicit instruction); engineering records and implements
- **Scope:** Platform usage billing
- **Serves:** `F-P3-04`, `F28`, `R-02`, `NF-1`
- **Supersedes in part:** `ADR-0045` item 4 and the `0.99` rate wording in `ADR-0054` only. The
  qualification rule (`ADR-0051`), free/unlimited teacher access (`ADR-0046`), the manual InstaPay
  ledger, and every other billing decision remain in force.

---

## Context

`ADR-0045` fixed the platform usage rate at 99 integer piastres (0.99 EGP) per distinct qualifying
student per billed `Africa/Cairo` month. The rate is stored in the append-only `billing_config`
table, and `appendBillingConfigVersionTx` also hard-coded 99 piastres for new admin-appended
versions.

The product owner has now decided that the rate is 4.99 EGP per distinct qualifying student. The
qualification rule, invoice threshold, manual InstaPay verification, and free/unlimited teacher
access are unchanged.

## Decision

1. **Rate.** The platform charges **499 integer piastres (4.99 EGP)** per distinct qualifying
   student per billed `Africa/Cairo` month, from workspace activation.
2. **Append-only history.** `billing_config` remains append-only. A new migration appends a new
   authoritative version with `rate_minor = 499`, copying the latest threshold, currency, billing
   timezone, InstaPay handle, InstaPay link, and QR storage key. Existing rows are never rewritten,
   and already-issued usage snapshots and invoices keep the rate they were issued under.
3. **New admin versions.** `appendBillingConfigVersionTx` uses 499 piastres for any future
   admin-appended configuration version.
4. **Copy.** Public and internal copy states `4.99 EGP` / `٤٫٩٩ جنيه`. The worked landing example
   becomes `20 students × 4.99 EGP = 99.80 EGP` / `٢٠ طالباً × ٤٫٩٩ جنيه = ٩٩٫٨٠ جنيه`. The example
   remains synthetic arithmetic, not a workspace statistic.
5. **Unchanged rules.** Qualification (two `present`/`late` marks inside a rolling 30-day window
   that includes the billed month), the `5000`-piastre default invoice threshold, the append-only
   ledger, immutable invoices, tenant isolation, and manual administrator-verified InstaPay payment
   all stay exactly as decided in `ADR-0045`, `ADR-0047`–`ADR-0051`.

## Consequences

**Positive**

- The authoritative rate, admin configuration, landing copy, billing copy, and documentation all
  agree on 4.99 EGP.
- Historical invoices and snapshots remain traceable to the rate under which they were created.
- A regression test reads the active configuration and fails if the default rate drifts from 499
  piastres.

**Negative / trade-offs**

- The migration appends a global configuration version on every deployment. It is guarded to do
  nothing when the newest version is already 499, so re-running is safe.
- Workspaces that already qualified students in a month before the migration keep their earlier
  snapshots and charges; the new rate applies to snapshots computed after the new version becomes
  authoritative.

**Neutral**

- No new dependency, route, tenant query, or schema column is introduced.
- The platform-admin rate display continues to render the integer piastre value from the active
  configuration, now 499.

## Alternatives considered

| Alternative | Rejected because |
|---|---|
| Rewrite the existing `billing_config` row to 499 | The table is append-only by trigger and historical invoices must remain traceable to their original rate. |
| Change only the landing copy | It would display a price the billing engine does not charge, violating `NF-1`. |
| Make the rate editable in the admin UI | That is a new product capability and authorization surface; the product owner asked for a rate change, not a new admin control. |
| Leave the hard-coded fallback at 99 | New configuration versions would silently reintroduce the old price. |

## Revisit when

- The product owner changes the rate again. A further change needs another append-only
  configuration version and matching copy/documentation updates.
- The threshold, qualification window, or payment method changes; those decisions live in
  `ADR-0045`–`ADR-0051`.
