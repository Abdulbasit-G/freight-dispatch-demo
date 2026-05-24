import { Button } from "./Button";
import { MetricChip } from "./MetricChip";
import { TRUST } from "../data/content";

export function TrustBandDark() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-title"
      className="bg-bg-section-dark text-white"
    >
      <div className="container-page py-section-sm md:py-section-md lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-pill bg-white/10 px-3 py-1 text-eyebrow text-white/80">
              {TRUST.eyebrow}
            </span>
            <h2 id="trust-title" className="text-display-lg text-white mt-4">
              {TRUST.title}
            </h2>
            <p className="mt-4 text-body-lg text-white/80 max-w-[42rem]">{TRUST.body}</p>
            <div className="mt-8">
              <Button as="a" href="#quote-form" variant="inverse">
                Get a free quote
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {TRUST.stats.map((s) => (
              <MetricChip key={s.label} value={s.value} label={s.label} onDark />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
