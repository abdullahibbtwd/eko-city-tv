"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { isBrandSlug } from "@/lib/brands";

export function PublicShell({
  user,
  children,
}: {
  user: { name: string; email: string } | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  const onBrandRoute = isBrandSlug(segment);

  return (
    <>
      {!onBrandRoute ? <SiteHeader user={user} /> : null}
      {children}
    </>
  );
}
