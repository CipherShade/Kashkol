"use client";

import { useState, useEffect, useMemo } from "react";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import type { SessionListItem } from "@/modules/sessions/repository";

type ViewMode = "week" | "day" | "month" | "agenda";

const START_HOUR = 7;
const END_HOUR = 22;
const TOTAL_HOURS = END_HOUR - START_HOUR;
const HOUR_HEIGHT = 56; // px per hour

function localDayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function startOfWeekSaturday(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = day === 6 ? 0 : day + 1;
  d.setDate(d.getDate() - diff);
  return d;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function formatTime(d: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

function formatHourLabel(hour: number, locale: string): string {
  const d = new Date(2026, 0, 1, hour, 0, 0);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    hour: "numeric",
  }).format(d);
}

type PositionedEvent = {
  session: SessionListItem;
  top: number;
  height: number;
  col: number;
  cols: number;
};

function layoutDayEvents(sessions: SessionListItem[]): PositionedEvent[] {
  const sorted = [...sessions].sort(
    (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
  );
  const items = sorted.map((s) => {
    const start = new Date(s.startsAt);
    const end = s.endsAt ? new Date(s.endsAt) : new Date(start.getTime() + 60 * 60 * 1000);
    const startMins = (start.getHours() - START_HOUR) * 60 + start.getMinutes();
    const endMins = (end.getHours() - START_HOUR) * 60 + end.getMinutes();
    const clampedStart = Math.max(0, Math.min(TOTAL_HOURS * 60 - 15, startMins));
    const clampedEnd = Math.max(clampedStart + 24, Math.min(TOTAL_HOURS * 60, endMins));
    return {
      session: s,
      startMins: clampedStart,
      endMins: clampedEnd,
      top: (clampedStart / 60) * HOUR_HEIGHT,
      height: Math.max(24, ((clampedEnd - clampedStart) / 60) * HOUR_HEIGHT),
    };
  });

  // Simple greedy column assignment for overlapping events
  const active: Array<{ endMins: number; col: number }> = [];
  const placed: Array<PositionedEvent & { startMins: number; endMins: number }> = [];

  for (const item of items) {
    for (let i = active.length - 1; i >= 0; i--) {
      if (active[i]!.endMins <= item.startMins) active.splice(i, 1);
    }
    const usedCols = new Set(active.map((a) => a.col));
    let col = 0;
    while (usedCols.has(col)) col++;
    active.push({ endMins: item.endMins, col });
    placed.push({ ...item, col, cols: 1 });
  }

  // Compute max overlapping columns per cluster
  for (let i = 0; i < placed.length; i++) {
    const a = placed[i]!;
    let maxCol = a.col;
    for (let j = 0; j < placed.length; j++) {
      const b = placed[j]!;
      if (a.startMins < b.endMins && b.startMins < a.endMins) {
        if (b.col > maxCol) maxCol = b.col;
      }
    }
    a.cols = maxCol + 1;
  }

  return placed;
}

export function CalendarView() {
  const locale = useLocale();
  const t = useTranslations("Sessions");
  const loc = locale === "ar" ? "ar-EG" : "en-US";

  const [view, setView] = useState<ViewMode>("week");
  const [cursorDate, setCursorDate] = useState<Date>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const [now, setNow] = useState<Date>(() => new Date());
  const [items, setItems] = useState<SessionListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const { rangeStart, rangeEnd, days } = useMemo(() => {
    if (view === "day") {
      const start = new Date(cursorDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      return { rangeStart: start, rangeEnd: end, days: [start] };
    }

    if (view === "month") {
      const firstOfMonth = new Date(cursorDate.getFullYear(), cursorDate.getMonth(), 1);
      const lastOfMonth = new Date(cursorDate.getFullYear(), cursorDate.getMonth() + 1, 0);
      const start = startOfWeekSaturday(firstOfMonth);
      const endWeekStart = startOfWeekSaturday(lastOfMonth);
      const end = addDays(endWeekStart, 6);
      end.setHours(23, 59, 59, 999);
      const monthDays: Date[] = [];
      let cur = new Date(start);
      while (cur <= end) {
        monthDays.push(new Date(cur));
        cur = addDays(cur, 1);
      }
      return { rangeStart: start, rangeEnd: end, days: monthDays };
    }

    // week or agenda
    const start = startOfWeekSaturday(cursorDate);
    const end = addDays(start, 6);
    end.setHours(23, 59, 59, 999);
    const weekDays = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    return { rangeStart: start, rangeEnd: end, days: weekDays };
  }, [cursorDate, view]);

  useEffect(() => {
    let active = true;
    fetch(`/api/sessions?from=${rangeStart.toISOString()}&to=${rangeEnd.toISOString()}`, {
      cache: "no-store",
    })
      .then(async (r) => {
        if (!active || !r.ok) return;
        const json = await r.json();
        if (!active) return;
        setItems(Array.isArray(json) ? json : (json.items ?? []));
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [rangeStart, rangeEnd]);

  const filteredItems = useMemo(() => {
    let list = items;
    if (statusFilter) {
      list = list.filter((s) => s.status === statusFilter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((s) => (s.groupName || "").toLowerCase().includes(q));
    }
    return list;
  }, [items, statusFilter, search]);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, SessionListItem[]>();
    for (const s of filteredItems) {
      const key = localDayKey(new Date(s.startsAt));
      const arr = map.get(key) ?? [];
      arr.push(s);
      map.set(key, arr);
    }
    return map;
  }, [filteredItems]);

  function navigate(dir: -1 | 0 | 1) {
    setLoading(true);
    if (dir === 0) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      setCursorDate(d);
      return;
    }
    setCursorDate((prev) => {
      const next = new Date(prev);
      if (view === "month") next.setMonth(next.getMonth() + dir);
      else if (view === "day") next.setDate(next.getDate() + dir);
      else next.setDate(next.getDate() + dir * 7);
      return next;
    });
  }

  function changeView(next: ViewMode) {
    if (next === view) return;
    setLoading(true);
    setView(next);
  }

  const headerTitle = useMemo(() => {
    if (view === "month") {
      return cursorDate.toLocaleDateString(loc, { month: "long", year: "numeric" });
    }
    if (view === "day") {
      return cursorDate.toLocaleDateString(loc, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    }
    const sameMonth = rangeStart.getMonth() === rangeEnd.getMonth();
    if (sameMonth) {
      return `${rangeStart.toLocaleDateString(loc, { month: "long" })} ${rangeStart.getDate()} – ${rangeEnd.getDate()}, ${rangeEnd.getFullYear()}`;
    }
    return `${rangeStart.toLocaleDateString(loc, { month: "short", day: "numeric" })} – ${rangeEnd.toLocaleDateString(loc, { month: "short", day: "numeric", year: "numeric" })}`;
  }, [view, cursorDate, rangeStart, rangeEnd, loc]);

  const todayKey = now ? localDayKey(now) : "";
  const nowMinutes = now ? (now.getHours() - START_HOUR) * 60 + now.getMinutes() : -1;
  const nowTop =
    nowMinutes >= 0 && nowMinutes <= TOTAL_HOURS * 60 ? (nowMinutes / 60) * HOUR_HEIGHT : null;

  const hours = useMemo(
    () => Array.from({ length: TOTAL_HOURS }, (_, i) => START_HOUR + i),
    [],
  );

  const viewTabs: Array<{ key: ViewMode; label: string }> = [
    { key: "day", label: t("dayView") },
    { key: "week", label: t("weekView") },
    { key: "month", label: t("monthView") },
    { key: "agenda", label: t("agendaView") },
  ];

  return (
    <div className="w-full space-y-3" dir={locale === "ar" ? "rtl" : "ltr"}>
      {/* Google Calendar-style top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => navigate(0)}>
            {t("today")}
          </Button>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => navigate(-1)}
              aria-label={t("previousWeek")}
            >
              <Icon name="chevronLeft" size={16} directional />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => navigate(1)}
              aria-label={t("nextWeek")}
            >
              <Icon name="chevronRight" size={16} directional />
            </Button>
          </div>
          <h2 className="text-base sm:text-lg font-semibold text-foreground ms-1">
            {headerTitle}
          </h2>
        </div>

        {/* View switcher */}
        <div
          className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-0.5"
          role="tablist"
        >
          {viewTabs.map((tab) => {
            const active = view === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeView(tab.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  active
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and status filters */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="ui-input h-9 text-xs flex-1 min-w-[200px]"
        />
        <div className="flex flex-wrap items-center gap-1.5">
          {(["", "scheduled", "started", "completed"] as const).map((st) => (
            <Button
              key={st || "all"}
              type="button"
              size="sm"
              variant={statusFilter === st ? "primary" : "outline"}
              onClick={() => setStatusFilter(st)}
            >
              {st ? t(st) : t("allSessions")}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] py-20">
          <Spinner className="w-8 h-8" />
        </div>
      ) : view === "week" || view === "day" ? (
        /* Google Calendar Time Grid (Week / Day) */
        <div
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm"
          data-testid="calendar-grid"
        >
          <div className="overflow-x-auto">
            <div className={view === "week" ? "min-w-[720px]" : "w-full"}>
              {/* Sticky Day Header Row */}
              <div
                className="grid border-b border-[var(--border)] bg-[var(--surface-2)]"
                style={{
                  gridTemplateColumns:
                    view === "week" ? "64px repeat(7, minmax(0, 1fr))" : "64px minmax(0, 1fr)",
                }}
              >
                <div className="border-e border-[var(--border)] p-2" />
                {days.map((day) => {
                  const key = localDayKey(day);
                  const isToday = key === todayKey;
                  const weekday = new Intl.DateTimeFormat(loc, { weekday: "short" }).format(day);
                  return (
                    <div
                      key={key}
                      className="flex flex-col items-center justify-center py-2.5 px-1 border-e last:border-e-0 border-[var(--border)]"
                    >
                      <span
                        className={`text-[11px] font-medium uppercase tracking-wide ${
                          isToday ? "text-[var(--primary)]" : "text-muted"
                        }`}
                      >
                        {weekday}
                      </span>
                      <span
                        className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                          isToday
                            ? "bg-[var(--primary)] text-white"
                            : "text-foreground"
                        }`}
                      >
                        {day.getDate()}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Scrollable Hour Grid */}
              <div className="max-h-[640px] overflow-y-auto">
                <div
                  className="grid relative"
                  style={{
                    gridTemplateColumns:
                      view === "week" ? "64px repeat(7, minmax(0, 1fr))" : "64px minmax(0, 1fr)",
                    height: `${TOTAL_HOURS * HOUR_HEIGHT}px`,
                  }}
                >
                  {/* Hour Labels Gutter */}
                  <div className="relative border-e border-[var(--border)] bg-[var(--surface)]">
                    {hours.map((h, idx) => (
                      <div
                        key={h}
                        className="absolute inset-x-0 text-[11px] text-muted text-end pe-2 -translate-y-2 select-none"
                        style={{ top: `${idx * HOUR_HEIGHT}px` }}
                      >
                        {idx > 0 ? formatHourLabel(h, locale) : ""}
                      </div>
                    ))}
                  </div>

                  {/* Day Columns */}
                  {days.map((day) => {
                    const key = localDayKey(day);
                    const isToday = key === todayKey;
                    const daySessions = eventsByDay.get(key) ?? [];
                    const positioned = layoutDayEvents(daySessions);

                    return (
                      <div
                        key={key}
                        className={`relative border-e last:border-e-0 border-[var(--border)] ${
                          isToday ? "bg-[var(--primary)]/[0.03]" : ""
                        }`}
                      >
                        {/* Hour lines */}
                        {hours.map((h, idx) => (
                          <div
                            key={h}
                            className="absolute inset-x-0 border-t border-[var(--border)]/70 pointer-events-none"
                            style={{ top: `${idx * HOUR_HEIGHT}px`, height: `${HOUR_HEIGHT}px` }}
                          >
                            <div
                              className="border-t border-dashed border-[var(--border)]/35"
                              style={{ marginTop: `${HOUR_HEIGHT / 2}px` }}
                            />
                          </div>
                        ))}

                        {/* Current time red indicator */}
                        {isToday && nowTop !== null && (
                          <div
                            className="absolute inset-x-0 z-20 pointer-events-none flex items-center"
                            style={{ top: `${nowTop}px` }}
                          >
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 -ms-1.5 shrink-0" />
                            <div className="h-[2px] w-full bg-rose-500" />
                          </div>
                        )}

                        {/* Positioned Session Events */}
                        {positioned.map(({ session: s, top, height, col, cols }) => {
                          const color = s.groupColor || "#1C5223";
                          const widthPct = 100 / cols;
                          const startPct = col * widthPct;
                          return (
                            <Link
                              key={s.id}
                              href={`/app/sessions/${s.id}`}
                              className="absolute z-10 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface-2)] hover:brightness-95 dark:hover:brightness-110 transition-all px-2 py-1 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                              style={{
                                top: `${top + 1}px`,
                                height: `${height - 2}px`,
                                insetInlineStart: `calc(${startPct}% + 3px)`,
                                width: `calc(${widthPct}% - 6px)`,
                                borderInlineStartWidth: "4px",
                                borderInlineStartColor: color,
                                backgroundColor: `color-mix(in srgb, ${color} 14%, var(--surface))`,
                              }}
                            >
                              <div className="font-semibold text-foreground truncate leading-tight">
                                {s.groupName || t("sessionTitle")}
                              </div>
                              <div className="text-[11px] text-muted truncate leading-tight">
                                {formatTime(new Date(s.startsAt), locale)}
                                {s.endsAt ? ` – ${formatTime(new Date(s.endsAt), locale)}` : ""}
                              </div>
                              {height >= 54 && s.status !== "scheduled" && (
                                <div className="mt-0.5">
                                  <Badge tone={s.status === "completed" ? "success" : s.status === "cancelled" ? "danger" : "primary"}>
                                    {t(s.status)}
                                  </Badge>
                                </div>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : view === "month" ? (
        /* Google Calendar Month Grid */
        <div
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm"
          data-testid="calendar-grid"
        >
          <div className="grid grid-cols-7 border-b border-[var(--border)] bg-[var(--surface-2)]">
            {days.slice(0, 7).map((d) => (
              <div
                key={d.getDay()}
                className="py-2 text-center text-xs font-semibold text-muted border-e last:border-e-0 border-[var(--border)]"
              >
                {new Intl.DateTimeFormat(loc, { weekday: "short" }).format(d)}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {days.map((day) => {
              const key = localDayKey(day);
              const isToday = key === todayKey;
              const inMonth = day.getMonth() === cursorDate.getMonth();
              const daySessions = eventsByDay.get(key) ?? [];
              return (
                <div
                  key={key}
                  className={`min-h-[112px] border-b border-e border-[var(--border)] p-1.5 flex flex-col gap-1 ${
                    inMonth ? "" : "bg-[var(--surface-2)]/50 opacity-60"
                  }`}
                >
                  <div className="flex justify-end">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                        isToday ? "bg-[var(--primary)] text-white" : "text-foreground"
                      }`}
                    >
                      {day.getDate()}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 overflow-y-auto max-h-[84px]">
                    {daySessions.map((s) => {
                      const color = s.groupColor || "#1C5223";
                      return (
                        <Link
                          key={s.id}
                          href={`/app/sessions/${s.id}`}
                          className="block truncate rounded px-1.5 py-0.5 text-[11px] font-medium text-foreground hover:opacity-85 transition-opacity"
                          style={{
                            borderInlineStartWidth: "3px",
                            borderInlineStartColor: color,
                            backgroundColor: `color-mix(in srgb, ${color} 15%, var(--surface))`,
                          }}
                        >
                          <span className="opacity-75 me-1">
                            {formatTime(new Date(s.startsAt), locale)}
                          </span>
                          {s.groupName || t("sessionTitle")}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Agenda List View */
        <div
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] shadow-sm"
          data-testid="calendar-grid"
        >
          {days.every((d) => (eventsByDay.get(localDayKey(d)) ?? []).length === 0) ? (
            <p className="py-12 text-center text-sm text-muted">{t("noSessions")}</p>
          ) : (
            days.map((day) => {
              const key = localDayKey(day);
              const daySessions = (eventsByDay.get(key) ?? []).sort(
                (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
              );
              if (daySessions.length === 0) return null;
              const isToday = key === todayKey;
              return (
                <div key={key} className="flex flex-col sm:flex-row gap-3 p-4">
                  <div className="sm:w-36 shrink-0 flex items-center sm:items-start gap-2">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                        isToday ? "bg-[var(--primary)] text-white" : "bg-[var(--surface-2)] text-foreground"
                      }`}
                    >
                      {day.getDate()}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-foreground">
                        {new Intl.DateTimeFormat(loc, { weekday: "short" }).format(day)}
                      </span>
                      <span className="text-[11px] text-muted">
                        {new Intl.DateTimeFormat(loc, { month: "short", year: "numeric" }).format(day)}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    {daySessions.map((s) => {
                      const color = s.groupColor || "#1C5223";
                      return (
                        <Link
                          key={s.id}
                          href={`/app/sessions/${s.id}`}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-3 py-2.5 hover:bg-[var(--surface-2)] transition-colors"
                          style={{ borderInlineStartWidth: "4px", borderInlineStartColor: color }}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-foreground truncate">
                              {s.groupName || t("sessionTitle")}
                            </div>
                            <div className="text-xs text-muted">
                              {formatTime(new Date(s.startsAt), locale)}
                              {s.endsAt ? ` – ${formatTime(new Date(s.endsAt), locale)}` : ""}
                              {s.room ? ` · ${s.room}` : ""}
                            </div>
                          </div>
                          <Badge
                            tone={
                              s.status === "completed"
                                ? "success"
                                : s.status === "cancelled"
                                  ? "danger"
                                  : s.status === "started"
                                    ? "primary"
                                    : "outline"
                            }
                          >
                            {t(s.status)}
                          </Badge>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
