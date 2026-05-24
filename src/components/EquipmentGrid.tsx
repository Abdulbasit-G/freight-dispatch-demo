import { Truck, Snowflake, Layers, Box, Link2, Zap } from "lucide-react";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { EQUIPMENT } from "../data/content";

const ICONS = [Truck, Snowflake, Layers, Box, Link2, Zap];

export function EquipmentGrid() {
  return (
    <Section id="equipment" background="section" ariaLabelledby="equipment-title">
      <SectionHeader
        id="equipment-title"
        eyebrow="Services"
        title="Dry van to flatbed — we source for your equipment"
        subtitle="Tell us what you run. We tune your dispatch profile and match loads accordingly."
      />
      <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {EQUIPMENT.map((eq, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <li
              key={eq.name}
              className="lift rounded-lg border border-line bg-surface-card p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-pill bg-bg-muted text-ink"
              >
                <Icon size={20} strokeWidth={1.5} />
              </span>
              <h3 className="mt-4 text-h3 text-ink">{eq.name}</h3>
              <p className="mt-2 text-body-sm text-ink-muted">{eq.desc}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
