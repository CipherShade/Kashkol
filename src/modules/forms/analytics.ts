import type { FormQuestionType, FormStatus, FormSubmissionMode } from "./schemas";

export interface AnalyticsFormInput {
  id: string;
  title: string;
  status: FormStatus;
  submissionMode: FormSubmissionMode;
  isPublic: boolean;
  publicSlug: string | null;
  acceptingResponses: boolean;
  questions: Array<{
    id: string;
    orderIndex: number;
    questionType: FormQuestionType;
    prompt: string;
    isRequired: boolean;
    configJson: unknown;
    options: Array<{
      id: string;
      label: string;
      orderIndex: number;
    }>;
  }>;
}

export interface AnalyticsSubmissionInput {
  id: string;
  submissionMode: FormSubmissionMode;
  submittedAt: Date | string;
  answers: Array<{
    questionId: string;
    valueJson: unknown;
    files?: Array<{ fileId: string }>;
  }>;
}

export interface OptionAnalyticsItem {
  optionId: string;
  label: string;
  count: number;
  percentage: number;
}

export interface ScaleDistributionItem {
  value: number;
  count: number;
  percentage: number;
}

export interface TextResponseSample {
  submissionId: string;
  submittedAt: string;
  text: string;
}

export interface ValueCountItem {
  value: string;
  count: number;
}

export type QuestionAnalytics = {
  questionId: string;
  orderIndex: number;
  prompt: string;
  questionType: FormQuestionType;
  isRequired: boolean;
  responseCount: number;
  responseRate: number;
} & (
  | {
      kind: "choice";
      options: OptionAnalyticsItem[];
    }
  | {
      kind: "scale";
      min: number;
      max: number;
      average: number | null;
      distribution: ScaleDistributionItem[];
    }
  | {
      kind: "number";
      min: number | null;
      max: number | null;
      average: number | null;
      sum: number | null;
    }
  | {
      kind: "text";
      recentResponses: TextResponseSample[];
    }
  | {
      kind: "temporal";
      earliest: string | null;
      latest: string | null;
      topValues: ValueCountItem[];
    }
  | {
      kind: "file";
      totalFiles: number;
    }
);

export interface FormAnalytics {
  form: {
    id: string;
    title: string;
    status: FormStatus;
    submissionMode: FormSubmissionMode;
    isPublic: boolean;
    publicSlug: string | null;
    acceptingResponses: boolean;
    questionCount: number;
  };
  summary: {
    totalSubmissions: number;
    identifiedCount: number;
    anonymousCount: number;
    averageAnswersPerSubmission: number;
    firstSubmittedAt: string | null;
    latestSubmittedAt: string | null;
  };
  timeline: Array<{
    date: string;
    count: number;
  }>;
  questions: QuestionAnalytics[];
}

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return value as Record<string, unknown>;
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function percentageOf(part: number, total: number): number {
  if (total <= 0) return 0;
  return roundToOneDecimal((part / total) * 100);
}

function toIsoString(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

/**
 * Computes real, non-fabricated analytics from a form definition and its
 * persisted non-archived submissions.
 */
export function buildFormAnalytics(
  form: AnalyticsFormInput,
  submissions: AnalyticsSubmissionInput[],
): FormAnalytics {
  const totalSubmissions = submissions.length;
  let identifiedCount = 0;
  let anonymousCount = 0;
  let totalAnswers = 0;
  let firstSubmittedAt: string | null = null;
  let latestSubmittedAt: string | null = null;

  const timelineMap = new Map<string, number>();
  const answersByQuestion = new Map<
    string,
    Array<{
      submissionId: string;
      submittedAt: string;
      valueJson: unknown;
      fileCount: number;
    }>
  >();

  for (const sub of submissions) {
    if (sub.submissionMode === "identified") {
      identifiedCount += 1;
    } else {
      anonymousCount += 1;
    }

    const iso = toIsoString(sub.submittedAt);
    if (!firstSubmittedAt || iso < firstSubmittedAt) firstSubmittedAt = iso;
    if (!latestSubmittedAt || iso > latestSubmittedAt) latestSubmittedAt = iso;

    const dateKey = iso.slice(0, 10);
    timelineMap.set(dateKey, (timelineMap.get(dateKey) ?? 0) + 1);

    totalAnswers += sub.answers.length;
    for (const ans of sub.answers) {
      const list = answersByQuestion.get(ans.questionId) ?? [];
      list.push({
        submissionId: sub.id,
        submittedAt: iso,
        valueJson: ans.valueJson,
        fileCount: ans.files?.length ?? 0,
      });
      answersByQuestion.set(ans.questionId, list);
    }
  }

  const timeline = Array.from(timelineMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({ date, count }));

  const questions: QuestionAnalytics[] = form.questions
    .slice()
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((question) => {
      const entries = answersByQuestion.get(question.id) ?? [];
      const responseCount = entries.length;
      const responseRate = percentageOf(responseCount, totalSubmissions);
      const base = {
        questionId: question.id,
        orderIndex: question.orderIndex,
        prompt: question.prompt,
        questionType: question.questionType,
        isRequired: question.isRequired,
        responseCount,
        responseRate,
      };
      const config = asRecord(question.configJson);

      switch (question.questionType) {
        case "multiple_choice":
        case "dropdown":
        case "checkboxes": {
          const counts = new Map<string, number>();
          for (const entry of entries) {
            const val = asRecord(entry.valueJson);
            if (question.questionType === "checkboxes") {
              if (Array.isArray(val.optionIds)) {
                for (const optId of val.optionIds) {
                  if (typeof optId === "string") {
                    counts.set(optId, (counts.get(optId) ?? 0) + 1);
                  }
                }
              }
            } else if (typeof val.optionId === "string") {
              counts.set(val.optionId, (counts.get(val.optionId) ?? 0) + 1);
            }
          }

          const options: OptionAnalyticsItem[] = question.options
            .slice()
            .sort((a, b) => a.orderIndex - b.orderIndex)
            .map((opt) => {
              const count = counts.get(opt.id) ?? 0;
              return {
                optionId: opt.id,
                label: opt.label,
                count,
                percentage: percentageOf(count, responseCount),
              };
            });

          return { ...base, kind: "choice", options };
        }

        case "rating":
        case "linear_scale": {
          const min =
            question.questionType === "rating"
              ? 1
              : (asNumber(config.min) ?? 1);
          const max = asNumber(config.max) ?? 5;
          const counts = new Map<number, number>();
          let sum = 0;
          let validCount = 0;

          for (const entry of entries) {
            const val = asRecord(entry.valueJson);
            const raw =
              question.questionType === "rating"
                ? asNumber(val.rating)
                : asNumber(val.scaleValue);
            if (raw !== null) {
              counts.set(raw, (counts.get(raw) ?? 0) + 1);
              sum += raw;
              validCount += 1;
            }
          }

          const distribution: ScaleDistributionItem[] = [];
          for (let v = min; v <= max; v += 1) {
            const count = counts.get(v) ?? 0;
            distribution.push({
              value: v,
              count,
              percentage: percentageOf(count, validCount),
            });
          }

          return {
            ...base,
            kind: "scale",
            min,
            max,
            average: validCount > 0 ? roundToOneDecimal(sum / validCount) : null,
            distribution,
          };
        }

        case "number": {
          let min: number | null = null;
          let max: number | null = null;
          let sum = 0;
          let validCount = 0;

          for (const entry of entries) {
            const val = asRecord(entry.valueJson);
            const num = asNumber(val.number);
            if (num !== null) {
              if (min === null || num < min) min = num;
              if (max === null || num > max) max = num;
              sum += num;
              validCount += 1;
            }
          }

          return {
            ...base,
            kind: "number",
            min,
            max,
            average: validCount > 0 ? roundToOneDecimal(sum / validCount) : null,
            sum: validCount > 0 ? roundToOneDecimal(sum) : null,
          };
        }

        case "short_answer":
        case "long_answer": {
          const recentResponses: TextResponseSample[] = [];
          for (let i = entries.length - 1; i >= 0 && recentResponses.length < 10; i -= 1) {
            const entry = entries[i];
            const val = asRecord(entry.valueJson);
            const text = asString(val.text);
            if (text) {
              recentResponses.push({
                submissionId: entry.submissionId,
                submittedAt: entry.submittedAt,
                text,
              });
            }
          }

          return { ...base, kind: "text", recentResponses };
        }

        case "date":
        case "time": {
          let earliest: string | null = null;
          let latest: string | null = null;
          const valueCounts = new Map<string, number>();

          for (const entry of entries) {
            const val = asRecord(entry.valueJson);
            const str =
              question.questionType === "date"
                ? asString(val.date)
                : asString(val.time);
            if (str) {
              if (!earliest || str < earliest) earliest = str;
              if (!latest || str > latest) latest = str;
              valueCounts.set(str, (valueCounts.get(str) ?? 0) + 1);
            }
          }

          const topValues: ValueCountItem[] = Array.from(valueCounts.entries())
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, 5)
            .map(([value, count]) => ({ value, count }));

          return { ...base, kind: "temporal", earliest, latest, topValues };
        }

        case "file_upload": {
          let totalFiles = 0;
          for (const entry of entries) {
            if (entry.fileCount > 0) {
              totalFiles += entry.fileCount;
            } else {
              const val = asRecord(entry.valueJson);
              if (Array.isArray(val.fileIds)) {
                totalFiles += val.fileIds.length;
              }
            }
          }
          return { ...base, kind: "file", totalFiles };
        }
      }
    });

  return {
    form: {
      id: form.id,
      title: form.title,
      status: form.status,
      submissionMode: form.submissionMode,
      isPublic: form.isPublic,
      publicSlug: form.publicSlug,
      acceptingResponses: form.acceptingResponses,
      questionCount: form.questions.length,
    },
    summary: {
      totalSubmissions,
      identifiedCount,
      anonymousCount,
      averageAnswersPerSubmission:
        totalSubmissions > 0 ? roundToOneDecimal(totalAnswers / totalSubmissions) : 0,
      firstSubmittedAt,
      latestSubmittedAt,
    },
    timeline,
    questions,
  };
}
