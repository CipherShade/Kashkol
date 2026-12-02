import { NextRequest, NextResponse } from "next/server";
import { AppError } from "@/lib/http/errors";
import { assertRateLimit, getClientIp } from "@/lib/http/rate-limit";
import { publicExamResponsesSchema } from "@/modules/exams/schemas";
import { savePublicExamResponses } from "@/modules/exams/service";
import {
  publicExamErrorResponse,
  publicExamRequestContext,
  requestIdFor,
  validationFailedResponse,
} from "../_shared";

export const dynamic = "force-dynamic";

export async function PUT(request: NextRequest) {
  const requestId = requestIdFor(request);

  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new AppError("VALIDATION_FAILED", { messageKey: "errors.validationFailed" });
    }

    const parsed = publicExamResponsesSchema.safeParse(body);
    if (!parsed.success) {
      return validationFailedResponse(requestId, parsed.error.flatten().fieldErrors);
    }

    assertRateLimit(
      `public_exam_save:${getClientIp(request)}:${parsed.data.accessToken}`,
      120,
      60_000,
    );

    const result = await savePublicExamResponses(
      parsed.data.token,
      parsed.data.accessToken,
      {
        responses: parsed.data.responses,
        idempotencyKey: parsed.data.idempotencyKey,
      },
      publicExamRequestContext(request, requestId),
    );

    return NextResponse.json(result, {
      headers: { "x-request-id": requestId, "cache-control": "no-store" },
    });
  } catch (error) {
    return publicExamErrorResponse(error, requestId);
  }
}
