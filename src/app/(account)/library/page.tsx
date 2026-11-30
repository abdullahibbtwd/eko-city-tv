import Link from "next/link";
import { requireSession } from "@/server/auth/session";

export default async function LibraryPage() {
  await requireSession();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold">My Library</h1>
      <p className="text-muted-foreground mt-3">
        Purchases, subscriptions and continue-watching arrive in a later phase.
      </p>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4">
        Back home
      </Link>
    </main>
  );
}
