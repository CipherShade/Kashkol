import { NextRequest, NextResponse } from "next/server";
import { assertRateLimit, getClientIp } from "@/lib/http/rate-limit";
import { publicExamLookupSchema } from "@/modules/exams/schemas";
import { getPublicExamByToken } from "@/modules/exams/service";
import {
  neutralExamNotFound,
  publicExamErrorResponse,
  requestIdFor,
} from "../_shared";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> },
) {
  const requestId = requestIdFor(request);

  try {
    const { token } = await context.params;

    const parsed = publicExamLookupSchema.safeParse({ token });
    if (!parsed.success) {
      return neutralExamNotFound(requestId);
    }

    assertRateLimit(
      `public_exam_view:${getClientIp(request)}:${parsed.data.token}`,
      60,
      60_000,
    );

    const result = await getPublicExamByToken(parsed.data.token);

    return NextResponse.json(
      { ...result, honestyBoundaryKey: result.exam.honestyBoundaryKey ?? null },
      { headers: { "x-request-id": requestId, "cache-control": "no-store" } },
    );
  } catch (error) {
    return publicExamErrorResponse(error, requestId);
  }
}
