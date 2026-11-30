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
          return (
            <Link
              key={item.id}
              href={brandHref(item.brand)}
              className="group border-hairline bg-hero hover:ambient-lift relative h-[86px] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-lg border transition duration-300 hover:-translate-y-0.5 sm:w-auto sm:max-w-none lg:h-[clamp(70px,9.2dvh,92px)]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover object-[center_25%] saturate-[0.95] transition duration-500 group-hover:scale-[1.04] group-hover:saturate-100"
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
