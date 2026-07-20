"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { getService } from "@/content/services";
import { LedgerAnnotation } from "@/components/ui/ledger-annotation";
import { cn } from "@/lib/utils";

/*
 * ServicesBento — the home services block as an asymmetric featured layout
 * (one tall anchor card + a stacked column of three), replacing the generic
 * equal-card row. Client-isolated so the cursor-follow spotlight on the anchor
 * card runs on motion values, never React state (per the skill's perf rule).
 * Icons are resolved here from the shared catalog — component references can't
 * cross the server/client boundary as props.
 */
type Item = { slug: string; title: string; copy: string };

const FEATURED: Item = {
  slug: "trade-finance",
  title: "Trade Finance",
  copy: "Fund the gap between placing an order and getting paid — import, export, pre- and post-shipment, invoice and supply-chain finance, from one relationship.",
};

const REST: Item[] = [
  {
    slug: "letters-of-credit",
    title: "Letters of Credit",
    copy: "Assurance for buyers and sellers who don't yet know each other.",
  },
  {
    slug: "bank-guarantees",
    title: "Bank Guarantees & SBLC",
    copy: "Back your obligations with instruments counterparties trust.",
  },
  {
    slug: "payments-fx",
    title: "Payments & FX",
    copy: "Move money across currencies and borders, clearly and on time.",
  },
];

function FeaturedCard() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const svc = getService(FEATURED.slug);
  const Icon = svc?.icon;

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, color-mix(in oklch, var(--verdigris) 22%, transparent), transparent 72%)`;

  function onMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <Link
      href={`/services/${FEATURED.slug}`}
      onMouseMove={onMove}
      className="dark group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius)] border border-line/20 bg-ink p-8 text-paper transition-transform duration-300 active:scale-[0.99] sm:p-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* cursor spotlight */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      {/* ledger grid backdrop */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(color-mix(in_oklch,var(--paper)_8%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklch,var(--paper)_8%,transparent)_1px,transparent_1px)] [background-size:44px_44px]"
      />

      <div className="relative flex items-start justify-between">
        <LedgerAnnotation>Lead service</LedgerAnnotation>
        <ArrowUpRight className="size-6 text-verdigris transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </div>

      <div className="relative mt-16">
        {Icon && (
          <Icon className="size-8 text-verdigris" strokeWidth={1.5} aria-hidden />
        )}
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {FEATURED.title}
        </h3>
        <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-paper/70 text-pretty">
          {FEATURED.copy}
        </p>
      </div>
    </Link>
  );
}

function CompactCard({ item, index }: { item: Item; index: number }) {
  const svc = getService(item.slug);
  const Icon = svc?.icon;
  return (
    <Link
      href={`/services/${item.slug}`}
      className={cn(
        "group relative flex items-start gap-5 rounded-[var(--radius)] border border-line bg-white p-6 transition-colors duration-300 hover:border-verdigris",
        "active:translate-y-px",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      )}
    >
      {Icon && (
        <span className="mt-0.5 inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius)] bg-paper text-verdigris ring-1 ring-line transition-colors group-hover:ring-verdigris/40">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
      )}
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
          <ArrowUpRight
            className="size-4 text-slate transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-verdigris"
            aria-hidden
          />
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate">{item.copy}</p>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute left-6 top-0 h-px w-0 bg-verdigris transition-all duration-300 group-hover:w-10"
      />
      <span className="sr-only">{`Service ${index + 1}`}</span>
    </Link>
  );
}

export function ServicesBento() {
  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-2">
      <FeaturedCard />
      <div className="grid gap-4">
        {REST.map((item, i) => (
          <CompactCard key={item.slug} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
