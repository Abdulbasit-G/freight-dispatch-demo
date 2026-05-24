import type { ReactNode } from "react";
import { cn } from "../lib/cn";

type Props = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  cta?: ReactNode;
  size?: "lg" | "md";
};

export function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
  align = "center",
  onDark,
  cta,
  size = "lg",
}: Props) {
  return (
    <header
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center mx-auto" : "items-start text-left",
        align === "center" && "max-w-narrow"
      )}
    >
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2
        id={id}
        className={cn(
          size === "lg" ? "text-display-lg" : "text-h1",
          onDark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-body-lg",
            onDark ? "text-white/80" : "text-ink-muted",
            "max-w-[40rem]"
          )}
        >
          {subtitle}
        </p>
      )}
      {cta && <div className="mt-6">{cta}</div>}
    </header>
  );
}
