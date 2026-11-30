import { describe, expect, it, vi } from "vitest";
import { writeAudit } from "@/server/audit";

describe("writeAudit", () => {
  it("writes an AuditLog row through the provided client", async () => {
    const create = vi.fn().mockResolvedValue({
      id: "audit_1",
      action: "role.assign",
    });

    const tx = {
      auditLog: { create },
    };

    const result = await writeAudit(
      {
        actorId: "user_1",
        action: "role.assign",
        entityType: "UserRole",
        entityId: "grant_1",
        brandId: null,
        before: null,
        after: { roleKey: "editor" },
        reason: "test",
        ip: "127.0.0.1",
      },
      tx as never,
    );

    expect(create).toHaveBeenCalledOnce();
    expect(create).toHaveBeenCalledWith({
      data: {
        actorId: "user_1",
        action: "role.assign",
        entityType: "UserRole",
        entityId: "grant_1",
        brandId: null,
        before: undefined,
        after: { roleKey: "editor" },
        reason: "test",
        ip: "127.0.0.1",
      },
    });
    expect(result).toEqual({ id: "audit_1", action: "role.assign" });
  });
});
