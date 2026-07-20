import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { StatBlock } from "@/components/ui/stat-block";
import { CTABand } from "@/components/ui/cta-band";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kingstar Holdings provides international trade finance and banking solutions — finance, instruments, accounts, and cross-border payments — for businesses that move goods across borders.",
};

const approach = [
  { title: "Trade-first", body: "Structures built around real trade flows, not off-the-shelf products." },
  { title: "Relationship-led", body: "One point of contact across finance, instruments, accounts, and payments." },
  { title: "Diligence at the core", body: "Onboarding and screening to the standards trade partners demand." },
];

const stats = [
  { value: "8+", label: "Years of presence" },
  { value: "200+", label: "Countries served" },
  { value: "5,000+", label: "Successful transactions" },
  { value: "50+", label: "Expert team members" },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="International Trade Finance & Banking"
        title="Built for the way trade works now"
        subtitle="Kingstar Holdings provides international trade finance and banking solutions — the finance, instruments, accounts, and payment rails that businesses need to move goods and money across borders — combining the instruments trading partners rely on with the responsiveness of a modern institution."
      />

      {/* Mission + what we do */}
      <Section tone="light" spacing="lg" className="space-y-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <LedgerAnnotation>Mission</LedgerAnnotation>
          <p className="max-w-2xl font-display text-2xl font-semibold leading-snug tracking-tight text-ink text-balance sm:text-3xl">
            To give trading businesses the finance, instruments, accounts, and
            banking relationships they need to move goods and money across
            borders — with confidence.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <LedgerAnnotation>What we do</LedgerAnnotation>
          <p className="max-w-2xl text-lg leading-relaxed text-slate text-pretty">
            Bring together — in one relationship — the trade finance, letters of
            credit, guarantees, multi-currency accounts, and payment rails that
            trading businesses need, backed by strong due diligence and real
            banking relationships.
          </p>
        </div>
      </Section>

      {/* Approach */}
      <Section tone="paper" spacing="lg">
        <LedgerAnnotation>Our approach</LedgerAnnotation>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {approach.map((a) => (
            <div key={a.title} className="rounded-[var(--radius)] border border-line bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-ink">{a.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">{a.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats */}
      <Section tone="light" spacing="lg">
        <LedgerAnnotation>By the numbers</LedgerAnnotation>
        <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <StatBlock key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
      </Section>

      <CTABand
        title="Work with Kingstar"
        body="Talk to our team about the finance, instruments, and accounts that fit your business."
        cta={{ label: "Schedule a call", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
