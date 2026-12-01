"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/form";
import { useToast } from "@/components/ui/toast";
import { minorUnitsToEgp } from "@/modules/payments/schemas";

type SessionEarnings = {
  id: string;
  groupId: string | null;
  groupName: string;
  gradeLabel: string | null;
  startsAt: string;
  pricePerStudentMinor: number | null;
  collectedRevenueMinor: number;
};

type ReceiptRecord = {
  id: string;
  sessionId: string | null;
  amountMinor: number;
  paidOn: string;
  method: string;
  methodLabel: string | null;
  note: string | null;
};

type Dashboard = {
  groups: Array<{ id: string; name: string }>;
  sessions: SessionEarnings[];
  payments: ReceiptRecord[];
  totals: { collectedMinor: number };
  pagination: { page: number; pageSize: number; paymentCount: number };
};

export function PaymentsClient({ initialData, today }: { initialData: Dashboard; today: string }) {
  const t = useTranslations("Payments");
  const toast = useToast();
  const [data, setData] = useState(initialData);
  const [page, setPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [receiptKey, setReceiptKey] = useState(() => crypto.randomUUID());
  const [selectedSession, setSelectedSession] = useState("");

  async function reload(nextPage = 1, sessionId = selectedSession) {
    const params = new URLSearchParams({ page: String(nextPage), pageSize: "25" });
    if (sessionId) params.set("sessionId", sessionId);
    const response = await fetch(`/api/payments?${params}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Unable to refresh the receipt ledger");
    const result = (await response.json()) as Dashboard & {
      payments: Array<ReceiptRecord & { paidOn: string }>;
    };
    setData({
      ...result,
      payments: result.payments.map((row) => ({ ...row, paidOn: row.paidOn.slice(0, 10) })),
    });
    setPage(nextPage);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setBusy(true);
    setError(false);
    try {
      const form = new FormData(formElement);
      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          sessionId: String(form.get("sessionId")),
          amount: String(form.get("amount")),
          method: String(form.get("method")),
          methodLabel: String(form.get("methodLabel") ?? "").trim() || undefined,
          paidOn: String(form.get("paidOn")),
          note: String(form.get("note") ?? "").trim() || undefined,
          idempotencyKey: receiptKey,
        }),
      });
      if (!response.ok) throw new Error("Receipt operation failed");
      setReceiptKey(crypto.randomUUID());
      formElement.reset();
      await reload(1, selectedSession);
      toast({ title: t("recordButton"), tone: "success" });
    } catch {
      setError(true);
      toast({ title: t("requestError"), tone: "danger" });
    } finally {
      setBusy(false);
    }
  }

  const pageCount = Math.max(1, Math.ceil(data.pagination.paymentCount / data.pagination.pageSize));
  const sessionLabel = (session: SessionEarnings) =>
    session.groupName || session.gradeLabel || t("independentSession");
  const sessionOptions = data.sessions.map((session) => ({
    id: session.id,
    label: `${sessionLabel(session)} · ${new Date(session.startsAt).toLocaleDateString()}`,
  }));

  return (
    <div className="space-y-6">
      {error ? <p role="alert" className="text-sm text-destructive">{t("requestError")}</p> : null}

      <div className="rounded-lg border border-border bg-card p-4">
        <p className="text-xs uppercase text-muted-foreground">{t("collected")}</p>
        <p className="mt-1 text-2xl font-semibold">{minorUnitsToEgp(data.totals.collectedMinor)} EGP</p>
      </div>

      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-semibold">{t("sessionEarningsTitle")}</h2>
            <label className="grid gap-1 text-sm">
              <span>{t("filterSession")}</span>
              <Select
                value={selectedSession}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setSelectedSession(value);
                  void reload(1, value).catch(() => setError(true));
                }}
              >
                <option value="">{t("allSessions")}</option>
                {sessionOptions.map((session) => (
                  <option key={session.id} value={session.id}>{session.label}</option>
                ))}
              </Select>
            </label>
          </div>
          {data.sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("emptyHistory")}</p>
          ) : (
            <>
              <div className="overflow-x-auto app-desktop-table">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr>
                      <th className="p-2 text-start">{t("session")}</th>
                      <th className="p-2 text-start">{t("price")}</th>
                      <th className="p-2 text-start">{t("received")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.sessions.map((session) => (
                      <tr key={session.id} className="border-t border-border">
                        <td className="p-2">{sessionLabel(session)} · {new Date(session.startsAt).toLocaleDateString()}</td>
                        <td className="p-2">{session.pricePerStudentMinor != null ? `${minorUnitsToEgp(session.pricePerStudentMinor)} EGP` : "—"}</td>
                        <td className="p-2">{minorUnitsToEgp(session.collectedRevenueMinor)} EGP</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="app-mobile-list">
                {data.sessions.map((session) => (
                  <article key={session.id} className="app-mobile-card">
                    <div className="app-mobile-card-head">
                      <span className="app-list-row-title">{sessionLabel(session)}</span>
                      <span className="app-list-row-meta">{new Date(session.startsAt).toLocaleDateString()}</span>
                    </div>
                    <div className="app-mobile-card-meta">
                      <div className="app-mobile-card-meta-item">
                        <span className="app-mobile-card-meta-label">{t("price")}</span>
                        <span>{session.pricePerStudentMinor != null ? `${minorUnitsToEgp(session.pricePerStudentMinor)} EGP` : "—"}</span>
                      </div>
                      <div className="app-mobile-card-meta-item">
                        <span className="app-mobile-card-meta-label">{t("received")}</span>
                        <span>{minorUnitsToEgp(session.collectedRevenueMinor)} EGP</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <form className="grid gap-3" onSubmit={(event) => void submit(event)}>
            <h2 className="text-lg font-semibold">{t("recordTitle")}</h2>
            <label className="grid gap-1 text-sm">
              <span>{t("session")}</span>
              <Select name="sessionId" required defaultValue="">
                <option value="" disabled>{t("chooseSession")}</option>
                {sessionOptions.map((session) => (
                  <option key={session.id} value={session.id}>{session.label}</option>
                ))}
              </Select>
            </label>
            <ReceiptField label={t("amount")} name="amount" inputMode="decimal" required />
            <label className="grid gap-1 text-sm">
              <span>{t("method")}</span>
              <Select name="method" defaultValue="cash">
                <option value="cash">{t("cash")}</option>
                <option value="transfer">{t("transfer")}</option>
                <option value="other">{t("other")}</option>
              </Select>
            </label>
            <ReceiptField label={t("methodLabel")} name="methodLabel" />
            <ReceiptField label={t("paidOn")} name="paidOn" type="date" defaultValue={today} required />
            <ReceiptField label={t("note")} name="note" type="text" />
            <Button type="submit" disabled={busy || data.sessions.length === 0}>
              {busy ? t("saving") : t("recordButton")}
            </Button>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="space-y-3">
          <h2 className="text-lg font-semibold">{t("historyTitle")}</h2>
          {data.payments.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("emptyHistory")}</p>
          ) : (
            <>
              <div className="overflow-x-auto app-desktop-table">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr>
                      <th className="p-2 text-start">{t("session")}</th>
                      <th className="p-2 text-start">{t("amount")}</th>
                      <th className="p-2 text-start">{t("method")}</th>
                      <th className="p-2 text-start">{t("paidOn")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.payments.map((payment) => {
                      const session = data.sessions.find((candidate) => candidate.id === payment.sessionId);
                      return (
                        <tr key={payment.id} className="border-t border-border">
                          <td className="p-2">{session ? `${sessionLabel(session)} · ${new Date(session.startsAt).toLocaleDateString()}` : t("unspecified")}</td>
                          <td className="p-2">{minorUnitsToEgp(payment.amountMinor)} EGP</td>
                          <td className="p-2">{payment.method === "other" ? payment.methodLabel ?? t("other") : payment.method}</td>
                          <td className="p-2">{payment.paidOn}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="app-mobile-list">
                {data.payments.map((payment) => {
                  const session = data.sessions.find((candidate) => candidate.id === payment.sessionId);
                  return (
                    <article key={payment.id} className="app-mobile-card">
                      <div className="app-mobile-card-head">
                        <span className="app-list-row-title">
                          {session ? `${sessionLabel(session)} · ${new Date(session.startsAt).toLocaleDateString()}` : t("unspecified")}
                        </span>
                        <span className="app-list-row-title">{minorUnitsToEgp(payment.amountMinor)} EGP</span>
                      </div>
                      <div className="app-mobile-card-meta">
                        <div className="app-mobile-card-meta-item">
                          <span className="app-mobile-card-meta-label">{t("method")}</span>
                          <span>{payment.method === "other" ? payment.methodLabel ?? t("other") : payment.method}</span>
                        </div>
                        <div className="app-mobile-card-meta-item">
                          <span className="app-mobile-card-meta-label">{t("paidOn")}</span>
                          <span>{payment.paidOn}</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
          <nav aria-label={t("historyPagination")} className="flex items-center justify-between gap-3 border-t border-border pt-2">
            <Button variant="secondary" size="sm" onClick={() => void reload(page - 1).catch(() => setError(true))} disabled={page <= 1 || busy}>
              {t("previous")}
            </Button>
            <span className="text-xs text-muted-foreground">{t("pageOf", { page, pageCount })}</span>
            <Button variant="secondary" size="sm" onClick={() => void reload(page + 1).catch(() => setError(true))} disabled={page >= pageCount || busy}>
              {t("next")}
            </Button>
          </nav>
        </CardBody>
      </Card>
    </div>
  );
}

function ReceiptField({
  label,
  name,
  type = "text",
  defaultValue,
  placeholder,
  inputMode,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  inputMode?: "text" | "decimal" | "numeric";
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <Input name={name} type={type} defaultValue={defaultValue} placeholder={placeholder} inputMode={inputMode} required={required} />
    </label>
  );
}
