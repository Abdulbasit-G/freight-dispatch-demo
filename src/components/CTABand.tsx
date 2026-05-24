import { Button } from "./Button";
import { FINAL_CTA } from "../data/content";

export function CTABand() {
  return (
    <section id="final-cta" aria-labelledby="final-cta-title" className="bg-bg-section">
      <div className="container-page py-section-sm md:py-section-md lg:py-section">
        <div className="mx-auto max-w-[960px] rounded-lg border border-line bg-surface-card p-8 md:p-12 text-center">
          <h2 id="final-cta-title" className="text-display-md text-ink">
            {FINAL_CTA.title}
          </h2>
          <p className="mt-4 text-body-lg text-ink-muted max-w-[40rem] mx-auto">
            {FINAL_CTA.body}
          </p>
          <div className="mt-8">
            <Button as="a" href={FINAL_CTA.cta.href} variant="primary">
              {FINAL_CTA.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
