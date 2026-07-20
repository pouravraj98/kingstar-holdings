"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "kingstar.consent";
export type ConsentValue = "accepted" | "declined";

export function getConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "accepted" || v === "declined" ? v : null;
}

/** Clear the stored choice and re-show the banner (used by "Manage cookies"). */
export function resetConsent() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("kingstar:consent-reset"));
}

/**
 * CookieConsent — privacy-first banner. Analytics stay off until the visitor
 * accepts; declining is a first-class, equally-prominent choice. Phase 4 reads
 * `getConsent()` to gate analytics loading.
 */
export function CookieConsent() {
  const [decision, setDecision] = React.useState<ConsentValue | null>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setDecision(getConsent());
    const onReset = () => setDecision(null);
    window.addEventListener("kingstar:consent-reset", onReset);
    return () => window.removeEventListener("kingstar:consent-reset", onReset);
  }, []);

  const decide = (value: ConsentValue) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setDecision(value);
    window.dispatchEvent(new CustomEvent("kingstar:consent", { detail: value }));
  };

  // Don't render until we know the stored state (avoids a flash / hydration mismatch).
  if (!mounted || decision) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-[var(--radius)] border border-border bg-ink p-5 text-paper shadow-lg sm:flex-row sm:items-center sm:justify-between dark">
        <p className="text-sm text-muted-foreground">
          We use cookies to understand how the site is used. Analytics stay off
          until you accept.{" "}
          <Link href="/legal/cookie-policy" className="text-verdigris underline underline-offset-2 hover:text-brass">
            Cookie policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <Button variant="ghost" size="sm" className="text-paper hover:bg-white/10" onClick={() => decide("declined")}>
            Decline
          </Button>
          <Button size="sm" onClick={() => decide("accepted")}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  );
}
