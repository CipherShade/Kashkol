"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

type MissingField = "attendance" | "homework" | "behavior" | "exam";

type StudentReportItem = {
  reportId: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  weekLabel: string;
  status: string;
  attendanceStatus: "present" | "late" | "absent" | "excused" | null;
  homeworkStatus: string | null;
  homeworkRequired: boolean;
  behaviorSummary: string | null;
  examTotalScore: number | null;
  examTotalMaxScore: number | null;
  examRequired: boolean;
  examMissing: boolean;
  teacherNotes: string | null;
  missingFields: MissingField[];
  sentAt: string | null;
};

type SessionOverview = {
  sessionId: string;
  groupName: string;
  startsAt: string;
  dateFormatted: string;
  weekLabel: string;
  sessionStatus: string;
  totalStudents: number;
  sentCount: number;
  readyCount: number;
  incompleteCount: number;
  items: StudentReportItem[];
};

type SettingsPreferences = {
  enabled: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  weeklyReportAutoSend: boolean;
  weeklyReportNotifyIncomplete: boolean;
};

export function WhatsappReportsClient() {
  const t = useTranslations("WhatsappReportsPage");
  const push = useToast();

  const [sessions, setSessions] = useState<SessionOverview[]>([]);
  const [settings, setSettings] = useState<SettingsPreferences | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<
    Record<string, { behaviorSummary: string; teacherNotes: string }>
  >({});

  const draftKey = (sessionId: string, studentId: string) => `${sessionId}:${studentId}`;

  const hydrateDrafts = useCallback((list: SessionOverview[]) => {
    setDrafts((prev) => {
      const next = { ...prev };
      for (const s of list) {
        for (const item of s.items) {
          const key = `${s.sessionId}:${item.studentId}`;
          if (!next[key]) {
            next[key] = {
              behaviorSummary: item.behaviorSummary ?? "",
              teacherNotes: item.teacherNotes ?? "",
            };
          }
        }
      }
      return next;
    });
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [reportsRes, settingsRes] = await Promise.all([
        fetch("/api/messaging/weekly-reports", { cache: "no-store" }),
        fetch("/api/messaging/settings", { cache: "no-store" }),
      ]);
      if (reportsRes.ok) {
        const json = (await reportsRes.json()) as { sessions?: SessionOverview[] };
        const list = json.sessions ?? [];
        setSessions(list);
        hydrateDrafts(list);
      }
      if (settingsRes.ok) {
        const json = (await settingsRes.json()) as { preferences: SettingsPreferences };
        setSettings(json.preferences);
      }
    } finally {
      setLoading(false);
    }
  }, [hydrateDrafts]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/messaging/weekly-reports", { cache: "no-store" }),
      fetch("/api/messaging/settings", { cache: "no-store" }),
    ])
      .then(async ([reportsRes, settingsRes]) => {
        if (!active) return;
        if (reportsRes.ok) {
          const json = (await reportsRes.json()) as { sessions?: SessionOverview[] };
          const list = json.sessions ?? [];
          setSessions(list);
          hydrateDrafts(list);
        }
        if (settingsRes.ok) {
          const json = (await settingsRes.json()) as { preferences: SettingsPreferences };
          setSettings(json.preferences);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [hydrateDrafts]);

  async function toggleSetting(patch: Partial<SettingsPreferences>) {
    if (!settings) return;
    const next = { ...settings, ...patch };
    setSettings(next);
    setSavingSettings(true);
    try {
      const res = await fetch("/api/messaging/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (res.ok) {
        const json = (await res.json()) as { preferences: SettingsPreferences };
        setSettings(json.preferences);
        push({ title: t("settingsSaved") });
      }
    } finally {
      setSavingSettings(false);
    }
  }

  async function sendSession(sessionId: string, forceSend: boolean) {
    setBusyKey(`session:${sessionId}:${forceSend ? "force" : "ready"}`);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, forceSend }),
      });
      if (res.ok) {
        const json = (await res.json()) as { queuedCount?: number };
        push({ title: t("sentToast", { count: json.queuedCount ?? 0 }) });
        await refresh();
      }
    } finally {
      setBusyKey(null);
    }
  }

  async function saveOrSendStudent(
    sessionId: string,
    studentId: string,
    mode: "save" | "send" | "force",
  ) {
    const key = draftKey(sessionId, studentId);
    const draft = drafts[key] ?? { behaviorSummary: "", teacherNotes: "" };
    setBusyKey(`student:${key}:${mode}`);
    try {
      const res = await fetch("/api/messaging/weekly-reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          studentId,
          behaviorSummary: draft.behaviorSummary.trim() || null,
          teacherNotes: draft.teacherNotes.trim() || null,
          sendNow: mode === "send",
          forceSend: mode === "force",
        }),
      });
      if (res.ok) {
        push({ title: mode === "save" ? t("savedToast") : t("studentSentToast") });
        await refresh();
      }
    } finally {
      setBusyKey(null);
    }
  }

  const filteredSessions = sessions.filter((s) => {
    if (filter === "pending") return s.incompleteCount > 0;
    if (filter === "done") return s.incompleteCount === 0;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Simple Auto-Send Switches */}
      <Card>
        <CardHeader title={t("autoTitle")} description={t("autoSubtitle")} />
        <CardBody className="space-y-3">
          {settings ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <label className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] p-3 cursor-pointer">
                <span>{t("toggleAttendanceAuto")}</span>
                <input
                  type="checkbox"
                  disabled={savingSettings}
                  checked={settings.enabled}
                  onChange={(e) => void toggleSetting({ enabled: e.target.checked })}
                />
              </label>
              <label className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] p-3 cursor-pointer">
                <span>{t("toggleFridayAuto")}</span>
                <input
                  type="checkbox"
                  disabled={savingSettings}
                  checked={settings.weeklyReportAutoSend}
                  onChange={(e) =>
                    void toggleSetting({ weeklyReportAutoSend: e.target.checked })
                  }
                />
              </label>
            </div>
          ) : (
            <Spinner className="w-5 h-5" />
          )}
        </CardBody>
      </Card>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {(["all", "pending", "done"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`text-sm px-3 py-1.5 rounded-full border transition-colors ${
                filter === tab
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "border-[var(--border)] text-muted hover:text-foreground"
              }`}
            >
              {t(`filter.${tab}`)}
            </button>
          ))}
        </div>
        <Button type="button" size="sm" variant="outline" onClick={() => void refresh()} disabled={loading}>
          {t("refresh")}
        </Button>
      </div>

      {/* Session Cards */}
      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner className="w-6 h-6" />
        </div>
      ) : filteredSessions.length === 0 ? (
        <Card>
          <CardBody className="py-8 text-center text-sm text-muted">
            {t("empty")}
          </CardBody>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredSessions.map((session) => {
            const isOpen = expanded[session.sessionId] ?? session.incompleteCount > 0;
            const allSent = session.totalStudents > 0 && session.sentCount === session.totalStudents;
            return (
              <Card key={session.sessionId}>
                <CardBody className="space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-base">{session.groupName}</span>
                        <Badge
                          tone={
                            allSent
                              ? "success"
                              : session.incompleteCount > 0
                                ? "warn"
                                : "primary"
                          }
                        >
                          {allSent
                            ? t("badgeSent")
                            : session.incompleteCount > 0
                              ? t("badgePending", { count: session.incompleteCount })
                              : t("badgeReadyFriday")}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted">
                        {session.weekLabel} · {session.dateFormatted} ·{" "}
                        {t("sessionCounts", {
                          sent: session.sentCount,
                          ready: session.readyCount,
                          incomplete: session.incompleteCount,
                        })}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {session.readyCount > 0 && (
                        <Button
                          type="button"
                          size="sm"
                          disabled={busyKey !== null}
                          onClick={() => void sendSession(session.sessionId, false)}
                        >
                          {t("sendReadyBtn", { count: session.readyCount })}
                        </Button>
                      )}
                      {session.incompleteCount > 0 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={busyKey !== null}
                          onClick={() => void sendSession(session.sessionId, true)}
                        >
                          {t("forceSendAllBtn")}
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setExpanded((prev) => ({
                            ...prev,
                            [session.sessionId]: !isOpen,
                          }))
                        }
                      >
                        {isOpen ? t("hideStudents") : t("showStudents")}
                      </Button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="space-y-2 border-t border-[var(--border)] pt-3">
                      {session.items.map((item) => {
                        const key = draftKey(session.sessionId, item.studentId);
                        const draft = drafts[key] ?? {
                          behaviorSummary: item.behaviorSummary ?? "",
                          teacherNotes: item.teacherNotes ?? "",
                        };
                        const isSent = item.status === "sent";
                        const isIncomplete = item.missingFields.length > 0;
                        return (
                          <div
                            key={item.reportId}
                            className="rounded-lg border border-[var(--border)] p-3 space-y-2 bg-[var(--surface)]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-medium text-sm">{item.studentName}</span>
                              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                                <Badge tone={item.attendanceStatus ? "success" : "warn"}>
                                  {item.attendanceStatus
                                    ? t(`att.${item.attendanceStatus}`)
                                    : t("att.missing")}
                                </Badge>
                                {item.homeworkRequired && (
                                  <Badge tone={item.homeworkStatus ? "success" : "warn"}>
                                    {item.homeworkStatus ? t("hwDone") : t("hwMissing")}
                                  </Badge>
                                )}
                                {item.examRequired && (
                                  <Badge tone={item.examMissing ? "warn" : "success"}>
                                    {item.examMissing
                                      ? t("examMissing")
                                      : `${item.examTotalScore}/${item.examTotalMaxScore}`}
                                  </Badge>
                                )}
                                <Badge tone={isSent ? "success" : isIncomplete ? "warn" : "primary"}>
                                  {isSent
                                    ? t("studentSent")
                                    : isIncomplete
                                      ? t("studentIncomplete")
                                      : t("studentReady")}
                                </Badge>
                              </div>
                            </div>

                            {!isSent && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <label className="text-xs font-medium">{t("behaviorLabel")}</label>
                                    <button
                                      type="button"
                                      className="text-xs text-[var(--primary)] underline"
                                      onClick={() =>
                                        setDrafts((prev) => ({
                                          ...prev,
                                          [key]: {
                                            ...draft,
                                            behaviorSummary: t("behaviorPreset"),
                                          },
                                        }))
                                      }
                                    >
                                      {t("usePreset")}
                                    </button>
                                  </div>
                                  <input
                                    type="text"
                                    value={draft.behaviorSummary}
                                    placeholder={t("behaviorPlaceholder")}
                                    onChange={(e) =>
                                      setDrafts((prev) => ({
                                        ...prev,
                                        [key]: { ...draft, behaviorSummary: e.target.value },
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
                                        [key]: { ...draft, teacherNotes: e.target.value },
                                      }))
                                    }
                                    className="w-full rounded-md border border-[var(--border)] bg-background px-2.5 py-1.5 text-sm"
                                  />
                                </div>
                              </div>
                            )}

                            {!isSent && (
                              <div className="flex flex-wrap justify-end gap-2">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  disabled={busyKey !== null}
                                  onClick={() =>
                                    void saveOrSendStudent(session.sessionId, item.studentId, "save")
                                  }
                                >
                                  {t("saveBtn")}
                                </Button>
                                {!isIncomplete ? (
                                  <Button
                                    type="button"
                                    size="sm"
                                    disabled={busyKey !== null}
                                    onClick={() =>
                                      void saveOrSendStudent(session.sessionId, item.studentId, "send")
                                    }
                                  >
                                    {t("sendNowBtn")}
                                  </Button>
                                ) : (
                                  <Button
                                    type="button"
                                    size="sm"
                                    disabled={busyKey !== null}
                                    onClick={() =>
                                      void saveOrSendStudent(session.sessionId, item.studentId, "force")
                                    }
                                  >
                                    {t("forceSendStudentBtn")}
                                  </Button>
                                )}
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
          })}
        </div>
      )}
    </div>
  );
}
