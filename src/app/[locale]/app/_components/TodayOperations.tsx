import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import type { DashboardData, TodaySessionItem } from "@/modules/dashboard/schemas";

type TodayOperationsProps = {
  data: DashboardData["todayOperations"];
  locale: string;
};

export function TodayOperations({ data, locale }: TodayOperationsProps) {
  const t = useTranslations("Dashboard");

  const sessions = data.sessions;
  const timeFormat = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const statusToneMap: Record<TodaySessionItem["status"], "outline" | "primary" | "success" | "danger"> = {
    scheduled: "outline",
    started: "primary",
    completed: "success",
    cancelled: "danger",
  };

  return (
    <Card labelledBy="today-operations-title" className="app-page-section">
      <CardHeader
        title={
          <div className="app-card-title-row">
            <Icon name="calendar" size={20} />
            <span>{t("todayTitle")}</span>
            <Badge tone="primary">
              {t("todaySessionCount", { count: data.totalSessionsCount })}
            </Badge>
          </div>
        }
        titleId="today-operations-title"
        description={
          data.sessionsAwaitingAttendanceCount > 0
            ? t("todayAwaitingAttendanceNotice", { count: data.sessionsAwaitingAttendanceCount })
            : t("todaySubtitle")
        }
        actions={
          <div className="app-inline-actions">
            <Link
              href="/app/sessions?view=calendar"
              className="ui-button"
              data-variant="secondary"
              data-size="sm"
            >
              <Icon name="calendar" size={14} />
              <span>{t("viewFullCalendar")}</span>
            </Link>
          </div>
        }
      />
      <CardBody>
        {sessions.length === 0 ? (
          <div className="app-empty-panel">
            <div className="app-empty-icon">
              <Icon name="calendar" size={24} />
            </div>
            <div>
              <p className="app-empty-title">{t("todayEmptyTitle")}</p>
              <p className="app-empty-subtitle">{t("todayEmptySubtitle")}</p>
            </div>
            <Link
              href="/app/sessions?view=calendar"
              className="ui-button"
              data-variant="primary"
              data-size="sm"
            >
              <Icon name="plus" size={14} />
              <span>{t("scheduleSessionAction")}</span>
            </Link>
          </div>
        ) : (
          <div className="app-list-stack">
            {sessions.map((session) => {
              const startsAtDate = new Date(session.startsAt);
              const formattedTime = timeFormat.format(startsAtDate);

              return (
                <div key={session.id} className="app-list-row">
                  <div className="app-list-row-main">
                    <span
                      className="app-dot-indicator"
                      style={{ backgroundColor: session.groupColor || "var(--primary)" }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="app-card-title-row">
                        <span className="app-list-row-title">
                          {session.groupName || session.gradeLabel || t("independentSession")}
                        </span>
                        <Badge tone={statusToneMap[session.status]}>
                          {t(`sessionStatus_${session.status}`)}
                        </Badge>
                      </div>
                      <div className="app-list-row-meta">
                        <span>{formattedTime}</span>
                        {session.enrolledStudentsCount != null && session.enrolledStudentsCount > 0 ? (
                          <>
                            <span>•</span>
                            <span>{t("sessionEnrolledStudents", { count: session.enrolledStudentsCount })}</span>
                          </>
                        ) : null}
                        {session.room ? (
                          <>
                            <span>•</span>
                            <span>{session.room}</span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="app-inline-actions">
                    {session.hasAttendance ? (
                      <Badge tone="success" icon="checkCircle">
                        {t("attendanceDone")}
                      </Badge>
                    ) : session.status !== "cancelled" ? (
                      <Badge tone="warn" icon="clock">
                        {t("attendancePending")}
                      </Badge>
                    ) : null}

                    {session.meetingUrl ? (
                      <a
                        href={session.meetingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ui-button"
                        data-variant="outline"
                        data-size="sm"
                      >
                        <Icon name="externalLink" size={14} />
                        <span>{t("joinMeetingAction")}</span>
                      </a>
                    ) : null}

                    <Link
                      href={`/app/sessions/${session.id}`}
                      className="ui-button"
                      data-variant={session.hasAttendance ? "secondary" : "primary"}
                      data-size="sm"
                    >
                      <Icon name="check" size={14} />
                      <span>{session.hasAttendance ? t("viewAttendanceAction") : t("takeAttendanceAction")}</span>
                    </Link>

                    <Link
                      href="/app/sessions"
                      className="ui-button"
                      data-variant="ghost"
                      data-size="sm"
                    >
                      <span>{t("sessionDetailsAction")}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
