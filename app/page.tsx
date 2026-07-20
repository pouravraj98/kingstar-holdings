import Link from "next/link";
import { Handshake, Layers, Globe2, Zap } from "lucide-react";
import { HeroMeridian } from "@/components/home/hero-meridian";
import { StatLedger } from "@/components/home/stat-ledger";
import { ServicesBento } from "@/components/home/services-bento";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { StepList } from "@/components/ui/step-list";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { GlobalReach } from "@/components/home/global-reach";
import { CTABand } from "@/components/ui/cta-band";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";

const stats = [
  { value: 8, suffix: "+", label: "Years of presence" },
  { value: 200, suffix: "+", label: "Countries served" },
  { value: 5000, suffix: "+", label: "Successful transactions" },
  { value: 50, suffix: "+", label: "Expert team members" },
];

const features = [
  { icon: Handshake, title: "One relationship", body: "Accounts, instruments, and payments from a single point of contact." },
  { icon: Layers, title: "Matched to your flow", body: "Facilities built around your trade, not off-the-shelf products." },
  { icon: Globe2, title: "Recognised worldwide", body: "Instruments issued under UCP 600, ISP98, and URDG 758 practice." },
  { icon: Zap, title: "Modern and responsive", body: "Fast onboarding and decisions, without lowering the bar." },
];

const faqs = [
  { question: "What does Kingstar Holdings do?", answer: "We provide trade finance, banking instruments, and cross-border payments to importers, exporters, and trading companies — from letters of credit and guarantees to multi-currency accounts and FX." },
  { question: "Who do you work with?", answer: "Importers, exporters, distributors, and trading companies that need working capital and instruments to keep goods and cash moving across borders — as well as financial institutions through our correspondent network." },
  { question: "How does onboarding work?", answer: "Onboarding includes identity and due-diligence checks to the standards trade partners expect. Our team guides you through the documents needed to open an account and start transacting." },
  { question: "Which instruments do you issue?", answer: "Documentary and standby letters of credit, bank guarantees, and documentary collections — under internationally recognised practice — alongside trade finance facilities and cross-border payments." },
  { question: "How do I get started?", answer: "Schedule a call with our team. Tell us about your business and what you're trading, and we'll point you to the right accounts and instruments." },
];

export default function Home() {
  return (
    <>
      <HeroMeridian />

      {/* Stats band — ledger row */}
      <Section tone="paper" spacing="md" aria-label="Key figures">
        <StatLedger stats={stats} />
      </Section>

      {/* Services — asymmetric featured bento */}
      <Section tone="light" spacing="lg">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <LedgerAnnotation>What we do</LedgerAnnotation>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
                Financial infrastructure for global trade
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate text-pretty">
                One relationship across the full trade cycle — the instruments,
                accounts, and banking relationships trading businesses actually need.
              </p>
            </div>
            <Link href="/services" className="shrink-0 text-sm font-medium text-verdigris underline-offset-4 hover:underline">
              View all services →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <ServicesBento />
        </Reveal>
      </Section>

      {/* Why Kingstar — card-free ledger list */}
      <Section tone="paper" spacing="lg">
        <Reveal>
          <div className="max-w-2xl">
            <LedgerAnnotation>Why Kingstar</LedgerAnnotation>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
              Built around how trade actually works
            </h2>
          </div>
        </Reveal>

        <ul className="mt-12 border-t border-line">
          {features.map((f, i) => (
            <Reveal as="li" key={f.title} index={i}>
              <div className="grid gap-5 border-b border-line py-8 md:grid-cols-[auto_1fr] md:gap-12">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-medium tabular-nums text-verdigris">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex size-10 items-center justify-center text-verdigris">
                    <f.icon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                </div>
                <div className="grid gap-2 md:grid-cols-[1fr_1.5fr] md:items-baseline md:gap-12">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {f.title}
                  </h3>
                  <p className="max-w-md text-[0.95rem] leading-relaxed text-slate text-pretty">
                    {f.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* How it works */}
      <Section tone="light" spacing="lg">
        <Reveal>
          <div className="max-w-2xl">
            <LedgerAnnotation>How it works</LedgerAnnotation>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
              From application to transacting, in one relationship
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <StepList
            className="mt-12"
            steps={[
              { title: "Apply", body: "Tell us about your business and trade needs." },
              { title: "Verify", body: "We complete KYC and onboarding to the standards trade partners expect." },
              { title: "Transact", body: "Access accounts, instruments, and payments from one relationship." },
            ]}
          />
        </Reveal>
      </Section>

      {/* Coverage teaser */}
      <Section tone="paper" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <Reveal>
            <div>
              <LedgerAnnotation>Global reach</LedgerAnnotation>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
                A network that reaches your markets
              </h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-slate text-pretty">
                Correspondent relationships and agents extend Kingstar&rsquo;s reach so
                you can settle in the markets and currencies you trade in.
              </p>
              <Link href="/partners" className="mt-6 inline-block text-sm font-medium text-verdigris underline-offset-4 hover:underline">
                Explore our partner network →
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <GlobalReach />
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="light" spacing="lg">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div>
              <LedgerAnnotation>FAQ</LedgerAnnotation>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl">
                Common questions
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <FAQAccordion items={faqs} />
          </Reveal>
        </div>
      </Section>

      <CTABand
        title="Ready to move trade forward?"
        body="Talk to our team about the instruments and accounts that fit your business."
        cta={{ label: "Schedule a call", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
