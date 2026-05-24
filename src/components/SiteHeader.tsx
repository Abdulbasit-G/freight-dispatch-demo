import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Truck } from "lucide-react";
import { Button } from "./Button";
import { MobileNav } from "./MobileNav";
import { NAV_LINKS } from "../data/content";
import { cn } from "../lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-header bg-bg-elevated border-b border-line",
        scrolled && "shadow-sm"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:bg-action focus:text-white focus:px-3 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Freight Dispatch home"
          className="inline-flex items-center gap-2 text-ink"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-action text-white"
          >
            <Truck size={18} strokeWidth={1.5} />
          </span>
          <span className="text-h3 font-semibold tracking-tight">Freight Dispatch</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 text-body-sm rounded-md text-ink-secondary hover:text-ink",
                  isActive && "text-ink border-b-2 border-line-focus rounded-none"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button as="a" href="/contact" variant="tertiary" size="sm">
            Sign in
          </Button>
          <Button as="a" href="/#quote-form" variant="primary" size="sm">
            Get a free quote
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-bg-muted focus-visible:shadow-focus"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(true)}
        >
          <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-nav">
        <MobileNav open={open} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
}
