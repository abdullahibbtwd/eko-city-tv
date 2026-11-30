import { SiteHeader } from "@/components/site-header";
import { getSession } from "@/server/auth/session";

export const instant = false;

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader
        user={
          session
            ? { name: session.user.name, email: session.user.email }
            : null
        }
      />
      {children}
    </div>
  );
}
