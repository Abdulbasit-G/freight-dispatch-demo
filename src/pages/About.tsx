import { Section } from "../components/Section";
import { SectionHeader } from "../components/SectionHeader";
import { TrustBandDark } from "../components/TrustBandDark";
import { Testimonials } from "../components/Testimonials";
import { CTABand } from "../components/CTABand";

export default function About() {
  return (
    <>
      <Section background="default" ariaLabelledby="about-title">
        <SectionHeader
          id="about-title"
          eyebrow="About"
          title="Built for operators, by people who work with them"
          subtitle="Our team came up working with owner-operators and small fleets. We exist to keep their trucks moving on lanes they want to run."
        />
        <div className="mt-12 mx-auto max-w-[760px] prose-like text-body text-ink-muted">
          <p>
            Freight Dispatch (demo) is a marketing reference for a dispatch &amp; logistics
            service aimed at owner-operators and small fleets. We focus on transparent rate
            visibility, lane-fit matching, and handling broker communications so carriers
            spend less time on the phone and more time on the road.
          </p>
          <p className="mt-4">
            This is a demo website. Real services would require active MC and DOT verification,
            an insurance certificate, and a signed dispatch agreement.
          </p>
        </div>
      </Section>
      <TrustBandDark />
      <Testimonials />
      <CTABand />
    </>
  );
}
