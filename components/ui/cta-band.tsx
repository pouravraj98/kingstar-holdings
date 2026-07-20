import Link from "next/link";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTABandProps {
  title: React.ReactNode;
  body?: React.ReactNode;
  cta: { label: string; href: string };
  /** Optional secondary link. */
  secondary?: { label: string; href: string };
  tone?: "dark" | "paper";
  className?: string;
}

export function CTABand({
  title,
  body,
  cta,
  secondary,
  tone = "dark",
  className,
}: CTABandProps) {
  return (
    <Section tone={tone} spacing="md" className={className}>
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {title}
          </h2>
          {body && (
            <p className="mt-3 text-base leading-relaxed text-muted-foreground text-pretty">
              {body}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href={cta.href} className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
            {cta.label}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </Section>
  );
}
