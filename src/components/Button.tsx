import { forwardRef } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "../lib/cn";

type Variant = "primary" | "secondary" | "tertiary" | "ghost" | "inverse";
type Size = "md" | "sm";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  isLoading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    as?: "button";
  };

type ButtonAsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    as: "a";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium " +
  "min-h-[44px] select-none whitespace-nowrap " +
  "transition-[background-color,border-color,box-shadow] duration-fast ease-out " +
  "disabled:opacity-50 disabled:pointer-events-none focus-visible:shadow-focus " +
  "text-button";

const sizes: Record<Size, string> = {
  md: "px-[18px] py-[10px]",
  sm: "px-[14px] py-[8px] min-h-[36px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-action text-white hover:bg-action-hover active:bg-action-press border border-transparent",
  secondary:
    "bg-white text-ink border border-line hover:bg-bg-muted active:border-line-strong",
  tertiary:
    "bg-transparent text-ink border border-transparent hover:bg-bg-muted px-[14px]",
  ghost:
    "bg-transparent text-action border border-transparent hover:underline underline-offset-[3px] min-h-0 px-0 py-0",
  inverse:
    "bg-white text-ink border border-transparent hover:bg-bg-muted",
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = "primary",
      size = "md",
      fullWidth,
      isLoading,
      leadingIcon,
      trailingIcon,
      className,
      children,
      ...rest
    } = props as CommonProps & {
      className?: string;
      [k: string]: unknown;
    };

    const classes = cn(
      base,
      sizes[size],
      variants[variant],
      fullWidth && "w-full",
      className
    );

    const content = (
      <>
        {isLoading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
        )}
        {!isLoading && leadingIcon && <span aria-hidden="true">{leadingIcon}</span>}
        <span>{children}</span>
        {!isLoading && trailingIcon && <span aria-hidden="true">{trailingIcon}</span>}
      </>
    );

    const restNoAs = rest as Record<string, unknown>;
    delete restNoAs["as"];

    if ((props as ButtonAsAnchor).as === "a") {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...(restNoAs as AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        aria-busy={isLoading || undefined}
        {...(restNoAs as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);
