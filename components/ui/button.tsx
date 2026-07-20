import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/*
 * Kingstar brand Button.
 *  - primary   = brass fill (the "Open an account" action)
 *  - secondary = verdigris outline
 *  - ghost     = quiet text button
 * Colors/radius come from tokens only (see app/globals.css).
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-[var(--radius)] font-body text-sm font-medium whitespace-nowrap transition-colors outline-none select-none disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-verdigris focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Dark ink text on brass meets WCAG AA (white-on-brass does not).
        primary: "bg-brass text-ink hover:bg-[color-mix(in_oklch,var(--brass),black_10%)]",
        secondary:
          "border border-verdigris text-verdigris bg-transparent hover:bg-verdigris hover:text-white",
        ghost: "text-ink hover:bg-[color-mix(in_oklch,var(--ink),transparent_92%)]",
      },
      size: {
        sm: "h-9 px-3.5 text-[0.8125rem]",
        md: "h-11 px-5",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
