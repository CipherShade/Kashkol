import {
  answerIsEmpty,
  type FormVisibility,
  type LogicAnswer,
} from "./logic";

/**
 * Pure answer-shaping helpers for the public respondent page.
 *
 * The page and the server must agree on two things: answers to hidden
 * questions are never sent, and a question that is required *while visible*
 * (statically or through a `require` logic rule) must have an answer. Both
 * decisions are derived from the same `computeFormVisibility` result the
 * server recomputes at submission time, so the client checks here are
 * advisory only — the server stays authoritative.
 */

export type SubmissionAnswer = {
  questionId: string;
  value: LogicAnswer;
};

/**
 * Builds the submission payload answers in the form's question order,
 * dropping answers to hidden questions and empty visible answers. Optional
 * questions the respondent left blank are simply omitted; the server treats
 * a missing optional answer the same way.
 */
export function buildSubmissionAnswers(
  orderedQuestionIds: ReadonlyArray<string>,
  visibility: FormVisibility,
  answers: ReadonlyMap<string, LogicAnswer>,
): SubmissionAnswer[] {
  const payload: SubmissionAnswer[] = [];
  for (const questionId of orderedQuestionIds) {
    if (!visibility.visibleQuestionIds.has(questionId)) continue;
    const answer = answers.get(questionId);
    if (answerIsEmpty(answer)) continue;
    payload.push({ questionId, value: answer as LogicAnswer });
  }
  return payload;
}

/**
 * Returns the ids of visible required questions with no answer, in the
 * form's question order. An empty result means the client-side required
 * check passes; the server still re-validates every answer.
 */
export function findMissingRequired(
  orderedQuestionIds: ReadonlyArray<string>,
  visibility: FormVisibility,
  answers: ReadonlyMap<string, LogicAnswer>,
): string[] {
  const missing: string[] = [];
  for (const questionId of orderedQuestionIds) {
    if (!visibility.requiredQuestionIds.has(questionId)) continue;
    if (answerIsEmpty(answers.get(questionId))) missing.push(questionId);
  }
  return missing;
}
