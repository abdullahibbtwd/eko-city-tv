"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Play } from "lucide-react";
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
import { brandHref } from "@/lib/brands";
import { cn } from "@/lib/utils";

export function TrendingRail({
  items = defaultTrending,
  brand,
  title = "Trending on PLAYFORM",
  subtitle = "Daily Top 10 Streaming Leaders in West Africa",
}: {
  items?: TrendingItem[];
  brand?: BrandSlug;
  title?: string;
  subtitle?: string;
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
    const distance = Math.max(el.clientWidth * 0.75, 260);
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
        className="scroll-mt-20 space-y-4 sm:space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="border-eko/20 bg-eko-soft text-eko inline-flex size-9 shrink-0 items-center justify-center rounded-full border"
              aria-hidden="true"
            >
              <Compass className="size-4" />
            </span>
            <div>
              <h2
                id="trending-heading"
                className="font-display text-ink text-xl font-semibold tracking-tight sm:text-2xl lg:text-[1.75rem]"
              >
                {title}
              </h2>
              <p className="text-slate text-xs sm:text-[13px]">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="border-hairline bg-linen text-slate rounded-full border px-3 py-1 text-[11px] font-medium">
              Updated 12m ago
            </span>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollByDirection("prev")}
                disabled={!canScrollLeft}
                aria-label="Scroll trending titles left"
                className="border-hairline bg-linen text-ink hover:border-eko/40 hover:bg-canvas inline-flex size-8 items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByDirection("next")}
                disabled={!canScrollRight}
                aria-label="Scroll trending titles right"
                className="border-hairline bg-linen text-ink hover:border-eko/40 hover:bg-canvas inline-flex size-8 items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          onScroll={syncScrollButtons}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-4 sm:px-0"
        >
          {list.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group border-hairline bg-linen hover:ambient-lift w-[64vw] max-w-[235px] shrink-0 snap-start overflow-hidden rounded-xl border text-left transition duration-300 hover:-translate-y-0.5 sm:w-[calc((100%-2*1rem)/3)] sm:max-w-none lg:w-[calc((100%-4*1rem)/5)]"
            >
              <div className="bg-hero relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover saturate-[0.95] transition duration-500 group-hover:scale-[1.04] group-hover:saturate-100"
                  sizes="(max-width: 640px) 64vw, (max-width: 1024px) 32vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

                <span className="absolute top-2.5 left-2.5 inline-flex size-7 items-center justify-center rounded-full border border-white/20 bg-black/65 text-[11px] font-bold text-white backdrop-blur-xs">
                  {item.rank}
                </span>

                <span
                  className={cn(
                    "absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-[0.05em] uppercase shadow-xs",
                    item.badge.tone === "eko" && "bg-eko text-white",
                    item.badge.tone === "city" && "bg-city text-white",
                    item.badge.tone === "neutral" &&
                      "bg-ink/90 border border-white/20 text-white",
                  )}
                >
                  {item.badge.label}
                </span>

                <div className="absolute inset-x-3 bottom-2.5 space-y-0.5">
                  <p
                    className={cn(
                      "text-[9px] font-bold tracking-[0.09em] uppercase",
                      item.brand === "city"
                        ? "text-[#bdddff]"
                        : "text-[#f5b89a]",
                    )}
                  >
                    {item.categoryTag}
                  </p>
                  <h3 className="truncate text-sm font-extrabold tracking-tight text-white uppercase sm:text-[15px]">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <p className="text-slate truncate text-[11px] font-medium">
                  {item.genre} · {item.meta}
                </p>
                <span className="border-hairline bg-canvas text-ink/80 shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold">
                  {item.resolution}
                </span>
              </div>
            </button>
          ))}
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
                href={brandHref(selected.brand === "city" ? "city" : "eko")}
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
