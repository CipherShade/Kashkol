import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/icon";
import { requireStaffSession } from "@/modules/identity/session";
import { getDashboardData } from "@/modules/dashboard/service";
import { dashboardFilterSchema } from "@/modules/dashboard/schemas";
import { DashboardHeader } from "./_components/DashboardHeader";
import { DashboardTabs } from "./_components/DashboardTabs";
import { NextSessionSpotlight } from "./_components/NextSessionSpotlight";
import { GlobalOverview } from "./_components/GlobalOverview";
import { TodayOperations } from "./_components/TodayOperations";
import { AttentionCenter } from "./_components/AttentionCenter";
import { FinancialOverview } from "./_components/FinancialOverview";
import { AcademicOverview } from "./_components/AcademicOverview";
import { PendingWork } from "./_components/PendingWork";
import { TeamActivity } from "./_components/TeamActivity";
import { RecentActivity } from "./_components/RecentActivity";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  return { title: t("title") };
}

export default async function DashboardPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ period?: string }>;
}) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const { user, scope } = await requireStaffSession();
  const t = await getTranslations("Dashboard");

  const filter = dashboardFilterSchema.parse({
    period: resolvedSearchParams.period || "this_month",
  });

  const data = await getDashboardData(scope, filter);

  return (
    <div className="app-page">
      {/* Greeting and period switcher */}
      <DashboardHeader
        userName={user.name}
        workspace={data.workspace}
        activePeriod={filter.period}
        canSeeSettings={data.permissions.canSeeTeam}
        currentDate={data.todayOperations.currentDateFormatted}
        sessionCount={data.todayOperations.totalSessionsCount}
        attentionCount={data.attentionCenter.students.length}
        locale={locale}
      />

      <DashboardTabs
        todayContent={
          <div className="app-page">
            <NextSessionSpotlight
              sessions={data.todayOperations.sessions}
              locale={locale}
            />

            <div className="app-dashboard-grid">
              <div className="app-dashboard-main">
                <TodayOperations data={data.todayOperations} locale={locale} />

                <AttentionCenter
                  students={data.attentionCenter.students}
                  alerts={data.attentionCenter.alerts}
                />
              </div>

              <div className="app-dashboard-side">
                <PendingWork data={data.pendingWork} />
              </div>
            </div>
          </div>
        }
        analyticsContent={
          <div className="app-page">
            <GlobalOverview
              data={data.globalOverview}
              canSeeFinancials={data.permissions.canSeeFinancials}
            />

            <div className="app-dashboard-grid">
              <div className="app-dashboard-main">
                <AcademicOverview data={data.academicOverview} />

                {data.permissions.canSeeTeam ? (
                  <TeamActivity data={data.teamActivity} locale={locale} />
                ) : null}
              </div>

              <div className="app-dashboard-side">
                {data.permissions.canSeeFinancials ? (
                  <FinancialOverview
                    data={data.financialOverview}
                    currency={data.workspace.currency}
                  />
                ) : null}

                <RecentActivity events={data.recentActivity} locale={locale} />
              </div>
            </div>

            <div className="app-inline-actions">
              <Link href="/app/reports" className="ui-button" data-variant="secondary" data-size="sm">
                <Icon name="bar" size={15} />
                <span>{t("openFullReports")}</span>
              </Link>
            </div>
          </div>
        }
      />

      {/* Trust & Audit Note */}
      <p className="app-inline-note">
        <Icon name="shield" size={15} />
        <span>{t("auditNote")}</span>
      </p>
    </div>
  );
}
