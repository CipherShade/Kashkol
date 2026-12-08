import { MessageAdapter, SendMessageParams, SendMessageResult } from "./interface";

const DEFAULT_WAPILOT_BASE_URL = "https://api.wapilot.net/api/v2";
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_CAMPAIGN_TEXT_LENGTH = 5_000;

export interface WaPilotConfig {
  apiToken?: string;
  instanceId?: string;
  baseUrl?: string;
  fetchFn?: typeof fetch;
}

function normalizePhoneNumber(phoneE164: string): string {
  return phoneE164.trim().replace(/^\+/, "").slice(0, 30);
}

function isPermanentHttpError(status: number): boolean {
  return status === 401 || status === 403 || status === 422;
}

function extractCampaignId(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  const direct = record.id ?? record.campaign_id;
  if (typeof direct === "string" || typeof direct === "number") return String(direct);
  if (record.data && typeof record.data === "object") {
    const nested = record.data as Record<string, unknown>;
    const id = nested.id ?? nested.campaign_id;
    if (typeof id === "string" || typeof id === "number") return String(id);
  }
  if (record.campaign && typeof record.campaign === "object") {
    const nested = record.campaign as Record<string, unknown>;
    const id = nested.id ?? nested.campaign_id;
    if (typeof id === "string" || typeof id === "number") return String(id);
  }
  return null;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: unknown; code?: unknown };
    if (typeof body?.message === "string" && body.message.trim().length > 0) {
      return typeof body.code === "string"
        ? `${body.code}: ${body.message}`
        : body.message;
    }
  } catch {
    // Ignore non-JSON error bodies
  }
  return `HTTP ${response.status}`;
}

/**
 * WAPilot API v2 adapter using the documented Campaigns API:
 * 1. `POST /campaigns` (multipart/form-data, `instance_uns[]`)
 * 2. `POST /campaigns/{campaign}/messages` (JSON `messages`)
 * 3. `POST /campaigns/{campaign}/start`
 *
 * Authentication uses the `token` header (Bearer auth is not accepted by
 * WAPilot campaign routes). Credentials are read server-side only.
 */
export class WaPilotAdapter implements MessageAdapter {
  name = "wapilot";
  private apiToken?: string;
  private instanceId?: string;
  private baseUrl: string;
  private fetchFn: typeof fetch;

  constructor(config?: WaPilotConfig) {
    this.apiToken = config?.apiToken ?? process.env.WAPILOT_API_TOKEN;
    this.instanceId = config?.instanceId ?? process.env.WAPILOT_INSTANCE_ID;
    this.baseUrl = (
      config?.baseUrl ??
      process.env.WAPILOT_BASE_URL ??
      DEFAULT_WAPILOT_BASE_URL
    ).replace(/\/+$/, "");
    this.fetchFn = config?.fetchFn ?? fetch;
  }

  isEnabled(): boolean {
    return Boolean(this.apiToken && this.instanceId);
  }

  async send(params: SendMessageParams): Promise<SendMessageResult> {
    const [result] = await this.sendBatch([params]);
    return result;
  }

  async sendBatch(messages: readonly SendMessageParams[]): Promise<SendMessageResult[]> {
    if (messages.length === 0) return [];
    if (!this.isEnabled() || !this.apiToken || !this.instanceId) {
      return messages.map(() => ({
        success: false,
        error: "WAPilot API credentials missing - integration disabled",
        permanent: true,
      }));
    }

    try {
      // 1. Create campaign attached to the configured instance unique name.
      const formData = new FormData();
      formData.append("instance_uns[]", this.instanceId);

      const createResponse = await this.fetchFn(`${this.baseUrl}/campaigns`, {
        method: "POST",
        headers: {
          token: this.apiToken,
        },
        body: formData,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!createResponse.ok) {
        const error = await readErrorMessage(createResponse);
        const permanent = isPermanentHttpError(createResponse.status);
        return messages.map(() => ({ success: false, error, permanent }));
      }

      const createJson = await createResponse.json().catch(() => null);
      const campaignId = extractCampaignId(createJson);
      if (!campaignId) {
        return messages.map(() => ({
          success: false,
          error: "WAPilot create campaign response missing campaign id",
          permanent: false,
        }));
      }

      // 2. Add messages to the campaign.
      const addMessagesResponse = await this.fetchFn(
        `${this.baseUrl}/campaigns/${encodeURIComponent(campaignId)}/messages`,
        {
          method: "POST",
          headers: {
            token: this.apiToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: messages.map((msg) => ({
              phone_number: normalizePhoneNumber(msg.to),
              text: msg.body.slice(0, MAX_CAMPAIGN_TEXT_LENGTH),
            })),
          }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        },
      );

      if (!addMessagesResponse.ok) {
        const error = await readErrorMessage(addMessagesResponse);
        const permanent = isPermanentHttpError(addMessagesResponse.status);
        return messages.map(() => ({ success: false, error, permanent }));
      }

      // 3. Start the campaign.
      const startResponse = await this.fetchFn(
        `${this.baseUrl}/campaigns/${encodeURIComponent(campaignId)}/start`,
        {
          method: "POST",
          headers: {
            token: this.apiToken,
          },
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        },
      );

      if (!startResponse.ok) {
        const error = await readErrorMessage(startResponse);
        const permanent = isPermanentHttpError(startResponse.status);
        return messages.map(() => ({ success: false, error, permanent }));
      }

      return messages.map((_, index) => ({
        success: true,
        providerMessageId: `wapilot_campaign_${campaignId}_${index}`,
      }));
    } catch (err) {
      const error = err instanceof Error ? err.message : "Unknown WAPilot error";
      return messages.map(() => ({
        success: false,
        error,
        permanent: false,
      }));
    }
  }
}

export const waPilotAdapter = new WaPilotAdapter();
