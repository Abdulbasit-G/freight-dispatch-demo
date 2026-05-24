import { Hero } from "../components/Hero";
import { LogoStrip } from "../components/LogoStrip";
import { MetricStrip } from "../components/MetricStrip";
import { EquipmentGrid } from "../components/EquipmentGrid";
import { FeatureSplit } from "../components/FeatureSplit";
import { LanesMap } from "../components/LanesMap";
import { StepsTimeline } from "../components/StepsTimeline";
import { RequirementsChecklist } from "../components/RequirementsChecklist";
import { TrustBandDark } from "../components/TrustBandDark";
import { Testimonials } from "../components/Testimonials";
import { PricingTable } from "../components/PricingTable";
import { QuoteForm } from "../components/QuoteForm";
import { FAQAccordion } from "../components/FAQAccordion";
import { CTABand } from "../components/CTABand";

/**
 * Home section order (STRICT, per spec):
 * hero → logos → metrics → equipment → dispatch-platform → lanes →
 * how-it-works → requirements → trust → testimonials → pricing →
 * quote-form → faq → final-cta → footer
 */
export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <MetricStrip />
      <EquipmentGrid />
      <FeatureSplit />
      <LanesMap />
      <StepsTimeline />
      <RequirementsChecklist />
      <TrustBandDark />
      <Testimonials />
      <PricingTable />
      <QuoteForm />
      <FAQAccordion />
      <CTABand />
    </>
  );
}
