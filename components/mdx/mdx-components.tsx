import Link from "next/link";
import type { MDXComponents } from "mdx/types";

// Token-driven prose styling for MDX (Insights + Legal). No typography plugin —
// each element is styled explicitly against the brand tokens.
export const mdxComponents: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-12 font-display text-2xl font-bold tracking-tight text-ink" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 font-display text-lg font-semibold text-ink" {...props} />
  ),
  p: (props) => <p className="mt-4 text-base leading-relaxed text-slate text-pretty" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate marker:text-verdigris" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate marker:text-verdigris" {...props} />,
  li: (props) => <li className="leading-relaxed pl-1" {...props} />,
  a: ({ href = "#", ...props }) => (
    <Link
      href={href}
      className="font-medium text-verdigris underline underline-offset-2 hover:text-brass"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-6 rounded-[var(--radius)] border-l-2 border-brass bg-brass/5 py-3 pl-5 pr-4 text-sm text-slate [&>p]:mt-0"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  code: (props) => (
    <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[0.85em] text-ink ring-1 ring-line" {...props} />
  ),
  hr: () => <hr className="my-10 border-line" />,
};
