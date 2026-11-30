"use client";

import { useState, useTransition } from "react";
import {
  assignRoleAction,
  removeRoleAction,
} from "@/app/(admin)/admin/users/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type RoleOption = {
  id: string;
  key: string;
  name: string;
  description: string | null;
};

type UserRow = {
  id: string;
  name: string;
  email: string;
  status: string;
  emailVerified: boolean;
  twoFactorEnabled: boolean | null;
  userRoles: Array<{
    id: string;
    brandId: string | null;
    role: { id: string; key: string; name: string };
    brand: { id: string; slug: string; name: string } | null;
  }>;
};

export function UsersAdmin({
  users,
  roles,
  canAssign,
}: {
  users: UserRow[];
  roles: RoleOption[];
  canAssign: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  function onAssign(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await assignRoleAction(formData);
      if (!result.ok) setError(result.error);
    });
  }

  function onRemoveConfirmed() {
    if (!confirmRemoveId) return;
    const formData = new FormData();
    formData.set("userRoleId", confirmRemoveId);
    setError(null);
    startTransition(async () => {
      const result = await removeRoleAction(formData);
      if (!result.ok) setError(result.error);
      setConfirmRemoveId(null);
    });
  }

  return (
    <div className="space-y-4">
      {error ? <p className="text-destructive text-sm">{error}</p> : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Roles</TableHead>
            {canAssign ? <TableHead>Assign</TableHead> : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="font-medium">{user.name}</div>
                <div className="text-muted-foreground text-xs">
                  {user.email}
                </div>
              </TableCell>
              <TableCell>
                <div>{user.status}</div>
                <div className="text-muted-foreground text-xs">
                  {user.emailVerified ? "Verified" : "Unverified"}
                  {user.twoFactorEnabled ? " · 2FA" : ""}
                </div>
              </TableCell>
              <TableCell>
                <ul className="space-y-2">
                  {user.userRoles.length === 0 ? (
                    <li className="text-muted-foreground text-xs">None</li>
                  ) : (
                    user.userRoles.map((grant) => (
                      <li
                        key={grant.id}
                        className="flex items-center justify-between gap-2 text-sm"
                      >
                        <span>
                          {grant.role.name} ·{" "}
                          {grant.brand?.name ?? "All brands"}
                        </span>
                        {canAssign ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="xs"
                            disabled={pending}
                            onClick={() => setConfirmRemoveId(grant.id)}
                          >
                            Remove
                          </Button>
                        ) : null}
                      </li>
                    ))
                  )}
                </ul>
              </TableCell>
              {canAssign ? (
                <TableCell>
                  <form action={onAssign} className="flex flex-col gap-2">
                    <input type="hidden" name="targetUserId" value={user.id} />
                    <select
                      name="roleKey"
                      className="bg-background h-8 rounded-md border px-2 text-sm"
                      defaultValue={roles[0]?.key}
                      required
                    >
                      {roles.map((role) => (
                        <option key={role.id} value={role.key}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                    <select
                      name="scope"
                      className="bg-background h-8 rounded-md border px-2 text-sm"
                      defaultValue="all"
                    >
                      <option value="all">All brands</option>
                      <option value="eko">EKO TV</option>
                      <option value="city">City TV</option>
                    </select>
                    <Button type="submit" size="sm" disabled={pending}>
                      Assign
                    </Button>
                  </form>
                </TableCell>
              ) : null}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog
        open={Boolean(confirmRemoveId)}
        onOpenChange={(open) => {
          if (!open) setConfirmRemoveId(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove role?</DialogTitle>
            <DialogDescription>
              This removes the role grant immediately and writes an audit log
              entry.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmRemoveId(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={pending}
              onClick={onRemoveConfirmed}
            >
              Remove role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
