"use client";

import * as React from "react";

/*
 * Reveal — the site's one scroll-in motion primitive.
 *
 * Fail-safe by design: the hidden start state lives in CSS behind
 * `@media (scripting: enabled)` (see globals.css), so with JS off the content
 * renders fully visible — never a blank section. With JS, an IntersectionObserver
 * adds `.is-in` to play a transform+opacity transition (GPU-only), and a safety
 * timeout guarantees the content reveals even if the observer never fires.
 * Reduced-motion users get the content immediately with no transition.
 *
 * State is a single one-shot toggle (not a per-frame animation), so the extra
 * render is negligible — this is not the continuous-animation case the perf
 * rules warn about.
 */
type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger step; each unit adds 60ms of delay. */
  index?: number;
  /** Extra delay in seconds, added on top of the index cascade. */
  delay?: number;
  /** Travel distance in px before settling. */
  y?: number;
  as?: "div" | "li" | "span" | "section";
};

export function Reveal({
  children,
  className,
  index = 0,
  delay = 0,
  y = 16,
  as: Tag = "div",
}: RevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShown(true);
            io?.disconnect();
          }
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
    }

    // Insurance: content can never stay hidden — reveals even if the observer
    // never fires or IntersectionObserver is unavailable.
    const safety = window.setTimeout(() => {
      setShown(true);
      io?.disconnect();
    }, 1600);

    return () => {
      io?.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return React.createElement(
    Tag,
    {
      ref,
      "data-reveal": "",
      className:
        [shown ? "is-in" : "", className].filter(Boolean).join(" ") || undefined,
      style: {
        "--reveal-y": `${y}px`,
        "--reveal-delay": `${index * 0.06 + delay}s`,
      } as React.CSSProperties,
    },
    children
  );
}
