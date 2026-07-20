import * as React from "react";
import { cn } from "@/lib/utils";

interface StatBlockProps {
  /** The figure — rendered in mono. Keep `TODO: confirm` values honest. */
  value: React.ReactNode;
  label: React.ReactNode;
  /** Optional mono sub-annotation. */
  annotation?: React.ReactNode;
  className?: string;
}

export function StatBlock({ value, label, annotation, className }: StatBlockProps) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <span className="font-stat text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        {value}
      </span>
      <span className="text-sm text-slate">{label}</span>
      {annotation && (
        <span className="font-mono text-[0.6875rem] uppercase tracking-widest text-verdigris">
          {annotation}
        </span>
      )}
    </div>
  );
}
