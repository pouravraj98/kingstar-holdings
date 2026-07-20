import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/ui/contact-form";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your business and what you're trading, and we'll point you to the right accounts and instruments.",
};

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our team"
        subtitle="Tell us about your business and what you're trading, and we'll point you to the right accounts and instruments."
      />

      <Section tone="light" spacing="lg">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <ContactForm />
          </div>

          <aside className="space-y-10">
            <div>
              <LedgerAnnotation>Offices</LedgerAnnotation>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                [Registered office address]
                <br />
                [City, Country]
              </p>
            </div>

            <div>
              <LedgerAnnotation>Email</LedgerAnnotation>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate">General</dt>
                  <dd className="font-mono text-ink">hello@[domain]</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate">Trade desk</dt>
                  <dd className="font-mono text-ink">trade@[domain]</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
