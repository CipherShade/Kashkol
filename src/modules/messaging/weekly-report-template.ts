export type WeeklyReportAttendanceStatus = "present" | "late" | "absent" | "excused";

export type WeeklyReportHomeworkStatus =
  | "completed"
  | "submitted"
  | "reviewed"
  | "partial"
  | "not_completed"
  | "not_submitted"
  | "missing";

export interface WeeklyReportExamItem {
  label: string;
  score: number;
  maxScore: number;
}

export interface WeeklyParentReportTemplateInput {
  studentName: string;
  weekLabel: string;
  dateFormatted: string;
  attendanceStatus: WeeklyReportAttendanceStatus | null;
  homeworkStatus?: WeeklyReportHomeworkStatus | null;
  behaviorSummary?: string | null;
  examTotalScore?: number | null;
  examTotalMaxScore?: number | null;
  examMissing?: boolean;
  examDetails?: readonly WeeklyReportExamItem[];
  teacherNotes?: string | null;
  teacherName: string;
}

function formatAttendanceLine(status: WeeklyReportAttendanceStatus | null): string {
  switch (status) {
    case "present":
      return "✅ الحضور: حاضر";
    case "late":
      return "⏰ الحضور: متأخر";
    case "absent":
      return "❌ الحضور: غائب";
    case "excused":
      return "📋 الحضور: غياب بعذر";
    case null:
      return "✅ الحضور: لا يوجد";
  }
}

function formatHomeworkLine(status: WeeklyReportHomeworkStatus | null | undefined): string | null {
  if (!status) return null;
  switch (status) {
    case "completed":
    case "submitted":
    case "reviewed":
      return "📝 الواجب: تم التسليم";
    case "partial":
      return "📝 الواجب: غير مكتمل";
    case "not_completed":
    case "not_submitted":
      return "📝 الواجب: لم يتم التسليم";
    case "missing":
      return "📝 الواجب: لا يوجد";
  }
}

function formatScoreNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

/**
 * Render the Arabic weekly parent report WhatsApp message.
 *
 * Behavior & participation is optional: when the teacher did not write a
 * behavior summary for a student the line is omitted entirely. When a report
 * is force-sent before other required sections are completed, those sections
 * render as `لا يوجد`.
 */
export function formatWeeklyParentReport(input: WeeklyParentReportTemplateInput): string {
  const blocks: string[] = [
    `📊 *تقرير المتابعة الأسبوعي لبطلنا: ${input.studentName}*`,
    `📅 *الأسبوع:* ${input.weekLabel} | *التاريخ:* ${input.dateFormatted}`,
    formatAttendanceLine(input.attendanceStatus),
  ];

  const homeworkLine = formatHomeworkLine(input.homeworkStatus);
  if (homeworkLine) {
    blocks.push(homeworkLine);
  }

  if (input.behaviorSummary && input.behaviorSummary.trim().length > 0) {
    blocks.push(`💡 السلوك والمشاركة: ${input.behaviorSummary.trim()}`);
  }

  if (
    input.examTotalScore !== null &&
    input.examTotalScore !== undefined &&
    input.examTotalMaxScore !== null &&
    input.examTotalMaxScore !== undefined
  ) {
    blocks.push(
      `🎯 نتيجة الاختبار: ${formatScoreNumber(input.examTotalScore)} / ${formatScoreNumber(input.examTotalMaxScore)}`,
    );
  } else if (input.examMissing) {
    blocks.push("🎯 نتيجة الاختبار: لا يوجد");
  }

  if (input.examDetails && input.examDetails.length > 0) {
    const detailLines = input.examDetails.map(
      (item) => `- ${item.label}: ${formatScoreNumber(item.score)}/${formatScoreNumber(item.maxScore)}`,
    );
    blocks.push(`📊 تفاصيل الاختبار:\n${detailLines.join("\n")}`);
  }

  if (input.teacherNotes && input.teacherNotes.trim().length > 0) {
    blocks.push(`📌 ملاحظات المدرس: ${input.teacherNotes.trim()}`);
  }

  blocks.push(`مع تحياتي،\nأ/ ${input.teacherName}`);

  return blocks.join("\n\n");
}
