import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.18),transparent_35%)]" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-10 px-4 py-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold tracking-[0.24em] uppercase">
            EKO TV / City TV
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            One platform. Two brands.
          </h1>
          <p className="text-muted-foreground max-w-xl text-lg">
            Choose a destination to explore each station&apos;s content. Your
            account works across both.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/eko"
            className="rounded-2xl bg-[linear-gradient(135deg,#14532d,#166534)] p-8 text-white transition hover:brightness-110"
          >
            <div className="text-sm tracking-[0.2em] uppercase opacity-80">
              Brand
            </div>
            <div className="mt-3 text-3xl font-semibold">EKO TV</div>
            <p className="mt-2 text-sm text-white/80">
              Enter the EKO TV homepage.
            </p>
          </Link>
          <Link
            href="/city"
            className="rounded-2xl bg-[linear-gradient(135deg,#0c4a6e,#0369a1)] p-8 text-white transition hover:brightness-110"
          >
            <div className="text-sm tracking-[0.2em] uppercase opacity-80">
              Brand
            </div>
            <div className="mt-3 text-3xl font-semibold">The City TV</div>
            <p className="mt-2 text-sm text-white/80">
              Enter The City TV homepage.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
