"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Tabs, TabPanel } from "@/components/ui/tabs";

type DashboardTabsProps = {
  todayContent: ReactNode;
  analyticsContent: ReactNode;
};

export function DashboardTabs({ todayContent, analyticsContent }: DashboardTabsProps) {
  const t = useTranslations("Dashboard");

  return (
    <Tabs
      label={t("dashboardTabsAria")}
      defaultValue="today"
      items={[
        { value: "today", label: t("tabToday") },
        { value: "analytics", label: t("tabAnalytics") },
      ]}
    >
      <TabPanel value="today">{todayContent}</TabPanel>
      <TabPanel value="analytics">{analyticsContent}</TabPanel>
    </Tabs>
  );
}
