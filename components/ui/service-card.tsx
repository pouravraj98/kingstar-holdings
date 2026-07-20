import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  href: string;
  title: string;
  oneLiner: string;
  icon?: LucideIcon;
  className?: string;
}

export function ServiceCard({
  href,
  title,
  oneLiner,
  icon: Icon,
  className,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col rounded-[var(--radius)] border border-line bg-white p-6 transition-colors hover:border-verdigris",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <div className="flex items-start justify-between">
        {Icon && (
          <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] bg-paper text-verdigris ring-1 ring-line">
            <Icon className="size-5" aria-hidden />
          </span>
        )}
        <ArrowUpRight
          className="size-5 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-verdigris"
          aria-hidden
        />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{oneLiner}</p>
    </Link>
  );
}
