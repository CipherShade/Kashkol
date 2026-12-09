/**
 * Builds the localized public form URL for sharing with students or parents.
 */
export function buildPublicFormUrl(origin: string, locale: string, formId: string): string {
  const normalizedOrigin = origin.replace(/\/+$/, "");
  const normalizedLocale = locale.replace(/^\/+|\/+$/g, "");
  return `${normalizedOrigin}/${normalizedLocale}/public/forms/${encodeURIComponent(formId)}`;
}

/**
 * Returns true when a form's public link is actually usable by a respondent:
 * published, public, accepting responses, and anonymous.
 *
 * Every condition mirrors a server guard on the public routes, so the copy
 * button is never offered for a link that would answer 404 (draft, private,
 * paused, or archived) or whose submission the public path must reject
 * (identified forms have no verified public identity — see the public-form
 * identity binding in `service.ts`). Fields are optional so older payloads
 * that predate a condition keep their previous behaviour.
 */
export function canSharePublicForm(form: {
  status: string;
  isPublic: boolean;
  acceptingResponses?: boolean;
  submissionMode?: string;
}): boolean {
  return (
    form.status === "published" &&
    form.isPublic &&
    form.acceptingResponses !== false &&
    form.submissionMode !== "identified"
  );
}
