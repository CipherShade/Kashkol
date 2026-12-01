import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/icon";
import type { TodaySessionItem } from "@/modules/dashboard/schemas";

type NextSessionSpotlightProps = {
  sessions: TodaySessionItem[];
  locale: string;
};

export function NextSessionSpotlight({ sessions, locale }: NextSessionSpotlightProps) {
  const t = useTranslations("Dashboard");

  // Prioritize an in-progress session, then the earliest scheduled session, then any session awaiting attendance.
  const nextSession =
    sessions.find((s) => s.status === "started") ??
    sessions.find((s) => s.status === "scheduled") ??
    sessions.find((s) => s.status !== "cancelled" && !s.hasAttendance);

  if (!nextSession) {
    return null;
  }

  const timeFormat = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const formattedTime = timeFormat.format(new Date(nextSession.startsAt));
  const title = nextSession.groupName || nextSession.gradeLabel || t("independentSession");
  const isInProgress = nextSession.status === "started";

  return (
    <section className="app-next-session" aria-label={t("nextSessionEyebrow")}>
      <div className="app-next-session-copy">
        <span className="app-next-session-eyebrow">
          {isInProgress ? t("activeSessionEyebrow") : t("nextSessionEyebrow")}
        </span>
        <h2 className="app-next-session-title">{title}</h2>
        <div className="app-next-session-meta">
          <span>{formattedTime}</span>
          {nextSession.enrolledStudentsCount != null && nextSession.enrolledStudentsCount > 0 ? (
            <>
              <span>•</span>
              <span>{t("sessionEnrolledStudents", { count: nextSession.enrolledStudentsCount })}</span>
            </>
          ) : null}
          {nextSession.room ? (
            <>
              <span>•</span>
              <span>{nextSession.room}</span>
            </>
          ) : null}
        </div>
      </div>

      <div className="app-next-session-actions">
        <Link
          href={`/app/sessions/${nextSession.id}`}
          className="ui-button"
          data-variant="secondary"
        >
          <Icon name="check" size={16} />
          <span>
            {nextSession.hasAttendance ? t("viewAttendanceAction") : t("takeAttendanceAction")}
          </span>
        </Link>
        {nextSession.meetingUrl ? (
          <a
            href={nextSession.meetingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-button"
            data-variant="ghost"
          >
            <Icon name="externalLink" size={15} />
            <span>{t("joinMeetingAction")}</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
