import { Check } from "lucide-react";
import { Section } from "./Section";
import { PLATFORM } from "../data/content";

/**
 * Dispatch platform proof — 50/50 feature split with dashboard mockup.
 */
export function FeatureSplit() {
  return (
    <Section id="dispatch-platform" background="default" ariaLabelledby="platform-title">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow mb-3">{PLATFORM.eyebrow}</span>
          <h2 id="platform-title" className="text-display-md text-ink mt-3">
            {PLATFORM.title}
          </h2>
          <p className="mt-4 text-body-lg text-ink-muted max-w-[40rem]">{PLATFORM.body}</p>
          <ul className="mt-8 flex flex-col gap-3">
            {PLATFORM.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-body text-ink">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-pill bg-action-soft text-action-deep"
                >
                  <Check size={14} strokeWidth={2} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <figure
          aria-label="Broker thread mockup"
          className="rounded-xl border border-line bg-white shadow-md p-6"
        >
          <div className="flex items-center justify-between border-b border-line pb-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-pill bg-bg-muted text-ink"
              >
                BR
              </span>
              <div>
                <div className="text-body-sm text-ink">Broker: Northbound</div>
                <div className="text-caption text-ink-muted">
                  Load <span className="font-mono">MC-48201</span> · Chicago → Atlanta
                </div>
              </div>
            </div>
            <span className="inline-flex items-center rounded-pill bg-feedback-success-bg px-2 py-0.5 text-caption text-feedback-success">
              Confirmed
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <div className="self-start max-w-[80%] rounded-lg bg-bg-muted px-3 py-2 text-body-sm text-ink">
              Pickup window 8–11 AM tomorrow. Dry van, 42k lb. Detention after 2 hrs.
            </div>
            <div className="self-end max-w-[80%] rounded-lg bg-action px-3 py-2 text-body-sm text-white">
              Confirmed with carrier. Driver is 12 mi out from yard. ETA 7:50 AM.
            </div>
            <div className="self-start max-w-[80%] rounded-lg bg-bg-muted px-3 py-2 text-body-sm text-ink">
              Rate con coming through. POD to ops@dispatch.example.
            </div>
          </div>
        </figure>
      </div>
    </Section>
  );
}
