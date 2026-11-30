/**
 * Builds the localized public form URL for sharing with students or parents.
 */
export function buildPublicFormUrl(origin: string, locale: string, formId: string): string {
  const normalizedOrigin = origin.replace(/\/+$/, "");
  const normalizedLocale = locale.replace(/^\/+|\/+$/g, "");
  return `${normalizedOrigin}/${normalizedLocale}/public/forms/${encodeURIComponent(formId)}`;
}

/**
 * Returns true when a form is published and marked public, meaning its public
 * link is active and ready to be shared.
 */
export function canSharePublicForm(form: { status: string; isPublic: boolean }): boolean {
  return form.status === "published" && form.isPublic;
}
