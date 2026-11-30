export default function CityHomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-6xl space-y-4">
        <p className="text-sm tracking-[0.24em] text-[color:var(--brand-primary)] uppercase">
          The City TV
        </p>
        <h1
          className="max-w-3xl text-5xl font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-city-display), sans-serif" }}
        >
          Urban culture, documentary and city life.
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg">
          Placeholder homepage. Real brand assets and curated modules arrive in
          later phases.
        </p>
      </div>
    </main>
  );
}
