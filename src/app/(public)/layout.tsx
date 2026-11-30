import { PublicShell } from "@/components/public-shell";
import { getSession } from "@/server/auth/session";

export const instant = false;

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="relative flex min-h-full flex-1 flex-col">
      <PublicShell
        user={
          session
            ? { name: session.user.name, email: session.user.email }
            : null
        }
      >
        {children}
      </PublicShell>
    </div>
  );
}
