import Link from "next/link";
import { redirect } from "next/navigation";
import {
  getSession,
  requireStaffTwoFactorEnrolled,
} from "@/server/auth/session";

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/sign-in");
  }

  const { principal } = await requireStaffTwoFactorEnrolled();

  if (principal.grants.length === 0) {
    return (
      <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold">Not allowed</h1>
        <p className="text-muted-foreground">
          Your account is signed in, but it does not have permission to access
          the admin area.
        </p>
        <Link href="/" className="underline underline-offset-4">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-semibold">
              Admin
            </Link>
            <Link
              href="/admin/users"
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              Users
            </Link>
          </div>
          <Link href="/" className="text-sm underline underline-offset-4">
            View site
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
