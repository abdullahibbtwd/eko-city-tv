"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Play, Radio } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  liveChannels as defaultChannels,
  type BrandSlug,
  type LiveChannel,
} from "@/lib/landing-content";
import { brandHref } from "@/lib/brands";
import { cn } from "@/lib/utils";

export function LiveTv({
  items = defaultChannels,
  brand,
}: {
  items?: LiveChannel[];
  brand?: BrandSlug;
}) {
  const channels = brand
    ? items.filter((channel) => channel.brand === brand)
    : items;
  const [selectedChannel, setSelectedChannel] = useState<LiveChannel | null>(
    null,
  );

  return (
    <>
      <section
        id="live-tv"
        aria-labelledby="live-tv-heading"
        className="scroll-mt-20 space-y-4 sm:space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="border-eko/20 bg-eko-soft text-eko inline-flex size-9 shrink-0 items-center justify-center rounded-full border"
              aria-hidden="true"
            >
              <Radio className="size-4" />
            </span>
            <div>
              <h2
                id="live-tv-heading"
                className="font-display text-ink text-xl font-semibold tracking-tight sm:text-2xl lg:text-[1.75rem]"
              >
                Live TV
              </h2>
              <p className="text-slate text-xs sm:text-[13px]">
                24/7 Live Broadcast Channels & Networks
              </p>
            </div>
          </div>

          <p className="border-hairline bg-linen text-ink/80 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {channels.length} Channels On Air
          </p>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-7">
          {channels.map((channel) => {
            const isEko = channel.brand === "eko";
            return (
              <button
                key={channel.id}
                type="button"
                onClick={() => setSelectedChannel(channel)}
                className="group border-hairline bg-linen hover:ambient-lift w-[46vw] max-w-[190px] shrink-0 snap-start overflow-hidden rounded-xl border text-left transition duration-200 hover:-translate-y-0.5 sm:w-auto sm:max-w-none"
              >
                <div className="bg-hero relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={channel.image}
                    alt={channel.name}
                    fill
                    className="object-cover opacity-90 transition duration-300 group-hover:scale-[1.04] group-hover:opacity-100"
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 14vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                  <span
                    className={cn(
                      "absolute top-2 right-2 rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase",
                      isEko ? "bg-eko/90" : "bg-city/90",
                    )}
                  >
                    {isEko ? "EKO" : "CITY"}
                  </span>
                </div>

                <div className="space-y-0.5 px-3 py-2.5">
                  <h3 className="text-ink truncate text-xs font-semibold sm:text-[13px]">
                    {channel.name}
                  </h3>
                  <p className="text-slate truncate text-[11px]">
                    {channel.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <Dialog
        open={selectedChannel !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedChannel(null);
        }}
      >
        {selectedChannel && (
          <DialogContent className="border-hairline bg-linen overflow-hidden p-0 sm:max-w-md">
            <div className="bg-hero relative aspect-video w-full overflow-hidden">
              <Image
                src={selectedChannel.image}
                alt={selectedChannel.name}
                fill
                className="object-cover"
                sizes="460px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Live Broadcast
              </span>
              <div className="absolute right-4 bottom-3 left-4 text-white">
                <p className="text-[11px] font-semibold text-white/75">
                  {selectedChannel.label}
                </p>
                <h3 className="font-display text-2xl font-bold">
                  {selectedChannel.name}
                </h3>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="text-ink text-sm font-semibold">
                  On Air Now: {selectedChannel.program}
                </DialogTitle>
                <DialogDescription className="text-slate text-sm">
                  24/7 live stream across the PLAYFORM{" "}
                  {selectedChannel.brand === "eko" ? "EKO TV" : "City TV"}{" "}
                  broadcast network.
                </DialogDescription>
              </DialogHeader>

              <Link
                href={brandHref(selectedChannel.brand)}
                onClick={() => setSelectedChannel(null)}
                className={cn(
                  "inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition",
                  selectedChannel.brand === "eko"
                    ? "bg-eko hover:bg-[#843e25]"
                    : "bg-city hover:bg-[#294966]",
                )}
              >
                <Play className="size-3.5 fill-current" />
                Tune in on{" "}
                {selectedChannel.brand === "eko" ? "EKO TV" : "City TV"}
              </Link>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
