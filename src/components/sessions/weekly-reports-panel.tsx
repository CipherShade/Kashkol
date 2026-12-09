"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

type MissingField = "attendance" | "homework" | "exam";

type WeeklyReportItem = {
  reportId: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  weekLabel: string;
  status: string;
  attendanceStatus: string | null;
  homeworkStatus: string | null;
  homeworkRequired?: boolean;
  behaviorSummary: string | null;
  examTotalScore: number | null;
  examTotalMaxScore: number | null;
  examRequired?: boolean;
  teacherNotes: string | null;
  missingFields: MissingField[];
  sentAt: string | null;
};

type WeeklyReportsResponse = {
  data?: {
    items?: WeeklyReportItem[];
    queuedCount?: number;
    incompleteCount?: number;
    weeklyReportHasHomework?: boolean | null;
    weeklyReportHasExam?: boolean | null;
  };
  items?: WeeklyReportItem[];
  queuedCount?: number;
  incompleteCount?: number;
  weeklyReportHasHomework?: boolean | null;
  weeklyReportHasExam?: boolean | null;
  homeworkRequired?: boolean;
  examRequired?: boolean;
};

export function WeeklyReportsPanel({
  sessionId,
  refreshTrigger,
}: {
  sessionId: string;
  refreshTrigger?: number;
}) {
  const t = useTranslations("WeeklyReports");
  const push = useToast();
  const [items, setItems] = useState<WeeklyReportItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [sendingAll, setSendingAll] = useState(false);
  const [sessionFlags, setSessionFlags] = useState<{
    hasHomework: boolean | null;
    hasExam: boolean | null;
  }>({ hasHomework: null, hasExam: null });
  const [savingOptions, setSavingOptions] = useState(false);
  const [drafts, setDrafts] = useState<
    Record<string, { behaviorSummary: string; teacherNotes: string }>
  >({});

  const applyResponse = useCallback((json: WeeklyReportsResponse) => {
    const list = json.items ?? json.data?.items ?? [];
    setItems(list);
    // Always re-seed drafts from the server values so a corrected behavior /
    // note (saved earlier, or by another admin) is what the teacher edits.
    setDrafts(
      Object.fromEntries(
        list.map((item) => [
          item.studentId,
          {
            behaviorSummary: item.behaviorSummary ?? "",
            teacherNotes: item.teacherNotes ?? "",
          },
        ]),
      ),
    );
    setSessionFlags({
      hasHomework: json.weeklyReportHasHomework ?? json.data?.weeklyReportHasHomework ?? null,
      hasExam: json.weeklyReportHasExam ?? json.data?.weeklyReportHasExam ?? null,
    });
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/messaging/weekly-reports?sessionId=${encodeURIComponent(sessionId)}`,
        { cache: "no-store" },
      );
      if (!res.ok) return;
      const json = (await res.json()) as WeeklyReportsResponse;
      applyResponse(json);
    } finally {
      setLoading(false);
    }
  }, [applyResponse, sessionId]);

  useEffect(() => {
    let active = true;
    fetch(
      `/api/messaging/weekly-reports?sessionId=${encodeURIComponent(sessionId)}`,
      { cache: "no-store" },
    )
      .then(async (res) => {
        if (!active || !res.ok) return;
        const json = (await res.json()) as WeeklyReportsResponse;
        if (active) applyResponse(json);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [applyResponse, sessionId, refreshTrigger]);

  async function saveStudent(studentId: string, sendNow: boolean) {
    // Behavior is optional: an empty field saves as null and the report
    // sends without a behavior line.
    const draft = drafts[studentId] ?? { behaviorSummary: "", teacherNotes: "" };
    setSavingId(studentId);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          studentId,
          behaviorSummary: draft.behaviorSummary.trim() || null,
          teacherNotes: draft.teacherNotes.trim() || null,
          sendNow,
        }),
      });
      if (res.ok) {
        push({ title: sendNow ? t("sentSuccess") : t("savedSuccess") });
        await load();
      }
    } finally {
      setSavingId(null);
    }
  }

  async function updateSessionOption(patch: {
    weeklyReportHasHomework?: boolean;
    weeklyReportHasExam?: boolean;
  }) {
    setSavingOptions(true);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, ...patch }),
      });
      if (res.ok) {
        push({ title: t("reportOptionsSaved") });
        applyResponse((await res.json()) as WeeklyReportsResponse);
      }
    } finally {
      setSavingOptions(false);
    }
  }

  async function sendAllReady() {
    setSendingAll(true);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });
      if (res.ok) {
        const json = (await res.json()) as WeeklyReportsResponse;
        const queued = json.queuedCount ?? json.data?.queuedCount ?? 0;
        push({ title: t("batchQueued", { count: queued }) });
        await load();
      }
    } finally {
      setSendingAll(false);
    }
  }

  const readyUnsentCount = items.filter(
    (item) => item.status !== "sent" && item.missingFields.length === 0,
  ).length;

  // Effective (resolved) session choices: explicit flag if set, otherwise
  // the server-side heuristic reflected in each item's required flags.
  const effectiveHasHomework =
    sessionFlags.hasHomework ?? items[0]?.homeworkRequired ?? false;
  const effectiveHasExam = sessionFlags.hasExam ?? items[0]?.examRequired ?? false;

  return (
    <Card>
      <CardHeader
        title={t("title")}
        description={t("subtitle")}
        actions={
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void load()}
              disabled={loading}
            >
              {t("refresh")}
            </Button>
            {readyUnsentCount > 0 && (
              <Button
                type="button"
                size="sm"
                onClick={() => void sendAllReady()}
                disabled={sendingAll}
              >
                {sendingAll ? <Spinner className="w-3 h-3" /> : t("sendAllReady", { count: readyUnsentCount })}
              </Button>
            )}
          </div>
        }
      />
      <CardBody>
        {loading ? (
          <div className="flex justify-center py-6">
            <Spinner className="w-5 h-5" />
          </div>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted py-4 text-center">{t("empty")}</p>
        ) : (
          <div className="space-y-3">
            <div className="space-y-2 rounded-lg border p-3">
              <p className="text-xs font-medium">{t("reportOptionsTitle")}</p>
              {(
                [
                  {
                    label: t("sessionHasHomework"),
                    value: effectiveHasHomework,
                    setValue: (value: boolean) =>
                      updateSessionOption({ weeklyReportHasHomework: value }),
                  },
                  {
                    label: t("sessionHasExam"),
                    value: effectiveHasExam,
                    setValue: (value: boolean) => updateSessionOption({ weeklyReportHasExam: value }),
                  },
                ]
              ).map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-2">
                  <span className="text-sm">{row.label}</span>
                  <span className="flex gap-1.5" role="group" aria-label={row.label}>
                    <Button
                      type="button"
                      size="sm"
                      variant={row.value ? "primary" : "outline"}
                      aria-pressed={row.value}
                      disabled={savingOptions}
                      onClick={() => void row.setValue(true)}
                    >
                      {t("optionYes")}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={!row.value ? "primary" : "outline"}
                      aria-pressed={!row.value}
                      disabled={savingOptions}
                      onClick={() => void row.setValue(false)}
                    >
                      {t("optionNo")}
                    </Button>
                  </span>
                </div>
              ))}
            </div>
            {items.map((item) => {
              const draft = drafts[item.studentId] ?? {
                behaviorSummary: item.behaviorSummary ?? "",
                teacherNotes: item.teacherNotes ?? "",
              };
              const isSent = item.status === "sent";
              const isSaving = savingId === item.studentId;
              return (
                <div
                  key={item.reportId}
                  className="rounded-lg border border-[var(--border)] p-3 space-y-2 bg-[var(--surface)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm">{item.studentName}</span>
                      <Badge tone={isSent ? "success" : item.missingFields.length === 0 ? "primary" : "warn"}>
                        {isSent
                          ? t("statusSent")
                          : item.missingFields.length === 0
                            ? t("statusReady")
                            : t("statusIncomplete")}
                      </Badge>
                      {item.missingFields.map((field) => (
                        <Badge key={field} tone="outline">
                          {t(`missing.${field}`)}
                        </Badge>
                      ))}
                    </div>
                    <span className="text-xs text-muted">{item.weekLabel}</span>
                  </div>

                  {isSent && item.behaviorSummary && (
                    <p className="text-xs text-muted">
                      <span className="font-medium">{t("behaviorLabel")}:</span>{" "}
                      {item.behaviorSummary}
                    </p>
                  )}

                  {!isSent && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-xs font-medium">{t("behaviorLabel")}</label>
                          <button
                            type="button"
                            className="text-xs text-[var(--primary)] underline"
                            onClick={() =>
                              setDrafts((prev) => ({
                                ...prev,
                                [item.studentId]: {
                                  ...draft,
                                  behaviorSummary: t("behaviorPresetGood"),
                                },
                              }))
                            }
                          >
                            {t("usePresetGood")}
                          </button>
                        </div>
                        <input
                          type="text"
                          value={draft.behaviorSummary}
                          placeholder={t("behaviorPlaceholder")}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.studentId]: { ...draft, behaviorSummary: e.target.value },
                            }))
                          }
                          className="w-full rounded-md border border-[var(--border)] bg-background px-2.5 py-1.5 text-sm"
                        />
                        <p className="text-[11px] text-muted">{t("behaviorOptionalHint")}</p>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-medium">{t("notesLabel")}</label>
                        <input
                          type="text"
                          value={draft.teacherNotes}
                          placeholder={t("notesPlaceholder")}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.studentId]: { ...draft, teacherNotes: e.target.value },
                            }))
                          }
                          className="w-full rounded-md border border-[var(--border)] bg-background px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {!isSent && (
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={isSaving}
                        onClick={() => void saveStudent(item.studentId, false)}
                      >
                        {t("save")}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={isSaving}
                        onClick={() => void saveStudent(item.studentId, true)}
                      >
                        {t("saveAndSend")}
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
