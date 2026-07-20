"use client";

import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { PageHero } from "@/components/ui/page-hero";
import { ServiceCard } from "@/components/ui/service-card";
import { StatBlock } from "@/components/ui/stat-block";
import { StepList } from "@/components/ui/step-list";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { ArticleCard } from "@/components/ui/article-card";
import { CTABand } from "@/components/ui/cta-band";
import { CoverageMap } from "@/components/ui/coverage-map";
import { ContactForm, type ContactValues } from "@/components/ui/contact-form";
import { services } from "@/content/services";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-8">
      <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-slate">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </div>
  );
}

// Mock submit so the demo doesn't hit the network.
async function mockSubmit(_values: ContactValues) {
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true };
}

export default function Styleguide() {
  return (
    <>
      <PageHero
        eyebrow="Component library · Phase 1"
        title="Styleguide"
        subtitle="Every component in the Kingstar system, rendered against the brand tokens. Global chrome — header mega-menu, mobile drawer, footer, and cookie banner — is visible around this page."
      />

      <Section tone="light" spacing="lg" className="space-y-12">
        <Group title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary (brass)</Button>
            <Button variant="secondary">Secondary (verdigris)</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </Group>

        <Group title="Ledger annotation (signature detail)">
          <div className="flex flex-wrap gap-6">
            <LedgerAnnotation tone="verdigris">24°N · 118°E</LedgerAnnotation>
            <LedgerAnnotation tone="brass">LC · UCP 600</LedgerAnnotation>
            <LedgerAnnotation tone="slate" tick={false}>Ref · KSH-0001</LedgerAnnotation>
          </div>
        </Group>

        <Group title="Stat blocks (mono figures)">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <StatBlock value="—" label="Trade corridors" annotation="TODO: confirm" />
            <StatBlock value="—" label="Currencies" annotation="TODO: confirm" />
            <StatBlock value="—" label="Partner banks" annotation="TODO: confirm" />
            <StatBlock value="—" label="Established" annotation="TODO: confirm" />
          </div>
        </Group>

        <Group title="Step list">
          <StepList
            steps={[
              { title: "Apply", body: "Tell us about your business and trade needs." },
              { title: "Verify", body: "We complete KYC and onboarding to the standards trade partners expect." },
              { title: "Transact", body: "Access accounts, instruments, and payments from one relationship." },
            ]}
          />
        </Group>

        <Group title="Service cards">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((s) => (
              <ServiceCard
                key={s.slug}
                href={`/services/${s.slug}`}
                title={s.title}
                oneLiner={s.oneLiner}
                icon={s.icon}
              />
            ))}
          </div>
        </Group>

        <Group title="Article cards">
          <div className="grid gap-5 sm:grid-cols-3">
            <ArticleCard
              href="/insights/sample-post"
              tag="Trade"
              date="2026-01-15"
              dateLabel="Jan 15, 2026"
              title="What a Letter of Credit actually guarantees"
              excerpt="A plain-language walk through documentary credit — what it covers, what it doesn't, and when to reach for one."
            />
            <ArticleCard
              href="/insights/sample-post-2"
              tag="Compliance"
              date="2026-02-02"
              dateLabel="Feb 2, 2026"
              title="KYC that doesn't slow trade down"
              excerpt="How modern onboarding balances speed with the screening trade partners and regulators expect."
            />
            <ArticleCard
              href="/insights/sample-post-3"
              tag="Payments"
              date="2026-03-10"
              dateLabel="Mar 10, 2026"
              title="Reading a cross-border payment's true cost"
              excerpt="FX spread, correspondent fees, and settlement timing — where the real cost of an international payment hides."
            />
          </div>
        </Group>

        <Group title="FAQ accordion">
          <FAQAccordion
            items={[
              { question: "What is a Letter of Credit?", answer: "A commitment from Kingstar, on behalf of a buyer, to pay a seller once agreed shipping and documentary conditions are met." },
              { question: "How long does onboarding take?", answer: "It depends on your structure and jurisdiction. TODO: confirm — describe Kingstar's real onboarding timeline." },
              { question: "Which currencies do you support?", answer: "TODO: confirm — list the real currencies Kingstar settles in." },
            ]}
          />
        </Group>

        <Group title="Coverage map (placeholder)">
          <CoverageMap className="max-w-3xl" />
        </Group>

        <Group title="Contact form (React Hook Form + Zod)">
          <div className="max-w-2xl">
            <ContactForm onSubmitAction={mockSubmit} />
          </div>
        </Group>
      </Section>

      <CTABand
        title="Ready to move trade forward?"
        body="Talk to our team about the instruments and accounts that fit your business."
        cta={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
