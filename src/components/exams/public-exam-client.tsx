"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Alert } from "@/components/ui/feedback";
import { Input, Textarea } from "@/components/ui/form";

type QuestionType = "mcq_single" | "true_false" | "short_answer" | "essay";

type PublicExamQuestion = {
  id: string;
  orderIndex: number;
  questionType: QuestionType;
  prompt: string;
  options: unknown;
  points: number;
  autoGradable: boolean;
};

type PublicExamPayload = {
  id: string;
  title: string;
  description: string | null;
  instructions: string | null;
  availableFrom: string;
  availableUntil: string;
  durationMinutes: number | null;
  maxAttempts: number;
  resultVisibility: string;
  maxScore: number;
  questions: PublicExamQuestion[];
};

type IdentifyAttempt = {
  id: string;
  attemptNumber: number;
  status: string;
  deadlineAt: string;
  responses: Array<{ questionId: string; answer: unknown }>;
  resultsReleased?: boolean;
  autoScore?: number | null;
  totalScore?: number | null;
  maxScore?: number;
};

type IdentifyPayload = {
  studentName: string;
  alreadySubmitted?: boolean;
  accessToken: string;
  attempt: IdentifyAttempt;
};

type SubmitPayload = {
  attempt: {
    id: string;
    status: string;
    resultsReleased: boolean;
    autoScore: number | null;
    totalScore: number | null;
    submittedAt: string | null;
  };
};

type StatusPayload = {
  status: string;
  resultsReleased: boolean;
  autoScore: number | null;
  totalScore: number | null;
  maxScore: number;
};

type SubmittedState = {
  status: string;
  resultsReleased: boolean;
  autoScore: number | null;
  totalScore: number | null;
  maxScore: number;
  submittedAt: string | null;
};

type AnswerValue = {
  optionId?: string;
  value?: boolean;
  text?: string;
};

type LoadPhase = "loading" | "ready" | "error" | "unavailable";
type SaveState = "idle" | "saving" | "saved" | "error";
type SubmitState = "idle" | "submitting" | "error";

function sessionKey(token: string): string {
  return `kashkol.public-exam.${token}`;
}

function readStoredSession(token: string): { accessToken?: string; studentName?: string } | null {
  try {
    const raw = window.sessionStorage.getItem(sessionKey(token));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Record<string, unknown>;
    return {
      accessToken: typeof record.accessToken === "string" ? record.accessToken : undefined,
      studentName: typeof record.studentName === "string" ? record.studentName : undefined,
    };
  } catch {
    return null;
  }
}

function writeStoredSession(
  token: string,
  value: { accessToken: string; studentName: string },
): void {
  try {
    window.sessionStorage.setItem(sessionKey(token), JSON.stringify(value));
  } catch {
    // Session storage may be unavailable in private browsing; the live attempt still works.
  }
}

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `exam-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function parseOptions(value: unknown): Array<{ id: string; text: string }> {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const id = typeof record.id === "string" ? record.id : "";
    const text = typeof record.text === "string" ? record.text : "";
    return id && text ? [{ id, text }] : [];
  });
}

function isAnswerValue(value: unknown): value is AnswerValue {
  return Boolean(value) && typeof value === "object";
}

function answerOptionId(answer: AnswerValue | undefined): string {
  return typeof answer?.optionId === "string" ? answer.optionId : "";
}

function answerBoolean(answer: AnswerValue | undefined): boolean | null {
  return typeof answer?.value === "boolean" ? answer.value : null;
}

function answerText(answer: AnswerValue | undefined): string {
  return typeof answer?.text === "string" ? answer.text : "";
}

function hasAnswer(answer: AnswerValue | undefined): boolean {
  if (!answer) return false;
  if (typeof answer.optionId === "string" && answer.optionId.trim().length > 0) return true;
  if (typeof answer.value === "boolean") return true;
  return typeof answer.text === "string" && answer.text.trim().length > 0;
}

function buildResponsePayload(
  responses: Record<string, AnswerValue>,
): Array<{ questionId: string; answer: AnswerValue }> {
  return Object.entries(responses).map(([questionId, answer]) => ({ questionId, answer }));
}

function formatRemaining(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function PublicExamClient({ token, locale }: { token: string; locale: string }) {
  const t = useTranslations("PublicExam");
  const tRoot = useTranslations();
  const format = useFormatter();

  const [phase, setPhase] = useState<LoadPhase>("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [exam, setExam] = useState<PublicExamPayload | null>(null);
  const [honestyBoundaryKey, setHonestyBoundaryKey] = useState<string | null>(null);

  const [phone, setPhone] = useState("");
  const [identifyBusy, setIdentifyBusy] = useState(false);
  const [identifyError, setIdentifyError] = useState(false);

  const [studentName, setStudentName] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<IdentifyAttempt | null>(null);
  const [responses, setResponses] = useState<Record<string, AnswerValue>>({});
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitted, setSubmitted] = useState<SubmittedState | null>(null);

  const [statusBusy, setStatusBusy] = useState(false);
  const [statusError, setStatusError] = useState(false);

  const savingRef = useRef(false);
  const idempotencyKeyRef = useRef<string | null>(null);
  const sessionStartedRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetch(`/api/exams/public/${encodeURIComponent(token)}`, {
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
        const data = (await response.json()) as {
          exam?: PublicExamPayload;
          honestyBoundaryKey?: string;
        };
        if (!active) return;
        if (!data.exam) {
          setPhase("error");
          return;
        }
        setExam(data.exam);
        setHonestyBoundaryKey(data.honestyBoundaryKey ?? null);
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
  }, [token, reloadKey]);

  useEffect(() => {
    if (!attempt || submitted) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [attempt, submitted]);

  useEffect(() => {
    const stored = readStoredSession(token);
    const storedToken = stored?.accessToken;
    if (!storedToken) return;

    let active = true;
    fetch(
      `/api/exams/public/status?token=${encodeURIComponent(token)}&accessToken=${encodeURIComponent(storedToken)}`,
      { cache: "no-store" },
    )
      .then(async (response) => {
        if (!response.ok) return;
        const data = (await response.json()) as StatusPayload;
        if (!active || sessionStartedRef.current) return;
        if (data.status !== "in_progress") {
          setAccessToken(storedToken);
          setStudentName(stored?.studentName ?? null);
          setSubmitted({
            status: data.status,
            resultsReleased: data.resultsReleased,
            autoScore: data.autoScore,
            totalScore: data.totalScore,
            maxScore: data.maxScore,
            submittedAt: null,
          });
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, [token]);

  async function identify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedPhone = phone.trim();
    if (!trimmedPhone) return;

    setIdentifyBusy(true);
    setIdentifyError(false);
    try {
      const response = await fetch("/api/exams/public/identify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token, phone: trimmedPhone }),
        cache: "no-store",
      });
      if (!response.ok) {
        setIdentifyError(true);
        return;
      }
      const data = (await response.json()) as IdentifyPayload;
      const restoredAnswers: Record<string, AnswerValue> = {};
      for (const item of data.attempt.responses) {
        if (isAnswerValue(item.answer)) restoredAnswers[item.questionId] = item.answer;
      }
      sessionStartedRef.current = true;
      setStudentName(data.studentName);
      setAccessToken(data.accessToken);
      setAttempt(data.attempt);
      setSaveState("idle");
      setSubmitState("idle");
      setNowMs(Date.now());
      writeStoredSession(token, {
        accessToken: data.accessToken,
        studentName: data.studentName,
      });

      if (data.attempt.status !== "in_progress") {
        // Every permitted attempt is already used. Show the latest submission
        // or released grade instead of reopening the questions.
        setResponses(restoredAnswers);
        setSubmitted({
          status: data.attempt.status,
          resultsReleased: data.attempt.resultsReleased ?? false,
          autoScore: data.attempt.autoScore ?? null,
          totalScore: data.attempt.totalScore ?? null,
          maxScore: data.attempt.maxScore ?? exam?.maxScore ?? 0,
          submittedAt: null,
        });
        return;
      }

      idempotencyKeyRef.current = createIdempotencyKey();
      setResponses(restoredAnswers);
      setSubmitted(null);
    } catch {
      setIdentifyError(true);
    } finally {
      setIdentifyBusy(false);
    }
  }

  function updateAnswer(questionId: string, answer: AnswerValue) {
    setResponses((previous) => ({ ...previous, [questionId]: answer }));
    setSaveState("idle");
  }

  const saveAnswers = useCallback(async () => {
    if (!accessToken || submitted || savingRef.current) return;
    savingRef.current = true;
    setSaveState("saving");
    try {
      const response = await fetch("/api/exams/public/responses", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token,
          accessToken,
          responses: buildResponsePayload(responses),
        }),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("save failed");
      setSaveState("saved");
    } catch {
      setSaveState("error");
    } finally {
      savingRef.current = false;
    }
  }, [accessToken, responses, submitted, token]);

  async function submitAttempt() {
    if (!accessToken || !exam || submitted) return;
    if (!window.confirm(t("submitConfirm"))) return;

    setSubmitState("submitting");
    try {
      const response = await fetch("/api/exams/public/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          token,
          accessToken,
          responses: buildResponsePayload(responses),
          idempotencyKey: idempotencyKeyRef.current ?? createIdempotencyKey(),
        }),
        cache: "no-store",
      });
      if (!response.ok) {
        setSubmitState("error");
        return;
      }
      const data = (await response.json()) as SubmitPayload;
      setSubmitted({
        status: data.attempt.status,
        resultsReleased: data.attempt.resultsReleased,
        autoScore: data.attempt.autoScore,
        totalScore: data.attempt.totalScore,
        maxScore: exam.maxScore,
        submittedAt: data.attempt.submittedAt,
      });
      setSubmitState("idle");
    } catch {
      setSubmitState("error");
    }
  }

  async function checkStatus() {
    if (!accessToken) return;
    setStatusBusy(true);
    setStatusError(false);
    try {
      const response = await fetch(
        `/api/exams/public/status?token=${encodeURIComponent(token)}&accessToken=${encodeURIComponent(accessToken)}`,
        { cache: "no-store" },
      );
      if (!response.ok) throw new Error("status failed");
      const data = (await response.json()) as StatusPayload;
      setSubmitted((previous) => ({
        status: data.status,
        resultsReleased: data.resultsReleased,
        autoScore: data.autoScore,
        totalScore: data.totalScore,
        maxScore: data.maxScore,
        submittedAt: previous?.submittedAt ?? null,
      }));
    } catch {
      setStatusError(true);
    } finally {
      setStatusBusy(false);
    }
  }

  const deadlineMs = attempt ? new Date(attempt.deadlineAt).getTime() : null;
  const remainingMs = deadlineMs === null ? null : deadlineMs - nowMs;
  const timeUp = remainingMs !== null && remainingMs <= 0;
  const honestyText =
    honestyBoundaryKey && tRoot.has(honestyBoundaryKey)
      ? tRoot(honestyBoundaryKey)
      : t("honestyFallback");
  const answeredCount = exam
    ? exam.questions.filter((question) => hasAnswer(responses[question.id])).length
    : 0;

  function statusLabel(status: string): string {
    const key = `status.${status}`;
    return t.has(key) ? t(key) : status;
  }

  function renderAnswerInput(question: PublicExamQuestion) {
    const answer = responses[question.id];
    const disabled = timeUp || Boolean(submitted);

    if (question.questionType === "mcq_single") {
      const options = parseOptions(question.options);
      if (options.length === 0) {
        return <p className="text-sm text-muted">{t("noOptionsAvailable")}</p>;
      }
      return (
        <div className="space-y-2" role="radiogroup" aria-label={question.prompt}>
          {options.map((option) => (
            <label
              key={option.id}
              className="flex items-start gap-2 rounded-lg border border-border p-3 text-sm"
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option.id}
                checked={answerOptionId(answer) === option.id}
                onChange={() => updateAnswer(question.id, { optionId: option.id })}
                disabled={disabled}
                className="mt-0.5 accent-[var(--primary)]"
              />
              <span>{option.text}</span>
            </label>
          ))}
        </div>
      );
    }

    if (question.questionType === "true_false") {
      const selected = answerBoolean(answer);
      return (
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={question.prompt}>
          {[
            { value: true, label: t("trueLabel") },
            { value: false, label: t("falseLabel") },
          ].map((option) => (
            <label
              key={option.label}
              className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                checked={selected === option.value}
                onChange={() => updateAnswer(question.id, { value: option.value })}
                disabled={disabled}
                className="accent-[var(--primary)]"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      );
    }

    if (question.questionType === "short_answer") {
      return (
        <Input
          value={answerText(answer)}
          onChange={(event) => updateAnswer(question.id, { text: event.target.value })}
          onBlur={() => void saveAnswers()}
          placeholder={t("answerPlaceholder")}
          aria-label={question.prompt}
          dir="auto"
          disabled={disabled}
        />
      );
    }

    return (
      <Textarea
        value={answerText(answer)}
        onChange={(event) => updateAnswer(question.id, { text: event.target.value })}
        onBlur={() => void saveAnswers()}
        placeholder={t("answerPlaceholder")}
        aria-label={question.prompt}
        dir="auto"
        rows={4}
        disabled={disabled}
      />
    );
  }

  return (
    <main
      lang={locale}
      className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-4 px-4 py-6 sm:py-10"
    >
      {phase === "loading" ? (
        <Card>
          <CardBody>
            <p className="text-sm text-muted" role="status">
              {t("loading")}
            </p>
          </CardBody>
        </Card>
      ) : null}

      {phase === "unavailable" ? (
        <Card>
          <CardBody className="space-y-2">
            <h1 className="ui-card-title">{t("notAvailableTitle")}</h1>
            <p className="text-sm text-muted">{t("notAvailableBody")}</p>
          </CardBody>
        </Card>
      ) : null}

      {phase === "error" ? (
        <Card>
          <CardBody className="space-y-3">
            <h1 className="ui-card-title">{t("loadErrorTitle")}</h1>
            <p className="text-sm text-muted">{t("loadErrorBody")}</p>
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

      {phase === "ready" && exam ? (
        <>
          <Card>
            <CardBody className="space-y-3">
              <h1 className="text-xl font-bold text-foreground">{exam.title}</h1>
              {exam.description ? (
                <p className="text-sm text-muted">{exam.description}</p>
              ) : null}
              <p className="text-sm text-muted">
                {t("windowLabel", {
                  from: format.dateTime(new Date(exam.availableFrom), {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }),
                  until: format.dateTime(new Date(exam.availableUntil), {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }),
                })}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                {exam.durationMinutes !== null ? (
                  <span>{t("durationLabel", { minutes: format.number(exam.durationMinutes) })}</span>
                ) : null}
                <span>{t("maxScoreLabel", { score: format.number(exam.maxScore) })}</span>
                <span>{t("maxAttemptsLabel", { count: format.number(exam.maxAttempts) })}</span>
              </div>
              {exam.instructions ? (
                <div className="space-y-1 border-t border-border pt-3">
                  <h2 className="text-sm font-semibold">{t("instructionsTitle")}</h2>
                  <p className="whitespace-pre-line text-sm text-muted">{exam.instructions}</p>
                </div>
              ) : null}
              {honestyText ? (
                <Alert tone="info" title={t("honestyTitle")}>
                  {honestyText}
                </Alert>
              ) : null}
            </CardBody>
          </Card>

          {submitted ? (
            <Card>
              <CardBody className="space-y-3">
                <h2 className="ui-card-title">
                  {submitted.status === "expired" ? t("expiredTitle") : t("submittedTitle")}
                </h2>
                <p className="text-sm text-muted">
                  {submitted.status === "expired" ? t("expiredBody") : t("submittedBody")}
                </p>
                {submitted.submittedAt ? (
                  <p className="text-xs text-muted">
                    {t("submittedAtLabel", {
                      time: format.dateTime(new Date(submitted.submittedAt), {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }),
                    })}
                  </p>
                ) : null}
                <p className="text-xs text-muted">
                  {t("statusLabel", { status: statusLabel(submitted.status) })}
                </p>

                {submitted.status !== "expired" && submitted.resultsReleased ? (
                  <div className="space-y-2 rounded-lg border border-border p-3">
                    <h3 className="text-sm font-semibold">{t("resultsReleasedTitle")}</h3>
                    {submitted.totalScore !== null ? (
                      <p className="text-lg font-bold">
                        {t("scoreLabel", {
                          score: format.number(submitted.totalScore),
                          maxScore: format.number(submitted.maxScore),
                        })}
                      </p>
                    ) : submitted.autoScore !== null ? (
                      <>
                        <p className="text-sm">
                          {t("autoScoreLabel", {
                            score: format.number(submitted.autoScore),
                            maxScore: format.number(submitted.maxScore),
                          })}
                        </p>
                        <p className="text-xs text-muted">{t("manualPendingNote")}</p>
                      </>
                    ) : (
                      <p className="text-sm text-muted">{t("resultsPendingBody")}</p>
                    )}
                  </div>
                ) : submitted.status !== "expired" ? (
                  <div className="space-y-2 rounded-lg border border-border p-3">
                    <h3 className="text-sm font-semibold">{t("resultsPendingTitle")}</h3>
                    <p className="text-sm text-muted">{t("resultsPendingBody")}</p>
                    <p className="text-xs text-muted">{t("resultsPendingNotice")}</p>
                  </div>
                ) : null}

                {statusError ? (
                  <Alert tone="danger" live="alert">
                    {t("statusError")}
                  </Alert>
                ) : null}

                {submitted.status !== "expired" ? (
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={statusBusy}
                    onClick={() => void checkStatus()}
                  >
                    {statusBusy ? t("checkingStatus") : t("checkStatusAction")}
                  </Button>
                ) : null}
              </CardBody>
            </Card>
          ) : !attempt ? (
            <Card>
              <CardBody className="space-y-4">
                <h2 className="ui-card-title">{t("phoneTitle")}</h2>
                <p className="text-sm text-muted">{t("phoneBody")}</p>
                <form onSubmit={(event) => void identify(event)} className="space-y-3">
                  <label className="grid gap-1 text-sm">
                    <span>{t("phoneLabel")}</span>
                    <Input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder={t("phonePlaceholder")}
                      aria-describedby="public-exam-phone-hint"
                    />
                    <span id="public-exam-phone-hint" className="text-xs text-muted">
                      {t("phoneHint")}
                    </span>
                  </label>
                  {identifyError ? (
                    <Alert tone="danger" live="alert">
                      {t("identifyError")}
                    </Alert>
                  ) : null}
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={identifyBusy || phone.trim().length === 0}
                  >
                    {identifyBusy ? t("identifying") : t("identifyAction")}
                  </Button>
                </form>
              </CardBody>
            </Card>
          ) : (
            <>
              <Card>
                <CardBody className="space-y-2">
                  <p className="text-sm font-semibold">
                    {t("studentLabel", { name: studentName ?? "—" })}
                  </p>
                  <p className="text-xs text-muted">
                    {t("attemptLabel", { number: format.number(attempt.attemptNumber) })}
                  </p>
                  <p className="text-xs text-muted">
                    {t("deadlineLabel", {
                      time: format.dateTime(new Date(attempt.deadlineAt), {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }),
                    })}
                  </p>
                  {timeUp ? (
                    <Alert tone="danger" live="alert">
                      {t("timeUpNotice")}
                    </Alert>
                  ) : (
                    <p className="text-sm font-semibold">
                      {t("timeRemainingLabel", {
                        time: formatRemaining(remainingMs ?? 0),
                      })}
                    </p>
                  )}
                </CardBody>
              </Card>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold">{t("questionsTitle")}</h2>
                  <span className="text-sm text-muted">
                    {t("questionProgress", {
                      answered: format.number(answeredCount),
                      total: format.number(exam.questions.length),
                    })}
                  </span>
                </div>
                {exam.questions.map((question, index) => (
                  <Card key={question.id}>
                    <CardBody className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <p className="whitespace-pre-line text-sm font-semibold">
                          <span className="me-1">{format.number(index + 1)}.</span>
                          {question.prompt}
                        </p>
                        <span className="shrink-0 text-xs text-muted">
                          {t("pointsLabel", { points: format.number(question.points) })}
                        </span>
                      </div>
                      {renderAnswerInput(question)}
                    </CardBody>
                  </Card>
                ))}
              </div>

              <Card>
                <CardBody className="space-y-3">
                  {saveState === "saved" ? (
                    <Alert tone="success" live="status">
                      {t("answerSaved")}
                    </Alert>
                  ) : null}
                  {saveState === "error" ? (
                    <Alert tone="danger" live="alert">
                      {t("saveError")}
                    </Alert>
                  ) : null}
                  {submitState === "error" ? (
                    <Alert tone="danger" live="alert">
                      {t("submitError")}
                    </Alert>
                  ) : null}
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      type="button"
                      variant="secondary"
                      disabled={timeUp || saveState === "saving" || submitState === "submitting"}
                      onClick={() => void saveAnswers()}
                    >
                      {saveState === "saving" ? t("saving") : t("saveProgressAction")}
                    </Button>
                    <Button
                      type="button"
                      variant="primary"
                      disabled={timeUp || submitState === "submitting" || saveState === "saving"}
                      onClick={() => void submitAttempt()}
                    >
                      {submitState === "submitting" ? t("submitting") : t("submitAction")}
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </>
          )}
        </>
      ) : null}
    </main>
  );
}
