"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/eko", label: "EKO TV" },
  { href: "/city", label: "City TV" },
  { href: "/library", label: "My Library" },
];

export function SiteHeader({
  user,
}: {
  user: { name: string; email: string } | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function signOut() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="border-b border-[color:var(--brand-border,var(--border))] bg-[color:var(--brand-surface,var(--background))]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.18em] uppercase"
        >
          EKO / City
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground text-sm transition"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/account" className="text-sm">
                Account
              </Link>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={signOut}
              >
                Sign out
              </Button>
            </div>
          ) : (
            <Link href="/sign-in" className="text-sm font-medium">
              Sign in
            </Link>
          )}
        </nav>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <div
        className={cn(
          "border-t px-4 py-3 md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link href="/account" onClick={() => setOpen(false)}>
                Account
              </Link>
              <Button type="button" variant="outline" onClick={signOut}>
                Sign out
              </Button>
            </>
          ) : (
            <Link href="/sign-in" onClick={() => setOpen(false)}>
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
