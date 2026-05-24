import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

type Background = "default" | "section" | "warm" | "dark";

type SectionProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  background?: Background;
  /** Use a wider container (1280px). Hero only. */
  wide?: boolean;
  /** No vertical padding — useful for ribbon sections like logo strips. */
  flush?: boolean;
  ariaLabelledby?: string;
  children: ReactNode;
};

const bgMap: Record<Background, string> = {
  default: "bg-bg-default text-ink",
  section: "bg-bg-section text-ink",
  warm: "bg-bg-section-warm text-ink",
  dark: "bg-bg-section-dark text-white",
};

export function Section({
  id,
  background = "default",
  wide,
  flush,
  ariaLabelledby,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn(
        bgMap[background],
        flush
          ? "py-12 md:py-12"
          : "py-section-sm md:py-section-md lg:py-section",
        className
      )}
      {...rest}
    >
      <div className={cn(wide ? "container-wide" : "container-page")}>{children}</div>
    </section>
  );
}
