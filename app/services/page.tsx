import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ServiceCard } from "@/components/ui/service-card";
import { CTABand } from "@/components/ui/cta-band";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { services, serviceCategories } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "The instruments, accounts, and banking relationships trading businesses need to move goods and money across borders — in one relationship.",
};

export default function ServicesHub() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Financial infrastructure for global trade"
        subtitle="Kingstar Holdings brings together the instruments, accounts, and banking relationships that trading businesses need to move goods and money across borders — in one relationship, built for how modern trade actually works."
      />

      <Section tone="light" spacing="lg" className="space-y-14">
        {serviceCategories.map((cat) => {
          const items = services.filter((s) => s.category === cat);
          return (
            <div key={cat}>
              <LedgerAnnotation>{cat}</LedgerAnnotation>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <ServiceCard
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    title={s.title}
                    oneLiner={s.oneLiner}
                    icon={s.icon}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </Section>

      <CTABand
        title="Not sure which instrument fits?"
        body="Tell us about your trade and we'll point you to the right structure."
        cta={{ label: "Talk to our team", href: "/contact" }}
      />
    </>
  );
}
