import { Section } from "./Section";
import { MetricChip } from "./MetricChip";
import { METRICS, METRICS_DISCLAIMER } from "../data/content";

export function MetricStrip() {
  return (
    <Section id="metrics" background="default" ariaLabelledby="metrics-title">
      <h2 id="metrics-title" className="sr-only">
        Key metrics
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {METRICS.map((m) => (
          <MetricChip key={m.label} {...m} />
        ))}
      </div>
      <p className="mt-4 text-caption text-ink-muted">{METRICS_DISCLAIMER}</p>
    </Section>
  );
}
