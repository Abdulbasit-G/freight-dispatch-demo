import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";
import { StepsTimeline } from "../components/StepsTimeline";
import { RequirementsChecklist } from "../components/RequirementsChecklist";
import { CTABand } from "../components/CTABand";

export default function HowItWorks() {
  return (
    <>
      <Section background="default" ariaLabelledby="hiw-title">
        <SectionHeader
          id="hiw-title"
          eyebrow="How it works"
          title="From paperwork to first load in days"
          subtitle="A simple onboarding, then we keep your trucks booked."
        />
      </Section>
      <StepsTimeline />
      <RequirementsChecklist />
      <CTABand />
    </>
  );
}
