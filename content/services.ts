import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  FileCheck,
  ShieldCheck,
  BadgeCheck,
  Files,
  Network,
  Wallet,
  ArrowLeftRight,
} from "lucide-react";

/**
 * Single source of truth for the service catalog.
 * MegaMenu, ServiceCards, the services hub, and the [slug] page template all
 * read this. Copy is from kingstar-copy-draft.md (and the dev-plan LC sample),
 * verbatim. Every regulatory/scale claim stays a `TODO: confirm` placeholder.
 */
export type ServiceCategory = "Finance" | "Instruments" | "Banking";

/** A body section on a service page. */
export type ServiceSection =
  | { type: "prose"; heading: string; paragraphs: string[] }
  | { type: "list"; heading: string; items: { lead?: string; text: string }[] }
  | { type: "steps"; heading: string; steps: { title: string; body?: string }[] };

export interface ServiceSummary {
  slug: string;
  title: string;
  menuLabel: string;
  oneLiner: string;
  icon: LucideIcon;
  category: ServiceCategory;
}

export interface ServiceDetail extends ServiceSummary {
  sections: ServiceSection[];
  /** Slugs of related services. */
  related?: string[];
  cta: { label: string; href: string };
}

export const services: ServiceDetail[] = [
  {
    slug: "trade-finance",
    title: "Trade Finance",
    menuLabel: "Trade Finance",
    oneLiner: "Fund the gap between placing an order and getting paid.",
    icon: Banknote,
    category: "Finance",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "Trade finance covers the funding and risk tools that let a business trade when payment and delivery don't happen at the same time. Kingstar supports the full cycle — from financing a purchase order before goods ship, to advancing funds against invoices after delivery.",
        ],
      },
      {
        type: "list",
        heading: "What we offer",
        items: [
          { lead: "Import finance", text: "Fund purchases from overseas suppliers without tying up working capital." },
          { lead: "Export finance", text: "Get paid sooner after shipping, instead of waiting out long payment terms." },
          { lead: "Pre-shipment finance", text: "Access funds to produce or source goods against a confirmed order." },
          { lead: "Post-shipment finance", text: "Bridge the gap between shipping and buyer payment." },
          { lead: "Invoice & receivables finance", text: "Turn outstanding invoices into available cash." },
          { lead: "Supply-chain finance", text: "Extend terms for buyers while paying suppliers early." },
        ],
      },
      {
        type: "prose",
        heading: "Who it's for",
        paragraphs: [
          "Importers, exporters, distributors, and trading companies that need working capital to keep goods and cash moving.",
        ],
      },
      {
        type: "list",
        heading: "Why Kingstar",
        items: [
          { text: "One relationship across the full trade cycle" },
          { text: "Structures matched to your trade flow, not off-the-shelf" },
          { text: "Instruments recognised by trading partners worldwide" },
        ],
      },
    ],
    related: ["letters-of-credit", "documentary-collections", "payments-fx"],
    cta: { label: "Discuss a trade-finance facility", href: "/contact" },
  },
  {
    slug: "letters-of-credit",
    title: "Letters of Credit",
    menuLabel: "Letters of Credit",
    oneLiner: "Trade with confidence when buyer and seller don't yet know each other.",
    icon: FileCheck,
    category: "Instruments",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "A Letter of Credit is a commitment from Kingstar Holdings, on behalf of a buyer, to pay a seller once agreed shipping and documentary conditions are met. It replaces counterparty risk with bank assurance, so both sides can trade across borders without either carrying the full risk of the other.",
        ],
      },
      {
        type: "prose",
        heading: "Who it's for",
        paragraphs: [
          "Importers who want to secure supply without paying upfront, and exporters who want certainty of payment before releasing goods.",
        ],
      },
      {
        type: "steps",
        heading: "How it works",
        steps: [
          { title: "Apply", body: "Buyer applies to Kingstar for an LC in favour of the seller." },
          { title: "Issue", body: "We issue the LC with the agreed terms and documentary requirements." },
          { title: "Ship & present", body: "The seller ships and presents documents proving the terms were met." },
          { title: "Verify & pay", body: "We verify and release payment." },
        ],
      },
      {
        type: "list",
        heading: "Benefits",
        items: [
          { text: "Reduced counterparty risk for both sides" },
          { text: "Payment tied to documentary proof, not trust" },
          { text: "Recognised globally under UCP 600 practice" },
          { text: "Flexible structures (sight, usance, transferable, confirmed)" },
        ],
      },
    ],
    related: ["standby-lc", "bank-guarantees", "documentary-collections"],
    cta: { label: "Discuss an LC with our trade team", href: "/contact" },
  },
  {
    slug: "standby-lc",
    title: "Standby Letters of Credit (SBLC)",
    menuLabel: "Standby LC",
    oneLiner: "A backstop that pays only if the other party doesn't.",
    icon: ShieldCheck,
    category: "Instruments",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "A Standby Letter of Credit is a guarantee of last resort. Kingstar commits to pay the beneficiary if our client fails to meet an agreed obligation — payment, performance, or delivery. Unlike a commercial LC, it's designed not to be drawn: it sits in the background as assurance, and pays out only if the underlying obligation is missed.",
        ],
      },
      {
        type: "list",
        heading: "Common uses",
        items: [
          { text: "Guaranteeing payment under a supply contract" },
          { text: "Backing performance on a project or service agreement" },
          { text: "Supporting bids, advance payments, or lease obligations" },
        ],
      },
      {
        type: "steps",
        heading: "How it works",
        steps: [
          { title: "Request", body: "Client requests an SBLC in favour of a counterparty." },
          { title: "Issue", body: "Kingstar issues it under agreed terms (typically ISP98 or UCP 600)." },
          { title: "Standby", body: "It remains undrawn while obligations are met." },
          { title: "Draw on default", body: "If the client defaults, the beneficiary presents documents and is paid." },
        ],
      },
      {
        type: "list",
        heading: "Benefits",
        items: [
          { text: "Counterparty assurance without upfront cash" },
          { text: "Recognised internationally" },
          { text: "Flexible to payment or performance obligations" },
        ],
      },
    ],
    related: ["letters-of-credit", "bank-guarantees"],
    cta: { label: "Discuss an SBLC", href: "/contact" },
  },
  {
    slug: "bank-guarantees",
    title: "Bank Guarantees",
    menuLabel: "Bank Guarantees",
    oneLiner: "Back your commitments with an instrument counterparties trust.",
    icon: BadgeCheck,
    category: "Instruments",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "A bank guarantee is Kingstar's undertaking to pay a beneficiary a set amount if our client doesn't fulfil a specific obligation. It lets businesses take on contracts, tenders, and trade relationships where the other side needs assurance before proceeding.",
        ],
      },
      {
        type: "list",
        heading: "Types we issue",
        items: [
          { lead: "Bid / tender bonds", text: "Support participation in a tender." },
          { lead: "Performance guarantees", text: "Assure completion of a contract to agreed standards." },
          { lead: "Advance payment guarantees", text: "Protect a buyer's upfront payment." },
          { lead: "Payment guarantees", text: "Assure a supplier of payment." },
        ],
      },
      {
        type: "prose",
        heading: "How it works",
        paragraphs: [
          "Client requests a guarantee → Kingstar issues it to the beneficiary under agreed terms (commonly URDG 758) → it's called only if the client fails to perform.",
        ],
      },
      {
        type: "list",
        heading: "Benefits",
        items: [
          { text: "Win work that requires financial backing" },
          { text: "Free up cash otherwise held as security" },
          { text: "Terms tailored to the obligation" },
        ],
      },
    ],
    related: ["standby-lc", "documentary-collections"],
    cta: { label: "Request a guarantee", href: "/contact" },
  },
  {
    slug: "documentary-collections",
    title: "Documentary Collections",
    menuLabel: "Documentary Collections",
    oneLiner: "A simpler, lower-cost way to secure payment on trusted trade.",
    icon: Files,
    category: "Instruments",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "In a documentary collection, banks handle the exchange of shipping documents for payment — but without the payment guarantee an LC provides. The exporter ships, then routes documents through the banking system so the importer can only take possession of the goods once they've paid or accepted a payment obligation.",
        ],
      },
      {
        type: "prose",
        heading: "When to use it",
        paragraphs: [
          "Best suited to established trading relationships where the parties trust each other but still want the banking system to control the document-for-payment exchange.",
        ],
      },
      {
        type: "steps",
        heading: "How it works",
        steps: [
          { title: "Ship & submit", body: "Exporter ships and submits documents to Kingstar." },
          { title: "Route", body: "Documents are sent to the importer's bank." },
          { title: "Pay or accept", body: "Importer pays (D/P) or accepts a term draft (D/A)." },
          { title: "Release", body: "Documents — and control of the goods — are released." },
        ],
      },
      {
        type: "list",
        heading: "Benefits",
        items: [
          { text: "Lower cost than a letter of credit" },
          { text: "Banks control the document exchange" },
          { text: "Simple, well-established process (URC 522)" },
        ],
      },
    ],
    related: ["letters-of-credit", "trade-finance"],
    cta: { label: "Set up a collection", href: "/contact" },
  },
  {
    slug: "correspondent-banking",
    title: "Correspondent Banking",
    menuLabel: "Correspondent Banking",
    oneLiner: "The relationships that let money and instruments move worldwide.",
    icon: Network,
    category: "Banking",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "Correspondent banking is how banks serve each other's customers across borders — holding accounts for one another and exchanging payments and trade instruments. Kingstar builds these relationships so clients can send, receive, and settle in markets and currencies beyond a single institution's reach.",
        ],
      },
      {
        type: "list",
        heading: "What we offer",
        items: [
          { lead: "RMA relationships", text: "Authenticated messaging with partner banks." },
          { lead: "Nostro / vostro accounts", text: "Hold and settle in partner currencies." },
          { lead: "Payment routing", text: "Move funds across the correspondent network." },
          { lead: "Trade instrument exchange", text: "Advise and confirm LCs and guarantees with partner banks." },
        ],
      },
      {
        type: "prose",
        heading: "Who it's for",
        paragraphs: [
          "Financial institutions and larger trading businesses that need reach into multiple markets.",
        ],
      },
      {
        type: "prose",
        heading: "Due diligence",
        paragraphs: [
          "Correspondent relationships run on strong AML/KYC and mutual due diligence. Onboarding and screening follow the standards partner banks and regulators expect.",
        ],
      },
    ],
    related: ["payments-fx", "business-accounts"],
    cta: { label: "Explore a correspondent relationship", href: "/contact" },
  },
  {
    slug: "business-accounts",
    title: "Corporate Accounts",
    menuLabel: "Business Accounts",
    oneLiner: "Multi-currency accounts built for cross-border business.",
    icon: Wallet,
    category: "Banking",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "A Kingstar corporate account gives trading businesses a single place to hold balances, receive and make payments, and access trade instruments — across the currencies they actually trade in.",
        ],
      },
      {
        type: "list",
        heading: "Features",
        items: [
          { text: "Multi-currency balances" },
          { text: "Cross-border incoming and outgoing payments" },
          { text: "Access to trade finance and instruments from the same relationship" },
          { text: "Online access to balances, payments, and instruments" },
        ],
      },
      {
        type: "prose",
        heading: "Who it's for",
        paragraphs: [
          "Importers, exporters, and trading companies that want banking and trade services in one relationship.",
        ],
      },
      {
        type: "prose",
        heading: "Getting started",
        paragraphs: [
          "Onboarding includes identity and due-diligence checks to the standards trade partners expect. Our team guides you through the documents needed to open your account.",
        ],
      },
    ],
    related: ["payments-fx", "correspondent-banking"],
    cta: { label: "Open an account", href: "/contact" },
  },
  {
    slug: "payments-fx",
    title: "Payments & Foreign Exchange",
    menuLabel: "Payments & FX",
    oneLiner: "Move money across currencies and borders, clearly and on time.",
    icon: ArrowLeftRight,
    category: "Banking",
    sections: [
      {
        type: "prose",
        heading: "What it is",
        paragraphs: [
          "Kingstar helps businesses send and receive cross-border payments and convert between currencies for their trade flows — with transparent handling and access through the correspondent network.",
        ],
      },
      {
        type: "list",
        heading: "What we offer",
        items: [
          { lead: "Cross-border payments", text: "Send and receive internationally." },
          { lead: "Foreign exchange", text: "Convert between the currencies you trade in." },
          { lead: "Settlement", text: "Settle trade obligations through partner banks." },
        ],
      },
      {
        type: "list",
        heading: "Benefits",
        items: [
          { text: "Reach into multiple currencies and markets" },
          { text: "Payments tied to your trade activity" },
          { text: "Transparent process — clear rates and settlement terms, shown before you commit" },
        ],
      },
    ],
    related: ["business-accounts", "correspondent-banking"],
    cta: { label: "Talk to us about payments", href: "/contact" },
  },
];

export const serviceCategories: ServiceCategory[] = [
  "Finance",
  "Instruments",
  "Banking",
];

export function getService(slug: string): ServiceDetail | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);
