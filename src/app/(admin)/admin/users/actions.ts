"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { ForbiddenError } from "@/server/auth/errors";
import { assignRole, removeRole, type BrandScope } from "@/server/auth/roles";
import { requireStaffTwoFactorEnrolled } from "@/server/auth/session";

function getClientIp(headerStore: Headers) {
  return (
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    null
  );
}

export async function assignRoleAction(formData: FormData) {
  const { session } = await requireStaffTwoFactorEnrolled();
  const headerStore = await headers();

  const targetUserId = String(formData.get("targetUserId") ?? "");
  const roleKey = String(formData.get("roleKey") ?? "");
  const scope = String(formData.get("scope") ?? "all") as BrandScope;

  if (!targetUserId || !roleKey) {
    return { ok: false as const, error: "Missing role assignment details." };
  }

  if (scope !== "all" && scope !== "eko" && scope !== "city") {
    return { ok: false as const, error: "Invalid brand scope." };
  }

  try {
    await assignRole({
      actorUserId: session.user.id,
      targetUserId,
      roleKey,
      scope,
      ip: getClientIp(headerStore),
    });
    revalidatePath("/admin/users");
    return { ok: true as const };
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return { ok: false as const, error: error.message };
    }
    throw error;
  }
}

export async function removeRoleAction(formData: FormData) {
  const { session } = await requireStaffTwoFactorEnrolled();
  const headerStore = await headers();
  const userRoleId = String(formData.get("userRoleId") ?? "");

  if (!userRoleId) {
    return { ok: false as const, error: "Missing role grant id." };
  }

  try {
    await removeRole({
      actorUserId: session.user.id,
      userRoleId,
      ip: getClientIp(headerStore),
    });
    revalidatePath("/admin/users");
    return { ok: true as const };
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return { ok: false as const, error: error.message };
    }
    throw error;
  }
}
