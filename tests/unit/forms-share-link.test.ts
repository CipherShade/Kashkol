import { describe, expect, it } from "vitest";
import { buildPublicFormUrl, canSharePublicForm } from "@/modules/forms/share-link";

describe("buildPublicFormUrl", () => {
  it("builds the localized public respondent URL", () => {
    expect(buildPublicFormUrl("https://kashkol.test/", "ar", "form 1")).toBe(
      "https://kashkol.test/ar/public/forms/form%201",
    );
  });
});

describe("canSharePublicForm", () => {
  it("allows a published, public, anonymous, accepting form", () => {
    expect(
      canSharePublicForm({
        status: "published",
        isPublic: true,
        acceptingResponses: true,
        submissionMode: "anonymous",
      }),
    ).toBe(true);
  });

  it("rejects drafts, private forms, and archived forms", () => {
    const base = { isPublic: true, acceptingResponses: true, submissionMode: "anonymous" };
    expect(canSharePublicForm({ ...base, status: "draft" })).toBe(false);
    expect(canSharePublicForm({ ...base, status: "published", isPublic: false })).toBe(false);
    expect(canSharePublicForm({ ...base, status: "archived" })).toBe(false);
  });

  it("rejects a paused form whose link would answer 404", () => {
    expect(
      canSharePublicForm({
        status: "published",
        isPublic: true,
        acceptingResponses: false,
        submissionMode: "anonymous",
      }),
    ).toBe(false);
  });

  it("rejects an identified form, whose public submissions the server must refuse", () => {
    expect(
      canSharePublicForm({
        status: "published",
        isPublic: true,
        acceptingResponses: true,
        submissionMode: "identified",
      }),
    ).toBe(false);
  });

  it("keeps the previous behaviour when newer fields are absent", () => {
    expect(canSharePublicForm({ status: "published", isPublic: true })).toBe(true);
  });
});
