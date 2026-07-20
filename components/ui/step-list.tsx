import * as React from "react";
import { cn } from "@/lib/utils";

export interface Step {
  title: React.ReactNode;
  body?: React.ReactNode;
}

interface StepListProps {
  steps: Step[];
  className?: string;
}

export function StepList({ steps, className }: StepListProps) {
  return (
    <ol className={cn("grid gap-8 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {steps.map((step, i) => (
        <li key={i} className="relative flex flex-col">
          <span
            aria-hidden
            className="font-mono text-sm font-medium text-verdigris"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="mt-3 h-px w-full bg-line" aria-hidden />
          <h3 className="mt-4 font-display text-lg font-semibold text-ink">
            {step.title}
          </h3>
          {step.body && (
            <p className="mt-2 text-sm leading-relaxed text-slate">{step.body}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
