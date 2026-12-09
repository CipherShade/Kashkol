"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Alert } from "@/components/ui/feedback";
import { Checkbox, Input, Select, Textarea } from "@/components/ui/form";
import { useApiErrorMessage } from "@/modules/forms/client-api";
import { asBoolean, asNumber, asRecord, asString } from "@/modules/forms/editor-state";
import {
  computeFormVisibility,
  parseLogicComparison,
  type FormLogicRule,
  type LogicAnswer,
} from "@/modules/forms/logic";
import { buildSubmissionAnswers, findMissingRequired } from "@/modules/forms/respondent";
import type { FormQuestionType } from "@/modules/forms/schemas";

type PublicFormSection = {
  id: string;
  title: string;
  description: string | null;
  orderIndex: number;
  pageBreakBefore: boolean;
};

type PublicFormOption = {
  id: string;
  label: string;
  orderIndex: number;
};

type PublicFormQuestion = {
  id: string;
  sectionId: string | null;
  orderIndex: number;
  questionType: FormQuestionType;
  prompt: string;
  description: string | null;
  isRequired: boolean;
  configJson: unknown;
  options: PublicFormOption[];
};

type PublicFormLogicRule = {
  id: string;
  sourceQuestionId: string;
  operator: FormLogicRule["operator"];
  comparisonJson: unknown;
  action: FormLogicRule["action"];
  targetQuestionId: string | null;
  targetSectionId: string | null;
};

type PublicFormPayload = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  submissionMode: string;
  isPublic: boolean;
  acceptingResponses: boolean;
  confirmationMessage: string | null;
  settings: unknown;
  sections: PublicFormSection[];
  questions: PublicFormQuestion[];
  logicRules: PublicFormLogicRule[];
};

type LoadPhase = "loading" | "ready" | "error" | "unavailable";

type UploadedFile = { fileId: string; name: string };

function createSubmissionToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `form-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export function PublicFormClient({ formId, locale }: { formId: string; locale: string }) {
  const t = useTranslations("forms.public");
  const apiErrorMessage = useApiErrorMessage();
  const format = useFormatter();

  const [phase, setPhase] = useState<LoadPhase>("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [form, setForm] = useState<PublicFormPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, LogicAnswer>>({});
  const [numberRaw, setNumberRaw] = useState<Record<string, string>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile[]>>({});
  const [uploadingQuestionId, setUploadingQuestionId] = useState<string | null>(null);
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});

  const submissionTokenRef = useRef<string | null>(null);
  const uploadSessionTokenRef = useRef<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetch(`/api/forms/public/${encodeURIComponent(formId)}/submit`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!active) return;
        if (response.status === 404) {
          setPhase("unavailable");
          return;
        }
        if (!response.ok) {
          setPhase("error");
          return;
        }
        const data = (await response.json()) as { form?: PublicFormPayload };
        if (!active) return;
        if (!data.form) {
          setPhase("error");
          return;
        }
        setForm(data.form);
        setPhase("ready");
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof Error && error.name === "AbortError") return;
        setPhase("error");
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [formId, reloadKey]);

  const settings = asRecord(form?.settings);
  const showProgressBar = asBoolean(settings.showProgressBar, true);
  const shuffleQuestions = asBoolean(settings.shuffleQuestions);

  const display = useMemo(() => {
    if (!form) return { questions: [] as PublicFormQuestion[], optionsById: new Map<string, PublicFormOption[]>() };
    const sorted = [...form.questions].sort((a, b) => a.orderIndex - b.orderIndex);
    const questions = shuffleQuestions ? shuffled(sorted) : sorted;
    const optionsById = new Map<string, PublicFormOption[]>();
    for (const question of sorted) {
      const options = [...question.options].sort((a, b) => a.orderIndex - b.orderIndex);
      optionsById.set(
        question.id,
        asBoolean(asRecord(question.configJson).shuffleOptions) ? shuffled(options) : options,
      );
    }
    return { questions, optionsById };
  }, [form, shuffleQuestions]);

  const visibility = useMemo(() => {
    if (!form) return null;
    const rules: FormLogicRule[] = form.logicRules.map((rule) => ({
      id: rule.id,
      sourceQuestionId: rule.sourceQuestionId,
      operator: rule.operator,
      comparison: parseLogicComparison(rule.comparisonJson),
      action: rule.action,
      targetQuestionId: rule.targetQuestionId,
      targetSectionId: rule.targetSectionId,
    }));
    return computeFormVisibility(
      form.sections,
      form.questions.map((question) => ({
        id: question.id,
        sectionId: question.sectionId,
        isRequired: question.isRequired,
        questionType: question.questionType,
      })),
      rules,
      new Map(Object.entries(answers)),
    );
  }, [form, answers]);

  function updateAnswer(questionId: string, value: LogicAnswer) {
    setAnswers((previous) => ({ ...previous, [questionId]: value }));
    setFieldErrors((previous) => {
      if (!(questionId in previous)) return previous;
      const next = { ...previous };
      delete next[questionId];
      return next;
    });
  }

  function patchAnswer(questionId: string, patch: Partial<LogicAnswer>) {
    updateAnswer(questionId, { ...answers[questionId], ...patch });
  }

  const uploadedFilesBusy = uploadingQuestionId !== null;

  async function handleFiles(question: PublicFormQuestion, files: FileList | null) {
    if (!files || files.length === 0) return;
    const config = asRecord(question.configJson);
    const maxFiles = asNumber(config.maxFiles, 1);
    const current = uploadedFiles[question.id] ?? [];
    const selected = Array.from(files).slice(0, Math.max(0, maxFiles - current.length));
    if (selected.length === 0) return;

    setUploadingQuestionId(question.id);
    setFileErrors((previous) => ({ ...previous, [question.id]: "" }));
    const uploaded = [...current];
    let failure: string | null = null;

    for (const file of selected) {
      const body = new FormData();
      body.append("file", file);
      body.append("questionId", question.id);
      if (uploadSessionTokenRef.current) {
        body.append("uploadSessionToken", uploadSessionTokenRef.current);
      }
      try {
        const response = await fetch(
          `/api/forms/public/${encodeURIComponent(formId)}/upload`,
          { method: "POST", body, cache: "no-store" },
        );
        if (!response.ok) {
          failure = apiErrorMessage(
            await response
              .clone()
              .json()
              .then(
                (payload: { error?: { messageKey?: unknown } }) =>
                  typeof payload.error?.messageKey === "string" ? payload.error.messageKey : null,
                () => null,
              ),
            "forms.public.uploadFailed",
          );
          break;
        }
        const data = (await response.json()) as { fileId: string; uploadSessionToken: string };
        uploadSessionTokenRef.current = data.uploadSessionToken;
        uploaded.push({ fileId: data.fileId, name: file.name });
      } catch {
        failure = t("uploadFailed");
        break;
      }
    }

    setUploadedFiles((previous) => ({ ...previous, [question.id]: uploaded }));
    patchAnswer(question.id, { fileIds: uploaded.map((entry) => entry.fileId) });
    if (failure) {
      setFileErrors((previous) => ({ ...previous, [question.id]: failure as string }));
    }
    setUploadingQuestionId(null);
  }

  function removeFile(questionId: string, fileId: string) {
    const remaining = (uploadedFiles[questionId] ?? []).filter((entry) => entry.fileId !== fileId);
    setUploadedFiles((previous) => ({ ...previous, [questionId]: remaining }));
    patchAnswer(questionId, { fileIds: remaining.map((entry) => entry.fileId) });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form || !visibility || submitting || uploadedFilesBusy) return;

    const orderedIds = form.questions.map((question) => question.id);
    const answerMap = new Map(Object.entries(answers));
    const missing = findMissingRequired(orderedIds, visibility, answerMap);
    if (missing.length > 0) {
      const errors: Record<string, string> = {};
      for (const questionId of missing) errors[questionId] = t("required");
      setFieldErrors(errors);
      setSubmitError(t("submitFailed"));
      return;
    }

    submissionTokenRef.current ??= createSubmissionToken();
    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await fetch(`/api/forms/public/${encodeURIComponent(formId)}/submit`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          submissionToken: submissionTokenRef.current,
          ...(uploadSessionTokenRef.current
            ? { uploadSessionToken: uploadSessionTokenRef.current }
            : {}),
          answers: buildSubmissionAnswers(orderedIds, visibility, answerMap),
        }),
      });

      if (!response.ok) {
        let messageKey: string | null = null;
        let fields: Record<string, unknown> = {};
        try {
          const payload = (await response.clone().json()) as {
            error?: { messageKey?: unknown; fields?: Record<string, unknown> };
          };
          messageKey = typeof payload.error?.messageKey === "string" ? payload.error.messageKey : null;
          fields = payload.error?.fields ?? {};
        } catch {
          messageKey = null;
        }
        const resolved = apiErrorMessage(messageKey, "forms.public.submitFailed");
        const fieldLevelErrors: Record<string, string> = {};
        for (const questionId of Object.keys(fields)) fieldLevelErrors[questionId] = resolved;
        setFieldErrors(fieldLevelErrors);
        setSubmitError(resolved);
        return;
      }

      const data = (await response.json()) as { submittedAt?: string };
      setSubmittedAt(data.submittedAt ?? null);
    } catch {
      setSubmitError(t("submitFailed"));
    } finally {
      setSubmitting(false);
    }
  }

  const isIdentified = form?.submissionMode === "identified";

  const visibleQuestions = form && visibility
    ? display.questions.filter((question) => visibility.visibleQuestionIds.has(question.id))
    : [];
  const answeredVisibleCount = visibleQuestions.filter((question) => {
    const answer = answers[question.id];
    if (!answer) return false;
    return Boolean(
      answer.text?.trim() ||
        answer.optionId ||
        answer.optionIds?.length ||
        answer.number !== undefined ||
        answer.date ||
        answer.time ||
        answer.fileIds?.length ||
        answer.rating !== undefined ||
        answer.scaleValue !== undefined,
    );
  }).length;

  function renderQuestionInput(question: PublicFormQuestion) {
    const answer = answers[question.id] ?? {};
    const config = asRecord(question.configJson);
    const options = display.optionsById.get(question.id) ?? [];
    const required = visibility?.requiredQuestionIds.has(question.id) ?? question.isRequired;
    const inputId = `public-q-${question.id}`;
    const describedBy = [question.description ? `${inputId}-desc` : null, fieldErrors[question.id] ? `${inputId}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

    switch (question.questionType) {
      case "short_answer":
        return (
          <Input
            id={inputId}
            value={answer.text ?? ""}
            maxLength={asNumber(config.maxLength, 500)}
            placeholder={asString(config.placeholder) || undefined}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) => patchAnswer(question.id, { text: event.target.value })}
          />
        );
      case "long_answer":
        return (
          <Textarea
            id={inputId}
            value={answer.text ?? ""}
            rows={asNumber(config.rows, 5)}
            maxLength={asNumber(config.maxLength, 5000)}
            placeholder={asString(config.placeholder) || undefined}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) => patchAnswer(question.id, { text: event.target.value })}
          />
        );
      case "multiple_choice":
        return (
          <div className="space-y-2" role="radiogroup" aria-labelledby={`${inputId}-label`}>
            {options.map((option) => (
              <label key={option.id} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name={inputId}
                  value={option.id}
                  checked={answer.optionId === option.id}
                  onChange={() => patchAnswer(question.id, { optionId: option.id })}
                  className="h-4 w-4 accent-[var(--primary)]"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      case "checkboxes":
        return (
          <div className="space-y-2" aria-labelledby={`${inputId}-label`}>
            {options.map((option) => {
              const selected = (answer.optionIds ?? []).includes(option.id);
              return (
                <label key={option.id} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={selected}
                    aria-required={required || undefined}
                    onChange={(event) => {
                      const next = event.target.checked
                        ? [...new Set([...(answer.optionIds ?? []), option.id])]
                        : (answer.optionIds ?? []).filter((id) => id !== option.id);
                      patchAnswer(question.id, { optionIds: next });
                    }}
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        );
      case "dropdown":
        return (
          <Select
            id={inputId}
            value={answer.optionId ?? ""}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) =>
              patchAnswer(question.id, {
                optionId: event.target.value || undefined,
              })
            }
            className="max-w-md"
          >
            <option value="">{t("selectAnswer")}</option>
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        );
      case "number": {
        const min = typeof config.min === "number" ? config.min : undefined;
        const max = typeof config.max === "number" ? config.max : undefined;
        const step =
          typeof config.step === "number"
            ? config.step
            : config.integer === true
              ? 1
              : "any";
        return (
          <Input
            id={inputId}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={numberRaw[question.id] ?? (answer.number !== undefined ? String(answer.number) : "")}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) => {
              const raw = event.target.value;
              setNumberRaw((previous) => ({ ...previous, [question.id]: raw }));
              const parsed = Number(raw);
              patchAnswer(question.id, {
                number: raw.trim() !== "" && Number.isFinite(parsed) ? parsed : undefined,
              });
            }}
            className="max-w-md"
          />
        );
      }
      case "date":
        return (
          <Input
            id={inputId}
            type="date"
            min={asString(config.minDate) || undefined}
            max={asString(config.maxDate) || undefined}
            value={answer.date ?? ""}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) =>
              patchAnswer(question.id, { date: event.target.value || undefined })
            }
            className="max-w-md"
          />
        );
      case "time":
        return (
          <Input
            id={inputId}
            type="time"
            min={asString(config.minTime) || undefined}
            max={asString(config.maxTime) || undefined}
            value={answer.time ?? ""}
            aria-required={required || undefined}
            aria-describedby={describedBy}
            onChange={(event) =>
              patchAnswer(question.id, { time: event.target.value || undefined })
            }
            className="max-w-md"
          />
        );
      case "file_upload": {
        const maxFiles = asNumber(config.maxFiles, 1);
        const maxSizeMb = Math.round(asNumber(config.maxSizeBytes, 10 * 1024 * 1024) / (1024 * 1024));
        const allowed = Array.isArray(config.allowedMimeTypes)
          ? config.allowedMimeTypes.filter((entry): entry is string => typeof entry === "string" && entry.length > 0)
          : [];
        const files = uploadedFiles[question.id] ?? [];
        return (
          <div className="space-y-2">
            <Input
              id={inputId}
              type="file"
              multiple={maxFiles > 1}
              accept={allowed.length > 0 ? allowed.join(",") : undefined}
              aria-required={required || undefined}
              aria-describedby={describedBy}
              disabled={uploadingQuestionId === question.id || files.length >= maxFiles}
              onChange={(event) => {
                void handleFiles(question, event.target.files);
                event.target.value = "";
              }}
            />
            <p className="text-xs text-muted-foreground">
              {t("fileUploadHint", { count: format.number(maxFiles), size: format.number(maxSizeMb) })}
            </p>
            {uploadingQuestionId === question.id ? (
              <p className="text-sm text-muted-foreground" role="status">
                {t("uploadingFile")}
              </p>
            ) : null}
            {files.length > 0 ? (
              <ul className="space-y-1 text-sm">
                {files.map((entry) => (
                  <li key={entry.fileId} className="flex items-center gap-2">
                    <span className="break-all">{entry.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={t("removeFile", { name: entry.name })}
                      onClick={() => removeFile(question.id, entry.fileId)}
                    >
                      ×
                    </Button>
                  </li>
                ))}
              </ul>
            ) : null}
            {fileErrors[question.id] ? (
              <p id={`${inputId}-error`} role="alert" className="text-sm text-destructive">
                {fileErrors[question.id]}
              </p>
            ) : null}
          </div>
        );
      }
      case "rating": {
        const max = asNumber(config.max, 5);
        const icon = asString(config.icon, "star") === "heart" ? "♥" : "★";
        return (
          <div className="flex flex-wrap gap-1" role="radiogroup" aria-labelledby={`${inputId}-label`}>
            {Array.from({ length: max }, (_, index) => {
              const value = index + 1;
              const selected = (answer.rating ?? 0) >= value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={answer.rating === value}
                  aria-label={t("rateOption", { value: format.number(value) })}
                  onClick={() => patchAnswer(question.id, { rating: value })}
                  className={`text-2xl leading-none ${selected ? "text-amber-500" : "text-muted-foreground"}`}
                >
                  {icon}
                </button>
              );
            })}
          </div>
        );
      }
      case "linear_scale": {
        const min = asNumber(config.min, 1);
        const max = asNumber(config.max, 5);
        const minLabel = asString(config.minLabel);
        const maxLabel = asString(config.maxLabel);
        return (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3" role="radiogroup" aria-labelledby={`${inputId}-label`}>
              {Array.from({ length: max - min + 1 }, (_, index) => {
                const value = min + index;
                return (
                  <label key={value} className="flex items-center gap-1 text-sm">
                    <input
                      type="radio"
                      name={inputId}
                      value={value}
                      checked={answer.scaleValue === value}
                      onChange={() => patchAnswer(question.id, { scaleValue: value })}
                      className="h-4 w-4 accent-[var(--primary)]"
                    />
                    <span>{format.number(value)}</span>
                  </label>
                );
              })}
            </div>
            {(minLabel || maxLabel) && (
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{minLabel || format.number(min)}</span>
                <span>{maxLabel || format.number(max)}</span>
              </div>
            )}
          </div>
        );
      }
      default:
        return null;
    }
  }

  const sections = form ? [...form.sections].sort((a, b) => a.orderIndex - b.orderIndex) : [];
  const questionsOfSection = (sectionId: string | null) =>
    visibleQuestions.filter((question) =>
      sectionId === null
        ? question.sectionId === null ||
          !form?.sections.some((section) => section.id === question.sectionId)
        : question.sectionId === sectionId,
    );
  const unsectioned = questionsOfSection(null);

  return (
    <main
      lang={locale}
      className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-4 px-4 py-6 sm:py-10"
    >
      {phase === "loading" ? (
        <Card>
          <CardBody>
            <p className="text-sm text-muted-foreground" role="status">
              {t("loading")}
            </p>
          </CardBody>
        </Card>
      ) : null}

      {phase === "unavailable" ? (
        <Card>
          <CardBody className="space-y-2">
            <h1 className="ui-card-title">{t("notAvailableTitle")}</h1>
            <p className="text-sm text-muted-foreground">{t("notAvailableBody")}</p>
          </CardBody>
        </Card>
      ) : null}

      {phase === "error" ? (
        <Card>
          <CardBody className="space-y-3">
            <h1 className="ui-card-title">{t("loadErrorTitle")}</h1>
            <p className="text-sm text-muted-foreground">{t("loadErrorBody")}</p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setPhase("loading");
                setReloadKey((key) => key + 1);
              }}
            >
              {t("retryAction")}
            </Button>
          </CardBody>
        </Card>
      ) : null}

      {phase === "ready" && form ? (
        <>
          <Card>
            <CardBody className="space-y-2">
              <h1 className="text-xl font-bold text-foreground">{form.title}</h1>
              {form.description ? (
                <p className="whitespace-pre-line text-sm text-muted-foreground">{form.description}</p>
              ) : null}
            </CardBody>
          </Card>

          {submittedAt !== null ? (
            <Card>
              <CardBody className="space-y-2">
                <h2 className="ui-card-title">{t("submittedTitle")}</h2>
                <p className="text-sm text-muted-foreground">
                  {form.confirmationMessage?.trim() ? form.confirmationMessage : t("submittedBody")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("submittedAtLabel", {
                    time: format.dateTime(new Date(submittedAt), {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }),
                  })}
                </p>
              </CardBody>
            </Card>
          ) : isIdentified ? (
            <Alert tone="warning" live="alert" title={t("identifiedNoticeTitle")}>
              {t("identifiedNoticeBody")}
            </Alert>
          ) : (
            <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4" noValidate>
              {showProgressBar && visibleQuestions.length > 0 ? (
                <p className="text-sm text-muted-foreground" role="status">
                  {t("progress", {
                    answered: format.number(answeredVisibleCount),
                    total: format.number(visibleQuestions.length),
                  })}
                </p>
              ) : null}

              {visibleQuestions.length === 0 ? (
                <Card>
                  <CardBody>
                    <p className="text-sm text-muted-foreground">{t("noQuestions")}</p>
                  </CardBody>
                </Card>
              ) : null}

              {sections.map((section, sectionIndex) => {
                const sectionQuestions = questionsOfSection(section.id);
                if (!visibility?.visibleSectionIds.has(section.id)) return null;
                if (sectionQuestions.length === 0 && !section.title.trim() && !section.description?.trim()) {
                  return null;
                }
                return (
                  <section key={section.id} className="space-y-3">
                    {sectionIndex > 0 && section.pageBreakBefore ? (
                      <div className="flex items-center gap-3 text-xs text-muted-foreground" aria-hidden="true">
                        <span className="h-px flex-1 bg-border" />
                        <span className="h-px flex-1 bg-border" />
                      </div>
                    ) : null}
                    {section.title ? <h2 className="text-lg font-semibold">{section.title}</h2> : null}
                    {section.description ? (
                      <p className="text-sm text-muted-foreground">{section.description}</p>
                    ) : null}
                    {sectionQuestions.map((question) => (
                      <QuestionCard
                        key={question.id}
                        question={question}
                        inputId={`public-q-${question.id}`}
                        required={visibility.requiredQuestionIds.has(question.id)}
                      >
                        {renderQuestionInput(question)}
                        {fieldErrors[question.id] ? (
                          <p id={`public-q-${question.id}-error`} role="alert" className="text-sm text-destructive">
                            {fieldErrors[question.id]}
                          </p>
                        ) : null}
                      </QuestionCard>
                    ))}
                  </section>
                );
              })}

              {unsectioned.length > 0 ? (
                <div className="space-y-3">
                  {unsectioned.map((question) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      inputId={`public-q-${question.id}`}
                      required={visibility?.requiredQuestionIds.has(question.id) ?? question.isRequired}
                    >
                      {renderQuestionInput(question)}
                      {fieldErrors[question.id] ? (
                        <p id={`public-q-${question.id}-error`} role="alert" className="text-sm text-destructive">
                          {fieldErrors[question.id]}
                        </p>
                      ) : null}
                    </QuestionCard>
                  ))}
                </div>
              ) : null}

              {submitError ? (
                <Alert tone="danger" live="alert">
                  {submitError}
                </Alert>
              ) : null}

              <Button
                type="submit"
                disabled={
                  submitting ||
                  uploadedFilesBusy ||
                  visibleQuestions.length === 0
                }
              >
                {submitting ? t("submitting") : t("submitAction")}
              </Button>
            </form>
          )}
        </>
      ) : null}
    </main>
  );
}

function QuestionCard({
  question,
  inputId,
  required,
  children,
}: {
  question: PublicFormQuestion;
  inputId: string;
  required: boolean;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardBody className="space-y-3">
        <div>
          <p id={`${inputId}-label`} className="text-sm font-semibold">
            {question.prompt}
            {required ? (
              <span className="ms-1 text-destructive" aria-hidden="true">
                *
              </span>
            ) : null}
          </p>
          {question.description ? (
            <p id={`${inputId}-desc`} className="mt-1 text-sm text-muted-foreground">
              {question.description}
            </p>
          ) : null}
        </div>
        {children}
      </CardBody>
    </Card>
  );
}
