import * as React from "react";
import { cn } from "@/lib/utils";

type SectionTone = "light" | "paper" | "dark";

const toneClasses: Record<SectionTone, string> = {
  // Base paper background
  light: "bg-white text-ink",
  paper: "bg-paper text-ink",
  // Dark sections flip the semantic tokens via the `.dark` scope
  dark: "dark bg-ink text-paper",
};

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Visual tone. `dark` scopes shadcn semantic tokens to the dark set. */
  tone?: SectionTone;
  /** Render without the inner max-width container (for full-bleed sections). */
  bleed?: boolean;
  /** Wrapper element. Defaults to <section>. */
  as?: "section" | "div" | "header" | "footer";
  /** Vertical padding density. */
  spacing?: "none" | "sm" | "md" | "lg";
  containerClassName?: string;
}

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  none: "",
  sm: "py-10 sm:py-12",
  md: "py-14 sm:py-20",
  lg: "py-20 sm:py-28",
};

export function Section({
  tone = "paper",
  bleed = false,
  as: Tag = "section",
  spacing = "md",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn(toneClasses[tone], spacingClasses[spacing], className)}
      {...props}
    >
      {bleed ? (
        children
      ) : (
        <div
          className={cn(
            "mx-auto w-full max-w-maxw px-5 sm:px-6 lg:px-8",
            containerClassName
          )}
        >
          {children}
        </div>
      )}
    </Tag>
  );
}
