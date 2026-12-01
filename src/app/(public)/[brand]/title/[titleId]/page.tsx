import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TitleDetail } from "@/components/player/title-detail";
import { getBrandTheme, isBrandSlug } from "@/lib/brands";
import { getWatchTitle, watchTitles } from "@/lib/player-content";

export const instant = false;

type TitleParams = Promise<{ brand: string; titleId: string }>;

export function generateStaticParams() {
  return watchTitles.map((title) => ({
    brand: title.brand,
    titleId: title.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: TitleParams;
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

export default async function TitlePage({ params }: { params: TitleParams }) {
  const { brand: slug, titleId } = await params;
  if (!isBrandSlug(slug)) notFound();

  const title = getWatchTitle(titleId);
  if (!title || title.brand !== slug) notFound();

  return (
    <main className="flex flex-1 flex-col">
      <TitleDetail brand={getBrandTheme(slug)} title={title} />
    </main>
  );
}
