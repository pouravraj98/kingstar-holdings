import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { services, getService, serviceSlugs } from "@/content/services";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { ServiceSections } from "@/components/services/service-sections";
import { ServiceCard } from "@/components/ui/service-card";
import { CTABand } from "@/components/ui/cta-band";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

type ServiceParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ServiceParams): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.oneLiner,
  };
}

export default async function ServicePage({ params }: ServiceParams) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = (service.related ?? [])
    .map((s) => getService(s))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  return (
    <>
      <PageHero eyebrow={service.category} title={service.title} subtitle={service.oneLiner} />

      <Section tone="light" spacing="lg">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-verdigris hover:underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All services
        </Link>
        <div className="mt-8 max-w-3xl">
          <ServiceSections sections={service.sections} />
          <div className="mt-12">
            <Link href={service.cta.href} className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
              {service.cta.label} →
            </Link>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="paper" spacing="lg">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">Related instruments</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ServiceCard
                key={r.slug}
                href={`/services/${r.slug}`}
                title={r.title}
                oneLiner={r.oneLiner}
                icon={r.icon}
              />
            ))}
          </div>
        </Section>
      )}

      <CTABand
        title="Not sure which structure fits?"
        body="Tell us about your trade and we'll point you to the right instrument or account."
        cta={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "All services", href: "/services" }}
      />
    </>
  );
}
