"use client";

import { use, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/feedback";
import { useToast } from "@/components/ui/toast";
import type { FormAnalytics, QuestionAnalytics } from "@/modules/forms/analytics";
import { readErrorMessageKey, useApiErrorMessage } from "@/modules/forms/client-api";
import { buildPublicFormUrl, canSharePublicForm } from "@/modules/forms/share-link";

export const dynamic = "force-dynamic";

export default function FormAnalyticsPage({
  params,
}: {
  params: Promise<{ formId: string }>;
}) {
  const { formId } = use(params);
  const t = useTranslations("forms");
  const apiErrorMessage = useApiErrorMessage();
  const pushToast = useToast();
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const [analytics, setAnalytics] = useState<FormAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(`/api/forms/${formId}/analytics`);
        if (!res.ok) {
          const messageKey = await readErrorMessageKey(res);
          throw new Error(apiErrorMessage(messageKey, "forms.analyticsPage.loadFailed"));
        }
        const data = (await res.json()) as FormAnalytics;
        if (cancelled) return;
        setAnalytics(data);
        setErrorMsg(null);
      } catch (error) {
        if (cancelled) return;
        setAnalytics(null);
        setErrorMsg(
          error instanceof Error ? error.message : t("analyticsPage.loadFailed"),
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [apiErrorMessage, formId, reloadToken, t]);

  const retry = () => {
    setLoading(true);
    setErrorMsg(null);
    setReloadToken((token) => token + 1);
  };

  const handleCopyLink = async () => {
    if (!analytics) return;
    try {
      const url = buildPublicFormUrl(window.location.origin, locale, analytics.form.id);
      await navigator.clipboard.writeText(url);
      pushToast({ title: t("linkCopied"), tone: "success" });
    } catch {
      pushToast({ title: t("copyLinkFailed"), tone: "danger" });
    }
  };

  const statusColor = (status: string) => {
    if (status === "draft")
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200";
    if (status === "published")
      return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200";
    return "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200";
  };

  if (loading) {
    return (
      <div dir={dir} className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
          <Skeleton width="45%" height="2rem" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="space-y-3 p-5">
                <Skeleton width="60%" />
                <Skeleton width="40%" height="1.75rem" />
              </Card>
            ))}
          </div>
          <Card className="space-y-3 p-6">
            <Skeleton width="50%" height="1.5rem" />
            <Skeleton width="100%" height="8rem" />
          </Card>
        </div>
      </div>
    );
  }

  if (errorMsg || !analytics) {
    return (
      <div dir={dir} className="flex min-h-screen items-center justify-center bg-background p-4 text-foreground">
        <Card className="max-w-md p-8 text-center">
          <span className="mb-3 block text-4xl" aria-hidden="true">
            ⚠️
          </span>
          <p className="mb-4 text-lg font-semibold">
            {errorMsg ?? t("analyticsPage.loadFailed")}
          </p>
          <div className="flex items-center justify-center gap-2">
            <Link href="/forms">
              <Button variant="outline">{t("editor.backToDashboard")}</Button>
            </Link>
            <Button onClick={retry}>{t("retry")}</Button>
          </div>
        </Card>
      </div>
    );
  }

  const maxTimelineCount = Math.max(
    1,
    ...analytics.timeline.map((item) => item.count),
  );

  const renderQuestionBody = (question: QuestionAnalytics) => {
    if (question.responseCount === 0) {
      return (
        <p className="text-sm text-muted-foreground">
          {t("analyticsPage.noQuestionResponses")}
        </p>
      );
    }

    switch (question.kind) {
      case "choice":
        return (
          <div className="space-y-2.5">
            {question.options.map((opt) => (
              <div key={opt.optionId} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium">{opt.label}</span>
                  <span className="text-muted-foreground">
                    {opt.count} ({opt.percentage}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${Math.min(100, opt.percentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case "scale":
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">{t("analyticsPage.average")}: </span>
                <span className="font-semibold">
                  {question.average !== null ? `${question.average} / ${question.max}` : "—"}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              {question.distribution.map((bucket) => (
                <div key={bucket.value} className="flex items-center gap-3 text-sm">
                  <span className="w-8 font-medium">{bucket.value}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${Math.min(100, bucket.percentage)}%` }}
                    />
                  </div>
                  <span className="w-20 text-end text-muted-foreground">
                    {bucket.count} ({bucket.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case "number":
        return (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-md border p-3">
              <div className="text-xs text-muted-foreground">{t("analyticsPage.min")}</div>
              <div className="text-lg font-semibold">{question.min ?? "—"}</div>
            </div>
            <div className="rounded-md border p-3">
              <div className="text-xs text-muted-foreground">{t("analyticsPage.average")}</div>
              <div className="text-lg font-semibold">{question.average ?? "—"}</div>
            </div>
            <div className="rounded-md border p-3">
              <div className="text-xs text-muted-foreground">{t("analyticsPage.max")}</div>
              <div className="text-lg font-semibold">{question.max ?? "—"}</div>
            </div>
            <div className="rounded-md border p-3">
              <div className="text-xs text-muted-foreground">{t("analyticsPage.sum")}</div>
              <div className="text-lg font-semibold">{question.sum ?? "—"}</div>
            </div>
          </div>
        );

      case "text":
        return (
          <div className="space-y-2">
            {question.recentResponses.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {t("analyticsPage.noQuestionResponses")}
              </p>
            ) : (
              question.recentResponses.map((sample) => (
                <div
                  key={sample.submissionId}
                  className="rounded-md border bg-muted/30 p-3 text-sm"
                >
                  <p className="whitespace-pre-wrap break-words">{sample.text}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(sample.submittedAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        );

      case "temporal":
        return (
          <div className="space-y-3 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-md border p-3">
                <div className="text-xs text-muted-foreground">{t("analyticsPage.earliest")}</div>
                <div className="font-semibold">{question.earliest ?? "—"}</div>
              </div>
              <div className="rounded-md border p-3">
                <div className="text-xs text-muted-foreground">{t("analyticsPage.latest")}</div>
                <div className="font-semibold">{question.latest ?? "—"}</div>
              </div>
            </div>
            {question.topValues.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-xs font-medium text-muted-foreground">
                  {t("analyticsPage.topValues")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {question.topValues.map((item) => (
                    <Badge key={item.value} variant="secondary">
                      {item.value} ({item.count})
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "file":
        return (
          <p className="text-sm text-muted-foreground">
            {t("analyticsPage.totalFiles", { count: question.totalFiles })}
          </p>
        );
    }
  };

  return (
    <div dir={dir} className="min-h-screen bg-background pb-16 text-foreground">
      <div className="sticky top-0 z-10 border-b bg-background/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/forms">
              <Button variant="ghost" size="sm">
                ← {t("editor.backToDashboard")}
              </Button>
            </Link>
            <h1 className="max-w-xs truncate text-lg font-bold sm:max-w-md">
              {analytics.form.title}
            </h1>
            <Badge className={statusColor(analytics.form.status)} variant="secondary">
              {t(`status.${analytics.form.status}`)}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            {canSharePublicForm(analytics.form) && (
              <Button variant="outline" size="sm" onClick={() => void handleCopyLink()}>
                🔗 {t("copyLink")}
              </Button>
            )}
            <Link href={`/forms/${formId}/edit`}>
              <Button variant="outline" size="sm">
                ✏ {t("edit")}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-6 px-4 pt-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{t("analyticsPage.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("analyticsPage.subtitle")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-5">
            <div className="text-sm text-muted-foreground">
              {t("analyticsPage.totalSubmissions")}
            </div>
            <div className="mt-1 text-3xl font-bold">
              {analytics.summary.totalSubmissions}
            </div>
          </Card>
          <Card className="p-5">
            <div className="text-sm text-muted-foreground">
              {t("analyticsPage.avgAnswers")}
            </div>
            <div className="mt-1 text-3xl font-bold">
              {analytics.summary.averageAnswersPerSubmission}
              <span className="ms-1 text-sm font-normal text-muted-foreground">
                / {analytics.form.questionCount}
              </span>
            </div>
          </Card>
          <Card className="p-5">
            <div className="text-sm text-muted-foreground">
              {t("analyticsPage.submissionSplit")}
            </div>
            <div className="mt-1 text-sm font-semibold">
              {t("analyticsPage.identifiedCount", {
                count: analytics.summary.identifiedCount,
              })}
            </div>
            <div className="text-sm text-muted-foreground">
              {t("analyticsPage.anonymousCount", {
                count: analytics.summary.anonymousCount,
              })}
            </div>
          </Card>
          <Card className="p-5">
            <div className="text-sm text-muted-foreground">
              {t("analyticsPage.latestSubmission")}
            </div>
            <div className="mt-1 text-sm font-semibold">
              {analytics.summary.latestSubmittedAt
                ? new Date(analytics.summary.latestSubmittedAt).toLocaleString()
                : "—"}
            </div>
          </Card>
        </div>

        {analytics.summary.totalSubmissions === 0 ? (
          <Card className="p-10 text-center text-muted-foreground">
            <span className="mb-3 block text-4xl" aria-hidden="true">
              📊
            </span>
            <p className="font-medium">{t("analyticsPage.noSubmissions")}</p>
          </Card>
        ) : (
          <>
            {analytics.timeline.length > 0 && (
              <Card className="space-y-4 p-6">
                <h3 className="text-lg font-semibold">
                  {t("analyticsPage.submissionsOverTime")}
                </h3>
                <div className="space-y-2">
                  {analytics.timeline.map((point) => (
                    <div key={point.date} className="flex items-center gap-3 text-sm">
                      <span className="w-24 shrink-0 text-muted-foreground">
                        {point.date}
                      </span>
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{
                            width: `${Math.round((point.count / maxTimelineCount) * 100)}%`,
                          }}
                        />
                      </div>
                      <span className="w-10 text-end font-medium">{point.count}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                {t("analyticsPage.questionBreakdown")}
              </h3>
              {analytics.questions.map((question, index) => (
                <Card key={question.questionId} className="space-y-4 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground">
                        {t("analyticsPage.questionIndex", { index: index + 1 })} ·{" "}
                        {t(`editor.qType.${question.questionType}`)}
                      </div>
                      <h4 className="mt-0.5 text-base font-semibold">{question.prompt}</h4>
                    </div>
                    <Badge variant="secondary">
                      {t("analyticsPage.responseRate", {
                        count: question.responseCount,
                        rate: question.responseRate,
                      })}
                    </Badge>
                  </div>
                  {renderQuestionBody(question)}
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
