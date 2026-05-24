import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { ChevronDown } from "lucide-react";
import { FAQ } from "../data/content";

export function FAQAccordion() {
  return (
    <Section id="faq" background="default" ariaLabelledby="faq-title">
      <SectionHeader
        id="faq-title"
        eyebrow="FAQ"
        title="Common questions"
        subtitle="If you don't see your question, get in touch — we'll answer plainly."
      />

      <div className="mt-12 mx-auto max-w-[760px] divide-y divide-[var(--border-default)] rounded-lg border border-line bg-surface-card">
        {FAQ.map((item) => (
          <details key={item.q} className="group">
            <summary
              className="cursor-pointer list-none flex items-center justify-between gap-4 px-6 py-5 text-body text-ink focus-visible:shadow-focus rounded-lg"
            >
              <span>{item.q}</span>
              <ChevronDown
                size={20}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-ink-muted transition-transform duration-fast group-open:rotate-180"
              />
            </summary>
            <div className="px-6 pb-5 text-body-sm text-ink-muted max-w-[60ch]">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
