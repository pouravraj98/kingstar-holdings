"use client";

import { resetConsent } from "@/components/ui/cookie-consent";

// Lets visitors reopen the consent banner to change or withdraw their choice.
export function ManageCookies({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={resetConsent}
      className={className}
    >
      Cookie preferences
    </button>
  );
}
