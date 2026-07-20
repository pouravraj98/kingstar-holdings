import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SectionLabel — the small kicker above section headings.
 * A restrained uppercase sans label with a single accent dot (brass), no
 * monospace and no wide tracking — deliberately unlike the generic "terminal
 * kicker" look. Exported as LedgerAnnotation too for backwards compatibility.
 */
interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show the leading accent dot. */
  tick?: boolean;
  tone?: "verdigris" | "brass" | "slate" | "muted";
}

const toneClasses = {
  verdigris: "text-verdigris",
  brass: "text-brass",
  slate: "text-slate",
  muted: "text-muted-foreground",
} as const;

export function SectionLabel({
  tick = true,
  tone = "verdigris",
  className,
  children,
  ...props
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[0.8125rem] font-semibold uppercase tracking-[0.04em]",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {tick && (
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brass" />
      )}
      {children}
    </span>
  );
}

/** Backwards-compatible alias — many pages import LedgerAnnotation. */
export const LedgerAnnotation = SectionLabel;
