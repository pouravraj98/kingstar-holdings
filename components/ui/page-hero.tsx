import * as React from "react";
import { Section } from "@/components/ui/section";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  /** Small mono eyebrow (coordinate/ledger style). */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** CTAs or supporting content rendered under the subtitle. */
  actions?: React.ReactNode;
  tone?: "dark" | "paper" | "light";
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  actions,
  tone = "dark",
  className,
}: PageHeroProps) {
  return (
    <Section tone={tone} spacing="lg" className={cn("relative overflow-hidden", className)}>
      {eyebrow && <LedgerAnnotation tone={tone === "dark" ? "verdigris" : "slate"}>{eyebrow}</LedgerAnnotation>}
      <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          {subtitle}
        </p>
      )}
      {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
    </Section>
  );
}
