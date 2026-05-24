import { forwardRef, useId } from "react";
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "../lib/cn";

type SharedProps = {
  label: string;
  help?: string;
  error?: string;
  required?: boolean;
  hideLabel?: boolean;
};

const controlBase =
  "block w-full rounded-md bg-white text-ink placeholder:text-ink-subtle " +
  "px-[14px] py-[10px] min-h-[44px] text-body " +
  "border transition-[border-color,box-shadow] duration-fast " +
  "focus-visible:shadow-focus focus-visible:outline-none " +
  "disabled:bg-bg-disabled disabled:text-ink-subtle disabled:cursor-not-allowed " +
  "read-only:bg-bg-muted";

const borderDefault = "border-line-input hover:border-line-strong focus-visible:border-line-focus";
const borderError = "border-line-error focus-visible:border-line-error";

function FieldShell({
  id,
  label,
  help,
  error,
  required,
  hideLabel,
  helpId,
  errorId,
  children,
}: SharedProps & {
  id: string;
  helpId: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={cn("text-label text-ink", hideLabel && "sr-only")}
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-feedback-error ml-1">
            *
          </span>
        )}
      </label>
      {children}
      {/* Reserve space for help/error to prevent layout shift */}
      <div className="min-h-[20px] text-caption">
        {error ? (
          <p id={errorId} role="alert" className="text-feedback-error">
            {error}
          </p>
        ) : help ? (
          <p id={helpId} className="text-ink-muted">
            {help}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ---------------- Input ---------------- */
export type FormFieldProps = SharedProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & { id?: string };

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  function FormField(
    { label, help, error, required, hideLabel, className, id, ...rest },
    ref
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const helpId = `${inputId}-help`;
    const errorId = `${inputId}-error`;
    const describedBy =
      [error && errorId, help && !error && helpId].filter(Boolean).join(" ") || undefined;

    return (
      <FieldShell
        id={inputId}
        label={label}
        help={help}
        error={error}
        required={required}
        hideLabel={hideLabel}
        helpId={helpId}
        errorId={errorId}
      >
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          required={required}
          className={cn(controlBase, error ? borderError : borderDefault, className)}
          {...rest}
        />
      </FieldShell>
    );
  }
);

/* ---------------- Select ---------------- */
export type FormSelectProps = SharedProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
    id?: string;
    options: Array<{ value: string; label: string }>;
    placeholder?: string;
  };

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  function FormSelect(
    { label, help, error, required, hideLabel, className, id, options, placeholder, ...rest },
    ref
  ) {
    const autoId = useId();
    const selectId = id ?? autoId;
    const helpId = `${selectId}-help`;
    const errorId = `${selectId}-error`;
    const describedBy =
      [error && errorId, help && !error && helpId].filter(Boolean).join(" ") || undefined;

    return (
      <FieldShell
        id={selectId}
        label={label}
        help={help}
        error={error}
        required={required}
        hideLabel={hideLabel}
        helpId={helpId}
        errorId={errorId}
      >
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={describedBy}
            aria-required={required || undefined}
            required={required}
            className={cn(
              controlBase,
              "appearance-none pr-10",
              error ? borderError : borderDefault,
              className
            )}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-ink-muted"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </FieldShell>
    );
  }
);

/* ---------------- Textarea ---------------- */
export type FormTextareaProps = SharedProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & { id?: string };

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  function FormTextarea(
    { label, help, error, required, hideLabel, className, id, ...rest },
    ref
  ) {
    const autoId = useId();
    const taId = id ?? autoId;
    const helpId = `${taId}-help`;
    const errorId = `${taId}-error`;
    const describedBy =
      [error && errorId, help && !error && helpId].filter(Boolean).join(" ") || undefined;

    return (
      <FieldShell
        id={taId}
        label={label}
        help={help}
        error={error}
        required={required}
        hideLabel={hideLabel}
        helpId={helpId}
        errorId={errorId}
      >
        <textarea
          ref={ref}
          id={taId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          required={required}
          className={cn(
            controlBase,
            "min-h-[120px] py-3 resize-y",
            error ? borderError : borderDefault,
            className
          )}
          {...rest}
        />
      </FieldShell>
    );
  }
);

/* ---------------- Checkbox group ---------------- */
export function FormCheckboxGroup({
  legend,
  options,
  values,
  onChange,
  required,
  error,
  help,
}: {
  legend: string;
  options: string[];
  values: string[];
  onChange: (next: string[]) => void;
  required?: boolean;
  error?: string;
  help?: string;
}) {
  const groupId = useId();
  const helpId = `${groupId}-help`;
  const errorId = `${groupId}-error`;
  return (
    <fieldset
      aria-describedby={error ? errorId : help ? helpId : undefined}
      aria-invalid={error ? "true" : undefined}
    >
      <legend className="text-label text-ink mb-2">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-feedback-error ml-1">
            *
          </span>
        )}
      </legend>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
        {options.map((opt) => {
          const checked = values.includes(opt);
          return (
            <label
              key={opt}
              className="inline-flex items-center gap-2 text-body-sm text-ink cursor-pointer"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={(e) => {
                  if (e.target.checked) onChange([...values, opt]);
                  else onChange(values.filter((v) => v !== opt));
                }}
                className="h-4 w-4 rounded border-line-input text-action focus-visible:shadow-focus accent-action"
              />
              {opt}
            </label>
          );
        })}
      </div>
      <div className="min-h-[20px] text-caption mt-2">
        {error ? (
          <p id={errorId} role="alert" className="text-feedback-error">
            {error}
          </p>
        ) : help ? (
          <p id={helpId} className="text-ink-muted">
            {help}
          </p>
        ) : null}
      </div>
    </fieldset>
  );
}

/* ---------------- Checkbox single (consent) ---------------- */
export function FormCheckbox({
  id,
  label,
  required,
  error,
  checked,
  onChange,
  name,
}: {
  id?: string;
  label: ReactNode;
  required?: boolean;
  error?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  name?: string;
}) {
  const autoId = useId();
  const cbId = id ?? autoId;
  const errorId = `${cbId}-error`;
  return (
    <div>
      <label htmlFor={cbId} className="flex items-start gap-3 text-body-sm text-ink cursor-pointer">
        <input
          id={cbId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          aria-required={required || undefined}
          required={required}
          className="mt-1 h-4 w-4 rounded border-line-input accent-action focus-visible:shadow-focus"
        />
        <span>{label}</span>
      </label>
      <div className="min-h-[20px] text-caption mt-1 pl-7">
        {error && (
          <p id={errorId} role="alert" className="text-feedback-error">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
