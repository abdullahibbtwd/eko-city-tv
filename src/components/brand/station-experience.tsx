"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BellRing,
  Check,
  Play,
  Plus,
  Radio,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { brandHref, type BrandTheme } from "@/lib/brands";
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
  "Nightlife & Music",
] as const;

type FilterOption = (typeof filterOptions)[number];

export function StationExperience({
  brand,
  sister,
  slides,
  continueItems,
  catalogue,
  channels,
}: {
  brand: BrandTheme;
  sister: BrandTheme;
  slides: HeroSlide[];
  continueItems: ContinueItem[];
  catalogue: TrendingItem[];
  channels: LiveChannel[];
}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [remindedIds, setRemindedIds] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState<TrendingItem | null>(null);
  const [activeLive, setActiveLive] = useState<LiveChannel | null>(null);
  const [flagshipModalOpen, setFlagshipModalOpen] = useState(false);

  const flagship = slides[Math.min(activeSlideIndex, slides.length - 1)];
  const isSaved = flagship ? savedIds.includes(flagship.id) : false;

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
      toast.success(`Saved "${title}" to My List`);
      return [...prev, id];
    });
  }

  function toggleReminder(slotId: string, title: string, time: string) {
    setRemindedIds((prev) => {
      if (prev.includes(slotId)) {
        toast.info(`Removed reminder for "${title}"`);
        return prev.filter((item) => item !== slotId);
      }
      toast.success(`Reminder set for "${title}" (${time})`);
      return [...prev, slotId];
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
      {/* 1. Typographic Station Masthead */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-7 pb-6 sm:px-6 sm:pt-10 sm:pb-8 lg:px-10 lg:pt-12">
        <div className="flex flex-col gap-5 border-b border-[var(--brand-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[var(--brand-muted)] uppercase">
              <span className="font-semibold text-[var(--brand-primary)]">
                {brand.stationLabel}
              </span>
              <span>/</span>
              <span>{brand.editionBadge}</span>
            </div>
            <h1 className="font-display text-4xl leading-[1.02] font-bold tracking-[-0.025em] text-[var(--brand-ink)] sm:text-5xl lg:text-6xl">
              {brand.tagline}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-4 lg:max-w-sm lg:items-end lg:text-right">
            <p className="text-sm leading-relaxed text-[var(--brand-muted)]">
              {brand.description}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {channels[0] && (
                <button
                  type="button"
                  onClick={() => setActiveLive(channels[0])}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition hover:opacity-90"
                  style={{
                    backgroundColor: brand.ctaBg,
                    color: brand.ctaInk,
                  }}
                >
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Watch {channels[0].name} Live
                </button>
              )}
              <Link
                href="#selected-works"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--brand-border)] px-4 py-2 text-xs font-medium text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)]"
              >
                Browse Programme
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Widescreen Editorial Premiere Frame + Dual-Column Lead */}
      {flagship && (
        <section className="mx-auto w-full max-w-[1440px] px-4 pb-12 sm:px-6 lg:px-10 lg:pb-16">
          <div className="group bg-hero relative aspect-[16/10] w-full overflow-hidden rounded-xl sm:aspect-[21/9]">
            <Image
              key={flagship.id}
              src={flagship.image}
              alt={flagship.imageAlt}
              fill
              priority
              className="object-cover transition duration-700 group-hover:scale-[1.015]"
              sizes="(max-width: 1440px) 100vw, 1440px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

            <div className="absolute right-4 bottom-4 left-4 flex flex-col justify-between gap-4 text-white sm:right-8 sm:bottom-7 sm:left-8 sm:flex-row sm:items-end">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase">
                  Featured Premiere · {flagship.brand}
                </p>
                <h2 className="font-display text-3xl leading-none font-bold sm:text-5xl">
                  {flagship.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setFlagshipModalOpen(true)}
                  className="text-ink inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold tracking-wider uppercase transition hover:bg-white/90"
                >
                  <Play className="size-3.5 fill-current" />
                  Play Feature
                </button>
                <button
                  type="button"
                  onClick={() => toggleSaved(flagship.id, flagship.title)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/30 bg-black/45 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-black/65"
                >
                  {isSaved ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Plus className="size-3.5" />
                  )}
                  {isSaved ? "Saved" : "Watchlist"}
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Caption + Feature Switcher */}
          <div className="mt-5 grid gap-6 border-b border-[var(--brand-border)] pb-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-2 lg:col-span-7">
              <p className="text-sm font-medium text-[var(--brand-ink)] sm:text-base">
                {flagship.tagline} —{" "}
                <span className="font-normal text-[var(--brand-muted)]">
                  {flagship.description}
                </span>
              </p>
              <p className="font-mono text-[11px] text-[var(--brand-muted)]">
                {flagship.meta} · Starring {flagship.cast}
              </p>
            </div>

            {slides.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 lg:col-span-5 lg:justify-end">
                {slides.map((slide, idx) => {
                  const active = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                        active
                          ? "border-[var(--brand-primary)] bg-[var(--brand-soft)] font-semibold text-[var(--brand-ink)]"
                          : "border-[var(--brand-border)] text-[var(--brand-muted)] hover:text-[var(--brand-ink)]",
                      )}
                    >
                      0{idx + 1} · {slide.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. Selected Works — Borderless Filmstrip Catalogue */}
      <section
        id="selected-works"
        aria-labelledby="selected-works-heading"
        className="mx-auto w-full max-w-[1440px] scroll-mt-20 px-4 pb-12 sm:px-6 lg:px-10 lg:pb-16"
      >
        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[var(--brand-border)] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--brand-primary)] uppercase">
              Curated Index
            </p>
            <h2
              id="selected-works-heading"
              className="font-display mt-1 text-2xl font-bold tracking-tight text-[var(--brand-ink)] sm:text-3xl"
            >
              Selected Works on {brand.name}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter station works"
            className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 sm:mx-0 sm:px-0"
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
                    "shrink-0 border-b-2 pb-2 text-xs font-semibold whitespace-nowrap transition sm:text-[13px]",
                    active
                      ? "border-[var(--brand-primary)] text-[var(--brand-ink)]"
                      : "border-transparent text-[var(--brand-muted)] hover:text-[var(--brand-ink)]",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {filteredCatalogue.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 border border-[var(--brand-border)] py-14 text-center">
            <p className="text-sm text-[var(--brand-muted)]">
              No titles under “{activeFilter}” on {brand.wordmark}.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="text-xs font-semibold text-[var(--brand-primary)] underline underline-offset-4"
            >
              View full catalogue
            </button>
          </div>
        ) : (
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCatalogue.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedTitle(item)}
                className="group flex flex-col text-left focus-visible:outline-none"
              >
                <div className="bg-hero relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 32vw"
                  />
                </div>

                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.1em] text-[var(--brand-muted)] uppercase">
                    <span>
                      {item.rank} · {item.genre} · {item.meta}
                    </span>
                    <span className="text-[var(--brand-primary)]">
                      {item.resolution}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--brand-ink)] transition group-hover:text-[var(--brand-primary)]">
                    {item.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--brand-muted)]">
                    {item.synopsis}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 4. Alternating Band: Broadcast Guide & Continue Watching */}
      <section
        id="broadcast-guide"
        className="scroll-mt-20 border-y border-[var(--brand-border)] bg-[var(--brand-card-alt)] py-12 lg:py-16"
      >
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Left: Live Channels + Schedule */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-[var(--brand-border)] pb-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                  Broadcast Desk
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-[var(--brand-ink)]">
                  Live Feeds &amp; Schedule
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--brand-muted)]">
                WAT · LAGOS
              </span>
            </div>

            {/* Live Channel Rows */}
            <div className="divide-y divide-[var(--brand-border)]">
              {channels.map((ch) => (
                <div
                  key={ch.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="bg-hero relative h-14 w-24 shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={ch.image}
                        alt={ch.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                          <Radio className="size-3" />
                          Live
                        </span>
                        <span className="text-xs text-[var(--brand-muted)]">
                          {ch.label}
                        </span>
                      </div>
                      <p className="truncate text-sm font-bold text-[var(--brand-ink)]">
                        {ch.name} — {ch.program}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveLive(ch)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--brand-border)] bg-[var(--brand-card)] px-4 py-1.5 text-xs font-semibold text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)]"
                  >
                    <Play className="size-3 fill-current" />
                    Tune In
                  </button>
                </div>
              ))}
            </div>

            {/* Upcoming Timetable */}
            <div className="pt-2">
              <p className="mb-2 font-mono text-[10px] tracking-[0.14em] text-[var(--brand-muted)] uppercase">
                Later Today
              </p>
              <div className="divide-y divide-[var(--brand-border)] border-t border-[var(--brand-border)]">
                {brand.schedule
                  .filter((slot) => !slot.isLive)
                  .map((slot) => {
                    const reminded = remindedIds.includes(slot.id);
                    return (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="font-mono text-xs font-semibold text-[var(--brand-primary)]">
                            {slot.time}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[var(--brand-ink)]">
                              {slot.title}
                            </p>
                            <p className="text-xs text-[var(--brand-muted)]">
                              {slot.channel} · {slot.genre}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            toggleReminder(slot.id, slot.title, slot.time)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-muted)] transition hover:text-[var(--brand-primary)]"
                        >
                          {reminded ? (
                            <BellRing className="size-3.5 text-[var(--brand-primary)]" />
                          ) : (
                            <Bell className="size-3.5" />
                          )}
                          <span className="hidden sm:inline">
                            {reminded ? "Reminder On" : "Remind Me"}
                          </span>
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Right: Resume Station Sessions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-baseline justify-between border-b border-[var(--brand-border)] pb-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                  Your Queue
                </p>
                <h2 className="font-display mt-1 text-2xl font-bold text-[var(--brand-ink)]">
                  Resume Watching
                </h2>
              </div>
              <Link
                href="/library"
                className="text-xs font-semibold text-[var(--brand-primary)] hover:underline"
              >
                Library →
              </Link>
            </div>

            <div className="space-y-4">
              {continueItems.map((item) => (
                <Link
                  key={item.id}
                  href="/library"
                  className="group flex gap-3.5 border-b border-[var(--brand-border)] pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="bg-hero relative aspect-video w-32 shrink-0 overflow-hidden rounded-md sm:w-36">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      sizes="144px"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <p className="font-mono text-[10px] text-[var(--brand-primary)] uppercase">
                        {item.seasonEpisode} · {item.remaining}
                      </p>
                      <h3 className="truncate text-sm font-bold text-[var(--brand-ink)]">
                        {item.title}
                      </h3>
                      <p className="truncate text-xs text-[var(--brand-muted)]">
                        {item.episode}
                      </p>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--brand-border)]">
                      <div
                        className="h-full bg-[var(--brand-primary)]"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Minimalist Crossover Band */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-10 lg:py-12">
        <div className="space-y-1">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--brand-muted)] uppercase">
            Sister Station on PLAYFORM
          </p>
          <h2 className="font-display text-2xl font-bold text-[var(--brand-ink)]">
            Switch to {sister.name} ({sister.editionBadge})
          </h2>
          <p className="text-xs text-[var(--brand-muted)] sm:text-sm">
            {sister.description}
          </p>
        </div>

        <Link
          href={brandHref(sister.slug)}
          className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border border-[var(--brand-border)] px-5 py-2 text-xs font-semibold text-[var(--brand-ink)] transition hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
        >
          Visit {sister.wordmark}
          <ArrowUpRight className="size-4" />
        </Link>
      </section>

      {/* Flagship Preview Modal */}
      {flagship && (
        <Dialog open={flagshipModalOpen} onOpenChange={setFlagshipModalOpen}>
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
                  {flagship.brand}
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
              <div className="rounded-lg border border-[var(--brand-border)] bg-[var(--brand-canvas)] p-3 text-xs text-[var(--brand-muted)]">
                <p className="font-semibold text-[var(--brand-ink)]">
                  {flagship.meta}
                </p>
                <p className="mt-1">Featuring: {flagship.cast}</p>
              </div>
              <Link
                href="/library"
                onClick={() => setFlagshipModalOpen(false)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: brand.ctaBg,
                  color: brand.ctaInk,
                }}
              >
                <Play className="size-3.5 fill-current" />
                Open in Library
              </Link>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Selected Work Modal */}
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
                  {selectedTitle.categoryTag}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {selectedTitle.title}
                </h3>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between text-sm font-semibold text-[var(--brand-ink)]">
                  <span>
                    {selectedTitle.genre} · {selectedTitle.meta} ·{" "}
                    {selectedTitle.year}
                  </span>
                  <span className="rounded border border-[var(--brand-border)] px-2 py-0.5 font-mono text-[11px]">
                    {selectedTitle.resolution}
                  </span>
                </DialogTitle>
                <DialogDescription className="pt-1 text-sm leading-relaxed text-[var(--brand-muted)]">
                  {selectedTitle.synopsis}
                </DialogDescription>
              </DialogHeader>
              <Link
                href="/library"
                onClick={() => setSelectedTitle(null)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase"
                style={{
                  backgroundColor: brand.ctaBg,
                  color: brand.ctaInk,
                }}
              >
                <Play className="size-3.5 fill-current" />
                Stream on {brand.wordmark}
              </Link>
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
                  24/7 live broadcast stream from {brand.name}.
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
                Start Live Stream
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
