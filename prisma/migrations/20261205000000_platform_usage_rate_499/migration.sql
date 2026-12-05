-- ADR-0056: change the platform usage rate from 99 piastres (0.99 EGP) to
-- 499 piastres (4.99 EGP) per distinct qualifying student.
--
-- billing_config is append-only. A price change therefore appends a new
-- authoritative version instead of rewriting an existing row. The highest
-- version wins in `getActiveBillingConfig`, so already-issued snapshots and
-- invoices keep the rate they were created under.
DO $$
DECLARE
  latest billing_config%ROWTYPE;
  next_version INTEGER;
BEGIN
  SELECT * INTO latest FROM billing_config ORDER BY version DESC LIMIT 1;

  IF latest.id IS NULL THEN
    RAISE EXCEPTION 'billing_config has no initial version';
  END IF;

  IF latest.rate_minor <> 499 THEN
    next_version := latest.version + 1;

    INSERT INTO billing_config (
      version,
      rate_minor,
      minimum_invoice_minor,
      currency,
      billing_timezone,
      instapay_handle,
      instapay_link,
      qr_storage_key,
      is_active,
      effective_at,
      created_by,
      created_at
    ) VALUES (
      next_version,
      499,
      latest.minimum_invoice_minor,
      latest.currency,
      latest.billing_timezone,
      latest.instapay_handle,
      latest.instapay_link,
      latest.qr_storage_key,
      true,
      now(),
      'system:billing-migration-rate-499',
      now()
    );
  END IF;
END;
$$;
