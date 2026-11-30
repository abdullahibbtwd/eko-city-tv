import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  loadPrincipal,
  principalHasAnyStaffRole,
  type Principal,
} from "@/server/auth/rbac";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireSession() {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }
  return session;
}

export async function requirePrincipal(): Promise<{
  session: NonNullable<Awaited<ReturnType<typeof getSession>>>;
  principal: Principal;
}> {
  const session = await requireSession();
  const principal = await loadPrincipal(session.user.id);
  return { session, principal };
}

/**
 * Staff must enrol 2FA before using admin.
 * Enrolment itself uses requirePrincipal() only — never this helper —
 * so the first super_admin cannot be locked out before finishing 2FA setup.
 */
export async function requireStaffTwoFactorEnrolled() {
  const { session, principal } = await requirePrincipal();

  if (principalHasAnyStaffRole(principal) && !session.user.twoFactorEnabled) {
    redirect("/two-factor/enroll");
  }

  return { session, principal };
}
