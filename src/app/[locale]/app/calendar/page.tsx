import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { requireStaffSession } from "@/modules/identity/session";
import { isAllowed } from "@/modules/tenancy/types";

import { CalendarView } from "@/components/calendar/calendar-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Sessions" });
  return { title: t("calendarTitle") };
}

export default async function CalendarPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await setRequestLocale(locale);
  const { scope } = await requireStaffSession();

  if (!isAllowed(scope, "sessions", "read")) {
    const t = await getTranslations("Sessions");
    return (
      <main className="p-4 md:p-6" dir={locale === "ar" ? "rtl" : "ltr"}>
        <PageHeader title={t("calendarTitle")} description={t("calendarDescription")} />
        <p className="text-muted text-sm mt-6">{t("noAccess")}</p>
      </main>
    );
  }

  const t = await getTranslations("Sessions");
  const navT = await getTranslations("Nav.items");
  return (
    <div className="app-page space-y-4">
      <PageHeader
        title={t("calendarTitle")}
        description={t("calendarDescription")}
        actions={
          <nav className="app-route-tabs" aria-label={t("pageTitle")}>
            <Link href="/app/sessions" className="app-route-tab" data-active={false}>
              <Icon name="table" size={14} />
              <span>{navT("sessions")}</span>
            </Link>
            <Link href="/app/sessions?view=calendar" className="app-route-tab" data-active={true}>
              <Icon name="calendar" size={14} />
              <span>{navT("calendar")}</span>
            </Link>
          </nav>
        }
      />
      <CalendarView />
    </div>
  );
}
