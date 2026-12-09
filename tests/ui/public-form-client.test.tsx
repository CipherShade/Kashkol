import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { PublicFormClient } from "@/components/forms/public-form-client";

/**
 * The previous public page rendered its load-failure message *while* loading
 * and never rendered the questions at all, so a shared link looked broken
 * even for a healthy published form. The respondent page must show a plain
 * loading state first; the ready, unavailable, and error states follow from
 * the public API response.
 */
const messages = {
  forms: {
    public: {
      loading: "Loading the form…",
      notAvailableTitle: "This form is not available",
      notAvailableBody: "The form may not be published.",
      loadErrorTitle: "Could not load the form",
      loadErrorBody: "Check your connection and try again.",
      retryAction: "Retry",
    },
  },
};

function render(ui: React.ReactElement): string {
  return renderToStaticMarkup(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      {ui}
    </NextIntlClientProvider>,
  );
}

describe("public form respondent page", () => {
  it("shows a loading state, not a failure message, before the form arrives", () => {
    const html = render(<PublicFormClient formId="form-1" locale="en" />);

    expect(html).toContain("Loading the form…");
    expect(html).not.toContain("Could not load the form");
    expect(html).not.toContain("Failed to load");
  });
});
