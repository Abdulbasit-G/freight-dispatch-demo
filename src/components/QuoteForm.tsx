import { useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "./Button";
import {
  FormField,
  FormSelect,
  FormTextarea,
  FormCheckboxGroup,
  FormCheckbox,
} from "./FormField";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";
import { EQUIPMENT_OPTIONS, INSURANCE_LIMITS } from "../data/content";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  mc: string;
  dot: string;
  fleetSize: string;
  city: string;
  state: string;
  equipment: string[];
  lanes: string;
  insurance: string;
  consent: boolean;
};

type FieldKey = keyof FormState;

const INITIAL: FormState = {
  fullName: "",
  email: "",
  phone: "",
  mc: "",
  dot: "",
  fleetSize: "",
  city: "",
  state: "",
  equipment: [],
  lanes: "",
  insurance: "",
  consent: false,
};

const REQUIRED_TEXT: Record<string, string> = {
  fullName: "Enter your full name.",
  email: "Enter a valid email address.",
  phone: "Enter a phone number we can reach you at.",
  mc: "Enter your MC number (6–7 digits).",
  city: "Enter the city you're based in.",
  state: "Enter your state.",
  insurance: "Select your current cargo / auto liability limits.",
  equipment: "Select at least one equipment type.",
  consent: "You must agree to be contacted about your quote.",
};

function validateField(name: FieldKey, values: FormState): string | undefined {
  switch (name) {
    case "fullName":
      return values.fullName.trim().length < 2 ? REQUIRED_TEXT.fullName : undefined;
    case "email": {
      const v = values.email.trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      return ok ? undefined : REQUIRED_TEXT.email;
    }
    case "phone": {
      const digits = values.phone.replace(/\D/g, "");
      return digits.length >= 7 ? undefined : REQUIRED_TEXT.phone;
    }
    case "mc": {
      const v = values.mc.trim();
      return /^\d{6,7}$/.test(v) ? undefined : REQUIRED_TEXT.mc;
    }
    case "city":
      return values.city.trim().length < 2 ? REQUIRED_TEXT.city : undefined;
    case "state":
      return values.state.trim().length < 2 ? REQUIRED_TEXT.state : undefined;
    case "insurance":
      return values.insurance ? undefined : REQUIRED_TEXT.insurance;
    case "equipment":
      return values.equipment.length > 0 ? undefined : REQUIRED_TEXT.equipment;
    case "consent":
      return values.consent ? undefined : REQUIRED_TEXT.consent;
    default:
      return undefined;
  }
}

const REQUIRED_KEYS: FieldKey[] = [
  "fullName",
  "email",
  "phone",
  "mc",
  "city",
  "state",
  "insurance",
  "equipment",
  "consent",
];

export function QuoteForm() {
  const [values, setValues] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitTriggered, setSubmitTriggered] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function setField<K extends FieldKey>(key: K, val: FormState[K]) {
    setValues((prev) => {
      const next = { ...prev, [key]: val };
      // Revalidate field already submit-triggered or already errored, on change → blur (we do on blur only per spec).
      return next;
    });
  }

  function blurValidate(name: FieldKey) {
    const err = validateField(name, values);
    setErrors((prev) => ({ ...prev, [name]: err }));
  }

  function revalidateAfterError(name: FieldKey, nextValues: FormState) {
    // If submit was triggered or there's an existing error, revalidate on change for that field only.
    if (submitTriggered || errors[name]) {
      const err = validateField(name, nextValues);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  }

  function focusFirstInvalid(nextErrors: Partial<Record<FieldKey, string>>) {
    const orderedNames: FieldKey[] = [
      "fullName",
      "email",
      "phone",
      "mc",
      "dot",
      "fleetSize",
      "city",
      "state",
      "equipment",
      "lanes",
      "insurance",
      "consent",
    ];
    const firstKey = orderedNames.find((k) => nextErrors[k]);
    if (!firstKey || !formRef.current) return;
    const selector =
      firstKey === "equipment"
        ? 'fieldset input[type="checkbox"]'
        : `[name="${firstKey}"]`;
    const el = formRef.current.querySelector<HTMLElement>(selector);
    el?.focus();
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitTriggered(true);
    const next: Partial<Record<FieldKey, string>> = {};
    REQUIRED_KEYS.forEach((k) => {
      const err = validateField(k, values);
      if (err) next[k] = err;
    });
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      // Move focus to success banner for SR users
      setTimeout(() => {
        const banner = document.getElementById("quote-success-banner");
        banner?.focus();
      }, 0);
    } else {
      focusFirstInvalid(next);
    }
  }

  const fieldset_disabled = submitted;

  return (
    <Section id="quote-form" background="section" ariaLabelledby="quote-title">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="quote-title"
            eyebrow="Get a free quote"
            title="Tell us about your truck and lanes"
            subtitle="We respond within one business day. No commitment."
            align="left"
            size="md"
          />
          <ul className="mt-8 flex flex-col gap-3 text-body-sm text-ink-muted">
            <li>Confidential — used only to prepare your quote.</li>
            <li>You'll get a real human dispatcher response.</li>
            <li>No long-term contract to evaluate us.</li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-lg border border-line bg-surface-card shadow-sm p-6 md:p-8">
            {submitted && (
              <div
                id="quote-success-banner"
                tabIndex={-1}
                role="status"
                className="mb-6 flex items-start gap-3 rounded-md bg-feedback-success-bg px-4 py-3 text-body-sm text-feedback-success min-h-[48px]"
              >
                <CheckCircle2 size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5" />
                <div>
                  Thanks — your quote request is in. A dispatcher will reach out within one business day.
                </div>
              </div>
            )}

            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              aria-describedby="quote-form-help"
            >
              <p id="quote-form-help" className="sr-only">
                Required fields are marked with an asterisk. Errors will appear below each field.
              </p>

              <fieldset disabled={fieldset_disabled} className="contents">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                  <FormField
                    name="fullName"
                    label="Full name"
                    required
                    autoComplete="name"
                    placeholder="e.g. Maria Alvarez"
                    value={values.fullName}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("fullName", v);
                      revalidateAfterError("fullName", { ...values, fullName: v });
                    }}
                    onBlur={() => blurValidate("fullName")}
                    error={errors.fullName}
                  />
                  <FormField
                    name="email"
                    type="email"
                    label="Email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("email", v);
                      revalidateAfterError("email", { ...values, email: v });
                    }}
                    onBlur={() => blurValidate("email")}
                    error={errors.email}
                  />

                  <FormField
                    name="phone"
                    type="tel"
                    label="Phone"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="(555) 123-4567"
                    value={values.phone}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("phone", v);
                      revalidateAfterError("phone", { ...values, phone: v });
                    }}
                    onBlur={() => blurValidate("phone")}
                    error={errors.phone}
                  />

                  <FormField
                    name="mc"
                    label="MC number"
                    required
                    autoComplete="off"
                    inputMode="numeric"
                    placeholder="123456"
                    help="6–7 digits."
                    value={values.mc}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("mc", v);
                      revalidateAfterError("mc", { ...values, mc: v });
                    }}
                    onBlur={() => blurValidate("mc")}
                    error={errors.mc}
                  />

                  <FormField
                    name="dot"
                    label="DOT number"
                    autoComplete="off"
                    inputMode="numeric"
                    placeholder="Optional"
                    value={values.dot}
                    onChange={(e) => setField("dot", e.target.value)}
                  />

                  <FormField
                    name="fleetSize"
                    type="number"
                    label="Fleet size"
                    autoComplete="off"
                    min={1}
                    placeholder="1"
                    value={values.fleetSize}
                    onChange={(e) => setField("fleetSize", e.target.value)}
                  />

                  <FormField
                    name="city"
                    label="City"
                    required
                    autoComplete="address-level2"
                    placeholder="e.g. Dallas"
                    value={values.city}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("city", v);
                      revalidateAfterError("city", { ...values, city: v });
                    }}
                    onBlur={() => blurValidate("city")}
                    error={errors.city}
                  />
                  <FormField
                    name="state"
                    label="State"
                    required
                    autoComplete="address-level1"
                    placeholder="e.g. TX"
                    value={values.state}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("state", v);
                      revalidateAfterError("state", { ...values, state: v });
                    }}
                    onBlur={() => blurValidate("state")}
                    error={errors.state}
                  />
                </div>

                <div className="mt-4">
                  <FormCheckboxGroup
                    legend="Equipment"
                    required
                    options={EQUIPMENT_OPTIONS}
                    values={values.equipment}
                    onChange={(next) => {
                      setField("equipment", next);
                      revalidateAfterError("equipment", { ...values, equipment: next });
                    }}
                    error={errors.equipment}
                    help="Select all equipment types you run."
                  />
                </div>

                <div className="mt-2">
                  <FormTextarea
                    name="lanes"
                    label="Preferred lanes"
                    autoComplete="off"
                    placeholder="e.g. TX → SE; round-trips out of Houston"
                    help="Tell us regions, corridors, or anything you want to avoid."
                    value={values.lanes}
                    onChange={(e) => setField("lanes", e.target.value)}
                  />
                </div>

                <div className="mt-2">
                  <FormSelect
                    name="insurance"
                    label="Insurance limit"
                    required
                    placeholder="Select coverage"
                    options={INSURANCE_LIMITS.map((v) => ({ value: v, label: v }))}
                    value={values.insurance}
                    onChange={(e) => {
                      const v = e.target.value;
                      setField("insurance", v);
                      revalidateAfterError("insurance", { ...values, insurance: v });
                    }}
                    onBlur={() => blurValidate("insurance")}
                    error={errors.insurance}
                  />
                </div>

                <div className="mt-2">
                  <FormCheckbox
                    name="consent"
                    label={
                      <>
                        I agree to be contacted about my quote. We won't share your info.
                      </>
                    }
                    required
                    checked={values.consent}
                    onChange={(v) => {
                      setField("consent", v);
                      revalidateAfterError("consent", { ...values, consent: v });
                    }}
                    error={errors.consent}
                  />
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <Button type="submit" variant="primary" disabled={fieldset_disabled}>
                    Request quote
                  </Button>
                  <p className="text-caption text-ink-muted">
                    We typically respond within one business day.
                  </p>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}
