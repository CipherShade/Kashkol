import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/feedback";
import { PageHeader } from "@/components/ui/page-header";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Help" });
  return { title: t("title") };
}

export default async function HelpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Help");

  return (
    <div className="app-page space-y-6">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} />

      <Card>
        <CardBody>
          <EmptyState
            icon="info"
            title={t("underDevelopmentTitle")}
            description={t("underDevelopmentBody")}
          />
        </CardBody>
      </Card>
    </div>
  );
}
