import { describe, expect, it } from "vitest";
import { buildFormAnalytics, type AnalyticsFormInput } from "@/modules/forms/analytics";
import { buildPublicFormUrl, canSharePublicForm } from "@/modules/forms/share-link";

function sampleForm(): AnalyticsFormInput {
  return {
    id: "form-1",
    title: "Feedback Form",
    status: "published",
    submissionMode: "identified",
    isPublic: true,
    publicSlug: "feedback-form",
    acceptingResponses: true,
    questions: [
      {
        id: "q-mc",
        orderIndex: 0,
        questionType: "multiple_choice",
        prompt: "Favorite subject?",
        isRequired: true,
        configJson: {},
        options: [
          { id: "opt-math", label: "Math", orderIndex: 0 },
          { id: "opt-sci", label: "Science", orderIndex: 1 },
        ],
      },
      {
        id: "q-cb",
        orderIndex: 1,
        questionType: "checkboxes",
        prompt: "Preferred days?",
        isRequired: false,
        configJson: {},
        options: [
          { id: "opt-sat", label: "Saturday", orderIndex: 0 },
          { id: "opt-tue", label: "Tuesday", orderIndex: 1 },
        ],
      },
      {
        id: "q-rate",
        orderIndex: 2,
        questionType: "rating",
        prompt: "Rate the session",
        isRequired: true,
        configJson: { max: 5 },
        options: [],
      },
      {
        id: "q-scale",
        orderIndex: 3,
        questionType: "linear_scale",
        prompt: "Difficulty",
        isRequired: false,
        configJson: { min: 1, max: 3 },
        options: [],
      },
      {
        id: "q-num",
        orderIndex: 4,
        questionType: "number",
        prompt: "Hours studied",
        isRequired: false,
        configJson: {},
        options: [],
      },
      {
        id: "q-text",
        orderIndex: 5,
        questionType: "short_answer",
        prompt: "Comments",
        isRequired: false,
        configJson: {},
        options: [],
      },
      {
        id: "q-date",
        orderIndex: 6,
        questionType: "date",
        prompt: "Preferred exam date",
        isRequired: false,
        configJson: {},
        options: [],
      },
      {
        id: "q-file",
        orderIndex: 7,
        questionType: "file_upload",
        prompt: "Upload assignment",
        isRequired: false,
        configJson: {},
        options: [],
      },
    ],
  };
}

describe("forms share-link helpers", () => {
  it("builds a localized public form URL", () => {
    expect(buildPublicFormUrl("https://kashkol.test/", "/ar/", "form-123")).toBe(
      "https://kashkol.test/ar/public/forms/form-123",
    );
  });

  it("allows sharing only when published and public", () => {
    expect(canSharePublicForm({ status: "published", isPublic: true })).toBe(true);
    expect(canSharePublicForm({ status: "published", isPublic: false })).toBe(false);
    expect(canSharePublicForm({ status: "draft", isPublic: true })).toBe(false);
    expect(canSharePublicForm({ status: "archived", isPublic: true })).toBe(false);
  });
});

describe("buildFormAnalytics", () => {
  it("handles zero submissions cleanly without fabricating stats", () => {
    const result = buildFormAnalytics(sampleForm(), []);
    expect(result.summary).toEqual({
      totalSubmissions: 0,
      identifiedCount: 0,
      anonymousCount: 0,
      averageAnswersPerSubmission: 0,
      firstSubmittedAt: null,
      latestSubmittedAt: null,
    });
    expect(result.timeline).toEqual([]);
    expect(result.questions).toHaveLength(8);
    expect(result.questions[0].responseCount).toBe(0);
    expect(result.questions[0].responseRate).toBe(0);
    const numQ = result.questions.find((q) => q.questionId === "q-num");
    expect(numQ).toMatchObject({ kind: "number", min: null, max: null, average: null, sum: null });
  });

  it("aggregates all question types and summary timeline accurately", () => {
    const result = buildFormAnalytics(sampleForm(), [
      {
        id: "sub-1",
        submissionMode: "identified",
        submittedAt: "2026-11-28T10:00:00.000Z",
        answers: [
          { questionId: "q-mc", valueJson: { optionId: "opt-math" } },
          { questionId: "q-cb", valueJson: { optionIds: ["opt-sat", "opt-tue"] } },
          { questionId: "q-rate", valueJson: { rating: 5 } },
          { questionId: "q-scale", valueJson: { scaleValue: 2 } },
          { questionId: "q-num", valueJson: { number: 4 } },
          { questionId: "q-text", valueJson: { text: "Great class!" } },
          { questionId: "q-date", valueJson: { date: "2026-12-01" } },
          {
            questionId: "q-file",
            valueJson: { fileIds: ["f-1", "f-2"] },
            files: [{ fileId: "f-1" }, { fileId: "f-2" }],
          },
        ],
      },
      {
        id: "sub-2",
        submissionMode: "anonymous",
        submittedAt: "2026-11-28T15:30:00.000Z",
        answers: [
          { questionId: "q-mc", valueJson: { optionId: "opt-sci" } },
          { questionId: "q-cb", valueJson: { optionIds: ["opt-sat"] } },
          { questionId: "q-rate", valueJson: { rating: 3 } },
          { questionId: "q-num", valueJson: { number: 6 } },
          { questionId: "q-date", valueJson: { date: "2026-12-05" } },
        ],
      },
      {
        id: "sub-3",
        submissionMode: "identified",
        submittedAt: "2026-11-29T09:00:00.000Z",
        answers: [
          { questionId: "q-mc", valueJson: { optionId: "opt-math" } },
          { questionId: "q-rate", valueJson: { rating: 4 } },
          { questionId: "q-date", valueJson: { date: "2026-12-01" } },
        ],
      },
    ]);

    expect(result.summary).toEqual({
      totalSubmissions: 3,
      identifiedCount: 2,
      anonymousCount: 1,
      averageAnswersPerSubmission: 5.3,
      firstSubmittedAt: "2026-11-28T10:00:00.000Z",
      latestSubmittedAt: "2026-11-29T09:00:00.000Z",
    });

    expect(result.timeline).toEqual([
      { date: "2026-11-28", count: 2 },
      { date: "2026-11-29", count: 1 },
    ]);

    const mc = result.questions[0];
    expect(mc.kind).toBe("choice");
    if (mc.kind === "choice") {
      expect(mc.options).toEqual([
        { optionId: "opt-math", label: "Math", count: 2, percentage: 66.7 },
        { optionId: "opt-sci", label: "Science", count: 1, percentage: 33.3 },
      ]);
    }

    const cb = result.questions[1];
    expect(cb.kind).toBe("choice");
    if (cb.kind === "choice") {
      expect(cb.responseCount).toBe(2);
      expect(cb.options).toEqual([
        { optionId: "opt-sat", label: "Saturday", count: 2, percentage: 100 },
        { optionId: "opt-tue", label: "Tuesday", count: 1, percentage: 50 },
      ]);
    }

    const rate = result.questions[2];
    expect(rate.kind).toBe("scale");
    if (rate.kind === "scale") {
      expect(rate.average).toBe(4);
      expect(rate.distribution.find((d) => d.value === 5)?.count).toBe(1);
    }

    const num = result.questions[4];
    expect(num).toMatchObject({ kind: "number", min: 4, max: 6, average: 5, sum: 10 });

    const text = result.questions[5];
    expect(text.kind).toBe("text");
    if (text.kind === "text") {
      expect(text.recentResponses).toHaveLength(1);
      expect(text.recentResponses[0].text).toBe("Great class!");
    }

    const dateQ = result.questions[6];
    expect(dateQ).toMatchObject({
      kind: "temporal",
      earliest: "2026-12-01",
      latest: "2026-12-05",
      topValues: [
        { value: "2026-12-01", count: 2 },
        { value: "2026-12-05", count: 1 },
      ],
    });

    const fileQ = result.questions[7];
    expect(fileQ).toMatchObject({ kind: "file", totalFiles: 2 });
  });
});
