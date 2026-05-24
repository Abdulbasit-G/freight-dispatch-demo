import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";
import { EquipmentGrid } from "../components/EquipmentGrid";
import { FeatureSplit } from "../components/FeatureSplit";
import { CTABand } from "../components/CTABand";

export default function Services() {
  return (
    <>
      <Section background="default" ariaLabelledby="services-title">
        <SectionHeader
          id="services-title"
          eyebrow="Services"
          title="Dry van to flatbed — we source for your equipment"
          subtitle="Dispatch coverage across the equipment classes small fleets actually run."
        />
      </Section>
      <EquipmentGrid />
      <FeatureSplit />
      <CTABand />
    </>
  );
}
