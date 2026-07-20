// Central site constants for metadata, sitemap, robots, and JSON-LD.
// TODO: confirm — set NEXT_PUBLIC_SITE_URL to Kingstar's real production domain
// (used for canonical URLs, OG tags, and the sitemap). The fallback is a
// placeholder and must not ship as-is.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.kingstarholdings.example";

export const SITE_NAME = "Kingstar Holdings";

export const SITE_DESCRIPTION =
  "Kingstar Holdings provides international trade finance and banking solutions — letters of credit, guarantees, correspondent banking, multi-currency accounts, and cross-border payments — for importers, exporters, and trading companies.";

export const OG_IMAGE = {
  url: "/og-cover.png",
  width: 1200,
  height: 630,
  alt: "Kingstar Holdings — International Trade Finance & Banking Solutions",
};
