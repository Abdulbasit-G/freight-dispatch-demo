import { Button } from "./Button";
import { HeroVisual } from "./HeroVisual";
import { HERO } from "../data/content";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative bg-bg-default overflow-hidden"
    >
      <div aria-hidden="true" className="hero-mesh" />
      <div className="container-wide relative py-section-sm md:py-section-md lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[520px]">
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="eyebrow mb-4">{HERO.eyebrow}</span>
            <h1
              id="hero-title"
              className="text-display-xl text-ink max-w-[20ch]"
            >
              {HERO.headline}
            </h1>
            <p className="mt-6 text-body-lg text-ink-muted max-w-[40rem]">
              {HERO.subhead}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button as="a" href={HERO.primaryCta.href} variant="primary">
                {HERO.primaryCta.label}
              </Button>
              <Button as="a" href={HERO.secondaryCta.href} variant="secondary">
                {HERO.secondaryCta.label}
              </Button>
            </div>
            <p className="mt-4 text-caption text-ink-muted">{HERO.microTrust}</p>
          </div>
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
