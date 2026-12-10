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

const CARDS: Array<{
  key: "what" | "students" | "groups" | "lessons" | "attendance" | "homework" | "grades" | "help";
  icon: IconName;
}> = [
  { key: "what", icon: "sparkles" },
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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CARDS.map((card) => (
          <Card key={card.key} className="h-full">
            <CardBody className="space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
                <Icon name={card.icon} size={20} aria-hidden />
              </div>
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-[var(--color-text)]">
                  {t(`cards.${card.key}.title`)}
                </h2>
                <p className="text-sm leading-6 text-[var(--color-text-muted)]">
                  {t(`cards.${card.key}.body`)}
                </p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardBody className="space-y-4">
            <div className="flex items-center gap-2">
              <Icon name="checkCircle" className="text-[var(--color-primary)]" aria-hidden />
              <h2 className="text-base font-semibold text-[var(--color-text)]">{t("stepsTitle")}</h2>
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

        <Card>
          <CardBody className="space-y-3">
            <div className="flex items-center gap-2">
              <Icon name="sparkles" className="text-[var(--color-primary)]" aria-hidden />
              <h2 className="text-base font-semibold text-[var(--color-text)]">{t("tipTitle")}</h2>
            </div>
            <p className="text-sm leading-7 text-[var(--color-text-muted)]">{t("tipBody")}</p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
