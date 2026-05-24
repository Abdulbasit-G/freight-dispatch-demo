import { LOGO_STRIP } from "../data/content";

export function LogoStrip() {
  return (
    <section
      id="logos"
      aria-label="Trusted by fleets and brokers"
      className="bg-bg-section"
    >
      <div className="container-page py-12">
        <p className="text-caption text-ink-muted text-center">{LOGO_STRIP.caption}</p>
        <ul className="mt-6 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-8 gap-y-4 items-center">
          {LOGO_STRIP.logos.map((name) => (
            <li
              key={name}
              className="flex items-center justify-center opacity-65 hover:opacity-100 transition-opacity duration-fast"
            >
              {/* Grayscale wordmark placeholder, uniform height */}
              <span className="text-body-sm font-semibold tracking-tight text-ink-muted">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
