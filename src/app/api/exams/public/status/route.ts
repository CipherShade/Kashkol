import { NextRequest, NextResponse } from "next/server";
import { assertRateLimit, getClientIp } from "@/lib/http/rate-limit";
import {
  publicExamAttemptAccessSchema,
  publicExamLookupSchema,
} from "@/modules/exams/schemas";
import { getPublicExamAttemptStatus } from "@/modules/exams/service";
import {
  neutralExamNotFound,
  publicExamErrorResponse,
  requestIdFor,
  unauthorizedResponse,
} from "../_shared";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const requestId = requestIdFor(request);

  try {
    const token = request.nextUrl.searchParams.get("token") ?? "";
    const accessToken = request.nextUrl.searchParams.get("accessToken") ?? "";

    const lookup = publicExamLookupSchema.safeParse({ token });
    if (!lookup.success) {
      return neutralExamNotFound(requestId);
    }

    assertRateLimit(
      `public_exam_status:${getClientIp(request)}:${lookup.data.token}`,
      60,
      60_000,
    );

    const parsed = publicExamAttemptAccessSchema.safeParse({ token, accessToken });
    if (!parsed.success) {
      const accessTokenInvalid = parsed.error.issues.some(
        (issue) => issue.path[0] === "accessToken",
      );
      return accessTokenInvalid
        ? unauthorizedResponse(requestId)
        : neutralExamNotFound(requestId);
    }

    const result = await getPublicExamAttemptStatus(
      parsed.data.token,
      parsed.data.accessToken,
    );

    return NextResponse.json(result, {
      headers: { "x-request-id": requestId, "cache-control": "no-store" },
    });
  } catch (error) {
    return publicExamErrorResponse(error, requestId);
  }
}
