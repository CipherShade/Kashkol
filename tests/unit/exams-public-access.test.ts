import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/config/env", () => ({
  getServerEnv: () => ({ BETTER_AUTH_SECRET: "test-only-secret-0123456789abcdef" }),
}));

import { AppError } from "@/lib/http/errors";
import {
  createPublicAttemptAccessToken,
  createShareTokenForExam,
  hashOnlineExamShareToken,
  normalizeExamPhone,
  verifyOnlineExamShareToken,
  verifyPublicAttemptAccessToken,
} from "@/modules/exams/public-access";
import {
  identifyPublicExamStudentSchema,
  publicExamAttemptAccessSchema,
  publicExamLookupSchema,
  publicExamResponsesSchema,
} from "@/modules/exams/schemas";

const WORKSPACE_ID = "11111111-1111-4111-8111-111111111111";
const EXAM_ID = "22222222-2222-4222-8222-222222222222";
const STUDENT_ID = "33333333-3333-4333-8333-333333333333";
const ATTEMPT_ID = "44444444-4444-4444-8444-444444444444";
const QUESTION_ID = "55555555-5555-4555-8555-555555555555";
const ISSUED_AT = new Date("2026-01-01T00:00:00.000Z");

function expectAppError(fn: () => unknown, code: string) {
  try {
    fn();
    throw new Error("expected an AppError");
  } catch (error) {
    expect(error).toBeInstanceOf(AppError);
    expect((error as AppError).code).toBe(code);
  }
}

describe("public online exam share tokens", () => {
  it("round-trips a signed share token and binds it to one workspace and exam", () => {
    const { token, tokenHash } = createShareTokenForExam({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      issuedAt: ISSUED_AT,
    });

    const payload = verifyOnlineExamShareToken(token);
    expect(payload.workspaceId).toBe(WORKSPACE_ID);
    expect(payload.examId).toBe(EXAM_ID);
    expect(payload.issuedAt).toBe(ISSUED_AT.toISOString());
    expect(tokenHash).toBe(hashOnlineExamShareToken(token));
  });

  it("rejects a tampered share token without revealing why", () => {
    const { token } = createShareTokenForExam({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      issuedAt: ISSUED_AT,
    });
    const last = token.at(-1) === "a" ? "b" : "a";
    const tampered = `${token.slice(0, -1)}${last}`;

    expectAppError(() => verifyOnlineExamShareToken(tampered), "NOT_FOUND");
    expectAppError(() => verifyOnlineExamShareToken("not-a-token"), "NOT_FOUND");
  });

  it("stores only a stable SHA-256 hash, never the raw token", () => {
    const { token } = createShareTokenForExam({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      issuedAt: ISSUED_AT,
    });
    const hash = hashOnlineExamShareToken(token);

    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain(token);
    expect(hashOnlineExamShareToken(`${token}x`)).not.toBe(hash);
  });
});

describe("public online exam attempt access tokens", () => {
  it("binds a short-lived token to one attempt and student", () => {
    const token = createPublicAttemptAccessToken({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      studentId: STUDENT_ID,
      attemptId: ATTEMPT_ID,
      now: ISSUED_AT,
    });

    const payload = verifyPublicAttemptAccessToken(token, new Date("2026-01-01T00:14:00.000Z"));
    expect(payload.workspaceId).toBe(WORKSPACE_ID);
    expect(payload.examId).toBe(EXAM_ID);
    expect(payload.studentId).toBe(STUDENT_ID);
    expect(payload.attemptId).toBe(ATTEMPT_ID);
  });

  it("honours an explicit expiry that covers a long attempt window", () => {
    const deadline = new Date("2026-01-01T04:05:00.000Z");
    const token = createPublicAttemptAccessToken({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      studentId: STUDENT_ID,
      attemptId: ATTEMPT_ID,
      now: ISSUED_AT,
      expiresAt: deadline,
    });

    expect(() =>
      verifyPublicAttemptAccessToken(token, new Date("2026-01-01T03:59:00.000Z")),
    ).not.toThrow();
    expectAppError(
      () => verifyPublicAttemptAccessToken(token, new Date("2026-01-01T04:06:00.000Z")),
      "UNAUTHORIZED",
    );
  });

  it("refuses to mint an already-expired access token", () => {
    expectAppError(
      () =>
        createPublicAttemptAccessToken({
          workspaceId: WORKSPACE_ID,
          examId: EXAM_ID,
          studentId: STUDENT_ID,
          attemptId: ATTEMPT_ID,
          now: ISSUED_AT,
          expiresAt: new Date("2025-12-31T23:59:00.000Z"),
        }),
      "UNAUTHORIZED",
    );
  });

  it("rejects an expired or tampered attempt access token", () => {
    const token = createPublicAttemptAccessToken({
      workspaceId: WORKSPACE_ID,
      examId: EXAM_ID,
      studentId: STUDENT_ID,
      attemptId: ATTEMPT_ID,
      now: ISSUED_AT,
    });
    const last = token.at(-1) === "a" ? "b" : "a";
    const tampered = `${token.slice(0, -1)}${last}`;

    expectAppError(
      () => verifyPublicAttemptAccessToken(token, new Date("2026-01-01T00:16:00.000Z")),
      "UNAUTHORIZED",
    );
    expectAppError(() => verifyPublicAttemptAccessToken(tampered, ISSUED_AT), "UNAUTHORIZED");
  });
});

describe("public online exam schemas", () => {
  const token = "s".repeat(43);

  it("accepts a bounded share token and rejects a short one", () => {
    expect(publicExamLookupSchema.safeParse({ token }).success).toBe(true);
    expect(publicExamLookupSchema.safeParse({ token: "short" }).success).toBe(false);
  });

  it("normalises a roster phone and rejects an invalid phone neutrally", () => {
    const valid = identifyPublicExamStudentSchema.safeParse({
      token,
      phone: "0100 000 0001",
    });
    expect(valid.success).toBe(true);
    if (valid.success) {
      expect(valid.data.phone).toBe("+201000000001");
    }

    const invalid = identifyPublicExamStudentSchema.safeParse({
      token,
      phone: "000000",
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      expect(invalid.error.issues[0]?.message).toBe("errors.invalidPhoneFormat");
    }
  });

  it("normalises Arabic-Indic digits through the shared phone helper", () => {
    expect(normalizeExamPhone("٠١٠٠٠٠٠٠٠٠١")).toBe("+201000000001");
    expect(normalizeExamPhone(null)).toBeNull();
  });

  it("requires the attempt access token for status and response payloads", () => {
    expect(publicExamAttemptAccessSchema.safeParse({ token, accessToken: "" }).success).toBe(
      false,
    );

    const responses = publicExamResponsesSchema.safeParse({
      token,
      accessToken: "a".repeat(30),
      responses: [
        {
          questionId: QUESTION_ID,
          answer: { optionId: "option-a" },
        },
      ],
      idempotencyKey: "submit-0001",
    });
    expect(responses.success).toBe(true);
    expect(
      publicExamResponsesSchema.safeParse({
        token,
        responses: [],
      }).success,
    ).toBe(false);
  });
});
