import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card, CardBody } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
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

const REFERENCE: Array<{
  key: "students" | "groups" | "lessons" | "attendance" | "homework" | "grades" | "help";
  icon: IconName;
}> = [
  { key: "students", icon: "users" },
  { key: "groups", icon: "layers" },
  { key: "lessons", icon: "calendar" },
  { key: "attendance", icon: "check" },
  { key: "homework", icon: "book" },
  { key: "grades", icon: "edit" },
  { key: "help", icon: "info" },
];

export default async function HelpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Help");
  const steps = t.raw("steps") as string[];

  return (
    <div className="app-page space-y-6">
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} description={t("subtitle")} />

      <Card>
        <CardBody className="space-y-3">
          <h2 className="text-base font-semibold text-[var(--color-text)]">{t("overviewTitle")}</h2>
          <p className="text-sm leading-7 text-[var(--color-text-muted)]">{t("overviewBody")}</p>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[var(--color-text)]">{t("quickStartTitle")}</h2>
            <p className="text-sm text-[var(--color-text-muted)]">{t("quickStartIntro")}</p>
          </div>
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 text-sm text-[var(--color-text-muted)]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-subtle)] text-xs font-semibold text-[var(--color-primary)]">
                  {index + 1}
                </span>
                <span className="pt-0.5 leading-6">{step}</span>
              </li>
            ))}
          </ol>
        </CardBody>
      </Card>

      <section className="space-y-4">
        <h2 className="text-base font-semibold text-[var(--color-text)]">{t("referenceTitle")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {REFERENCE.map((item) => (
            <Card key={item.key} className="h-full">
              <CardBody className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
                  <Icon name={item.icon} size={20} aria-hidden />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[var(--color-text)]">
                    {t(`cards.${item.key}.title`)}
                  </h3>
                  <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                    {t(`cards.${item.key}.body`)}
                  </p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardBody className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--color-text)]">{t("tipTitle")}</h2>
          <p className="text-sm leading-7 text-[var(--color-text-muted)]">{t("tipBody")}</p>
        </CardBody>
      </Card>
    </div>
  );
}
