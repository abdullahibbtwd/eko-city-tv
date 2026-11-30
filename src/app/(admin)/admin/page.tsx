import Link from "next/link";
import { requireStaffTwoFactorEnrolled } from "@/server/auth/session";
import { can } from "@/server/auth/rbac";

export default async function AdminHomePage() {
  const { principal } = await requireStaffTwoFactorEnrolled();

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <p className="text-muted-foreground">
        Foundation admin area. Content, media and commerce tools come later.
      </p>
      {can(principal, "user.view") ? (
        <Link href="/admin/users" className="underline underline-offset-4">
          Manage users and roles
        </Link>
      ) : (
        <p className="text-muted-foreground text-sm">
          You do not have user.view, so the users list is hidden.
        </p>
      )}
    </div>
  );
}
