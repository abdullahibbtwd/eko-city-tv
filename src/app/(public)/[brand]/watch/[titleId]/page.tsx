import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WatchExperience } from "@/components/player/watch-experience";
import { getBrandTheme, isBrandSlug } from "@/lib/brands";
import { getWatchTitle, watchTitles } from "@/lib/player-content";

export const instant = false;

type WatchParams = Promise<{ brand: string; titleId: string }>;
type WatchSearchParams = Promise<{ ep?: string | string[] }>;

export function generateStaticParams() {
  return watchTitles.map((title) => ({
    brand: title.brand,
    titleId: title.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: WatchParams;
}): Promise<Metadata> {
  const { brand: slug, titleId } = await params;
  if (!isBrandSlug(slug)) return {};
  const title = getWatchTitle(titleId);
  if (!title || title.brand !== slug) return {};
  const brand = getBrandTheme(slug);
  return {
    title: `${title.title} — ${brand.name}`,
    description: title.synopsis,
  };
}

export default async function WatchPage({
  params,
  searchParams,
}: {
  params: WatchParams;
  searchParams: WatchSearchParams;
}) {
  const [{ brand: slug, titleId }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  if (!isBrandSlug(slug)) notFound();

  const title = getWatchTitle(titleId);
  if (!title || title.brand !== slug) notFound();

  const epRaw = Array.isArray(query.ep) ? query.ep[0] : query.ep;
  const parsed = epRaw ? Number.parseInt(epRaw, 10) : 1;
  const initialEpisodeNumber =
    Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;

  return (
    <main className="flex flex-1 flex-col bg-[var(--brand-canvas)]">
      <WatchExperience
        brand={getBrandTheme(slug)}
        title={title}
        initialEpisodeNumber={initialEpisodeNumber}
      />
    </main>
  );
}
