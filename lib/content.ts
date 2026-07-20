import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const INSIGHTS_DIR = path.join(ROOT, "content", "insights");
const LEGAL_DIR = path.join(ROOT, "content", "legal");

export interface InsightMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tag?: string;
  author?: string;
}

export interface LegalMeta {
  slug: string;
  title: string;
  excerpt: string;
  updated: string;
}

function slugsIn(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

function read(dir: string, slug: string) {
  const raw = fs.readFileSync(path.join(dir, `${slug}.mdx`), "utf8");
  return matter(raw);
}

// --- Insights ---

export function getInsightSlugs(): string[] {
  return slugsIn(INSIGHTS_DIR);
}

export function getInsight(slug: string): { meta: InsightMeta; content: string } {
  const { data, content } = read(INSIGHTS_DIR, slug);
  return { meta: { slug, ...(data as Omit<InsightMeta, "slug">) }, content };
}

export function getAllInsights(): InsightMeta[] {
  return getInsightSlugs()
    .map((slug) => getInsight(slug).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

// --- Legal ---

export function getLegalSlugs(): string[] {
  return slugsIn(LEGAL_DIR);
}

export function getLegal(slug: string): { meta: LegalMeta; content: string } {
  const { data, content } = read(LEGAL_DIR, slug);
  return { meta: { slug, ...(data as Omit<LegalMeta, "slug">) }, content };
}

// --- Formatting ---

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
