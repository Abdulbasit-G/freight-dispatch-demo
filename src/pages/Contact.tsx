import { QuoteForm } from "../components/QuoteForm";
import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";

export default function Contact() {
  return (
    <>
      <Section background="default" ariaLabelledby="contact-title">
        <SectionHeader
          id="contact-title"
          eyebrow="Contact"
          title="Talk to dispatch"
          subtitle="Tell us about your equipment and lanes. We'll respond within one business day."
        />
      </Section>
      <QuoteForm />
    </>
  );
}
