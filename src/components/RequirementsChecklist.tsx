import { ShieldCheck, Check } from "lucide-react";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { REQUIREMENTS } from "../data/content";

export function RequirementsChecklist() {
  return (
    <Section id="requirements" background="section" ariaLabelledby="reqs-title">
      <SectionHeader
        id="reqs-title"
        eyebrow={REQUIREMENTS.eyebrow}
        title={REQUIREMENTS.title}
        subtitle="A standard carrier file gets you set up for matching. We help you check off any gaps."
      />

      <div className="mt-12 mx-auto max-w-[760px] rounded-lg border border-line bg-surface-card p-6 md:p-8">
        <div className="flex items-center gap-2 text-ink-secondary">
          <ShieldCheck size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="text-body-sm">Carrier file checklist</span>
        </div>
        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REQUIREMENTS.items.map((it) => (
            <li key={it} className="flex items-start gap-3 text-body text-ink">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-pill bg-feedback-success-bg text-feedback-success"
              >
                <Check size={14} strokeWidth={2} />
              </span>
              {it}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-caption text-ink-muted">{REQUIREMENTS.disclaimer}</p>
      </div>
    </Section>
  );
}
