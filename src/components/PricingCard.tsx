import { Check } from "lucide-react";
import { Button } from "./Button";

type Props = {
  name: string;
  tagline: string;
  price: string;
  priceUnit: string;
  featured?: boolean;
  features: string[];
  cta: { label: string; href: string };
  ctaVariant?: "primary" | "secondary" | "inverse";
};

export function PricingCard({
  name,
  tagline,
  price,
  priceUnit,
  featured,
  features,
  cta,
  ctaVariant,
}: Props) {
  const dark = !!featured;
  return (
    <article
      className={
        "rounded-lg p-8 flex flex-col h-full border " +
        (dark
          ? "bg-bg-section-dark text-white border-transparent"
          : "bg-surface-card text-ink border-line")
      }
    >
      <div className="flex items-center justify-between">
        <h3 className={"text-h2 " + (dark ? "text-white" : "text-ink")}>{name}</h3>
        {dark && (
          <span className="inline-flex items-center rounded-pill bg-action-soft px-2 py-0.5 text-caption text-action-deep">
            Popular
          </span>
        )}
      </div>
      <p className={"mt-2 text-body-sm " + (dark ? "text-white/70" : "text-ink-muted")}>
        {tagline}
      </p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className={"text-display-md tabular " + (dark ? "text-white" : "text-ink")}>
          {price}
        </span>
        <span className={"text-body-sm " + (dark ? "text-white/70" : "text-ink-muted")}>
          {priceUnit}
        </span>
      </div>

      <ul className="mt-6 flex flex-col gap-3 flex-1">
        {features.map((f) => (
          <li
            key={f}
            className={"flex items-start gap-3 text-body-sm " + (dark ? "text-white" : "text-ink")}
          >
            <span
              aria-hidden="true"
              className={
                "mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-pill " +
                (dark ? "bg-white/10 text-white" : "bg-action-soft text-action-deep")
              }
            >
              <Check size={12} strokeWidth={2} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button
          as="a"
          href={cta.href}
          variant={ctaVariant ?? (dark ? "inverse" : "secondary")}
          fullWidth
        >
          {cta.label}
        </Button>
      </div>
    </article>
  );
}
