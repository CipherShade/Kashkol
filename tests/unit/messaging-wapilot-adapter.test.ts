import { describe, expect, it, vi } from "vitest";
import { WaPilotAdapter } from "@/modules/messaging/adapters/wapilot";

describe("WaPilotAdapter", () => {
  it("reports disabled when token or instanceId is missing", () => {
    expect(new WaPilotAdapter({ apiToken: "", instanceId: "inst_1" }).isEnabled()).toBe(false);
    expect(new WaPilotAdapter({ apiToken: "tok_1", instanceId: "" }).isEnabled()).toBe(false);
    expect(
      new WaPilotAdapter({ apiToken: "tok_1", instanceId: "inst_1" }).isEnabled(),
    ).toBe(true);
  });

  it("sends a batch in one WAPilot campaign using token header and normalized phones", async () => {
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const fetchMock: typeof fetch = vi.fn(async (input, init) => {
      const url = typeof input === "string" ? input : input.toString();
      calls.push({ url, init });
      if (url.endsWith("/campaigns")) {
        return new Response(JSON.stringify({ success: true, data: { id: 42 } }), { status: 201 });
      }
      if (url.endsWith("/campaigns/42/messages")) {
        return new Response(JSON.stringify({ success: true, inserted_count: 2 }), { status: 201 });
      }
      if (url.endsWith("/campaigns/42/start")) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response("Not Found", { status: 404 });
    });

    const adapter = new WaPilotAdapter({
      apiToken: "secret_token",
      instanceId: "my_instance_un",
      baseUrl: "https://api.wapilot.net/api/v2",
      fetchFn: fetchMock,
    });

    const results = await adapter.sendBatch([
      { to: "+201001234567", body: "Message 1" },
      { to: "+201112223334", body: "Message 2" },
    ]);

    expect(results).toEqual([
      { success: true, providerMessageId: "wapilot_campaign_42_0" },
      { success: true, providerMessageId: "wapilot_campaign_42_1" },
    ]);
    expect(calls).toHaveLength(3);
    expect(calls[0].url).toBe("https://api.wapilot.net/api/v2/campaigns");
    expect((calls[0].init?.headers as Record<string, string>).token).toBe("secret_token");
    expect(calls[0].init?.body).toBeInstanceOf(FormData);
    expect((calls[0].init?.body as FormData).getAll("instance_uns[]")).toEqual(["my_instance_un"]);

    expect(calls[1].url).toBe("https://api.wapilot.net/api/v2/campaigns/42/messages");
    expect(JSON.parse(String(calls[1].init?.body))).toEqual({
      messages: [
        { phone_number: "201001234567", text: "Message 1" },
        { phone_number: "201112223334", text: "Message 2" },
      ],
    });

    expect(calls[2].url).toBe("https://api.wapilot.net/api/v2/campaigns/42/start");
  });

  it("classifies 401/422 as permanent and 502/network errors as temporary", async () => {
    const adapter422 = new WaPilotAdapter({
      apiToken: "secret_token",
      instanceId: "inst_1",
      fetchFn: vi.fn(async () =>
        new Response(JSON.stringify({ message: "Validation failed" }), { status: 422 }),
      ),
    });
    const res422 = await adapter422.send({ to: "+201001234567", body: "Hi" });
    expect(res422).toEqual({ success: false, error: "Validation failed", permanent: true });

    const adapter502 = new WaPilotAdapter({
      apiToken: "secret_token",
      instanceId: "inst_1",
      fetchFn: vi.fn(async () => new Response("Bad Gateway", { status: 502 })),
    });
    const res502 = await adapter502.send({ to: "+201001234567", body: "Hi" });
    expect(res502).toEqual({ success: false, error: "HTTP 502", permanent: false });
  });
});
