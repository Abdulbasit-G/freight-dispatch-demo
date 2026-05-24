type Props = {
  quote: string;
  name: string;
  role: string;
  region: string;
  fleet: string;
};

export function TestimonialCard({ quote, name, role, region, fleet }: Props) {
  const initials = name
    .split(/[ .]/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <figure className="rounded-lg border border-line bg-surface-card p-8 h-full flex flex-col">
      <blockquote className="text-body-lg text-ink">“{quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-bg-muted text-ink text-body-sm font-medium"
        >
          {initials}
        </span>
        <div>
          <div className="text-body-sm text-ink">
            {name} · {role}
          </div>
          <div className="text-caption text-ink-muted">
            {fleet} · {region}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
