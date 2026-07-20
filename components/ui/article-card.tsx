import Link from "next/link";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  href: string;
  title: string;
  excerpt: string;
  date: string;
  /** Human-readable date for display; `date` should be an ISO string. */
  dateLabel?: string;
  tag?: string;
  className?: string;
}

export function ArticleCard({
  href,
  title,
  excerpt,
  date,
  dateLabel,
  tag,
  className,
}: ArticleCardProps) {
  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        href={href}
        className="flex flex-1 flex-col rounded-[var(--radius)] border border-line bg-white p-6 transition-colors hover:border-verdigris focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-widest text-verdigris">
          {tag && <span>{tag}</span>}
          {tag && <span aria-hidden className="text-line">/</span>}
          <time dateTime={date} className="text-slate">
            {dateLabel ?? date}
          </time>
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-ink group-hover:text-verdigris">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate">
          {excerpt}
        </p>
        <span className="mt-4 text-sm font-medium text-verdigris">Read more →</span>
      </Link>
    </article>
  );
}
