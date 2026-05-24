import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { LANES } from "../data/content";

/**
 * Lane coverage. Flat SVG with corridor lines + a table of lanes.
 * No satellite photos; muted base with accent corridors at 40% opacity.
 */
export function LanesMap() {
  return (
    <Section id="lanes" background="section" ariaLabelledby="lanes-title">
      <SectionHeader
        id="lanes-title"
        eyebrow={LANES.eyebrow}
        title={LANES.title}
        subtitle={LANES.subhead}
      />

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <figure
          aria-label="Map showing key US freight corridors"
          className="lg:col-span-7 rounded-xl border border-line bg-surface-card p-6"
        >
          <svg
            viewBox="0 0 600 320"
            role="img"
            aria-hidden="true"
            className="w-full h-auto"
          >
            {/* Simplified US shape */}
            <path
              d="M40,80 C100,40 200,40 280,60 C360,80 460,60 550,90 L560,200 C480,240 360,260 260,250 C160,240 80,230 30,200 Z"
              fill="var(--bg-muted)"
              stroke="var(--border-default)"
              strokeWidth="1"
            />
            {/* Corridor lines (action @ 40% opacity per spec) */}
            <g stroke="var(--action-primary)" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" fill="none">
              <line x1="200" y1="120" x2="380" y2="200" />
              <line x1="260" y1="220" x2="320" y2="240" />
              <line x1="120" y1="160" x2="500" y2="140" />
              <line x1="420" y1="100" x2="460" y2="220" />
              <line x1="150" y1="200" x2="240" y2="160" />
            </g>
            {/* City pins */}
            <g fill="var(--action-primary)">
              <circle cx="200" cy="120" r="4" />
              <circle cx="380" cy="200" r="4" />
              <circle cx="260" cy="220" r="4" />
              <circle cx="320" cy="240" r="4" />
              <circle cx="120" cy="160" r="4" />
              <circle cx="500" cy="140" r="4" />
              <circle cx="420" cy="100" r="4" />
              <circle cx="460" cy="220" r="4" />
            </g>
          </svg>
          <figcaption className="mt-3 text-caption text-ink-muted">
            Active corridors highlighted. Demo illustration only.
          </figcaption>
        </figure>

        <div className="lg:col-span-5">
          <ul className="rounded-lg border border-line bg-surface-card divide-y divide-[var(--border-default)]">
            {LANES.corridors.map((c) => (
              <li key={c.name} className="flex items-center justify-between px-5 py-4">
                <div>
                  <div className="text-body text-ink">{c.name}</div>
                  <div className="text-caption text-ink-muted">
                    {c.from} ↔ {c.to}
                  </div>
                </div>
                <span className="inline-flex items-center rounded-pill bg-action-soft px-2 py-0.5 text-caption text-action-deep">
                  Active
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
