/**
 * Static dispatch dashboard placeholder mockup.
 * No stock hero photos per spec — custom UI in browser-frame style.
 * radius-xl + shadow-md; palette = white/soft gray + accent only.
 */
export function HeroVisual() {
  return (
    <figure
      aria-label="Dispatch dashboard showing active loads and Midwest lanes"
      className="relative w-full overflow-hidden rounded-xl border border-line bg-white shadow-md"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bg-disabled" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bg-disabled" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-bg-disabled" />
        <span className="ml-3 inline-flex items-center gap-2 rounded-md bg-bg-muted px-2 py-1 font-mono text-mono-sm text-ink-muted">
          dispatch.app/loads
        </span>
      </div>

      <div className="p-6 grid grid-cols-12 gap-4">
        {/* Sidebar */}
        <div className="col-span-3 hidden md:flex flex-col gap-2">
          {["Load board", "Lanes", "Brokers", "Paperwork", "Settings"].map((s, i) => (
            <div
              key={s}
              className={
                "rounded-md px-3 py-2 text-body-sm " +
                (i === 0
                  ? "bg-action-soft text-action-deep"
                  : "text-ink-secondary")
              }
            >
              {s}
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="col-span-12 md:col-span-9 flex flex-col gap-4">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: "12", l: "Active loads" },
              { v: "$2.34", l: "Avg $/mi", note: "sample" },
              { v: "48 hr", l: "Window" },
            ].map((k) => (
              <div
                key={k.l}
                className="rounded-lg bg-bg-muted px-4 py-3"
              >
                <div className="text-h2 text-ink tabular">{k.v}</div>
                <div className="text-caption text-ink-muted">{k.l}</div>
              </div>
            ))}
          </div>

          {/* Load list */}
          <div className="rounded-lg border border-line overflow-hidden">
            <div className="grid grid-cols-12 px-4 py-2 text-caption text-ink-muted border-b border-line">
              <div className="col-span-3">Load ID</div>
              <div className="col-span-4">Lane</div>
              <div className="col-span-2">Equip.</div>
              <div className="col-span-2">Rate</div>
              <div className="col-span-1 text-right">Status</div>
            </div>
            {[
              { id: "MC-48201", lane: "Chicago, IL → Atlanta, GA", eq: "Dry van", rate: "$2,180" },
              { id: "MC-48202", lane: "Dallas, TX → Houston, TX", eq: "Reefer", rate: "$1,240" },
              { id: "MC-48203", lane: "Denver, CO → Salt Lake City, UT", eq: "Flatbed", rate: "$1,640" },
            ].map((r, i) => (
              <div
                key={r.id}
                className={
                  "grid grid-cols-12 px-4 py-3 text-body-sm items-center " +
                  (i % 2 === 1 ? "bg-bg-section" : "bg-white")
                }
              >
                <div className="col-span-3 font-mono text-mono-sm text-ink-muted">{r.id}</div>
                <div className="col-span-4 text-ink">{r.lane}</div>
                <div className="col-span-2 text-ink-secondary">{r.eq}</div>
                <div className="col-span-2 text-ink tabular">{r.rate}</div>
                <div className="col-span-1 text-right">
                  <span className="inline-flex items-center rounded-pill bg-feedback-success-bg px-2 py-0.5 text-caption text-feedback-success">
                    Booked
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Lane chip strip */}
          <div className="flex flex-wrap gap-2">
            {["Midwest → Southeast", "Texas Triangle", "I-95 NE→SE", "Mountain West"].map((c) => (
              <span
                key={c}
                className="inline-flex items-center rounded-pill border border-line px-3 py-1 text-caption text-ink-secondary"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
