"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button, buttonClassName } from "@/components/ui/button";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Spinner } from "@/components/ui/spinner";
import { useToast } from "@/components/ui/toast";

type Mark = "present" | "absent" | "late" | "excused";
type HomeworkStatus = "submitted" | "partial" | "not_completed" | "missing";
type TestAction = "preview" | "send";

type TestResponse = {
  to: string;
  body: string;
  whatsappUrl: string;
  providerName: string;
  providerConfigured: boolean;
  outcome: "preview" | "provider_not_configured" | "sent_by_provider" | "provider_failed";
  providerMessageId: string | null;
};

const MARKS: Mark[] = ["present", "absent", "late", "excused"];
const HOMEWORK_STATUSES: HomeworkStatus[] = [
  "submitted",
  "partial",
  "not_completed",
  "missing",
];

function providerLabel(providerName: string): string {
  if (providerName === "wapilot") return "WAPilot";
  if (providerName === "whatsapp_cloud") return "WhatsApp Cloud";
  return providerName;
}

/**
 * Collapsible teacher self-test for WhatsApp messages, shown at the top of
 * the WhatsApp Reports page. Two sections (attendance message / weekly
 * parent report), each taking a phone number with country code and the same
 * choices the real templates support. "Preview" renders the exact body the
 * real flow would send and offers the `wa.me` deep link; "Send test" goes
 * through the configured server provider and claims delivery only when the
 * provider actually accepted the message.
 */
export function WhatsappTestPanel() {
  const t = useTranslations("WhatsappReportsPage");
  const locale = useLocale();
  const push = useToast();
  const testLocale = locale === "en" ? "en" : "ar";

  const [open, setOpen] = useState(false);

  // Attendance section state
  const [attendancePhone, setAttendancePhone] = useState("");
  const [mark, setMark] = useState<Mark>("present");
  const [attendancePreview, setAttendancePreview] = useState<TestResponse | null>(null);
  const [attendanceError, setAttendanceError] = useState<string | null>(null);
  const [attendanceNotice, setAttendanceNotice] = useState<string | null>(null);

  // Weekly report section state
  const [weeklyPhone, setWeeklyPhone] = useState("");
  const [weeklyAttendanceStatus, setWeeklyAttendanceStatus] = useState<Mark>("present");
  const [includeHomework, setIncludeHomework] = useState(true);
  const [homeworkStatus, setHomeworkStatus] = useState<HomeworkStatus>("submitted");
  const [includeBehavior, setIncludeBehavior] = useState(true);
  const [includeExam, setIncludeExam] = useState(true);
  const [examScore, setExamScore] = useState("18");
  const [examMaxScore, setExamMaxScore] = useState("20");
  const [weeklyPreview, setWeeklyPreview] = useState<TestResponse | null>(null);
  const [weeklyError, setWeeklyError] = useState<string | null>(null);
  const [weeklyNotice, setWeeklyNotice] = useState<string | null>(null);

  // One busy key at a time: "attendance:preview" | "attendance:send" | …
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const inputClassName =
    "w-full rounded-md border border-[var(--border)] bg-background px-2.5 py-1.5 text-sm";

  function invalidateAttendancePreview() {
    setAttendancePreview(null);
    setAttendanceNotice(null);
    setAttendanceError(null);
  }

  function invalidateWeeklyPreview() {
    setWeeklyPreview(null);
    setWeeklyNotice(null);
    setWeeklyError(null);
  }

  async function requestTest(
    kind: "attendance" | "weekly_report",
    action: TestAction,
  ): Promise<TestResponse | null> {
    const payload: Record<string, unknown> =
      kind === "attendance"
        ? {
            kind,
            action,
            phone: attendancePhone,
            mark,
            locale: testLocale,
          }
        : {
            kind,
            action,
            phone: weeklyPhone,
            attendanceStatus: weeklyAttendanceStatus,
            includeHomework,
            homeworkStatus,
            includeBehavior,
            includeExam,
            locale: testLocale,
            ...(includeExam
              ? { examScore: Number(examScore), examMaxScore: Number(examMaxScore) }
              : {}),
          };

    const res = await fetch("/api/messaging/test-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json().catch(() => null)) as
      | (TestResponse & {
          error?: { code?: string; fields?: Record<string, string[]> };
        })
      | null;

    if (!res.ok || !json || json.error) {
      const fields = json?.error?.fields ?? {};
      const message =
        res.status === 403
          ? t("testNoPermission")
          : fields.phone
            ? t("testPhoneInvalid")
            : fields.examScore || fields.examMaxScore
              ? t("testExamInvalid")
              : t("testFailed");
      if (kind === "attendance") setAttendanceError(message);
      else setWeeklyError(message);
      return null;
    }
    return json;
  }

  function weeklyExamIsValid(): boolean {
    if (!includeExam) return true;
    const score = Number(examScore);
    const max = Number(examMaxScore);
    return (
      examScore.trim() !== "" &&
      examMaxScore.trim() !== "" &&
      Number.isFinite(score) &&
      Number.isFinite(max) &&
      score >= 0 &&
      max > 0 &&
      score <= max
    );
  }

  async function runTest(kind: "attendance" | "weekly_report", action: TestAction) {
    const isAttendance = kind === "attendance";
    if (!isAttendance && !weeklyExamIsValid()) {
      setWeeklyError(t("testExamInvalid"));
      return;
    }
    setBusyKey(`${kind}:${action}`);
    if (isAttendance) {
      setAttendanceError(null);
      setAttendanceNotice(null);
    } else {
      setWeeklyError(null);
      setWeeklyNotice(null);
    }
    try {
      const result = await requestTest(kind, action);
      if (!result) return;
      if (isAttendance) setAttendancePreview(result);
      else setWeeklyPreview(result);

      if (action === "send") {
        if (result.outcome === "sent_by_provider") {
          push({
            title: t("testSentByProvider", {
              provider: providerLabel(result.providerName),
            }),
          });
        } else if (result.outcome === "provider_not_configured") {
          const notice = t("testProviderNotConfigured");
          if (isAttendance) setAttendanceNotice(notice);
          else setWeeklyNotice(notice);
        } else if (result.outcome === "provider_failed") {
          const notice = t("testProviderFailed");
          if (isAttendance) setAttendanceNotice(notice);
          else setWeeklyNotice(notice);
        }
      }
    } catch {
      const message = t("testFailed");
      if (isAttendance) setAttendanceError(message);
      else setWeeklyError(message);
    } finally {
      setBusyKey(null);
    }
  }

  function renderPhoneField(
    id: string,
    value: string,
    onChange: (value: string) => void,
  ) {
    return (
      <div className="space-y-1">
        <label htmlFor={id} className="text-xs font-medium">
          {t("testPhoneLabel")}
        </label>
        <input
          id={id}
          type="tel"
          dir="ltr"
          inputMode="tel"
          autoComplete="tel"
          value={value}
          placeholder={t("testPhonePlaceholder")}
          onChange={(e) => onChange(e.target.value)}
          className={inputClassName}
        />
        <p className="text-[11px] text-muted">{t("testPhoneHint")}</p>
      </div>
    );
  }

  function renderPreview(preview: TestResponse) {
    return (
      <div className="space-y-2">
        <p className="text-xs font-medium">{t("testPreviewTitle")}</p>
        <p className={`text-[11px] ${preview.providerConfigured ? "text-muted" : "text-[var(--warning-fg)]"}`}>
          {preview.providerConfigured
            ? t("testProviderReady", { provider: providerLabel(preview.providerName) })
            : t("testProviderFake")}
        </p>
        <pre
          dir="auto"
          className="whitespace-pre-wrap rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-xs leading-relaxed"
        >
          {preview.body}
        </pre>
        <a
          href={preview.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className={buttonClassName("")}
          data-variant="secondary"
          data-size="sm"
        >
          <Icon name="send" size={14} />
          {t("testOpenWhatsAppBtn")}
        </a>
      </div>
    );
  }

  function renderSectionFeedback(error: string | null, notice: string | null) {
    return (
      <>
        {error && (
          <p role="alert" className="text-xs text-[var(--danger-fg)]">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="text-xs text-[var(--warning-fg)]">
            {notice}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex">
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name="send" size={14} />
          {t("testToggle")}
        </Button>
      </div>

      {open && (
        <Card>
          <CardHeader title={t("testTitle")} description={t("testHint")} />
          <CardBody>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {/* Attendance test */}
              <div className="space-y-3 rounded-lg border border-[var(--border)] p-3">
                <p className="text-sm font-medium">{t("testAttendanceTitle")}</p>
                {renderPhoneField("test-attendance-phone", attendancePhone, (value) => {
                  setAttendancePhone(value);
                  invalidateAttendancePreview();
                })}
                <div className="space-y-1">
                  <label htmlFor="test-attendance-mark" className="text-xs font-medium">
                    {t("testMarkLabel")}
                  </label>
                  <select
                    id="test-attendance-mark"
                    value={mark}
                    onChange={(e) => {
                      setMark(e.target.value as Mark);
                      invalidateAttendancePreview();
                    }}
                    className={inputClassName}
                  >
                    {MARKS.map((option) => (
                      <option key={option} value={option}>
                        {t(`att.${option}`)}
                      </option>
                    ))}
                  </select>
                </div>
                {renderSectionFeedback(attendanceError, attendanceNotice)}
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busyKey !== null}
                    onClick={() => void runTest("attendance", "preview")}
                  >
                    {busyKey === "attendance:preview" && <Spinner className="h-3.5 w-3.5" />}
                    {t("testPreviewBtn")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyKey !== null}
                    onClick={() => void runTest("attendance", "send")}
                  >
                    {busyKey === "attendance:send" && <Spinner className="h-3.5 w-3.5" />}
                    {t("testSendBtn")}
                  </Button>
                </div>
                {attendancePreview && renderPreview(attendancePreview)}
              </div>

              {/* Weekly report test */}
              <div className="space-y-3 rounded-lg border border-[var(--border)] p-3">
                <p className="text-sm font-medium">{t("testWeeklyTitle")}</p>
                {renderPhoneField("test-weekly-phone", weeklyPhone, (value) => {
                  setWeeklyPhone(value);
                  invalidateWeeklyPreview();
                })}
                <div className="space-y-1">
                  <label htmlFor="test-weekly-attendance" className="text-xs font-medium">
                    {t("testAttendanceStatusLabel")}
                  </label>
                  <select
                    id="test-weekly-attendance"
                    value={weeklyAttendanceStatus}
                    onChange={(e) => {
                      setWeeklyAttendanceStatus(e.target.value as Mark);
                      invalidateWeeklyPreview();
                    }}
                    className={inputClassName}
                  >
                    {MARKS.map((option) => (
                      <option key={option} value={option}>
                        {t(`att.${option}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={includeHomework}
                    onChange={(e) => {
                      setIncludeHomework(e.target.checked);
                      invalidateWeeklyPreview();
                    }}
                  />
                  <span>{t("testIncludeHomework")}</span>
                </label>
                {includeHomework && (
                  <div className="space-y-1">
                    <label htmlFor="test-weekly-homework" className="text-xs font-medium">
                      {t("testHomeworkStatusLabel")}
                    </label>
                    <select
                      id="test-weekly-homework"
                      value={homeworkStatus}
                      onChange={(e) => {
                        setHomeworkStatus(e.target.value as HomeworkStatus);
                        invalidateWeeklyPreview();
                      }}
                      className={inputClassName}
                    >
                      {HOMEWORK_STATUSES.map((option) => (
                        <option key={option} value={option}>
                          {option === "submitted"
                            ? t("testHwSubmitted")
                            : option === "partial"
                              ? t("testHwPartial")
                              : option === "not_completed"
                                ? t("testHwNotCompleted")
                                : t("testHwMissing")}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={includeBehavior}
                    onChange={(e) => {
                      setIncludeBehavior(e.target.checked);
                      invalidateWeeklyPreview();
                    }}
                  />
                  <span>{t("testIncludeBehavior")}</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={includeExam}
                    onChange={(e) => {
                      setIncludeExam(e.target.checked);
                      invalidateWeeklyPreview();
                    }}
                  />
                  <span>{t("testIncludeExam")}</span>
                </label>
                {includeExam && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="test-weekly-exam-score" className="text-xs font-medium">
                        {t("testExamScoreLabel")}
                      </label>
                      <input
                        id="test-weekly-exam-score"
                        type="number"
                        dir="ltr"
                        min="0"
                        step="any"
                        value={examScore}
                        onChange={(e) => {
                          setExamScore(e.target.value);
                          invalidateWeeklyPreview();
                        }}
                        className={inputClassName}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="test-weekly-exam-max" className="text-xs font-medium">
                        {t("testExamMaxLabel")}
                      </label>
                      <input
                        id="test-weekly-exam-max"
                        type="number"
                        dir="ltr"
                        min="0"
                        step="any"
                        value={examMaxScore}
                        onChange={(e) => {
                          setExamMaxScore(e.target.value);
                          invalidateWeeklyPreview();
                        }}
                        className={inputClassName}
                      />
                    </div>
                  </div>
                )}

                {renderSectionFeedback(weeklyError, weeklyNotice)}
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busyKey !== null}
                    onClick={() => void runTest("weekly_report", "preview")}
                  >
                    {busyKey === "weekly_report:preview" && <Spinner className="h-3.5 w-3.5" />}
                    {t("testPreviewBtn")}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyKey !== null}
                    onClick={() => void runTest("weekly_report", "send")}
                  >
                    {busyKey === "weekly_report:send" && <Spinner className="h-3.5 w-3.5" />}
                    {t("testSendBtn")}
                  </Button>
                </div>
                {weeklyPreview && renderPreview(weeklyPreview)}
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
