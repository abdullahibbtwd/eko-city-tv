"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, Info, Play, Plus, Tv } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { type BrandTheme } from "@/lib/brands";
import type {
  ContinueItem,
  HeroSlide,
  LiveChannel,
  TrendingItem,
} from "@/lib/landing-content";
import { cn } from "@/lib/utils";

const filterOptions = [
  "All",
  "Originals",
  "Drama",
  "Documentary",
  "Music & Culture",
] as const;

type FilterOption = (typeof filterOptions)[number];

export function StationExperience({
  brand,
  slides,
  continueItems,
  catalogue,
  channels,
}: {
  brand: BrandTheme;
  slides: HeroSlide[];
  continueItems: ContinueItem[];
  catalogue: TrendingItem[];
  channels: LiveChannel[];
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState<TrendingItem | null>(null);
  const [activeContinue, setActiveContinue] = useState<ContinueItem | null>(
    null,
  );
  const [activeLive, setActiveLive] = useState<LiveChannel | null>(null);
  const [flagshipInfoOpen, setFlagshipInfoOpen] = useState(false);

  const boundedIndex = slides.length > 0 ? activeSlideIndex % slides.length : 0;
  const flagship = slides[boundedIndex];
  const isSaved = flagship ? savedIds.includes(flagship.id) : false;

  useEffect(() => {
    if (paused || flagshipInfoOpen || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, flagshipInfoOpen, slides.length]);

  const filteredCatalogue = useMemo(() => {
    if (activeFilter === "All") return catalogue;
    if (activeFilter === "Originals") {
      return catalogue.filter(
        (item) =>
          item.badge.label === "ORIGINAL" ||
          item.badge.label === "CITY EXCLUSIVE" ||
          item.badge.label === "FREE",
      );
    }
    if (activeFilter === "Drama") {
      return catalogue.filter((item) =>
        /drama|thriller|action|mystery|comedy/i.test(item.genre),
      );
    }
    if (activeFilter === "Documentary") {
      return catalogue.filter((item) =>
        /doc/i.test(item.genre + " " + item.categoryTag),
      );
    }
    return catalogue.filter((item) =>
      /music|night|comedy|culture/i.test(item.genre + " " + item.categoryTag),
    );
  }, [activeFilter, catalogue]);

  function toggleSaved(id: string, title: string) {
    setSavedIds((prev) => {
      if (prev.includes(id)) {
        toast.info(`Removed "${title}" from My List`);
        return prev.filter((item) => item !== id);
      }
      toast.success(`Added "${title}" to My List`);
      return [...prev, id];
    });
  }

  const themedDialogStyle = {
    "--background": brand.card,
    "--foreground": brand.ink,
    "--border": brand.border,
    "--popover": brand.card,
    "--popover-foreground": brand.ink,
    "--muted": brand.cardAlt,
    "--muted-foreground": brand.muted,
  } as React.CSSProperties;

  return (
    <div className="flex flex-1 flex-col bg-[var(--brand-canvas)] text-[var(--brand-ink)]">
      {/* 1. Immediate Featured Video Hero */}
      {flagship && (
        <section
          aria-label={`${brand.name} featured video`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="bg-hero relative isolate overflow-hidden text-white"
        >
          {slides.map((slide, index) => {
            const active = index === boundedIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!active}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 ease-out",
                  active ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={index === 0}
                  className={cn(
                    "object-cover object-[center_22%] sm:object-[62%_24%]",
                    active && "animate-kenburns",
                  )}
                  sizes="100vw"
                />
              </div>
            );
          })}

          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,20,0.22)_0%,rgba(18,18,20,0.48)_50%,rgba(18,18,20,0.92)_100%)] sm:bg-[linear-gradient(90deg,rgba(18,18,20,0.92)_0%,rgba(18,18,20,0.7)_40%,rgba(18,18,20,0.2)_72%,rgba(18,18,20,0.34)_100%)]" />

          <div className="relative mx-auto flex min-h-[340px] w-full max-w-[1560px] flex-col justify-end px-4 pt-12 pb-6 sm:min-h-[380px] sm:px-6 sm:pb-8 lg:h-[46dvh] lg:max-h-[460px] lg:min-h-[330px] lg:justify-center lg:px-10 lg:py-5">
            <div key={flagship.id} className="max-w-lg space-y-2.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-[2.5px] rounded-full bg-[var(--brand-primary)]"
                  aria-hidden="true"
                />
                <p className="label-caps tracking-[0.14em] text-white/85">
                  {flagship.brand}
                </p>
              </div>

              <h1 className="font-display text-4xl leading-[0.94] font-bold tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                {flagship.title}
              </h1>

              <p className="text-sm font-medium text-white/85 sm:text-base">
                {flagship.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    toast.success(`Playing ${flagship.title}`);
                    setFlagshipInfoOpen(true);
                  }}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-[0.06em] shadow-lg transition hover:opacity-90 active:scale-[0.98]"
                  style={{
                    backgroundColor: brand.ctaBg,
                    color: brand.ctaInk,
                  }}
                >
                  <Play className="size-3.5 fill-current" />
                  Watch Now
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaved(flagship.id, flagship.title)}
                  className={cn(
                    "inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition",
                    isSaved
                      ? "text-ink border-white/60 bg-white"
                      : "border-white/30 bg-black/45 text-white hover:bg-white/15",
                  )}
                >
                  {isSaved ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Plus className="size-3.5" />
                  )}
                  {isSaved ? "In My List" : "My List"}
                </button>

                <button
                  type="button"
                  onClick={() => setFlagshipInfoOpen(true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/30 bg-black/45 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
                >
                  <Info className="size-3.5" />
                  Info
                </button>
              </div>
            </div>

            {slides.length > 1 && (
              <div
                className="mt-4 flex items-center gap-1.5"
                role="tablist"
                aria-label={`${brand.name} featured videos`}
              >
                {slides.map((slide, idx) => {
                  const active = idx === boundedIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show ${slide.title}`}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        active
                          ? "w-6 bg-[var(--brand-primary)]"
                          : "w-1.5 bg-white/40 hover:bg-white/75",
                      )}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Straight to Station Videos & Live Streams */}
      <div className="mx-auto flex w-full max-w-[1560px] flex-col gap-6 px-4 py-5 sm:px-6 lg:gap-7 lg:px-10 lg:py-6">
        {/* Continue Watching */}
        {continueItems.length > 0 && (
          <section
            id="continue-watching"
            aria-labelledby="brand-continue-heading"
            className="scroll-mt-16 space-y-2.5"
          >
            <h2
              id="brand-continue-heading"
              className="text-sm font-bold tracking-tight text-[var(--brand-ink)] sm:text-[15px]"
            >
              Continue Watching
            </h2>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-3.5">
              {continueItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveContinue(item)}
                  className="group bg-hero relative h-[88px] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-lg border border-[var(--brand-border)] text-left transition duration-300 hover:-translate-y-0.5 sm:w-auto sm:max-w-none lg:h-[92px]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-[center_25%] transition duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 48vw, 24vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,20,0.9)_0%,rgba(18,18,20,0.52)_52%,rgba(18,18,20,0.16)_100%)]" />

                  <div className="relative flex h-full items-center justify-between gap-2 px-3.5 pb-1">
                    <div className="max-w-[68%] min-w-0 space-y-0.5">
                      <h3 className="truncate text-[13px] font-bold tracking-tight text-white sm:text-sm">
                        {item.title}
                      </h3>
                      <p className="truncate text-[10px] font-medium text-white/70">
                        {item.seasonEpisode} · {item.remaining}
                      </p>
                    </div>

                    <span
                      className="group-hover:text-ink mt-auto mb-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-white/60 bg-black/50 text-white backdrop-blur-xs transition duration-300 group-hover:scale-110 group-hover:bg-white"
                      aria-hidden="true"
                    >
                      <Play className="ml-0.5 size-3 fill-current" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
                    <div
                      className="h-full bg-[var(--brand-primary)] transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Station Videos Grid */}
        <section
          id="videos"
          aria-labelledby="station-videos-heading"
          className="scroll-mt-16 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="station-videos-heading"
              className="text-sm font-bold tracking-tight text-[var(--brand-ink)] sm:text-[15px]"
            >
              {brand.name} Videos
            </h2>

            <div
              role="tablist"
              aria-label={`Filter ${brand.name} videos`}
              className="no-scrollbar -mx-4 flex items-center gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            >
              {filterOptions.map((option) => {
                const active = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(option)}
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold whitespace-nowrap transition",
                      active
                        ? "border-transparent"
                        : "border-[var(--brand-border)] text-[var(--brand-muted)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-ink)]",
                    )}
                    style={
                      active
                        ? {
                            backgroundColor: brand.ctaBg,
                            color: brand.ctaInk,
                          }
                        : undefined
                    }
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredCatalogue.length === 0 ? (
            <div className="flex items-center justify-between rounded-lg border border-[var(--brand-border)] bg-[var(--brand-card)] px-4 py-6">
              <p className="text-xs text-[var(--brand-muted)]">
                No videos in “{activeFilter}”.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="text-xs font-semibold text-[var(--brand-primary)] underline underline-offset-4"
              >
                Show all
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCatalogue.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTitle(item)}
                  className="group bg-hero relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--brand-border)] text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-[center_22%] transition duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 24vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/15" />

                  <span className="absolute top-2.5 left-2.5 rounded-full bg-black/65 px-2 py-0.5 text-[9px] font-bold tracking-[0.06em] text-white uppercase backdrop-blur-xs">
                    {item.badge.label}
                  </span>

                  <span
                    className="absolute inset-0 flex items-center justify-center opacity-85 transition duration-300 group-hover:scale-110 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <span className="text-ink inline-flex size-10 items-center justify-center rounded-full bg-white/95 shadow-lg">
                      <Play className="ml-0.5 size-4 fill-current" />
                    </span>
                  </span>

                  <div className="absolute right-3 bottom-2.5 left-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold tracking-tight text-white uppercase">
                        {item.title}
                      </h3>
                      <p className="truncate text-[10px] font-medium text-white/75">
                        {item.genre} · {item.meta}
                      </p>
                    </div>
                    <span className="shrink-0 rounded bg-black/65 px-1.5 py-0.5 text-[9px] font-semibold text-white/90">
                      {item.resolution}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Live Channels on this Station */}
        <section
          id="live-tv"
          aria-labelledby="brand-live-heading"
          className="scroll-mt-16 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <Tv
                className="size-4 shrink-0 text-[var(--brand-ink)]"
                aria-hidden="true"
              />
              <h2
                id="brand-live-heading"
                className="text-sm font-bold tracking-tight text-[var(--brand-ink)] sm:text-[15px]"
              >
                Live on {brand.name}
              </h2>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--brand-muted)]">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              {channels.length} Live
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveLive(ch)}
                className="group bg-hero relative flex h-16 items-center justify-between gap-3 overflow-hidden rounded-lg border border-[var(--brand-border)] px-3.5 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Image
                  src={ch.image}
                  alt={ch.name}
                  fill
                  className="object-cover opacity-35 transition duration-300 group-hover:scale-105 group-hover:opacity-45"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 24vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/45" />

                <div className="relative min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[10px] font-bold tracking-wider text-white/75 uppercase">
                      Live
                    </span>
                  </div>
                  <p className="truncate text-xs font-extrabold tracking-tight text-white uppercase sm:text-sm">
                    {ch.name}
                  </p>
                </div>

                <span className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white transition group-hover:bg-white group-hover:text-black">
                  <Play className="ml-0.5 size-3.5 fill-current" />
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Flagship Watch / Info Modal */}
      {flagship && (
        <Dialog open={flagshipInfoOpen} onOpenChange={setFlagshipInfoOpen}>
          <DialogContent
            style={themedDialogStyle}
            className="overflow-hidden border-[var(--brand-border)] bg-[var(--brand-card)] p-0 text-[var(--brand-ink)] sm:max-w-lg"
          >
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={flagship.image}
                alt={flagship.title}
                fill
                className="object-cover"
                sizes="520px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute right-4 bottom-3.5 left-4 text-white">
                <p className="font-mono text-[10px] tracking-[0.14em] text-white/75 uppercase">
                  {flagship.brand} · {flagship.meta}
                </p>
                <h3 className="font-display text-3xl font-bold">
                  {flagship.title}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-base font-semibold text-[var(--brand-ink)]">
                  {flagship.tagline}
                </DialogTitle>
                <DialogDescription className="text-sm text-[var(--brand-muted)]">
                  {flagship.description}
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    toast.success(`Streaming ${flagship.title}`);
                    setFlagshipInfoOpen(false);
                  }}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase"
                  style={{
                    backgroundColor: brand.ctaBg,
                    color: brand.ctaInk,
                  }}
                >
                  <Play className="size-3.5 fill-current" />
                  Play Video
                </button>
                <Link
                  href="/library"
                  onClick={() => setFlagshipInfoOpen(false)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[var(--brand-border)] px-4 py-2 text-xs font-semibold text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)]"
                >
                  Library
                </Link>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Selected Video Modal */}
      <Dialog
        open={selectedTitle !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedTitle(null);
        }}
      >
        {selectedTitle && (
          <DialogContent
            style={themedDialogStyle}
            className="overflow-hidden border-[var(--brand-border)] bg-[var(--brand-card)] p-0 text-[var(--brand-ink)] sm:max-w-md"
          >
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={selectedTitle.image}
                alt={selectedTitle.title}
                fill
                className="object-cover"
                sizes="460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute right-4 bottom-3 left-4 text-white">
                <p className="font-mono text-[10px] tracking-[0.12em] text-white/75 uppercase">
                  {selectedTitle.genre} · {selectedTitle.meta} ·{" "}
                  {selectedTitle.resolution}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {selectedTitle.title}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-sm font-semibold text-[var(--brand-ink)]">
                  {selectedTitle.categoryTag}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-[var(--brand-muted)]">
                  {selectedTitle.synopsis}
                </DialogDescription>
              </DialogHeader>
              <button
                type="button"
                onClick={() => {
                  toast.success(`Playing ${selectedTitle.title}`);
                  setSelectedTitle(null);
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: brand.ctaBg,
                  color: brand.ctaInk,
                }}
              >
                <Play className="size-3.5 fill-current" />
                Watch on {brand.wordmark}
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* Continue Watching Resume Modal */}
      <Dialog
        open={activeContinue !== null}
        onOpenChange={(open) => {
          if (!open) setActiveContinue(null);
        }}
      >
        {activeContinue && (
          <DialogContent
            style={themedDialogStyle}
            className="overflow-hidden border-[var(--brand-border)] bg-[var(--brand-card)] p-0 text-[var(--brand-ink)] sm:max-w-md"
          >
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={activeContinue.image}
                alt={activeContinue.title}
                fill
                className="object-cover"
                sizes="460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute right-4 bottom-3 left-4 text-white">
                <p className="font-mono text-[10px] text-white/75 uppercase">
                  {activeContinue.seasonEpisode} · {activeContinue.remaining}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {activeContinue.title}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-sm font-semibold text-[var(--brand-ink)]">
                  {activeContinue.episode}
                </DialogTitle>
                <DialogDescription className="text-xs text-[var(--brand-muted)]">
                  {activeContinue.progress}% watched
                </DialogDescription>
              </DialogHeader>
              <button
                type="button"
                onClick={() => {
                  toast.success(`Resuming ${activeContinue.title}`);
                  setActiveContinue(null);
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: brand.ctaBg,
                  color: brand.ctaInk,
                }}
              >
                <Play className="size-3.5 fill-current" />
                Resume Video
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>

      {/* Live Channel Modal */}
      <Dialog
        open={activeLive !== null}
        onOpenChange={(open) => {
          if (!open) setActiveLive(null);
        }}
      >
        {activeLive && (
          <DialogContent
            style={themedDialogStyle}
            className="overflow-hidden border-[var(--brand-border)] bg-[var(--brand-card)] p-0 text-[var(--brand-ink)] sm:max-w-md"
          >
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={activeLive.image}
                alt={activeLive.name}
                fill
                className="object-cover"
                sizes="460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold text-white uppercase">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Live Broadcast
              </span>
              <div className="absolute right-4 bottom-3 left-4 text-white">
                <p className="text-xs text-white/75">{activeLive.label}</p>
                <h3 className="font-display text-2xl font-bold">
                  {activeLive.name}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-sm font-semibold text-[var(--brand-ink)]">
                  On Air Now: {activeLive.program}
                </DialogTitle>
                <DialogDescription className="text-sm text-[var(--brand-muted)]">
                  24/7 live stream on {brand.name}.
                </DialogDescription>
              </DialogHeader>
              <button
                type="button"
                onClick={() => {
                  toast.success(`Tuned in to ${activeLive.name}`);
                  setActiveLive(null);
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: brand.ctaBg,
                  color: brand.ctaInk,
                }}
              >
                <Play className="size-3.5 fill-current" />
                Watch Live
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
