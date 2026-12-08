import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Card, CardBody } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { WhatsappReportsClient } from "@/components/reports/whatsapp-reports-client";
import { requireStaffSession } from "@/modules/identity/session";
import { isAllowed } from "@/modules/tenancy/types";

export const dynamic = "force-dynamic";

export default async function WhatsappReportsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { scope } = await requireStaffSession();
  const t = await getTranslations("Reports");
  const navT = await getTranslations("Nav.items");
  const wt = await getTranslations("WhatsappReportsPage");
  const canViewPerformance = isAllowed(scope, "grades", "read");
  const canViewMessages = isAllowed(scope, "messages", "read");

  if (!canViewMessages) {
    return (
      <div className="app-page">
        <PageHeader title={wt("pageTitle")} />
        <Card>
          <CardBody>{t("noPermission")}</CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="app-page space-y-6">
      <PageHeader
        title={wt("pageTitle")}
        description={wt("pageSubtitle")}
        actions={
          <nav className="app-route-tabs" aria-label={t("title")}>
            <Link href="/app/reports" className="app-route-tab" data-active={false}>
              <Icon name="bar" size={14} />
              <span>{navT("reports")}</span>
            </Link>
            <Link href="/app/reports/whatsapp" className="app-route-tab" data-active={true}>
              <Icon name="send" size={14} />
              <span>{wt("tabLabel")}</span>
            </Link>
            {canViewPerformance && (
              <Link href="/app/performance" className="app-route-tab" data-active={false}>
                <Icon name="activity" size={14} />
                <span>{navT("performance")}</span>
              </Link>
            )}
          </nav>
        }
      />
      <WhatsappReportsClient />
    </div>
  );
}
