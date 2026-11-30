import { redirect } from "next/navigation";
import { UsersAdmin } from "@/components/admin/users-admin";
import { can } from "@/server/auth/rbac";
import { listAssignableRoles, listUsersForAdmin } from "@/server/auth/roles";
import { requireStaffTwoFactorEnrolled } from "@/server/auth/session";

export default async function AdminUsersPage() {
  const { session, principal } = await requireStaffTwoFactorEnrolled();

  if (!can(principal, "user.view")) {
    redirect("/admin/not-allowed");
  }

  const users = await listUsersForAdmin(session.user.id);
  const canAssign = can(principal, "role.assign");
  const roles = canAssign ? await listAssignableRoles(session.user.id) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Users</h1>
        <p className="text-muted-foreground">
          View accounts and manage brand-scoped role grants.
        </p>
      </div>
      <UsersAdmin users={users} roles={roles} canAssign={canAssign} />
    </div>
  );
}
