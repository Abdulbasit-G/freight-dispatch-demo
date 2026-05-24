import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";
import { FAQAccordion } from "../components/FAQAccordion";
import { CTABand } from "../components/CTABand";

export default function Faq() {
  return (
    <>
      <Section background="default" ariaLabelledby="faq-page-title">
        <SectionHeader
          id="faq-page-title"
          eyebrow="FAQ"
          title="Questions, answered plainly"
          subtitle="Short, direct answers about how we dispatch and onboard carriers."
        />
      </Section>
      <FAQAccordion />
      <CTABand />
    </>
  );
}
