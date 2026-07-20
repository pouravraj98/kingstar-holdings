import { cn } from "@/lib/utils";

/**
 * GlobalReach — image panel for the home "Global reach" section.
 *
 * Uses a client-supplied photograph at /global-reach.jpg (drop the file into
 * public/). Plain <img> so a not-yet-added file degrades gracefully instead of
 * crashing the route. The frame — tinted border, corner index marks, a subtle
 * top-edge sheen and a mono annotation — ties the photo into the Ledger &
 * Meridian language without covering the image.
 */
interface GlobalReachProps {
  className?: string;
}

export function GlobalReach({ className }: GlobalReachProps) {
  return (
    <div
      className={cn(
        "relative aspect-[3/2] overflow-hidden rounded-[var(--radius)] border border-line bg-ink-2",
        "shadow-[0_24px_48px_-24px_color-mix(in_oklch,var(--ink),transparent_70%)]",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/global-reach.jpg"
        alt="A connected world — trade corridors linking markets across the globe"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />

      {/* Blend + legibility: darken edges a touch, tie into the ink palette. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
      />

      {/* Corner index mark (verdigris) */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-4 right-4 size-4 border-b border-r border-verdigris/70"
      />
    </div>
  );
}
