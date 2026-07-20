import Link from "next/link";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <Section tone="dark" spacing="lg" className="flex min-h-[60vh] items-center">
      <div className="max-w-xl">
        <LedgerAnnotation>Error · 404</LedgerAnnotation>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          This page couldn&apos;t be found
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The page you&apos;re looking for may have moved. Head back home or explore our services.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
            Back to home
          </Link>
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "border-paper/40 text-paper hover:bg-paper hover:text-ink"
            )}
          >
            Explore services
          </Link>
        </div>
      </div>
    </Section>
  );
}
