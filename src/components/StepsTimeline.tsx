import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { STEPS } from "../data/content";

export function StepsTimeline() {
  return (
    <Section id="how-it-works" background="default" ariaLabelledby="steps-title">
      <SectionHeader
        id="steps-title"
        eyebrow="How it works"
        title="From paperwork to first load in days"
        subtitle="A short, predictable path to active dispatch."
      />

      <ol className="mt-12 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-action text-white text-button"
              >
                {i + 1}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block h-px flex-1 bg-line"
                />
              )}
            </div>
            <h3 className="mt-4 text-h3 text-ink">{s.title}</h3>
            <p className="mt-2 text-body-sm text-ink-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
