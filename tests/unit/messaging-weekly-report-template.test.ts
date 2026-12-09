import { describe, expect, it } from "vitest";
import { formatWeeklyParentReport } from "@/modules/messaging/weekly-report-template";
import { isFridayInCairo } from "@/modules/messaging/weekly-report";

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

  it("renders (لا يوجد) for missing required sections when force-sent, and omits optional behavior", () => {
    const message = formatWeeklyParentReport({
      studentName: "سارة محمود",
      weekLabel: "الأسبوع 8",
      dateFormatted: "11/12/2026",
      attendanceStatus: null,
      homeworkStatus: "missing",
      behaviorSummary: null,
      examMissing: true,
      teacherName: "محمد أحمد",
    });

    expect(message).toContain("✅ الحضور: لا يوجد");
    expect(message).toContain("📝 الواجب: لا يوجد");
    // Behavior is optional: no line at all when the teacher wrote none.
    expect(message).not.toContain("السلوك والمشاركة");
    expect(message).toContain("🎯 نتيجة الاختبار: لا يوجد");
  });

  it("omits the behavior line for blank behavior text", () => {
    const message = formatWeeklyParentReport({
      studentName: "عمر خالد",
      weekLabel: "الأسبوع 3",
      dateFormatted: "8/12/2026",
      attendanceStatus: "present",
      behaviorSummary: "   ",
      teacherName: "أحمد علي",
    });

    expect(message).not.toContain("السلوك والمشاركة");
    expect(message).toContain("✅ الحضور: حاضر");
  });

  it("detects Friday in Africa/Cairo timezone", () => {
    // 2026-12-11 is a Friday in Cairo
    expect(isFridayInCairo(new Date("2026-12-11T10:00:00+02:00"))).toBe(true);
    // 2026-12-08 is a Tuesday in Cairo
    expect(isFridayInCairo(new Date("2026-12-08T10:00:00+02:00"))).toBe(false);
  });
});
