import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import type { PendingWorkSummary } from "@/modules/dashboard/schemas";

type PendingWorkProps = {
  data: PendingWorkSummary;
};

export function PendingWork({ data }: PendingWorkProps) {
  const t = useTranslations("Dashboard");

  const cards = [
    {
      id: "homework",
      title: t("pendingHwTitle"),
      icon: "book" as const,
      count: data.homework.awaitingReviewCount + data.homework.pendingSubmissionsCount,
      primaryHint: t("pendingHwAwaitingReview", { count: data.homework.awaitingReviewCount }),
      secondaryHint: t("pendingHwNotSubmitted", { count: data.homework.pendingSubmissionsCount }),
      link: "/app/homework",
      linkText: t("pendingOpenHw"),
      tone: (data.homework.awaitingReviewCount > 0 ? "warn" : "neutral") as "warn" | "neutral",
    },
    {
      id: "exams",
      title: t("pendingExamsTitle"),
      icon: "bar" as const,
      count: data.exams.awaitingGradingCount + data.exams.upcomingCount,
      primaryHint: t("pendingExamsAwaitingGrading", { count: data.exams.awaitingGradingCount }),
      secondaryHint: t("pendingExamsUpcoming", { count: data.exams.upcomingCount }),
      link: "/app/assessments",
      linkText: t("pendingOpenExams"),
      tone: (data.exams.awaitingGradingCount > 0 ? "danger" : "neutral") as "danger" | "neutral",
    },
    {
      id: "essays",
      title: t("pendingEssaysTitle"),
      icon: "edit" as const,
      count: data.essays.awaitingGradingCount,
      primaryHint: t("pendingEssaysAwaitingManual", { count: data.essays.awaitingGradingCount }),
      secondaryHint: t("pendingEssaysInExams"),
      link: "/app/assessments",
      linkText: t("pendingOpenEssays"),
      tone: (data.essays.awaitingGradingCount > 0 ? "warn" : "neutral") as "warn" | "neutral",
    },
    {
      id: "forms",
      title: t("pendingFormsTitle"),
      icon: "clipboard" as const,
      count: data.forms.activeFormsCount,
      primaryHint: t("pendingFormsActiveCount", { count: data.forms.activeFormsCount }),
      secondaryHint: t("pendingFormsSubmissionsCount", { count: data.forms.recentSubmissionsCount }),
      link: "/forms",
      linkText: t("pendingOpenForms"),
      tone: "neutral" as const,
    },
  ];

  return (
    <Card labelledBy="pending-work-title" className="app-page-section">
      <CardHeader
        title={
          <div className="app-card-title-row">
            <Icon name="clock" size={20} />
            <span>{t("pendingTitle")}</span>
          </div>
        }
        titleId="pending-work-title"
        description={t("pendingSubtitle")}
      />
      <CardBody>
        <div className="app-pending-grid">
          {cards.map((item) => (
            <div key={item.id} className="app-pending-card">
              <div>
                <div className="app-mobile-card-head">
                  <span className="app-card-title-row app-list-row-title">
                    <Icon name={item.icon} size={16} />
                    <span>{item.title}</span>
                  </span>
                  <Badge tone={item.tone}>{item.count}</Badge>
                </div>
                <div className="app-list-row-meta">
                  <span>{item.primaryHint}</span>
                  <span>•</span>
                  <span>{item.secondaryHint}</span>
                </div>
              </div>

              <div className="app-pending-card-foot">
                <Link
                  href={item.link}
                  className="ui-button"
                  data-variant="ghost"
                  data-size="sm"
                >
                  <span>{item.linkText}</span>
                  <Icon name="arrowRight" size={14} directional />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
