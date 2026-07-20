"use client";

import * as React from "react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // TODO: confirm — report to Kingstar's error monitoring (no PII in payloads).
    console.error(error);
  }, [error]);

  return (
    <Section tone="dark" spacing="lg" className="flex min-h-[60vh] items-center">
      <div className="max-w-xl">
        <LedgerAnnotation tone="brass">Error</LedgerAnnotation>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Something went wrong
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          An unexpected error occurred. You can try again, or head back home.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" size="lg" onClick={reset}>
            Try again
          </Button>
        </div>
      </div>
    </Section>
  );
}
