import { redirect } from "next/navigation";
import { TwoFactorEnrollForm } from "@/components/auth/two-factor-enroll-form";
import { AuthShell } from "@/components/auth/auth-shell";
import { requirePrincipal } from "@/server/auth/session";
import { principalHasAnyStaffRole } from "@/server/auth/rbac";

export const instant = false;

export default async function TwoFactorEnrollPage() {
  const { session, principal } = await requirePrincipal();

  if (session.user.twoFactorEnabled) {
    redirect(principalHasAnyStaffRole(principal) ? "/admin" : "/");
  }

  const isStaff = principalHasAnyStaffRole(principal);

  return (
    <AuthShell
      title="Set up two-factor authentication"
      description={
        isStaff
          ? "Staff accounts must enrol an authenticator app before continuing."
          : "Add an authenticator app to protect your account."
      }
    >
      <TwoFactorEnrollForm />
    </AuthShell>
  );
}
