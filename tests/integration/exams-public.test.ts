import { randomUUID } from "node:crypto";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import { disconnectDb, getDb } from "@/lib/db/client";
import { withScope } from "@/lib/db/scope";
import { AppError } from "@/lib/http/errors";
import {
  createOnlineExam,
  getPublicExamAttemptStatus,
  getPublicExamByToken,
  identifyPublicExamStudent,
  savePublicExamResponses,
  submitPublicExamAttempt,
  updateOnlineExamLifecycle,
} from "@/modules/exams";
import {
  createPublicAttemptAccessToken,
  createShareTokenForExam,
  hashOnlineExamShareToken,
} from "@/modules/exams/public-access";
import { findPublicExamByShareTokenHash } from "@/modules/exams/repository";
import { enrollStudentInGroup } from "@/modules/groups/service";
import { createStudent } from "@/modules/students/service";
import { DELTA, FIXTURES, fixturesScope } from "./helpers";

type Fixture = {
  examId: string;
  assessmentId: string;
  groupId: string;
  studentId: string;
  phone: string;
  token: string;
  availableFrom: Date;
  availableUntil: Date;
};

const fixtures: Fixture[] = [];

function expectAppError(fn: () => Promise<unknown>, code: string) {
  return expect(fn()).rejects.toMatchObject({ code });
}

function uniquePhone(): string {
  const suffix = Math.floor(Math.random() * 100_000_000)
    .toString()
    .padStart(8, "0");
  return `+2010${suffix}`;
}

async function createFixture(input?: {
  resultVisibility?: "after_manual_publish" | "immediate_after_submit" | "after_window_close";
}): Promise<Fixture> {
  const scope = fixturesScope();
  const now = new Date();
  const availableFrom = new Date(now.getTime() - 60 * 60_000);
  const availableUntil = new Date(now.getTime() + 60 * 60_000);
  const phone = uniquePhone();

  const group = await withScope(scope, (tx) =>
    tx.group.create({
      data: {
        workspaceId: FIXTURES,
        name: `Public exam ${randomUUID()}`,
        color: "indigo",
        scheduleSlots: {
          create: {
            weekday: 0,
            startTime: new Date("1970-01-01T16:00:00.000Z"),
            endTime: new Date("1970-01-01T17:00:00.000Z"),
            capacity: 20,
          },
        },
      },
    }),
  );

  const created = await createStudent(scope, {
    firstName: "Public",
    lastName: randomUUID(),
    grade: null,
    phone,
    parentName: null,
    parentPhone: null,
    groupIds: [],
    note: null,
    confirmDuplicate: false,
  });
  if (created.duplicateWarning) throw new Error("unexpected duplicate student");
  const studentId = created.student.id;
  await enrollStudentInGroup(scope, { groupId: group.id, studentId });

  const exam = await createOnlineExam(scope, {
    groupId: group.id,
    title: `Public exam ${randomUUID()}`,
    description: "Synthetic public exam fixture",
    instructions: null,
    assignmentScope: "group",
    studentIds: [],
    availableFrom: availableFrom.toISOString(),
    availableUntil: availableUntil.toISOString(),
    durationMinutes: 30,
    maxAttempts: 1,
    resultVisibility: input?.resultVisibility ?? "immediate_after_submit",
    questions: [
      {
        questionType: "mcq_single",
        prompt: "Pick option A",
        points: 2,
        options: [
          { id: "a", text: "A" },
          { id: "b", text: "B" },
        ],
        correctOptionId: "a",
        acceptedAnswers: [],
        caseSensitive: false,
        autoGradable: true,
      },
      {
        questionType: "essay",
        prompt: "Explain your reasoning",
        points: 3,
        options: [],
        correctOptionId: null,
        correctBoolean: null,
        acceptedAnswers: [],
        caseSensitive: false,
        autoGradable: false,
      },
    ],
  });

  const published = await updateOnlineExamLifecycle(
    scope,
    exam.id,
    { action: "publish" },
    undefined,
    now,
  );
  if (!("shareToken" in published) || !published.shareToken) {
    throw new Error("publish did not return a share token");
  }

  const fixture: Fixture = {
    examId: exam.id,
    assessmentId: exam.assessmentId ?? "",
    groupId: group.id,
    studentId,
    phone,
    token: published.shareToken,
    availableFrom,
    availableUntil,
  };
  fixtures.push(fixture);
  return fixture;
}

afterEach(async () => {
  for (const fixture of fixtures.splice(0)) {
    await withScope({ workspaceId: FIXTURES }, async (tx) => {
      await tx.onlineExamResponse.deleteMany({
        where: {
          workspaceId: FIXTURES,
          attempt: { examId: fixture.examId },
        },
      });
      await tx.onlineExamAttempt.deleteMany({
        where: { workspaceId: FIXTURES, examId: fixture.examId },
      });
      await tx.onlineExamStudentAssignment.deleteMany({
        where: { workspaceId: FIXTURES, examId: fixture.examId },
      });
      await tx.onlineExamQuestion.deleteMany({
        where: { workspaceId: FIXTURES, examId: fixture.examId },
      });
      await tx.onlineExam.deleteMany({
        where: { workspaceId: FIXTURES, id: fixture.examId },
      });
      await tx.assessmentScore.deleteMany({
        where: { workspaceId: FIXTURES, assessmentId: fixture.assessmentId },
      });
      await tx.assessment.deleteMany({
        where: { workspaceId: FIXTURES, id: fixture.assessmentId },
      });
      await tx.enrollment.deleteMany({
        where: { workspaceId: FIXTURES, groupId: fixture.groupId },
      });
      await tx.groupScheduleSlot.deleteMany({
        where: { workspaceId: FIXTURES, groupId: fixture.groupId },
      });
      await tx.group.deleteMany({
        where: { workspaceId: FIXTURES, id: fixture.groupId },
      });
      await tx.portalGrant.deleteMany({
        where: { workspaceId: FIXTURES, studentId: fixture.studentId },
      });
      await tx.student.deleteMany({
        where: { workspaceId: FIXTURES, id: fixture.studentId },
      });
    });
  }
});

afterAll(async () => {
  await disconnectDb();
});

describe("public online exam access against PostgreSQL RLS", () => {
  it("exposes only the published exam behind the signed hash and never the answer key", async () => {
    const fixture = await createFixture();

    // Outside a public or tenant scope both rows are invisible.
    expect(
      await getDb().onlineExam.findFirst({ where: { id: fixture.examId } }),
    ).toBeNull();

    // A different token hash matches nothing.
    expect(
      await findPublicExamByShareTokenHash(hashOnlineExamShareToken("x".repeat(64))),
    ).toBeNull();

    const result = await getPublicExamByToken(fixture.token);
    expect(result.exam.id).toBe(fixture.examId);
    expect(result.exam.questions).toHaveLength(2);
    for (const question of result.exam.questions) {
      expect(question).not.toHaveProperty("correctAnswer");
      expect(question).not.toHaveProperty("explanation");
    }

    const wrongWorkspace = createShareTokenForExam({
      workspaceId: DELTA,
      examId: fixture.examId,
      issuedAt: new Date(),
    });
    await expectAppError(() => getPublicExamByToken(wrongWorkspace.token), "NOT_FOUND");

    const wrongExam = createShareTokenForExam({
      workspaceId: FIXTURES,
      examId: randomUUID(),
      issuedAt: new Date(),
    });
    await expectAppError(() => getPublicExamByToken(wrongExam.token), "NOT_FOUND");
  });

  it("does not expose a draft exam through a signed share link", async () => {
    const fixture = await createFixture();
    const scope = fixturesScope();
    await withScope(scope, (tx) =>
      tx.onlineExam.update({
        where: { id: fixture.examId },
        data: { status: "draft" },
      }),
    );

    await expectAppError(() => getPublicExamByToken(fixture.token), "NOT_FOUND");
    expect(
      await findPublicExamByShareTokenHash(hashOnlineExamShareToken(fixture.token)),
    ).toBeNull();
  });

  it("matches only a roster phone and returns the same neutral error otherwise", async () => {
    const fixture = await createFixture();

    await expectAppError(
      () => identifyPublicExamStudent(fixture.token, uniquePhone()),
      "NOT_FOUND",
    );

    const identified = await identifyPublicExamStudent(fixture.token, fixture.phone);
    expect(identified.alreadySubmitted).toBe(false);
    expect(identified.attempt.status).toBe("in_progress");
    expect(identified.accessToken.length).toBeGreaterThan(20);

    // Re-identifying resumes the same in-progress attempt instead of creating one.
    const resumed = await identifyPublicExamStudent(fixture.token, fixture.phone);
    expect(resumed.attempt.id).toBe(identified.attempt.id);

    const attempts = await withScope({ workspaceId: FIXTURES }, (tx) =>
      tx.onlineExamAttempt.findMany({
        where: { workspaceId: FIXTURES, examId: fixture.examId },
      }),
    );
    expect(attempts).toHaveLength(1);
  });

  it("submits once, prevents a duplicate, and reports the immediate objective score", async () => {
    const fixture = await createFixture({ resultVisibility: "immediate_after_submit" });
    const identified = await identifyPublicExamStudent(fixture.token, fixture.phone);
    const questionIds = (await getPublicExamByToken(fixture.token)).exam.questions.map(
      (question) => question.id,
    );

    await savePublicExamResponses(fixture.token, identified.accessToken, {
      responses: [
        { questionId: questionIds[0]!, answer: { optionId: "a" } },
        { questionId: questionIds[1]!, answer: { text: "Because the proof follows" } },
      ],
      idempotencyKey: `submit-${randomUUID()}`,
    });

    const submitted = await submitPublicExamAttempt(fixture.token, identified.accessToken, {
      responses: [
        { questionId: questionIds[0]!, answer: { optionId: "a" } },
        { questionId: questionIds[1]!, answer: { text: "Because the proof follows" } },
      ],
      idempotencyKey: `submit-${randomUUID()}`,
    });
    expect(submitted.alreadySubmitted).toBe(false);
    expect(submitted.attempt.status).toBe("manual_pending");
    expect(submitted.attempt.resultsReleased).toBe(true);
    expect(submitted.attempt.autoScore).toBe(2);

    const duplicate = await submitPublicExamAttempt(fixture.token, identified.accessToken, {
      responses: [],
    });
    expect(duplicate.alreadySubmitted).toBe(true);
    expect(duplicate.attempt.id).toBe(submitted.attempt.id);

    const attempts = await withScope({ workspaceId: FIXTURES }, (tx) =>
      tx.onlineExamAttempt.findMany({
        where: { workspaceId: FIXTURES, examId: fixture.examId },
      }),
    );
    expect(attempts).toHaveLength(1);
    expect(attempts[0]?.status).toBe("manual_pending");

    // A fresh phone lookup after the attempt is used returns the submission, not
    // a new attempt, because maxAttempts is 1.
    const afterSubmit = await identifyPublicExamStudent(fixture.token, fixture.phone);
    expect(afterSubmit.alreadySubmitted).toBe(true);
    expect(afterSubmit.attempt.id).toBe(submitted.attempt.id);
  });

  it("keeps an after-manual-publish score hidden until the teacher releases results", async () => {
    const fixture = await createFixture({ resultVisibility: "after_manual_publish" });
    const identified = await identifyPublicExamStudent(fixture.token, fixture.phone);
    const questions = (await getPublicExamByToken(fixture.token)).exam.questions;

    const submitted = await submitPublicExamAttempt(fixture.token, identified.accessToken, {
      responses: [{ questionId: questions[0]!.id, answer: { optionId: "a" } }],
      idempotencyKey: `submit-${randomUUID()}`,
    });
    expect(submitted.attempt.resultsReleased).toBe(false);
    expect(submitted.attempt.autoScore).toBeNull();

    const beforePublish = await getPublicExamAttemptStatus(
      fixture.token,
      identified.accessToken,
    );
    expect(beforePublish.resultsReleased).toBe(false);
    expect(beforePublish.autoScore).toBeNull();

    await updateOnlineExamLifecycle(
      fixturesScope(),
      fixture.examId,
      { action: "publish_results" },
    );

    const afterPublish = await getPublicExamAttemptStatus(
      fixture.token,
      identified.accessToken,
    );
    expect(afterPublish.resultsReleased).toBe(true);
    expect(afterPublish.autoScore).toBe(2);
  });

  it("rejects writes and submissions after the attempt deadline", async () => {
    const fixture = await createFixture();
    const identified = await identifyPublicExamStudent(fixture.token, fixture.phone);
    const questions = (await getPublicExamByToken(fixture.token)).exam.questions;
    const past = new Date(Date.now() - 10 * 60_000);

    await withScope({ workspaceId: FIXTURES }, (tx) =>
      tx.onlineExamAttempt.update({
        where: { id: identified.attempt.id },
        data: { deadlineAt: past },
      }),
    );

    await expect(
      savePublicExamResponses(fixture.token, identified.accessToken, {
        responses: [{ questionId: questions[0]!.id, answer: { optionId: "a" } }],
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    const late = await submitPublicExamAttempt(fixture.token, identified.accessToken, {
      responses: [{ questionId: questions[0]!.id, answer: { optionId: "a" } }],
    });
    expect(late.alreadySubmitted).toBe(true);
    expect(late.attempt.status).toBe("expired");
  });

  it("rejects an expired or tampered attempt access token", async () => {
    const fixture = await createFixture();
    const identified = await identifyPublicExamStudent(fixture.token, fixture.phone);

    expect(() =>
      createPublicAttemptAccessToken({
        workspaceId: FIXTURES,
        examId: fixture.examId,
        studentId: fixture.studentId,
        attemptId: identified.attempt.id,
        expiresAt: new Date(Date.now() - 60_000),
      }),
    ).toThrow(AppError);

    const last = identified.accessToken.at(-1) === "a" ? "b" : "a";
    const tampered = `${identified.accessToken.slice(0, -1)}${last}`;
    await expectAppError(
      () => getPublicExamAttemptStatus(fixture.token, tampered),
      "UNAUTHORIZED",
    );
  });
});
