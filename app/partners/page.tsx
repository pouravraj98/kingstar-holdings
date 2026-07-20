import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { CTABand } from "@/components/ui/cta-band";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Kingstar's correspondent and agent network — the banking relationships that let clients settle across markets and currencies.",
};

const offer = [
  { title: "Correspondent relationships", body: "RMA messaging, nostro/vostro accounts, and settlement across currencies." },
  { title: "Trade instrument exchange", body: "Advising and confirming letters of credit and guarantees with partner banks." },
  { title: "Agent network", body: "Local reach for onboarding, documentation, and settlement in key markets." },
];

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="A network built on trust"
        subtitle="Correspondent banks and agents extend Kingstar's reach — so clients can send, receive, and settle in markets and currencies beyond a single institution."
      />

      <Section tone="light" spacing="lg">
        <LedgerAnnotation>What we offer partners</LedgerAnnotation>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {offer.map((o) => (
            <div key={o.title}>
              <h2 className="font-display text-lg font-semibold text-ink">{o.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">{o.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" spacing="lg">
        <div className="max-w-3xl">
          <LedgerAnnotation>Due diligence</LedgerAnnotation>
          <p className="mt-4 text-lg leading-relaxed text-slate text-pretty">
            Partner relationships run on strong AML/KYC, sanctions screening, and mutual due
            diligence. Onboarding follows the standards partner banks and regulators expect, with
            network memberships confirmed on request.
          </p>
        </div>
      </Section>

      <CTABand
        title="Explore a correspondent relationship"
        body="Tell us about your institution and the markets you serve."
        cta={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Correspondent banking", href: "/services/correspondent-banking" }}
      />
    </>
  );
}
