import { NextRequest, NextResponse } from "next/server";
import { getServerEnv } from "@/lib/config/env";
import { firstForwardedIp } from "@/lib/http/csrf";
import { AppError, errorResponse } from "@/lib/http/errors";
import { newRequestId, REQUEST_ID_HEADER } from "@/lib/http/request-id";
import { hashIp } from "@/modules/identity/hash";

const NO_STORE = "no-store";

export function requestIdFor(request: NextRequest): string {
  return request.headers.get(REQUEST_ID_HEADER) ?? newRequestId();
}

/**
 * A missing, malformed, expired, or cross-workspace exam share token must look
 * the same to the caller. The message never confirms that a token or phone
 * exists in another tenant.
 */
export function neutralExamNotFound(requestId: string) {
  return NextResponse.json(
    {
      error: {
        code: "NOT_FOUND",
        messageKey: "errors.examNotAvailable",
        requestId,
      },
    },
    { status: 404, headers: { "x-request-id": requestId, "cache-control": NO_STORE } },
  );
}

export function validationFailedResponse(
  requestId: string,
  fields?: Record<string, string[]>,
) {
  return NextResponse.json(
    {
      error: {
        code: "VALIDATION_FAILED",
        messageKey: "errors.validationFailed",
        ...(fields ? { fields } : {}),
        requestId,
      },
    },
    { status: 422, headers: { "x-request-id": requestId, "cache-control": NO_STORE } },
  );
}

export function unauthorizedResponse(requestId: string) {
  return NextResponse.json(
    {
      error: {
        code: "UNAUTHORIZED",
        messageKey: "errors.unauthorized",
        requestId,
      },
    },
    { status: 401, headers: { "x-request-id": requestId, "cache-control": NO_STORE } },
  );
}

export function publicExamErrorResponse(error: unknown, requestId: string) {
  if (error instanceof AppError && error.code === "NOT_FOUND") {
    return neutralExamNotFound(requestId);
  }
  const response = errorResponse(error, requestId);
  response.headers.set("cache-control", NO_STORE);
  return response;
}

/** Audit context: the client IP is stored only as a keyed hash. */
export function publicExamRequestContext(request: NextRequest, requestId: string) {
  return {
    requestId,
    ipHash: hashIp(firstForwardedIp(request.headers), getServerEnv().BETTER_AUTH_SECRET),
  };
}
