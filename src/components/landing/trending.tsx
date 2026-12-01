"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  Play,
  TrendingUp,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  trending as defaultTrending,
  type BrandSlug,
  type TrendingItem,
} from "@/lib/landing-content";
import { brandHref, titleHref } from "@/lib/brands";
import { getWatchTitle, resolveWatchSlug } from "@/lib/player-content";
import { cn } from "@/lib/utils";

function trendingTitleHref(item: TrendingItem) {
  const fallback = item.brand === "city" ? "city" : "eko";
  const slug = resolveWatchSlug(item.id);
  if (!slug) return brandHref(fallback);
  const title = getWatchTitle(slug);
  return titleHref(title?.brand ?? fallback, slug);
}

function cardMeta(item: TrendingItem) {
  const watch = getWatchTitle(item.id);
  return {
    likes: watch?.likesLabel ?? "—",
    views: watch?.viewsLabel ?? item.meta,
    blurb:
      item.synopsis.length > 78
        ? `${item.synopsis.slice(0, 78).trimEnd()}…`
        : item.synopsis,
  };
}

export function TrendingRail({
  items = defaultTrending,
  brand,
  title = "Trending on PLAYFORM",
}: {
  items?: TrendingItem[];
  brand?: BrandSlug;
  title?: string;
}) {
  const list = brand
    ? items.filter((item) => item.brand === brand || item.brand === "both")
    : items;
  const railRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selected, setSelected] = useState<TrendingItem | null>(null);

  function syncScrollButtons() {
    const el = railRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    syncScrollButtons();
    window.addEventListener("resize", syncScrollButtons);
    return () => window.removeEventListener("resize", syncScrollButtons);
  }, []);

  function scrollByDirection(direction: "prev" | "next") {
    const el = railRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.65, 260);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  }

  return (
    <>
      <section
        id="trending"
        aria-labelledby="trending-heading"
        className="scroll-mt-16 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <TrendingUp
              className="text-eko size-4 shrink-0"
              aria-hidden="true"
            />
            <h2
              id="trending-heading"
              className="text-ink text-sm font-bold tracking-tight sm:text-[15px]"
            >
              {title}
            </h2>
          </div>

          <div className="flex items-center gap-1">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollByDirection("prev")}
                aria-label="Scroll trending titles left"
                className="border-hairline bg-linen text-ink hover:border-eko/40 hover:bg-canvas inline-flex size-6 items-center justify-center rounded-full border transition"
              >
                <ChevronLeft className="size-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollByDirection("next")}
              disabled={!canScrollRight}
              aria-label="Scroll trending titles right"
              className="border-hairline bg-linen text-ink hover:border-eko/40 hover:bg-canvas inline-flex size-6 items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center">
          <div
            ref={railRef}
            onScroll={syncScrollButtons}
            className="no-scrollbar -mx-4 flex w-full snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 lg:gap-3.5"
          >
            {list.map((item) => {
              const meta = cardMeta(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group border-hairline bg-hero relative h-[108px] w-[64vw] max-w-[240px] shrink-0 snap-start overflow-hidden rounded-lg border text-left transition duration-300 sm:w-[calc((100%-2*0.75rem)/3)] sm:max-w-none lg:h-[clamp(96px,12dvh,112px)] lg:w-[calc((100%-4*0.875rem)/5)]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-[center_22%] saturate-[0.95] transition duration-500 group-hover:scale-[1.05] group-hover:saturate-100"
                    sizes="(max-width: 640px) 64vw, (max-width: 1024px) 32vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,20,0.92)_0%,rgba(18,18,20,0.58)_52%,rgba(18,18,20,0.12)_100%)] transition duration-300 group-hover:bg-[linear-gradient(180deg,rgba(18,18,20,0.35)_0%,rgba(18,18,20,0.82)_55%,rgba(18,18,20,0.95)_100%)]" />

                  {/* Default face — fades out on hover, size stays fixed */}
                  <div className="relative flex h-full flex-col justify-center px-3 transition duration-300 group-hover:opacity-0">
                    <h3 className="max-w-[70%] text-[13px] leading-[1.08] font-extrabold tracking-tight text-white uppercase sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[9px] font-semibold tracking-[0.08em] text-white/65 uppercase">
                      {item.genre} · {item.resolution}
                    </p>
                  </div>

                  {/* Hover details — absolute overlay so layout never collapses */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-1.5 p-3 opacity-0 transition duration-300 group-hover:opacity-100">
                    <p className="line-clamp-2 text-[11px] leading-snug text-white/90">
                      {meta.blurb}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] font-semibold text-white/75">
                      <span className="inline-flex items-center gap-1">
                        <Heart className="size-3 fill-current text-[#f0a090]" />
                        {meta.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="size-3" />
                        {meta.views}
                      </span>
                      <span className="ml-auto inline-flex size-6 items-center justify-center rounded-full bg-white/95 text-[#141413]">
                        <Play className="ml-px size-2.5 fill-current" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {canScrollRight && (
            <button
              type="button"
              onClick={() => scrollByDirection("next")}
              aria-label="More trending titles"
              className="text-ink/70 hover:text-ink hidden pl-1.5 transition lg:inline-flex"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </section>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent className="border-hairline bg-linen overflow-hidden p-0 sm:max-w-md">
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                className="object-cover"
                sizes="460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[11px] font-bold text-white">
                #{selected.rank} Trending
              </span>
              <div className="absolute right-4 bottom-3 left-4 text-white">
                <p className="text-[10px] font-bold tracking-[0.09em] text-[#f5b89a] uppercase">
                  {selected.categoryTag}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {selected.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-ink flex items-center justify-between text-sm font-semibold">
                  <span>
                    {selected.genre} · {selected.meta} · {selected.year}
                  </span>
                  <span className="border-hairline bg-canvas text-ink rounded border px-2 py-0.5 text-[11px] font-semibold">
                    {selected.resolution}
                  </span>
                </DialogTitle>
                <DialogDescription className="text-slate pt-1 text-sm leading-relaxed">
                  {selected.synopsis}
                </DialogDescription>
              </DialogHeader>

              <Link
                href={trendingTitleHref(selected)}
                onClick={() => setSelected(null)}
                className={cn(
                  "inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition",
                  selected.brand === "city"
                    ? "bg-city hover:bg-[#294966]"
                    : "bg-eko hover:bg-[#843e25]",
                )}
              >
                <Play className="size-3.5 fill-current" />
                Stream on {selected.brand === "city" ? "City TV" : "EKO TV"}
              </Link>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
