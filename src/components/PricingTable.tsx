import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { PricingCard } from "./PricingCard";
import { PRICING_TIERS, PRICING_DISCLAIMER } from "../data/content";

export function PricingTable() {
  // Only the featured tier gets the filled primary CTA on this viewport.
  // Other tiers use secondary so we keep "one filled primary per viewport".
  return (
    <Section id="pricing" background="default" ariaLabelledby="pricing-title">
      <SectionHeader
        id="pricing-title"
        eyebrow="Pricing"
        title="Simple dispatch pricing"
        subtitle="Pick the tier that matches your fleet. We'll confirm rates after lane review."
      />

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PRICING_TIERS.map((t) => (
          <PricingCard
            key={t.name}
            {...t}
            ctaVariant={t.featured ? "primary" : "secondary"}
          />
        ))}
      </div>
      <p className="mt-6 text-caption text-ink-muted text-center">{PRICING_DISCLAIMER}</p>
    </Section>
  );
}
