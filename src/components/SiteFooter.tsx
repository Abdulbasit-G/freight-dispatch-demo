import { Link } from "react-router-dom";
import { Truck } from "lucide-react";
import { FOOTER } from "../data/content";

export function SiteFooter() {
  return (
    <footer className="bg-bg-default border-t border-line">
      <div className="container-page py-16 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 text-ink">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-action text-white"
              >
                <Truck size={18} strokeWidth={1.5} />
              </span>
              <span className="text-h3 font-semibold tracking-tight">Freight Dispatch</span>
            </Link>
            <p className="mt-4 text-body-sm text-ink-muted max-w-[36ch]">
              Lane-matched dispatch for owner-operators and small fleets.
            </p>
          </div>
          {FOOTER.columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-body-sm font-medium text-ink">{col.heading}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-caption text-ink-muted hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-8 text-caption text-ink-muted">
          <p>{FOOTER.legal}</p>
          <p className="mt-2">{FOOTER.ratesDisclaimer}</p>
          <p className="mt-2">© {new Date().getFullYear()} Freight Dispatch (demo).</p>
        </div>
      </div>
    </footer>
  );
}
