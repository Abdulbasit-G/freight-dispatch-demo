import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";
import { PricingTable } from "../components/PricingTable";
import { FAQAccordion } from "../components/FAQAccordion";
import { CTABand } from "../components/CTABand";

export default function Pricing() {
  return (
    <>
      <Section background="default" ariaLabelledby="pricing-page-title">
        <SectionHeader
          id="pricing-page-title"
          eyebrow="Pricing"
          title="Simple dispatch pricing"
          subtitle="Pick the tier that matches your fleet. Final rates confirmed after lane review."
        />
      </Section>
      <PricingTable />
      <FAQAccordion />
      <CTABand />
    </>
  );
}
