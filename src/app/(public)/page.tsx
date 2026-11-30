import { CategoryNav } from "@/components/landing/category-nav";
import { ContinueWatching } from "@/components/landing/continue-watching";
import { LandingHero } from "@/components/landing/hero";
import { LiveTv } from "@/components/landing/live-tv";
import { SiteFooter } from "@/components/landing/site-footer";
import { TrendingRail } from "@/components/landing/trending";

export default function HomePage() {
  return (
    <main className="bg-canvas flex flex-1 flex-col overflow-x-clip">
      <CategoryNav />
      <LandingHero />

      <div className="mx-auto flex w-full max-w-[1560px] flex-col gap-10 px-4 py-8 sm:gap-12 sm:px-6 sm:py-12 lg:gap-14 lg:px-10">
        <ContinueWatching />
        <TrendingRail />
        <LiveTv />
      </div>

      <SiteFooter />
    </main>
  );
}
