type Props = {
  value: string;
  label: string;
  note?: string;
  onDark?: boolean;
};

export function MetricChip({ value, label, note, onDark }: Props) {
  return (
    <div
      className={
        "rounded-lg px-5 py-4 " +
        (onDark ? "bg-white/10" : "bg-bg-muted")
      }
    >
      <div className="flex items-baseline gap-2">
        <span
          className={
            "text-h2 tabular " + (onDark ? "text-white" : "text-ink")
          }
        >
          {value}
        </span>
        {note && (
          <span className={"text-caption " + (onDark ? "text-white/60" : "text-ink-subtle")}>
            ({note})
          </span>
        )}
      </div>
      <div className={"mt-1 text-caption " + (onDark ? "text-white/70" : "text-ink-muted")}>
        {label}
      </div>
    </div>
  );
}
