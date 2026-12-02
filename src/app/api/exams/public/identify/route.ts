import { NextRequest, NextResponse } from "next/server";
import { AppError } from "@/lib/http/errors";
import { assertRateLimit, getClientIp } from "@/lib/http/rate-limit";
import {
  identifyPublicExamStudentSchema,
  publicExamLookupSchema,
} from "@/modules/exams/schemas";
import { identifyPublicExamStudent } from "@/modules/exams/service";
import {
  neutralExamNotFound,
  publicExamErrorResponse,
  publicExamRequestContext,
  requestIdFor,
} from "../_shared";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const requestId = requestIdFor(request);

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new AppError("VALIDATION_FAILED", { messageKey: "errors.validationFailed" });
    }

    // Resolve the token before parsing the phone so a malformed phone cannot
    // skip the rate limit that protects roster probing.
    const lookup = publicExamLookupSchema.safeParse(body);
    if (!lookup.success) {
      return neutralExamNotFound(requestId);
    }

    assertRateLimit(
      `public_exam_identify:${getClientIp(request)}:${lookup.data.token}`,
      10,
      60_000,
    );

    const parsed = identifyPublicExamStudentSchema.safeParse(body);
    if (!parsed.success) {
      // A malformed phone and a phone outside the roster are deliberately
      // indistinguishable: the caller never learns whether a number belongs
      // to a student in this workspace.
      return neutralExamNotFound(requestId);
    }

    const result = await identifyPublicExamStudent(
      parsed.data.token,
      parsed.data.phone,
      publicExamRequestContext(request, requestId),
    );

    return NextResponse.json(result, {
      headers: { "x-request-id": requestId, "cache-control": "no-store" },
    });
  } catch (error) {
    return publicExamErrorResponse(error, requestId);
  }
}
