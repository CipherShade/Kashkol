import { describe, expect, it } from "vitest";
import {
  computeFormVisibility,
  type FormLogicRule,
  type LogicAnswer,
} from "@/modules/forms/logic";
import {
  buildSubmissionAnswers,
  findMissingRequired,
} from "@/modules/forms/respondent";

const QUESTIONS = [
  { id: "q1", sectionId: null, isRequired: true, questionType: "multiple_choice" as const },
  { id: "q2", sectionId: null, isRequired: false, questionType: "short_answer" as const },
  { id: "q3", sectionId: null, isRequired: false, questionType: "short_answer" as const },
];

const RULES: FormLogicRule[] = [
  {
    sourceQuestionId: "q1",
    operator: "equals",
    comparison: { optionId: "o1" },
    action: "require",
    targetQuestionId: "q2",
  },
  {
    sourceQuestionId: "q1",
    operator: "equals",
    comparison: { optionId: "o2" },
    action: "hide",
    targetQuestionId: "q3",
  },
];

const ORDERED_IDS = ["q1", "q2", "q3"];

function visibilityFor(answers: Record<string, LogicAnswer>) {
  return computeFormVisibility([], QUESTIONS, RULES, new Map(Object.entries(answers)));
}

describe("public respondent answer shaping", () => {
  it("excludes answers to hidden questions and empty optional answers", () => {
    const answers: Record<string, LogicAnswer> = {
      q1: { optionId: "o2" },
      q2: { text: "" },
      q3: { text: "answer to a hidden question" },
    };
    const visibility = visibilityFor(answers);

    expect(visibility.visibleQuestionIds.has("q3")).toBe(false);
    expect(buildSubmissionAnswers(ORDERED_IDS, visibility, new Map(Object.entries(answers)))).toEqual([
      { questionId: "q1", value: { optionId: "o2" } },
    ]);
    expect(findMissingRequired(ORDERED_IDS, visibility, new Map(Object.entries(answers)))).toEqual([]);
  });

  it("treats a logic-required question as required only while its condition matches", () => {
    const answers: Record<string, LogicAnswer> = { q1: { optionId: "o1" } };
    const visibility = visibilityFor(answers);

    expect(visibility.requiredQuestionIds.has("q2")).toBe(true);
    expect(findMissingRequired(ORDERED_IDS, visibility, new Map(Object.entries(answers)))).toEqual([
      "q2",
    ]);

    const satisfied: Record<string, LogicAnswer> = {
      q1: { optionId: "o1" },
      q2: { text: "details" },
    };
    const satisfiedVisibility = visibilityFor(satisfied);
    expect(
      findMissingRequired(ORDERED_IDS, satisfiedVisibility, new Map(Object.entries(satisfied))),
    ).toEqual([]);
    expect(
      buildSubmissionAnswers(
        ORDERED_IDS,
        satisfiedVisibility,
        new Map(Object.entries(satisfied)),
      ).map((answer) => answer.questionId),
    ).toEqual(["q1", "q2"]);
  });

  it("keeps the form's question order regardless of answer entry order", () => {
    const answers: Record<string, LogicAnswer> = {
      q3: { text: "third" },
      q2: { text: "second" },
      q1: { optionId: "o1" },
    };
    const visibility = visibilityFor(answers);

    expect(
      buildSubmissionAnswers(ORDERED_IDS, visibility, new Map(Object.entries(answers))).map(
        (answer) => answer.questionId,
      ),
    ).toEqual(["q1", "q2", "q3"]);
  });
});
