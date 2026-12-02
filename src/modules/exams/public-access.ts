import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { getServerEnv } from "@/lib/config/env";
import { AppError } from "@/lib/http/errors";
import { normalizePhoneNumber } from "@/modules/students/schemas";

const SHARE_TOKEN_VERSION = 1;
const ACCESS_TOKEN_VERSION = 1;
// Fallback only. Callers that know the attempt deadline pass an explicit
// expiry so a token cannot lapse in the middle of a long exam.
const DEFAULT_ACCESS_TOKEN_TTL_MS = 15 * 60 * 1000;

type ShareTokenPayload = {
  v: typeof SHARE_TOKEN_VERSION;
  workspaceId: string;
  examId: string;
  issuedAt: string;
};

export type PublicAttemptAccessPayload = {
  v: typeof ACCESS_TOKEN_VERSION;
  workspaceId: string;
  examId: string;
  studentId: string;
  attemptId: string;
  exp: number;
};

function base64urlEncode(value: string): string {
  return Buffer.from(value, "utf8").toString("base64url");
}

function base64urlDecode(value: string): string {
  return Buffer.from(value, "base64url").toString("utf8");
}

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  return aBuf.length === bBuf.length && timingSafeEqual(aBuf, bBuf);
}

function hmacSignature(data: string, secret: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

function getExamTokenSecret(): string {
  return getServerEnv().BETTER_AUTH_SECRET;
}

export function normalizeExamPhone(raw: string | null | undefined): string | null {
  return normalizePhoneNumber(raw);
}

export function hashOnlineExamShareToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export function createOnlineExamShareToken(input: {
  workspaceId: string;
  examId: string;
  issuedAt?: Date;
}): { token: string; tokenHash: string; issuedAt: Date } {
  return createShareTokenForExam({ ...input, issuedAt: input.issuedAt ?? new Date() });
}

export function createShareTokenForExam(input: {
  workspaceId: string;
  examId: string;
  issuedAt: Date;
}): { token: string; tokenHash: string; issuedAt: Date } {
  const issuedAt = input.issuedAt;
  const payload: ShareTokenPayload = {
    v: SHARE_TOKEN_VERSION,
    workspaceId: input.workspaceId,
    examId: input.examId,
    issuedAt: issuedAt.toISOString(),
  };
  const encodedPayload = base64urlEncode(JSON.stringify(payload));
  const signature = hmacSignature(encodedPayload, getExamTokenSecret());
  const token = `${encodedPayload}.${signature}`;
  return { token, tokenHash: hashOnlineExamShareToken(token), issuedAt };
}

export function verifyOnlineExamShareToken(token: string): ShareTokenPayload {
  const [encodedPayload, signature, ...rest] = token.split(".");
  if (!encodedPayload || !signature || rest.length > 0) {
    throw new AppError("NOT_FOUND");
  }

  const expectedSignature = hmacSignature(encodedPayload, getExamTokenSecret());
  if (!safeEqual(signature, expectedSignature)) {
    throw new AppError("NOT_FOUND");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(base64urlDecode(encodedPayload));
  } catch {
    throw new AppError("NOT_FOUND");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new AppError("NOT_FOUND");
  }
  const payload = parsed as Record<string, unknown>;
  if (
    payload.v !== SHARE_TOKEN_VERSION ||
    typeof payload.workspaceId !== "string" ||
    payload.workspaceId.length === 0 ||
    typeof payload.examId !== "string" ||
    payload.examId.length === 0 ||
    typeof payload.issuedAt !== "string" ||
    Number.isNaN(Date.parse(payload.issuedAt))
  ) {
    throw new AppError("NOT_FOUND");
  }

  return {
    v: SHARE_TOKEN_VERSION,
    workspaceId: payload.workspaceId,
    examId: payload.examId,
    issuedAt: payload.issuedAt,
  };
}

export function createPublicAttemptAccessToken(input: {
  workspaceId: string;
  examId: string;
  studentId: string;
  attemptId: string;
  now?: Date;
  expiresAt?: Date;
}): string {
  const now = input.now ?? new Date();
  const expiresAtMs = input.expiresAt
    ? input.expiresAt.getTime()
    : now.getTime() + DEFAULT_ACCESS_TOKEN_TTL_MS;
  if (!Number.isFinite(expiresAtMs) || expiresAtMs <= now.getTime()) {
    // A token that is already expired is never useful; fail closed instead of
    // handing the client a credential that cannot be used.
    throw new AppError("UNAUTHORIZED");
  }
  const payload: PublicAttemptAccessPayload = {
    v: ACCESS_TOKEN_VERSION,
    workspaceId: input.workspaceId,
    examId: input.examId,
    studentId: input.studentId,
    attemptId: input.attemptId,
    exp: expiresAtMs,
  };
  const encodedPayload = base64urlEncode(JSON.stringify(payload));
  const signature = hmacSignature(encodedPayload, getExamTokenSecret());
  return `${encodedPayload}.${signature}`;
}

export function verifyPublicAttemptAccessToken(
  token: string,
  now: Date = new Date(),
): PublicAttemptAccessPayload {
  const [encodedPayload, signature, ...rest] = token.split(".");
  if (!encodedPayload || !signature || rest.length > 0) {
    throw new AppError("UNAUTHORIZED");
  }

  const expectedSignature = hmacSignature(encodedPayload, getExamTokenSecret());
  if (!safeEqual(signature, expectedSignature)) {
    throw new AppError("UNAUTHORIZED");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(base64urlDecode(encodedPayload));
  } catch {
    throw new AppError("UNAUTHORIZED");
  }
  if (!parsed || typeof parsed !== "object") {
    throw new AppError("UNAUTHORIZED");
  }
  const payload = parsed as Record<string, unknown>;
  if (
    payload.v !== ACCESS_TOKEN_VERSION ||
    typeof payload.workspaceId !== "string" ||
    typeof payload.examId !== "string" ||
    typeof payload.studentId !== "string" ||
    typeof payload.attemptId !== "string" ||
    typeof payload.exp !== "number" ||
    !Number.isFinite(payload.exp)
  ) {
    throw new AppError("UNAUTHORIZED");
  }
  if (now.getTime() > payload.exp) {
    throw new AppError("UNAUTHORIZED");
  }

  return {
    v: ACCESS_TOKEN_VERSION,
    workspaceId: payload.workspaceId,
    examId: payload.examId,
    studentId: payload.studentId,
    attemptId: payload.attemptId,
    exp: payload.exp,
  };
}
