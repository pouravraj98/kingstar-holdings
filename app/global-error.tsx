"use client";

import "./globals.css";

// Catches errors thrown in the root layout itself. Must render its own
// <html>/<body> because it replaces the whole document.
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-ink px-6 text-paper antialiased">
        <div className="max-w-md text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">Error</p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">
            Something went wrong
          </h1>
          <p className="mt-3 text-muted-foreground">
            An unexpected error occurred. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-[var(--radius)] bg-brass px-5 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
