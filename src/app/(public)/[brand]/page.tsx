import { notFound } from "next/navigation";
import { StationExperience } from "@/components/brand/station-experience";
import { SiteFooter } from "@/components/landing/site-footer";
import {
  getBrandContinueWatching,
  getBrandHeroSlides,
  getBrandLiveChannels,
  getBrandTheme,
  getBrandTrending,
  isBrandSlug,
} from "@/lib/brands";

export const instant = false;

export default async function BrandHomePage({
  params,
}: {
  params: Promise<{ brand: string }>;
}) {
  const { brand: slug } = await params;
  if (!isBrandSlug(slug)) notFound();

  const brand = getBrandTheme(slug);

  return (
    <main className="flex flex-1 flex-col overflow-x-clip bg-[var(--brand-canvas)] text-[var(--brand-ink)]">
      <StationExperience
        brand={brand}
        slides={getBrandHeroSlides(slug)}
        continueItems={getBrandContinueWatching(slug)}
        catalogue={getBrandTrending(slug)}
        channels={getBrandLiveChannels(slug)}
      />
      <SiteFooter brand={slug} />
    </main>
  );
}
