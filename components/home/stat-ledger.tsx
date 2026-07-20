"use client";

import * as React from "react";
import {
  animate,
  useInView,
  useReducedMotion,
} from "framer-motion";

/*
 * StatLedger — the home "by the numbers" band as a ledger row, not a card grid.
 *
 * Columns are separated by 1px rules (the "Ledger" identity) instead of boxed
 * cards, each stamped with a mono index (01 / 04). Figures count up once when
 * the row scrolls into view, driven imperatively through a ref so the animation
 * never re-renders the row. Reduced-motion renders the final figures immediately.
 */
export interface Stat {
  /** Numeric target for the count-up. */
  value: number;
  /** Rendered as-is after the number, e.g. "+". */
  suffix?: string;
  /** Skip the count-up (e.g. a year) and print the value verbatim. */
  animate?: boolean;
  label: string;
}

function StatFigure({ stat, active }: { stat: Stat; active: boolean }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const shouldAnimate = stat.animate !== false && !reduce;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) =>
      `${Math.round(n).toLocaleString("en-US")}${stat.suffix ?? ""}`;
    if (!shouldAnimate || !active) {
      el.textContent = fmt(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = fmt(v);
      },
    });
    return () => controls.stop();
  }, [active, shouldAnimate, stat.value, stat.suffix]);

  return (
    <span
      ref={ref}
      className="font-stat text-4xl font-extrabold tracking-tight text-ink tabular-nums sm:text-[3.25rem] sm:leading-none"
    >
      {stat.value.toLocaleString("en-US")}
      {stat.suffix ?? ""}
    </span>
  );
}

export function StatLedger({ stats }: { stats: Stat[] }) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-3 border-b border-line py-8 pr-6 lg:border-b-0 lg:px-8 lg:first:pl-0"
        >
          <StatFigure stat={stat} active={inView} />
          <span className="text-sm text-slate">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
