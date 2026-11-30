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

  it("writes an AuditLog row inside a transaction client", async () => {
    const operations: string[] = [];
    const create = vi.fn().mockImplementation(async () => {
      operations.push("audit.create");
      return { id: "audit_tx_1", action: "role.remove" };
    });
    const deleteGrant = vi.fn().mockImplementation(async () => {
      operations.push("userRole.delete");
      return { id: "grant_1" };
    });

    const tx = {
      userRole: { delete: deleteGrant },
      auditLog: { create },
    };

    // Mimic assign/remove role: mutate then audit with the same tx client
    await tx.userRole.delete({ where: { id: "grant_1" } });
    await writeAudit(
      {
        actorId: "user_1",
        action: "role.remove",
        entityType: "UserRole",
        entityId: "grant_1",
        before: { roleKey: "editor" },
        after: null,
      },
      tx as never,
    );

    expect(operations).toEqual(["userRole.delete", "audit.create"]);
    expect(create).toHaveBeenCalledOnce();
    expect(create.mock.calls[0]?.[0]).toMatchObject({
      data: {
        action: "role.remove",
        entityType: "UserRole",
        entityId: "grant_1",
      },
    });
  });
});
