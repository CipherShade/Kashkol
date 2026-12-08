import { describe, expect, it } from "vitest";
import { formatWeeklyParentReport } from "@/modules/messaging/weekly-report-template";

describe("formatWeeklyParentReport", () => {
  it("renders the full Arabic weekly parent report matching the requested template", () => {
    const message = formatWeeklyParentReport({
      studentName: "Youssef Ahmed Yehia",
      weekLabel: "Week 7",
      dateFormatted: "20/9/2026",
      attendanceStatus: "present",
      homeworkStatus: "submitted",
      behaviorSummary: "ملتزم ومتفاعل أثناء الحصة",
      examTotalScore: 18,
      examTotalMaxScore: 20,
      examDetails: [
        { label: "الجبر", score: 9, maxScore: 10 },
        { label: "الهندسة", score: 9, maxScore: 10 },
      ],
      teacherName: "محمد أحمد",
    });

    expect(message).toBe(
      [
        "📊 *تقرير المتابعة الأسبوعي لبطلنا: Youssef Ahmed Yehia*",
        "📅 *الأسبوع:* Week 7 | *التاريخ:* 20/9/2026",
        "✅ الحضور: حاضر",
        "📝 الواجب: تم التسليم",
        "💡 السلوك والمشاركة: ملتزم ومتفاعل أثناء الحصة",
        "🎯 نتيجة الاختبار: 18 / 20",
        "📊 تفاصيل الاختبار:\n- الجبر: 9/10\n- الهندسة: 9/10",
        "مع تحياتي،\nأ/ محمد أحمد",
      ].join("\n\n"),
    );
  });

  it("includes optional teacher notes and omits exam/homework blocks when absent", () => {
    const message = formatWeeklyParentReport({
      studentName: "عمر خالد",
      weekLabel: "الأسبوع 3",
      dateFormatted: "8/12/2026",
      attendanceStatus: "late",
      homeworkStatus: null,
      behaviorSummary: "محتاج تركيز أكتر",
      teacherNotes: "يرجى مراجعة الدرس الثالث",
      teacherName: "أحمد علي",
    });

    expect(message).toContain("⏰ الحضور: متأخر");
    expect(message).not.toContain("📝 الواجب:");
    expect(message).not.toContain("🎯 نتيجة الاختبار:");
    expect(message).toContain("📌 ملاحظات المدرس: يرجى مراجعة الدرس الثالث");
  });
});
