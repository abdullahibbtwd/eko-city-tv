import { CategoryNav } from "@/components/landing/category-nav";
import { ContinueWatching } from "@/components/landing/continue-watching";
import { LandingHero } from "@/components/landing/hero";
import { LiveTv } from "@/components/landing/live-tv";
import { TrendingRail } from "@/components/landing/trending";

export default function HomePage() {
  return (
    <main className="bg-canvas flex flex-1 flex-col overflow-x-clip lg:h-[calc(100dvh-3.5rem)] lg:overflow-hidden">
      <CategoryNav />
      <LandingHero />

      <div className="mx-auto flex w-full max-w-[1560px] shrink-0 flex-col gap-5 px-4 py-5 sm:gap-6 sm:px-6 lg:gap-2.5 lg:px-10 lg:py-3 xl:gap-3 xl:py-3.5">
        <ContinueWatching />
        <TrendingRail />
        <LiveTv />
      </div>
    </main>
  );
}
