import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Play } from "lucide-react";
import {
  continueWatching as defaultItems,
  type BrandSlug,
  type ContinueItem,
} from "@/lib/landing-content";
import { brandHref, titleHref, watchHref } from "@/lib/brands";
import { getWatchTitle, resolveWatchSlug } from "@/lib/player-content";
import { cn } from "@/lib/utils";

function continueHref(item: ContinueItem) {
  if (!resolveWatchSlug(item.id)) return brandHref(item.brand);
  const match = item.seasonEpisode.match(/E(\d+)/i);
  const episode = match?.[1] ? Number.parseInt(match[1], 10) : undefined;
  // Resume straight into the player when an episode is known; otherwise title page.
  if (Number.isFinite(episode)) {
    return watchHref(item.brand, item.id, episode);
  }
  return titleHref(item.brand, item.id);
}

export function ContinueWatching({
  items = defaultItems,
  brand,
}: {
  items?: ContinueItem[];
  brand?: BrandSlug;
}) {
  const list = brand ? items.filter((item) => item.brand === brand) : items;

  return (
    <section
      id="continue-watching"
      aria-labelledby="continue-watching-heading"
      className="scroll-mt-16 space-y-2"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="continue-watching-heading"
          className="text-ink text-sm font-bold tracking-tight sm:text-[15px]"
        >
          Continue Watching
        </h2>

        <Link
          href="/library"
          className={cn(
            "text-slate inline-flex items-center gap-1 text-[11px] font-medium transition sm:text-xs",
            brand === "city" ? "hover:text-city" : "hover:text-eko",
          )}
        >
          View Full History
          <ArrowRight className="size-3" />
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-3.5">
        {list.map((item) => {
          const isEko = item.brand === "eko";
          const watch = getWatchTitle(item.id);
          const likes = watch?.likesLabel;
          const blurb =
            item.episode.length > 52
              ? `${item.episode.slice(0, 52).trimEnd()}…`
              : item.episode;

          return (
            <Link
              key={item.id}
              href={continueHref(item)}
              className="group border-hairline bg-hero relative h-[96px] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-lg border transition duration-300 sm:w-auto sm:max-w-none lg:h-[clamp(84px,10.5dvh,100px)]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-[center_25%] saturate-[0.95] transition duration-500 group-hover:scale-[1.05] group-hover:saturate-100"
                sizes="(max-width: 640px) 72vw, (max-width: 1024px) 48vw, 24vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,18,20,0.9)_0%,rgba(18,18,20,0.52)_52%,rgba(18,18,20,0.16)_100%)] transition duration-300 group-hover:bg-[linear-gradient(180deg,rgba(18,18,20,0.3)_0%,rgba(18,18,20,0.78)_50%,rgba(18,18,20,0.94)_100%)]" />

              <div className="relative flex h-full items-center justify-between gap-2 px-3.5 pb-2 transition duration-300 group-hover:opacity-0">
                <div className="max-w-[68%] min-w-0 space-y-0.5">
                  <h3 className="truncate text-[13px] font-bold tracking-tight text-white sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="truncate text-[10px] font-medium text-white/70">
                    {item.seasonEpisode} · {item.remaining}
                  </p>
                </div>

                <span
                  className="mt-auto mb-1.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-white/60 bg-black/50 text-white backdrop-blur-xs"
                  aria-hidden="true"
                >
                  <Play className="ml-0.5 size-3 fill-current" />
                </span>
              </div>

              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-1 px-3.5 pt-3 pb-3.5 opacity-0 transition duration-300 group-hover:opacity-100">
                <h3 className="truncate text-[13px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="line-clamp-2 text-[10px] leading-snug text-white/80">
                  {blurb}
                </p>
                <div className="flex items-center gap-2.5 text-[10px] font-semibold text-white/70">
                  {likes ? (
                    <span className="inline-flex items-center gap-1">
                      <Heart className="size-3 fill-current text-[#f0a090]" />
                      {likes}
                    </span>
                  ) : null}
                  <span>{item.remaining}</span>
                  <span className="ml-auto text-white/55">
                    {item.progress}%
                  </span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 z-[1] h-[3px] bg-white/20">
                <div
                  className={cn(
                    "h-full transition-all duration-500",
                    isEko ? "bg-eko" : "bg-city",
                  )}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
