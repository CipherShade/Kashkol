"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type OutboxStatus =
  | "pending"
  | "prepared"
  | "sending"
  | "sent"
  | "delivered"
  | "failed"
  | "cancelled"
  | "retried";

type OutboxItem = {
  id: string;
  type: string;
  status: OutboxStatus;
  to: string;
  attempts: number;
  maxAttempts: number;
  createdAt: string;
  nextRetryAt: string | null;
  lastError: string | null;
  student: { firstName: string; lastName: string } | null;
};

type LogItem = {
  id: string;
  action: string;
  status: string | null;
  error: string | null;
  createdAt: string;
  outbox?: {
    id: string;
    type: string;
    status: string;
  } | null;
};

type OutboxResponse = { data: { items: OutboxItem[]; total: number } };
type LogsResponse = { data: LogItem[] };

function statusTone(
  s: OutboxStatus,
): "success" | "danger" | "warn" | "outline" | "primary" | "neutral" {
  switch (s) {
    case "sent":
    case "delivered":
      return "success";
    case "failed":
      return "danger";
    case "pending":
    case "prepared":
    case "sending":
      return "primary";
    case "retried":
      return "warn";
    case "cancelled":
    default:
      return "neutral";
  }
}

function FormattedTimestamp({ iso }: { iso: string }) {
  const d = new Date(iso);
  return (
    <span>
      {d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  );
}

type SettingsPreferences = {
  enabled: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  weeklyReportAutoSend: boolean;
  weeklyReportNotifyIncomplete: boolean;
};

type SettingsResponse = {
  preferences: SettingsPreferences;
};

export function MessagingOutboxClient({ canRetry }: { canRetry: boolean }) {
  const t = useTranslations("MessagingOutbox");
  const [tab, setTab] = useState<"outbox" | "logs" | "settings">("outbox");
  const [items, setItems] = useState<OutboxItem[]>([]);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [settings, setSettings] = useState<SettingsPreferences | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("");

  const refreshOutbox = useCallback(async () => {
    setLoading(true);
    try {
      const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : "";
      const res = await fetch(`/api/messaging/outbox${qs}`, { cache: "no-store" });
      if (!res.ok) return;
      const json = (await res.json()) as OutboxResponse;
      setItems(json.data.items ?? []);
      setTotal(json.data.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    let active = true;
    const url =
      tab === "outbox"
        ? `/api/messaging/outbox${statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : ""}`
        : tab === "logs"
          ? "/api/messaging/logs"
          : "/api/messaging/settings";

    fetch(url, { cache: "no-store" })
      .then(async (res) => {
        if (!active || !res.ok) return;
        if (tab === "outbox") {
          const json = (await res.json()) as OutboxResponse;
          if (!active) return;
          setItems(json.data.items ?? []);
          setTotal(json.data.total ?? 0);
        } else if (tab === "logs") {
          const json = (await res.json()) as LogsResponse;
          if (!active) return;
          setLogs(json.data ?? []);
        } else {
          const json = (await res.json()) as SettingsResponse;
          if (!active) return;
          setSettings(json.preferences);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tab, statusFilter]);

  function selectTab(next: "outbox" | "logs" | "settings") {
    if (next === tab) return;
    setLoading(true);
    setSettingsSaved(false);
    setTab(next);
  }

  async function saveSettings(next: SettingsPreferences) {
    setSavingSettings(true);
    setSettingsSaved(false);
    try {
      const res = await fetch("/api/messaging/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (res.ok) {
        const json = (await res.json()) as SettingsResponse;
        setSettings(json.preferences);
        setSettingsSaved(true);
      }
    } finally {
      setSavingSettings(false);
    }
  }

  function selectStatus(next: string) {
    if (next === statusFilter) return;
    setLoading(true);
    setStatusFilter(next);
  }

  async function handleRetry(id: string) {
    setRetryingId(id);
    try {
      await fetch(`/api/messaging/outbox/${encodeURIComponent(id)}/retry`, { method: "POST" });
      await refreshOutbox();
    } finally {
      setRetryingId(null);
    }
  }

  const statuses: OutboxStatus[] = [
    "pending",
    "sending",
    "sent",
    "delivered",
    "failed",
    "cancelled",
  ];

  return (
    <div className="space-y-4">
      {/* Tab switcher */}
      <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
        <button
          type="button"
          className={`text-sm font-medium px-3 py-1 rounded-md ${tab === "outbox" ? "bg-[var(--primary)] text-white" : "text-muted hover:text-foreground"}`}
          onClick={() => selectTab("outbox")}
        >
          {t("tabOutbox")}
        </button>
        <button
          type="button"
          className={`text-sm font-medium px-3 py-1 rounded-md ${tab === "logs" ? "bg-[var(--primary)] text-white" : "text-muted hover:text-foreground"}`}
          onClick={() => selectTab("logs")}
        >
          {t("tabLogs")}
        </button>
        <button
          type="button"
          className={`text-sm font-medium px-3 py-1 rounded-md ${tab === "settings" ? "bg-[var(--primary)] text-white" : "text-muted hover:text-foreground"}`}
          onClick={() => selectTab("settings")}
        >
          {t("tabSettings")}
        </button>
      </div>

      {tab === "outbox" && (
        <>
          {/* Status filter */}
          <div className="flex flex-wrap gap-2 items-center">
            <button
              type="button"
              className={`text-xs px-2 py-1 rounded border ${!statusFilter ? "border-[var(--primary)] text-[var(--primary)]" : "border-[var(--border)] text-muted"}`}
              onClick={() => selectStatus("")}
            >
              {t("all")}
            </button>
            {statuses.map((s) => (
              <button
                key={s}
                type="button"
                className={`text-xs px-2 py-1 rounded border ${statusFilter === s ? "border-[var(--primary)] text-[var(--primary)]" : "border-[var(--border)] text-muted"}`}
                onClick={() => selectStatus(s)}
              >
                {t(`status.${s}`)}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner className="w-6 h-6" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-muted text-center py-8">{t("empty")}</p>
          ) : (
            <>
              <p className="text-xs text-muted">
                {t("total", { count: total })}
              </p>
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-4 py-3 bg-[var(--surface)] text-sm"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge tone={statusTone(item.status)} className="shrink-0">
                          {t(`status.${item.status}`)}
                        </Badge>
                        <span className="font-medium truncate">
                          {item.student
                            ? `${item.student.firstName} ${item.student.lastName}`
                            : item.to}
                        </span>
                        <span className="text-xs text-muted font-mono truncate">{item.type}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span>
                          {t("attempts", { n: item.attempts, max: item.maxAttempts })}
                        </span>
                        <FormattedTimestamp iso={item.createdAt} />
                        {item.lastError && (
                          <span className="text-danger truncate max-w-[200px]" title={item.lastError}>
                            {item.lastError}
                          </span>
                        )}
                      </div>
                    </div>
                    {canRetry && item.status === "failed" && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={retryingId === item.id}
                        onClick={() => void handleRetry(item.id)}
                        className="shrink-0"
                      >
                        {retryingId === item.id ? (
                          <Spinner className="w-3 h-3" />
                        ) : (
                          t("retry")
                        )}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {tab === "logs" && (
        <>
          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner className="w-6 h-6" />
            </div>
          ) : logs.length === 0 ? (
            <p className="text-sm text-muted text-center py-8">{t("logsEmpty")}</p>
          ) : (
            <div className="space-y-2">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-4 py-3 bg-[var(--surface)] text-sm"
                >
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      {log.status && (
                        <Badge tone={log.status === "sent" || log.status === "delivered" ? "success" : log.status === "failed" ? "danger" : "outline"}>
                          {log.status}
                        </Badge>
                      )}
                      <span className="font-mono text-xs">{log.action}</span>
                      {log.outbox && (
                        <span className="text-xs text-muted">{log.outbox.type}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <FormattedTimestamp iso={log.createdAt} />
                      {log.error && (
                        <span className="text-danger truncate max-w-[240px]" title={log.error}>
                          {log.error}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "settings" && (
        <>
          {loading || !settings ? (
            <div className="flex justify-center py-8">
              <Spinner className="w-6 h-6" />
            </div>
          ) : (
            <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 text-sm">
              <label className="flex items-center justify-between gap-3">
                <span>{t("settingsEnabled")}</span>
                <input
                  type="checkbox"
                  checked={settings.enabled}
                  onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span>{t("settingsWeeklyAutoSend")}</span>
                <input
                  type="checkbox"
                  checked={settings.weeklyReportAutoSend}
                  onChange={(e) =>
                    setSettings({ ...settings, weeklyReportAutoSend: e.target.checked })
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span>{t("settingsWeeklyNotifyIncomplete")}</span>
                <input
                  type="checkbox"
                  checked={settings.weeklyReportNotifyIncomplete}
                  onChange={(e) =>
                    setSettings({ ...settings, weeklyReportNotifyIncomplete: e.target.checked })
                  }
                />
              </label>
              <div className="flex items-center justify-end gap-3">
                {settingsSaved && (
                  <span className="text-xs text-success">{t("settingsSaved")}</span>
                )}
                <Button
                  type="button"
                  size="sm"
                  disabled={savingSettings}
                  onClick={() => void saveSettings(settings)}
                >
                  {savingSettings ? <Spinner className="w-3 h-3" /> : t("settingsSave")}
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
