"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";
import { Avatar } from "@/components/ui/avatar";
import type { AttentionStudent, DashboardAlert } from "@/modules/dashboard/schemas";

type AttentionCenterProps = {
  students: AttentionStudent[];
  alerts: DashboardAlert[];
};

export function AttentionCenter({ students, alerts }: AttentionCenterProps) {
  const t = useTranslations("Dashboard");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: t("attentionCategoryAll") },
    { key: "absences", label: t("attentionCategoryAbsences") },
    { key: "grades", label: t("attentionCategoryGrades") },
    { key: "homework", label: t("attentionCategoryHomework") },
  ];

  const filteredStudents =
    filterCategory === "all"
      ? students
      : students.filter((s) => s.category === filterCategory);

  const categoryIconMap: Record<AttentionStudent["category"], IconName> = {
    absences: "clock",
    grades: "bar",
    homework: "book",
  };

  return (
    <Card labelledBy="attention-center-title" className="app-page-section">
      <CardHeader
        title={
          <div className="app-card-title-row">
            <Icon name="alert" size={20} />
            <span>{t("attentionTitle")}</span>
            {students.length > 0 ? (
              <Badge tone="danger">
                {t("attentionStudentCount", { count: students.length })}
              </Badge>
            ) : null}
          </div>
        }
        titleId="attention-center-title"
        description={t("attentionSubtitle")}
        actions={
          <div className="app-inline-actions">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setFilterCategory(cat.key)}
                className="ui-button"
                data-variant={filterCategory === cat.key ? "secondary" : "ghost"}
                data-size="sm"
              >
                {cat.label}
              </button>
            ))}
          </div>
        }
      />
      <CardBody>
        {alerts.length > 0 && (
          <div className="app-alert-grid">
            {alerts.map((alert) => (
              <div key={alert.id} className="app-alert-card" data-tone={alert.tone}>
                <div className="app-list-row-main">
                  <span className="app-alert-card-icon">
                    <Icon name={alert.tone === "danger" ? "alert" : "info"} size={18} />
                  </span>
                  <div>
                    <span className="app-list-row-title">{alert.title}</span>
                    <p className="app-list-row-meta">{alert.message}</p>
                  </div>
                </div>
                {alert.link ? (
                  <Link
                    href={alert.link}
                    className="ui-button"
                    data-variant="ghost"
                    data-size="sm"
                  >
                    <span>{t("viewAction")}</span>
                  </Link>
                ) : null}
              </div>
            ))}
          </div>
        )}

        {filteredStudents.length === 0 ? (
          <div className="app-empty-panel">
            <span className="app-empty-icon" data-tone="success">
              <Icon name="checkCircle" size={24} />
            </span>
            <p className="app-empty-title">{t("attentionEmptyMessage")}</p>
          </div>
        ) : (
          <div className="app-list-stack">
            {filteredStudents.map((item) => (
              <div key={`${item.studentId}-${item.category}`} className="app-list-row">
                <div className="app-list-row-main">
                  <Avatar name={item.studentName} size="sm" />
                  <div>
                    <div className="app-card-title-row">
                      <span className="app-list-row-title">{item.studentName}</span>
                      <Badge tone={item.severity === "danger" ? "danger" : "warn"}>
                        {item.supportingInfo}
                      </Badge>
                    </div>
                    <div className="app-list-row-meta">
                      <span>{item.groupName}</span>
                    </div>
                  </div>
                </div>

                <div className="app-inline-actions">
                  <Badge tone="neutral" icon={categoryIconMap[item.category]}>
                    {t(`attentionCategory_${item.category}`)}
                  </Badge>

                  <Link
                    href={`/app/students/${item.studentId}`}
                    className="ui-button"
                    data-variant="secondary"
                    data-size="sm"
                  >
                    <Icon name="user" size={14} />
                    <span>{t("viewStudentProfile")}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
