import { describe, expect, it } from "vitest";
import { ROUTES } from "@/lib/routes/registry";
import {
  PERMISSION_RESOURCES,
  assertOwner,
  authorize,
  isAllowed,
  type Permission,
  type Scope,
} from "@/modules/tenancy/types";

// Generated from src/lib/routes/registry.ts by scripts/generate-permission-matrix.ts
// Do not edit by hand. Regenerate with: npm run matrix:generate

/** Actions an assistant can never hold, even with a grant row (ADR-0041). */
const ASSISTANT_ALWAYS_DENIED: ReadonlySet<string> = new Set(["team:write"]);

function scope(role: "owner" | "assistant", permissions: Permission[] = []): Scope {
  return {
    workspaceId: "00000000-0000-4000-8000-000000000001",
    actorUserId: `${role}-user`,
    actorDisplayName: role,
    role,
    permissions: new Set(permissions),
  };
}

type Resource = (typeof PERMISSION_RESOURCES)[number];
function parsePermission(permission: string): [Resource, "read" | "write"] {
  const [resource, action] = permission.split(":") as [Resource, "read" | "write"];
  return [resource, action];
}

describe("generated permission matrix", () => {
  it("covers every registered route", () => {
    expect(ROUTES).toHaveLength(149);
  });

  it("uses only known permission resources", () => {
    for (const route of ROUTES) {
      const declared =
        typeof route.permission === "string"
          ? [route.permission]
          : Object.values(route.permission ?? {});
      for (const permission of declared) {
        const [resource, action] = parsePermission(permission);
        expect(PERMISSION_RESOURCES).toContain(resource);
        expect(["read", "write"]).toContain(action);
      }
    }
  });

  it("lets the owner perform every declared permission", () => {
    for (const route of ROUTES) {
      const declared =
        typeof route.permission === "string"
          ? [route.permission]
          : Object.values(route.permission ?? {});
      for (const permission of declared) {
        expect(isAllowed(scope("owner"), ...parsePermission(permission))).toBe(true);
      }
    }
  });

  describe("/healthz", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/healthz");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/readyz", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/readyz");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/auth/[...all]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/auth/[...all]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/workspace", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies an assistant without settings:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/workspace/switch", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/workspace/switch");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/team", () => {
    it("denies an assistant without team:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:read"))).toThrow();
    });
    it("allows an assistant granted team:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:read" as Permission]),
        ...parsePermission("team:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:read"));
    });
    it("allows the owner team:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:read"))).not.toThrow();
    });
    it("denies an assistant without team:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/invitations/accept", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/team/invitations/accept");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/team/invitations/[invitationId]/resend", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/invitations/[invitationId]/revoke", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/members/[memberId]/permissions", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/members/[memberId]/suspend", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/members/[memberId]/reactivate", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/team/members/[memberId]", () => {
    it("denies an assistant without team:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("team:write"))).toThrow();
    });
    it("allows an assistant granted team:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["team:write" as Permission]),
        ...parsePermission("team:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("team:write"));
    });
    it("allows the owner team:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("team:write"))).not.toThrow();
    });
  });
  describe("/api/audit", () => {
    it("denies an assistant without audit:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("audit:read"))).toThrow();
    });
    it("allows an assistant granted audit:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["audit:read" as Permission]),
        ...parsePermission("audit:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("audit:read"));
    });
    it("allows the owner audit:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("audit:read"))).not.toThrow();
    });
  });
  describe("/api/search", () => {
    it("denies an assistant without students:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
  });
  describe("/api/portal/students/[studentId]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/students/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/students", () => {
    it("denies an assistant without students:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
    it("denies an assistant without students:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]", () => {
    it("denies an assistant without students:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
    it("denies an assistant without students:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
    it("denies an assistant without students:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/qr", () => {
    it("denies an assistant without students:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
    it("denies an assistant without students:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
    it("denies an assistant without students:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/import/preview", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/import/commit", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/export", () => {
    it("denies an assistant without students:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
  });
  describe("/api/payments", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
    it("denies owner-only access to an assistant with every permission", () => {
      const all = [...PERMISSION_RESOURCES].flatMap((resource) => [
        `${resource}:read` as Permission,
        `${resource}:write` as Permission,
      ]);
      expect(() => assertOwner(scope("assistant", all))).toThrow();
    });
    it("allows owner-only access to the owner", () => {
      expect(() => assertOwner(scope("owner"))).not.toThrow();
    });
  });
  describe("/api/billing", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
    it("denies owner-only access to an assistant with every permission", () => {
      const all = [...PERMISSION_RESOURCES].flatMap((resource) => [
        `${resource}:read` as Permission,
        `${resource}:write` as Permission,
      ]);
      expect(() => assertOwner(scope("assistant", all))).toThrow();
    });
    it("allows owner-only access to the owner", () => {
      expect(() => assertOwner(scope("owner"))).not.toThrow();
    });
  });
  describe("/api/billing/evidence", () => {
    it("denies an assistant without settings:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
    it("denies owner-only access to an assistant with every permission", () => {
      const all = [...PERMISSION_RESOURCES].flatMap((resource) => [
        `${resource}:read` as Permission,
        `${resource}:write` as Permission,
      ]);
      expect(() => assertOwner(scope("assistant", all))).toThrow();
    });
    it("allows owner-only access to the owner", () => {
      expect(() => assertOwner(scope("owner"))).not.toThrow();
    });
  });
  describe("/api/reports", () => {
    it("denies an assistant without exports:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("exports:read"))).toThrow();
    });
    it("allows an assistant granted exports:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["exports:read" as Permission]),
        ...parsePermission("exports:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("exports:read"));
    });
    it("allows the owner exports:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("exports:read"))).not.toThrow();
    });
  });
  describe("/api/reports/export", () => {
    it("denies an assistant without exports:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("exports:write"))).toThrow();
    });
    it("allows an assistant granted exports:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["exports:write" as Permission]),
        ...parsePermission("exports:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("exports:write"));
    });
    it("allows the owner exports:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("exports:write"))).not.toThrow();
    });
  });
  describe("/api/reports/exports/[exportId]", () => {
    it("denies an assistant without exports:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("exports:read"))).toThrow();
    });
    it("allows an assistant granted exports:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["exports:read" as Permission]),
        ...parsePermission("exports:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("exports:read"));
    });
    it("allows the owner exports:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("exports:read"))).not.toThrow();
    });
  });
  describe("/api/reports/exports/[exportId]/download", () => {
    it("denies an assistant without exports:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("exports:read"))).toThrow();
    });
    it("allows an assistant granted exports:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["exports:read" as Permission]),
        ...parsePermission("exports:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("exports:read"));
    });
    it("allows the owner exports:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("exports:read"))).not.toThrow();
    });
  });
  describe("/api/worker/reports", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/reports");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/workspace/backup", () => {
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/workspace/archive/[jobId]", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
  });
  describe("/api/workspace/archive/[jobId]/download", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
  });
  describe("/api/workspace/restore/preview", () => {
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/workspace/restore", () => {
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/worker/archive", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/archive");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/students/template", () => {
    it("denies an assistant without students:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
  });
  describe("/api/terms", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies an assistant without settings:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/terms/[termId]", () => {
    it("denies an assistant without settings:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies an assistant without settings:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
    it("denies an assistant without settings:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:write"))).toThrow();
    });
    it("allows an assistant granted settings:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:write" as Permission]),
        ...parsePermission("settings:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:write"));
    });
    it("allows the owner settings:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:write"))).not.toThrow();
    });
  });
  describe("/api/performance/overview", () => {
    it("denies an assistant without grades:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
  });
  describe("/api/performance/settings", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/performance/bulk-grades/form", () => {
    it("denies an assistant without grades:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
  });
  describe("/api/performance/students/[studentId]", () => {
    it("denies an assistant without grades:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
  });
  describe("/api/performance/classes/[groupId]", () => {
    it("denies an assistant without grades:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
  });
  describe("/api/performance/risks/acknowledge", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/performance/students/[studentId]/progress", () => {
    it("denies an assistant without grades:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
  });
  describe("/api/performance/students/[studentId]/topic-results", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/performance/report-notes", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/performance/bulk-grades", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/portal/parent/performance", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent/performance");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/groups", () => {
    it("denies an assistant without groups:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:read"))).toThrow();
    });
    it("allows an assistant granted groups:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:read" as Permission]),
        ...parsePermission("groups:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:read"));
    });
    it("allows the owner groups:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:read"))).not.toThrow();
    });
    it("denies an assistant without groups:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:write"))).toThrow();
    });
    it("allows an assistant granted groups:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:write" as Permission]),
        ...parsePermission("groups:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:write"));
    });
    it("allows the owner groups:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:write"))).not.toThrow();
    });
  });
  describe("/api/groups/[groupId]", () => {
    it("denies an assistant without groups:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:read"))).toThrow();
    });
    it("allows an assistant granted groups:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:read" as Permission]),
        ...parsePermission("groups:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:read"));
    });
    it("allows the owner groups:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:read"))).not.toThrow();
    });
    it("denies an assistant without groups:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:write"))).toThrow();
    });
    it("allows an assistant granted groups:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:write" as Permission]),
        ...parsePermission("groups:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:write"));
    });
    it("allows the owner groups:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:write"))).not.toThrow();
    });
    it("denies an assistant without groups:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:write"))).toThrow();
    });
    it("allows an assistant granted groups:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:write" as Permission]),
        ...parsePermission("groups:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:write"));
    });
    it("allows the owner groups:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:write"))).not.toThrow();
    });
  });
  describe("/api/groups/[groupId]/enroll", () => {
    it("denies an assistant without groups:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:write"))).toThrow();
    });
    it("allows an assistant granted groups:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:write" as Permission]),
        ...parsePermission("groups:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:write"));
    });
    it("allows the owner groups:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:write"))).not.toThrow();
    });
  });
  describe("/api/groups/[groupId]/transfer", () => {
    it("denies an assistant without groups:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("groups:write"))).toThrow();
    });
    it("allows an assistant granted groups:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["groups:write" as Permission]),
        ...parsePermission("groups:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("groups:write"));
    });
    it("allows the owner groups:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("groups:write"))).not.toThrow();
    });
  });
  describe("/api/sessions", () => {
    it("denies an assistant without sessions:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:read"))).toThrow();
    });
    it("allows an assistant granted sessions:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:read" as Permission]),
        ...parsePermission("sessions:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:read"));
    });
    it("allows the owner sessions:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:read"))).not.toThrow();
    });
    it("denies an assistant without sessions:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]", () => {
    it("denies an assistant without sessions:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:read"))).toThrow();
    });
    it("allows an assistant granted sessions:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:read" as Permission]),
        ...parsePermission("sessions:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:read"));
    });
    it("allows the owner sessions:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:read"))).not.toThrow();
    });
    it("denies an assistant without sessions:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/attendance", () => {
    it("denies an assistant without sessions:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:read"))).toThrow();
    });
    it("allows an assistant granted sessions:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:read" as Permission]),
        ...parsePermission("sessions:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:read"));
    });
    it("allows the owner sessions:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:read"))).not.toThrow();
    });
    it("denies an assistant without sessions:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/attendees", () => {
    it("denies an assistant without sessions:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
    it("denies an assistant without sessions:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/attendance/qr", () => {
    it("denies an assistant without sessions:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/attendance/scan", () => {
    it("denies an assistant without sessions:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/revenue", () => {
    it("denies an assistant without sessions:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:read"))).toThrow();
    });
    it("allows an assistant granted sessions:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:read" as Permission]),
        ...parsePermission("sessions:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:read"));
    });
    it("allows the owner sessions:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:read"))).not.toThrow();
    });
    it("denies owner-only access to an assistant with every permission", () => {
      const all = [...PERMISSION_RESOURCES].flatMap((resource) => [
        `${resource}:read` as Permission,
        `${resource}:write` as Permission,
      ]);
      expect(() => assertOwner(scope("assistant", all))).toThrow();
    });
    it("allows owner-only access to the owner", () => {
      expect(() => assertOwner(scope("owner"))).not.toThrow();
    });
  });
  describe("/api/sessions/[sessionId]/homework/[homeworkId]", () => {
    it("denies an assistant without sessions:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:read"))).toThrow();
    });
    it("allows an assistant granted sessions:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:read" as Permission]),
        ...parsePermission("sessions:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:read"));
    });
    it("allows the owner sessions:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:read"))).not.toThrow();
    });
    it("denies an assistant without sessions:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("sessions:write"))).toThrow();
    });
    it("allows an assistant granted sessions:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["sessions:write" as Permission]),
        ...parsePermission("sessions:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("sessions:write"));
    });
    it("allows the owner sessions:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("sessions:write"))).not.toThrow();
    });
  });
  describe("/api/files", () => {
    it("denies an assistant without files:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:read"))).toThrow();
    });
    it("allows an assistant granted files:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:read" as Permission]),
        ...parsePermission("files:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:read"));
    });
    it("allows the owner files:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:read"))).not.toThrow();
    });
    it("denies an assistant without files:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
  });
  describe("/api/files/[fileId]", () => {
    it("denies an assistant without files:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
  });
  describe("/api/files/[fileId]/scan", () => {
    it("denies an assistant without files:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
  });
  describe("/api/files/[fileId]/download", () => {
    it("denies an assistant without files:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:read"))).toThrow();
    });
    it("allows an assistant granted files:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:read" as Permission]),
        ...parsePermission("files:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:read"));
    });
    it("allows the owner files:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:read"))).not.toThrow();
    });
  });
  describe("/api/files/local-download", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/files/local-download");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/files/[fileId]/download", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/files/[fileId]/download");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/homework", () => {
    it("denies an assistant without homework:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("homework:read"))).toThrow();
    });
    it("allows an assistant granted homework:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["homework:read" as Permission]),
        ...parsePermission("homework:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("homework:read"));
    });
    it("allows the owner homework:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("homework:read"))).not.toThrow();
    });
    it("denies an assistant without homework:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("homework:write"))).toThrow();
    });
    it("allows an assistant granted homework:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["homework:write" as Permission]),
        ...parsePermission("homework:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("homework:write"));
    });
    it("allows the owner homework:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("homework:write"))).not.toThrow();
    });
  });
  describe("/api/homework/resources", () => {
    it("denies an assistant without homework:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("homework:read"))).toThrow();
    });
    it("allows an assistant granted homework:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["homework:read" as Permission]),
        ...parsePermission("homework:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("homework:read"));
    });
    it("allows the owner homework:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("homework:read"))).not.toThrow();
    });
  });
  describe("/api/homework/[homeworkId]", () => {
    it("denies an assistant without homework:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("homework:write"))).toThrow();
    });
    it("allows an assistant granted homework:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["homework:write" as Permission]),
        ...parsePermission("homework:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("homework:write"));
    });
    it("allows the owner homework:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("homework:write"))).not.toThrow();
    });
  });
  describe("/api/homework/[homeworkId]/submissions/[studentId]", () => {
    it("denies an assistant without homework:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("homework:write"))).toThrow();
    });
    it("allows an assistant granted homework:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["homework:write" as Permission]),
        ...parsePermission("homework:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("homework:write"));
    });
    it("allows the owner homework:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("homework:write"))).not.toThrow();
    });
  });
  describe("/api/assessments", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/assessments/[assessmentId]", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/assessments/[assessmentId]/results/[studentId]", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/follow-ups", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/follow-ups/[followUpId]", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/attendance/scan", () => {
    it("denies an assistant without attendance:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("attendance:write"))).toThrow();
    });
    it("allows an assistant granted attendance:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["attendance:write" as Permission]),
        ...parsePermission("attendance:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("attendance:write"));
    });
    it("allows the owner attendance:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("attendance:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/outbox", () => {
    it("denies an assistant without messages:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
  });
  describe("/api/messaging/outbox/[id]/retry", () => {
    it("denies an assistant without messages:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/guardians", () => {
    it("denies an assistant without messages:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
    it("denies an assistant without messages:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/logs", () => {
    it("denies an assistant without messages:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
  });
  describe("/api/attendance/notifications/enqueue", () => {
    it("denies an assistant without attendance:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("attendance:write"))).toThrow();
    });
    it("allows an assistant granted attendance:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["attendance:write" as Permission]),
        ...parsePermission("attendance:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("attendance:write"));
    });
    it("allows the owner attendance:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("attendance:write"))).not.toThrow();
    });
  });
  describe("/api/notifications", () => {
    it("denies an assistant without messages:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
  });
  describe("/api/notifications/rules-settings", () => {
    it("denies an assistant without messages:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
    it("denies an assistant without messages:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/notifications/[notificationId]/read", () => {
    it("denies an assistant without messages:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/notifications/read-all", () => {
    it("denies an assistant without messages:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/worker/outbox", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/outbox");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/worker/notifications", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/worker/notifications");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/messaging/settings", () => {
    it("denies an assistant without messages:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
    it("denies an assistant without messages:write (PUT)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (PUT)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (PUT)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/weekly-reports", () => {
    it("denies an assistant without messages:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:read"))).toThrow();
    });
    it("allows an assistant granted messages:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:read" as Permission]),
        ...parsePermission("messages:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:read"));
    });
    it("allows the owner messages:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:read"))).not.toThrow();
    });
    it("denies an assistant without messages:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
    it("denies an assistant without messages:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/test-message", () => {
    it("denies an assistant without messages:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("messages:write"))).toThrow();
    });
    it("allows an assistant granted messages:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["messages:write" as Permission]),
        ...parsePermission("messages:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("messages:write"));
    });
    it("allows the owner messages:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("messages:write"))).not.toThrow();
    });
  });
  describe("/api/messaging/webhook", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/messaging/webhook");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/students/[studentId]/portal-access", () => {
    it("denies an assistant without students:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
    it("denies an assistant without students:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/portal-access/credential", () => {
    it("denies an assistant without students:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:read"))).toThrow();
    });
    it("allows an assistant granted students:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:read" as Permission]),
        ...parsePermission("students:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:read"));
    });
    it("allows the owner students:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:read"))).not.toThrow();
    });
    it("denies an assistant without students:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/portal-access/credential/regenerate", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/portal-access/credential/status", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/portal-access/invitations/[invitationId]/revoke", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/students/[studentId]/portal-access/grants/[grantId]", () => {
    it("denies an assistant without students:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("students:write"))).toThrow();
    });
    it("allows an assistant granted students:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["students:write" as Permission]),
        ...parsePermission("students:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("students:write"));
    });
    it("allows the owner students:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("students:write"))).not.toThrow();
    });
  });
  describe("/api/portal/invitations/[token]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/invitations/[token]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/invitations/accept", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/invitations/accept");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/parent", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/parent/children/[studentId]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/parent/children/[studentId]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student/homework/[homeworkId]/submit", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/homework/[homeworkId]/submit");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student/homework/[homeworkId]/files/[fileId]/download", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/homework/[homeworkId]/files/[fileId]/download");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/attendance/checkin", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/attendance/checkin");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/notifications", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/notifications");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/notifications/[notificationId]/read", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/notifications/[notificationId]/read");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/push", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/push");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/videos", () => {
    it("denies an assistant without files:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:read"))).toThrow();
    });
    it("allows an assistant granted files:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:read" as Permission]),
        ...parsePermission("files:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:read"));
    });
    it("allows the owner files:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:read"))).not.toThrow();
    });
    it("denies an assistant without files:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
  });
  describe("/api/videos/[videoId]", () => {
    it("denies an assistant without files:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
    it("denies an assistant without files:write (DELETE)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:write"))).toThrow();
    });
    it("allows an assistant granted files:write (DELETE)", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:write" as Permission]),
        ...parsePermission("files:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:write"));
    });
    it("allows the owner files:write (DELETE)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:write"))).not.toThrow();
    });
  });
  describe("/api/videos/[videoId]/playback", () => {
    it("denies an assistant without files:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("files:read"))).toThrow();
    });
    it("allows an assistant granted files:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["files:read" as Permission]),
        ...parsePermission("files:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("files:read"));
    });
    it("allows the owner files:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("files:read"))).not.toThrow();
    });
  });
  describe("/api/videos/webhook", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/videos/webhook");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/videos/[videoId]/playback", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/videos/[videoId]/playback");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/forms", () => {
    it("denies an assistant without forms:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:read"))).toThrow();
    });
    it("allows an assistant granted forms:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:read" as Permission]),
        ...parsePermission("forms:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:read"));
    });
    it("allows the owner forms:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:read"))).not.toThrow();
    });
    it("denies an assistant without forms:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]", () => {
    it("denies an assistant without forms:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:read"))).toThrow();
    });
    it("allows an assistant granted forms:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:read" as Permission]),
        ...parsePermission("forms:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:read"));
    });
    it("allows the owner forms:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:read"))).not.toThrow();
    });
    it("denies an assistant without forms:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/settings", () => {
    it("denies an assistant without forms:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/publish", () => {
    it("denies an assistant without forms:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/archive", () => {
    it("denies an assistant without forms:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/duplicate", () => {
    it("denies an assistant without forms:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:write"))).toThrow();
    });
    it("allows an assistant granted forms:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:write" as Permission]),
        ...parsePermission("forms:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:write"));
    });
    it("allows the owner forms:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:write"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/submissions", () => {
    it("denies an assistant without forms:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:read"))).toThrow();
    });
    it("allows an assistant granted forms:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:read" as Permission]),
        ...parsePermission("forms:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:read"));
    });
    it("allows the owner forms:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:read"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/submissions/[submissionId]", () => {
    it("denies an assistant without forms:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:read"))).toThrow();
    });
    it("allows an assistant granted forms:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:read" as Permission]),
        ...parsePermission("forms:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:read"));
    });
    it("allows the owner forms:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:read"))).not.toThrow();
    });
  });
  describe("/api/forms/[formId]/analytics", () => {
    it("denies an assistant without forms:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("forms:read"))).toThrow();
    });
    it("allows an assistant granted forms:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["forms:read" as Permission]),
        ...parsePermission("forms:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("forms:read"));
    });
    it("allows the owner forms:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("forms:read"))).not.toThrow();
    });
  });
  describe("/api/forms/public/[formId]/submit", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/public/[formId]/submit");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/forms/public/[formId]/upload", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/forms/public/[formId]/upload");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/exams", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (POST)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (POST)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (POST)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/exams/[examId]", () => {
    it("denies an assistant without grades:read (GET)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:read"))).toThrow();
    });
    it("allows an assistant granted grades:read (GET)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:read" as Permission]),
        ...parsePermission("grades:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:read"));
    });
    it("allows the owner grades:read (GET)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:read"))).not.toThrow();
    });
    it("denies an assistant without grades:write (PATCH)", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write (PATCH)", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write (PATCH)", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/exams/[examId]/attempts/[attemptId]/grade", () => {
    it("denies an assistant without grades:write", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("grades:write"))).toThrow();
    });
    it("allows an assistant granted grades:write", () => {
      const allowed = isAllowed(
        scope("assistant", ["grades:write" as Permission]),
        ...parsePermission("grades:write"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("grades:write"));
    });
    it("allows the owner grades:write", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("grades:write"))).not.toThrow();
    });
  });
  describe("/api/exams/public/[token]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/[token]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/exams/public/identify", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/identify");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/exams/public/responses", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/responses");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/exams/public/submit", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/submit");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/exams/public/status", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/exams/public/status");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student/exams", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student/exams/[examId]/attempts", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams/[examId]/attempts");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/portal/student/exams/[examId]/attempts/[attemptId]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/portal/student/exams/[examId]/attempts/[attemptId]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/workspace/subscription", () => {
    it("denies an assistant without settings:read", () => {
      expect(() => authorize(scope("assistant"), ...parsePermission("settings:read"))).toThrow();
    });
    it("allows an assistant granted settings:read", () => {
      const allowed = isAllowed(
        scope("assistant", ["settings:read" as Permission]),
        ...parsePermission("settings:read"),
      );
      expect(allowed).toBe(!ASSISTANT_ALWAYS_DENIED.has("settings:read"));
    });
    it("allows the owner settings:read", () => {
      expect(() => authorize(scope("owner"), ...parsePermission("settings:read"))).not.toThrow();
    });
    it("denies owner-only access to an assistant with every permission", () => {
      const all = [...PERMISSION_RESOURCES].flatMap((resource) => [
        `${resource}:read` as Permission,
        `${resource}:write` as Permission,
      ]);
      expect(() => assertOwner(scope("assistant", all))).toThrow();
    });
    it("allows owner-only access to the owner", () => {
      expect(() => assertOwner(scope("owner"))).not.toThrow();
    });
  });
  describe("/api/platform-admin/overview", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/overview");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/workspaces/[workspaceId]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/workspaces/[workspaceId]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/config", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/config");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/exemptions", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/exemptions");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/exemptions/[exemptionId]", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/exemptions/[exemptionId]");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/adjustments", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/adjustments");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/review", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/review");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/evidence", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/evidence");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/submissions/[submissionId]/release", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/submissions/[submissionId]/release");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
  describe("/api/platform-admin/billing/cycle", () => {
    it("is registered without a workspace permission grant", () => {
      const route = ROUTES.find((entry) => entry.path === "/api/platform-admin/billing/cycle");
      expect(route).toBeDefined();
      expect(route?.access).not.toBe("workspace");
    });
  });
});
