"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

type MissingField = "attendance" | "homework" | "behavior" | "exam";

type WeeklyReportItem = {
  reportId: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  weekLabel: string;
  status: string;
  attendanceStatus: string | null;
  homeworkStatus: string | null;
  behaviorSummary: string | null;
  examTotalScore: number | null;
  examTotalMaxScore: number | null;
  teacherNotes: string | null;
  missingFields: MissingField[];
  sentAt: string | null;
};

type WeeklyReportsResponse = {
  data?: {
    items?: WeeklyReportItem[];
    queuedCount?: number;
    incompleteCount?: number;
  };
  items?: WeeklyReportItem[];
  queuedCount?: number;
  incompleteCount?: number;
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
  const [drafts, setDrafts] = useState<
    Record<string, { behaviorSummary: string; teacherNotes: string }>
  >({});

  const applyResponse = useCallback((json: WeeklyReportsResponse) => {
    const list = json.items ?? json.data?.items ?? [];
    setItems(list);
    setDrafts((prev) => {
      const next = { ...prev };
      for (const item of list) {
        if (!next[item.studentId]) {
          next[item.studentId] = {
            behaviorSummary: item.behaviorSummary ?? "",
            teacherNotes: item.teacherNotes ?? "",
          };
        }
      }
      return next;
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
    const draft = drafts[studentId];
    if (!draft?.behaviorSummary.trim()) {
      push({ title: t("behaviorRequired") });
      return;
    }
    setSavingId(studentId);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          studentId,
          behaviorSummary: draft.behaviorSummary.trim(),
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
