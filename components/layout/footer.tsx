import Link from "next/link";
import { ManageCookies } from "@/components/ui/manage-cookies";
import { LogoEmblem } from "@/components/layout/logo-emblem";

const columns = [
  {
    heading: "Services",
    links: [
      { href: "/services/trade-finance", label: "Trade Finance" },
      { href: "/services/letters-of-credit", label: "Letters of Credit" },
      { href: "/services/bank-guarantees", label: "Bank Guarantees" },
      { href: "/services/payments-fx", label: "Payments & FX" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/partners", label: "Partners" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/legal/privacy-policy", label: "Privacy Policy" },
      { href: "/legal/terms", label: "Terms" },
      { href: "/legal/cookie-policy", label: "Cookie Policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="dark border-t border-border bg-ink text-paper">
      <div className="mx-auto w-full max-w-maxw px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <LogoEmblem className="size-9" />
              <p className="font-display text-lg font-bold tracking-tight">KINGSTAR HOLDINGS</p>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              International trade finance and banking solutions for businesses
              that move goods and money across borders.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-verdigris">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-paper/80 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="font-mono">Kingstar Holdings</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <ManageCookies className="font-mono text-xs text-paper/70 underline underline-offset-2 transition-colors hover:text-paper" />
            <span className="font-mono">[Registered office address]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
