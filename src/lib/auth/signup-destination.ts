/**
 * Where a teacher lands after account creation (ADR-0046).
 *
 * Accounts are free and active without a payment step. Sign-up never starts a
 * session and does not require email verification, so the destination is the
 * existing sign-in surface. The helper is pure so a unit test can lock the
 * sequence without Better Auth or a session.
 */
export function signUpDestination(locale: string, _emailConfigured?: boolean): string {
  return `/${locale}/sign-in?registered=1`;
}
