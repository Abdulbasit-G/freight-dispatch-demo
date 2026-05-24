import { useEffect, useState } from "react";
import { Button } from "./Button";

/**
 * Mobile-only sticky CTA bar.
 * - <768px only
 * - Show after scrollY > 400
 * - Hide when hero or quote form is in viewport
 * - aria-hidden when hidden; button only focusable when visible
 * - Opacity crossfade (no slide) to respect reduced-motion guidance
 */
export function MobileCtaBar() {
  const [scrolledPast, setScrolledPast] = useState(false);
  // Start hidden; the bar only appears once we've seen the hero leave the
  // viewport. If there is no hero on the page, the observer just never fires
  // (heroVisible stays false) and the bar can show based on scroll.
  const [heroVisible, setHeroVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPast(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let observers: IntersectionObserver[] = [];
    const attach = () => {
      const hero = document.getElementById("hero");
      const form = document.getElementById("quote-form");
      if (hero) {
        const io = new IntersectionObserver(
          ([e]) => setHeroVisible(e.isIntersecting),
          { threshold: 0.2 }
        );
        io.observe(hero);
        observers.push(io);
      }
      if (form) {
        const io = new IntersectionObserver(
          ([e]) => setFormVisible(e.isIntersecting),
          { threshold: 0.2 }
        );
        io.observe(form);
        observers.push(io);
      }
    };
    attach();
    // Re-attach when DOM mutates (route change adds/removes the hero/form).
    const mo = new MutationObserver(() => {
      observers.forEach((o) => o.disconnect());
      observers = [];
      attach();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const visible = scrolledPast && !heroVisible && !formVisible;

  return (
    <div
      aria-hidden={!visible}
      className={
        "md:hidden fixed bottom-0 left-0 right-0 z-mobile-cta " +
        "bg-bg-elevated border-t border-line shadow-sm " +
        "transition-opacity duration-fast " +
        (visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")
      }
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="px-4 py-2">
        <Button
          as="a"
          href="#quote-form"
          variant="primary"
          fullWidth
          tabIndex={visible ? 0 : -1}
        >
          Get a free quote
        </Button>
      </div>
    </div>
  );
}
