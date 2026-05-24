import { SectionHeader } from "./SectionHeader";
import { TestimonialCard } from "./TestimonialCard";
import { TESTIMONIALS } from "../data/content";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-bg-section-warm"
    >
      <div className="container-page py-section-sm md:py-section-md lg:py-section">
        <SectionHeader
          id="testimonials-title"
          eyebrow="Operators on the road"
          title="What carriers say"
          subtitle="Quotes about service quality — no earnings claims."
        />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
