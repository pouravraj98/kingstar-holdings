"use client";

import * as React from "react";
import { getConsent, type ConsentValue } from "@/components/ui/cookie-consent";

/**
 * Analytics gate. Nothing that tracks the visitor loads until they have
 * explicitly accepted. Re-evaluates live when consent changes.
 */
export function Analytics() {
  const [consent, setConsent] = React.useState<ConsentValue | null>(null);

  React.useEffect(() => {
    setConsent(getConsent());
    const onConsent = (e: Event) => setConsent((e as CustomEvent<ConsentValue>).detail);
    const onReset = () => setConsent(null);
    window.addEventListener("kingstar:consent", onConsent);
    window.addEventListener("kingstar:consent-reset", onReset);
    return () => {
      window.removeEventListener("kingstar:consent", onConsent);
      window.removeEventListener("kingstar:consent-reset", onReset);
    };
  }, []);

  if (consent !== "accepted") return null;

  // Consent granted — analytics may load below this line ONLY.
  // TODO: confirm — insert Kingstar's real analytics snippet here (e.g. a
  // next/script <Script> tag or provider init). Anything that tracks the
  // visitor must sit inside this consent-gated branch, never above it.
  return null;
}
