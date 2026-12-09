import { describe, expect, it } from "vitest";
import { closeSessionSchema } from "@/modules/attendance/schemas";
import { UpdateWeeklyReportSchema } from "@/modules/messaging/schemas";
import {
  computeWeeklyReportMissingFields,
  resolveSessionReportRequirements,
} from "@/modules/messaging/weekly-report";

const SESSION_ID = "00000000-0000-4000-8000-000000000001";
const STUDENT_ID = "00000000-0000-4000-8000-000000000002";

describe("resolveSessionReportRequirements", () => {
  it("uses the teacher's explicit choice over the heuristic", () => {
    expect(
      resolveSessionReportRequirements({
        sessionHasHomework: false,
        sessionHasExam: true,
        heuristicHasHomework: true,
        heuristicHasExam: false,
      }),
    ).toEqual({ homeworkRequired: false, examRequired: true });
  });

  it("falls back to the heuristic when the session choice is null (pre-existing sessions)", () => {
    expect(
      resolveSessionReportRequirements({
        sessionHasHomework: null,
        sessionHasExam: undefined,
        heuristicHasHomework: true,
        heuristicHasExam: false,
      }),
    ).toEqual({ homeworkRequired: true, examRequired: false });
  });
});

describe("computeWeeklyReportMissingFields", () => {
  it("never blocks on missing behavior (behavior is optional)", () => {
    expect(
      computeWeeklyReportMissingFields({
        attendanceStatus: "present",
        homeworkRequired: false,
        homeworkStatus: null,
        examRequired: false,
        examMissing: false,
      }),
    ).toEqual([]);
  });

  it("blocks on attendance, required homework and required exam only", () => {
    expect(
      computeWeeklyReportMissingFields({
        attendanceStatus: null,
        homeworkRequired: true,
        homeworkStatus: null,
        examRequired: true,
        examMissing: true,
      }),
    ).toEqual(["attendance", "homework", "exam"]);
  });

  it("does not block when homework/exam are not required for this session", () => {
    expect(
      computeWeeklyReportMissingFields({
        attendanceStatus: "absent",
        homeworkRequired: false,
        homeworkStatus: null,
        examRequired: false,
        examMissing: true,
      }),
    ).toEqual([]);
  });
});

describe("close-session report option schemas", () => {
  it("attendance close accepts the homework/exam choices", () => {
    const parsed = closeSessionSchema.safeParse({
      sessionId: SESSION_ID,
      confirmIncomplete: false,
      weeklyReportHasHomework: true,
      weeklyReportHasExam: false,
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.weeklyReportHasHomework).toBe(true);
      expect(parsed.data.weeklyReportHasExam).toBe(false);
    }
  });

  it("weekly-report PATCH accepts session options without a studentId", () => {
    const parsed = UpdateWeeklyReportSchema.safeParse({
      sessionId: SESSION_ID,
      weeklyReportHasHomework: false,
      weeklyReportHasExam: true,
    });
    expect(parsed.success).toBe(true);
  });

  it("weekly-report PATCH still accepts a per-student behavior update, including clearing it", () => {
    const parsed = UpdateWeeklyReportSchema.safeParse({
      sessionId: SESSION_ID,
      studentId: STUDENT_ID,
      behaviorSummary: null,
    });
    expect(parsed.success).toBe(true);
  });

  it("weekly-report PATCH rejects a body with neither student nor options", () => {
    const parsed = UpdateWeeklyReportSchema.safeParse({ sessionId: SESSION_ID });
    expect(parsed.success).toBe(false);
  });
});
