export type WeeklyReportAttendanceStatus = "present" | "late" | "absent" | "excused";

export type WeeklyReportHomeworkStatus =
  | "completed"
  | "submitted"
  | "reviewed"
  | "partial"
  | "not_completed"
  | "not_submitted";

export interface WeeklyReportExamItem {
  label: string;
  score: number;
  maxScore: number;
}

export interface WeeklyParentReportTemplateInput {
  studentName: string;
  weekLabel: string;
  dateFormatted: string;
  attendanceStatus: WeeklyReportAttendanceStatus;
  homeworkStatus?: WeeklyReportHomeworkStatus | null;
  behaviorSummary: string;
  examTotalScore?: number | null;
  examTotalMaxScore?: number | null;
  examDetails?: readonly WeeklyReportExamItem[];
  teacherNotes?: string | null;
  teacherName: string;
}

function formatAttendanceLine(status: WeeklyReportAttendanceStatus): string {
  switch (status) {
    case "present":
      return "✅ الحضور: حاضر";
    case "late":
      return "⏰ الحضور: متأخر";
    case "absent":
      return "❌ الحضور: غائب";
    case "excused":
      return "📋 الحضور: غياب بعذر";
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
  }
}

function formatScoreNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, "");
}

/**
 * Render the Arabic weekly parent report WhatsApp message.
 *
 * Matches the exact structure requested for parent follow-up reports, omitting
 * optional sections (such as teacher notes or exam breakdown) when absent.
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

  blocks.push(`💡 السلوك والمشاركة: ${input.behaviorSummary.trim()}`);

  if (
    input.examTotalScore !== null &&
    input.examTotalScore !== undefined &&
    input.examTotalMaxScore !== null &&
    input.examTotalMaxScore !== undefined
  ) {
    blocks.push(
      `🎯 نتيجة الاختبار: ${formatScoreNumber(input.examTotalScore)} / ${formatScoreNumber(input.examTotalMaxScore)}`,
    );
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
