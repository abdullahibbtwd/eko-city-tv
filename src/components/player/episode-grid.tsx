"use client";

import { AudioLines, Lock } from "lucide-react";
import {
  episodeBatches,
  type WatchEpisode,
  type WatchTitle,
} from "@/lib/player-content";
import { cn } from "@/lib/utils";

export function EpisodeGrid({
  title,
  activeNumber,
  batchIndex,
  onBatchChange,
  onSelect,
}: {
  title: WatchTitle;
  activeNumber: number;
  batchIndex: number;
  onBatchChange: (index: number) => void;
  onSelect: (episode: WatchEpisode) => void;
}) {
  const batches = episodeBatches(title.episodes.length);
  const batch = batches[batchIndex] ?? batches[0];
  if (!batch) return null;

  const visible = title.episodes.filter(
    (episode) => episode.number >= batch.start && episode.number <= batch.end,
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 flex-wrap gap-1.5">
          {batches.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onBatchChange(index)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold transition",
                index === batchIndex
                  ? "bg-[var(--brand-primary)] text-white"
                  : "bg-[var(--brand-card-alt)] text-[var(--brand-muted)] hover:text-[var(--brand-ink)]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="shrink-0 text-xs text-[var(--brand-muted)]">
          {title.episodeCount} eps
        </span>
      </div>

      <div className="grid grid-cols-6 gap-2 sm:grid-cols-7 md:grid-cols-6 lg:grid-cols-7">
        {visible.map((episode) => {
          const isActive = episode.number === activeNumber;
          return (
            <button
              key={episode.id}
              type="button"
              onClick={() => onSelect(episode)}
              className={cn(
                "relative flex aspect-square items-center justify-center rounded-md text-sm font-semibold transition",
                isActive
                  ? "bg-[var(--brand-primary)] text-white shadow-[0_0_0_1px_color-mix(in_oklab,var(--brand-primary)_55%,white)]"
                  : episode.locked
                    ? "bg-[var(--brand-card-alt)] text-[var(--brand-muted)] hover:brightness-95"
                    : "border border-[var(--brand-border)] bg-[var(--brand-card)] text-[var(--brand-ink)] hover:border-[var(--brand-primary)]",
              )}
              aria-current={isActive ? "true" : undefined}
              aria-label={
                episode.locked
                  ? `Episode ${episode.number}, locked`
                  : `Episode ${episode.number}`
              }
            >
              {episode.number}
              {isActive && (
                <AudioLines className="absolute right-1 bottom-1 size-3 opacity-90" />
              )}
              {!isActive && episode.locked && (
                <Lock className="absolute right-1 bottom-1 size-2.5 opacity-70" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
