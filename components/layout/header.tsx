"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { services, serviceCategories } from "@/content/services";
import { buttonVariants } from "@/components/ui/button";
import { LogoEmblem } from "@/components/layout/logo-emblem";
import { cn } from "@/lib/utils";

function Wordmark() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
    >
      <LogoEmblem className="size-10" />
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-tight text-paper">
          KINGSTAR HOLDINGS
        </span>
        <span className="mt-1 block font-mono text-[0.625rem] uppercase tracking-[0.18em] text-verdigris">
          Trade Finance &amp; Banking
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navRef = React.useRef<HTMLElement>(null);
  const megaMenuRef = React.useRef<HTMLDivElement>(null);
  const drawerCloseRef = React.useRef<HTMLButtonElement>(null);

  const isActive = (base: string) =>
    base === "/" ? pathname === "/" : pathname.startsWith(base);

  React.useEffect(() => {
    setServicesOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  // Close the services menu on outside click / Escape.
  React.useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const inNav = navRef.current?.contains(target);
      const inMenu = megaMenuRef.current?.contains(target);
      if (!inNav && !inMenu) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Mobile drawer: lock scroll, Escape, focus close.
  React.useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const navLinkClass = (active: boolean) =>
    cn(
      "relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-sm",
      active ? "text-paper" : "text-paper/70 hover:text-paper",
      // gold active underline
      active &&
        "after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-brass"
    );

  return (
    <>
    <header className="dark sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-maxw items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Wordmark />

        {/* Desktop nav */}
        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <Link href="/" className={navLinkClass(isActive("/"))}>
            Home
          </Link>

          {/* Services */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="menu-services"
              onClick={() => setServicesOpen((v) => !v)}
              className={navLinkClass(isActive("/services"))}
            >
              Services
              <ChevronDown className={cn("size-4 transition-transform", servicesOpen && "rotate-180")} aria-hidden />
            </button>
          </div>

          <Link href="/about" className={navLinkClass(isActive("/about"))}>
            About
          </Link>

          <Link href="/contact" className={navLinkClass(isActive("/contact"))}>
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "hidden rounded-full sm:inline-flex")}
          >
            Schedule a Call
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] text-paper lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>

      {/* Services mega-menu (dark) */}
      {servicesOpen && (
        <div
          ref={megaMenuRef}
          id="menu-services"
          className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink-2 shadow-xl lg:block motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-150"
        >
          <div className="mx-auto grid w-full max-w-maxw grid-cols-3 gap-8 px-5 py-8 sm:px-6 lg:px-8">
            {serviceCategories.map((cat) => (
              <div key={cat}>
                <p className="font-mono text-xs uppercase tracking-widest text-verdigris">{cat}</p>
                <ul className="mt-4 space-y-2">
                  {services
                    .filter((s) => s.category === cat)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group flex gap-3 rounded-[var(--radius)] p-2 -m-2 transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                        >
                          <s.icon className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden />
                          <span>
                            <span className="block text-sm font-semibold text-paper">{s.menuLabel}</span>
                            <span className="block text-xs text-paper/60">{s.oneLiner}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      </header>

      {/* Mobile drawer — rendered OUTSIDE <header> so its `fixed` positioning
          resolves to the viewport, not the header's backdrop-filter containing
          block (which was clipping the drawer to the 80px header height). */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div
            className="absolute inset-0 bg-black/60 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="dark absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-ink shadow-xl motion-safe:animate-in motion-safe:slide-in-from-right motion-safe:duration-200">
            <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
              <Wordmark />
              <button
                ref={drawerCloseRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-[var(--radius)] text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
              <Link href="/" className="block rounded-[var(--radius)] px-2 py-2.5 text-sm font-medium text-paper hover:bg-white/5">
                Home
              </Link>

              <p className="mt-5 px-2 font-mono text-xs uppercase tracking-widest text-verdigris">Services</p>
              <ul className="mt-2 space-y-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="flex items-center gap-3 rounded-[var(--radius)] px-2 py-2.5 text-sm font-medium text-paper/90 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                      <s.icon className="size-5 text-brass" aria-hidden />
                      {s.menuLabel}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link href="/about" className="mt-5 block rounded-[var(--radius)] px-2 py-2.5 text-sm font-medium text-paper hover:bg-white/5">
                About
              </Link>

              <Link href="/contact" className="mt-2 block rounded-[var(--radius)] px-2 py-2.5 text-sm font-medium text-paper hover:bg-white/5">
                Contact Us
              </Link>
            </nav>

            <div className="border-t border-white/10 p-5">
              <Link href="/contact" className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full rounded-full")}>
                Schedule a Call
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
