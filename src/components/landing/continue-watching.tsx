import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import {
  continueWatching as defaultItems,
  type BrandSlug,
  type ContinueItem,
} from "@/lib/landing-content";
import { brandHref } from "@/lib/brands";
import { cn } from "@/lib/utils";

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
      className="scroll-mt-20 space-y-4 sm:space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            className={cn(
              "size-2 rounded-full",
              brand === "city" ? "bg-city" : "bg-eko",
            )}
            aria-hidden="true"
          />
          <h2
            id="continue-watching-heading"
            className="font-display text-ink text-xl font-semibold tracking-tight sm:text-2xl lg:text-[1.75rem]"
          >
            Continue Watching
          </h2>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
              brand === "city"
                ? "bg-city-soft text-city"
                : "bg-eko-soft text-eko",
            )}
          >
            {list.length} In Progress
          </span>
        </div>

        <Link
          href="/library"
          className={cn(
            "text-slate inline-flex items-center gap-1 text-xs font-medium transition sm:text-[13px]",
            brand === "city" ? "hover:text-city" : "hover:text-eko",
          )}
        >
          View Full History
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-5">
        {list.map((item) => {
          const isEko = item.brand === "eko";
          return (
            <Link
              key={item.id}
              href={brandHref(item.brand)}
              className="group border-hairline bg-linen hover:ambient-lift w-[78vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-xl border transition duration-300 hover:-translate-y-0.5 sm:w-auto sm:max-w-none"
            >
              <div className="bg-hero relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover saturate-[0.95] transition duration-500 group-hover:scale-[1.04] group-hover:saturate-100"
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 24vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/20" />

                <span
                  className={cn(
                    "absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-white uppercase shadow-xs",
                    isEko ? "bg-eko" : "bg-city",
                  )}
                >
                  {isEko ? "EKO TV" : "CITY TV"} · {item.seasonEpisode}
                </span>

                <span
                  className="absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-ink inline-flex size-10 items-center justify-center rounded-full bg-white/95 shadow-md transition duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 size-4 fill-current" />
                  </span>
                </span>

                <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                  {item.remaining}
                </span>
              </div>

              <div className="space-y-2.5 p-3.5 sm:p-4">
                <div className="space-y-0.5">
                  <h3 className="text-ink truncate text-sm font-semibold sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="text-slate truncate text-xs">{item.episode}</p>
                </div>

                <div className="space-y-1.5 pt-0.5">
                  <div className="bg-hairline h-1 w-full overflow-hidden rounded-full">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isEko ? "bg-eko" : "bg-city",
                      )}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate font-medium">
                      Progress: {item.progress}%
                    </span>
                    <span
                      className={cn(
                        "font-semibold",
                        isEko ? "text-eko" : "text-city",
                      )}
                    >
                      {item.statusLabel}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
