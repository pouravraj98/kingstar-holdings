import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { cn } from "@/lib/utils";

/*
 * HeroMeridian — hero with an auto-rotating industry backdrop (the trades
 * Kingstar finances: shipping, agriculture, steel, energy/dams). The slideshow
 * is a pure-CSS crossfade — no JS, no controls, so it stays a server component
 * and holds the LCP headline on first paint. A layered ink scrim keeps the
 * light headline legible over any frame; reduced-motion pins the first image.
 * Images are self-hosted in /public/hero.
 */
const slides = [
  { src: "/hero/shipping.jpg", label: "Shipping" },
  { src: "/hero/farming.jpg", label: "Agriculture" },
  { src: "/hero/steel.jpg", label: "Steel & industry" },
  { src: "/hero/dams.jpg", label: "Energy & infrastructure" },
];

export function HeroMeridian() {
  return (
    <section className="dark relative isolate min-h-[100dvh] overflow-hidden bg-ink text-paper">
      {/* Auto-rotating backdrop */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 overflow-hidden">
          {slides.map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={s.src}
              src={s.src}
              alt=""
              className="ks-slide absolute inset-0 h-full w-full object-cover"
              style={{ animationDelay: `${i * 7}s` }}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
            />
          ))}
        </div>

        {/* Scrims: strong on the left for headline legibility, clearing to the
            right so the photograph reads. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink from-0% via-ink/72 via-45% to-transparent to-92%" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

        {/* Faint ledger grid for brand texture */}
        <div
          className="absolute inset-0 opacity-40 [background-image:linear-gradient(color-mix(in_oklch,var(--paper)_7%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklch,var(--paper)_7%,transparent)_1px,transparent_1px)] [background-size:56px_56px]"
        />

        {/* Corner index marks */}
        <span className="absolute left-8 top-8 size-5 border-l border-t border-verdigris/60" />
        <span className="absolute bottom-8 right-8 size-5 border-b border-r border-verdigris/60" />
      </div>

      {/* Content — static, visible on first paint (holds the LCP element). */}
      <div className="mx-auto flex min-h-[100dvh] w-full max-w-maxw flex-col justify-center px-5 py-28 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <LedgerAnnotation>International Trade Finance &amp; Banking Solutions</LedgerAnnotation>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Trade finance and banking that move with your business
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 text-pretty">
            Kingstar Holdings gives importers, exporters, and trading companies
            the finance, instruments, and banking to move goods and money across
            borders — from letters of credit to correspondent banking, with the
            speed of a modern institution.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
              Open an account
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "border-paper/40 text-paper hover:bg-paper hover:text-ink"
              )}
            >
              Explore our services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
