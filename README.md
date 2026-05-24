# Freight Dispatch — Demo Marketing Site

React + TypeScript + Vite + Tailwind implementation of the marketing site described in `clientdesign.md v1.1`.

## Stack

- React 19 + TypeScript (strict)
- Vite 8 (dev server, build)
- Tailwind CSS 3 (utilities only — semantic tokens consumed via CSS variables)
- React Router v7 (`/`, `/services`, `/how-it-works`, `/pricing`, `/about`, `/contact`, `/faq`)
- Lucide outline icons (1.5px stroke, single icon set)
- Fonts: Inter (UI/display) + JetBrains Mono (MC/DOT/codes)

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run lint       # eslint .
```

## Project layout

```
src/
  components/
    SiteHeader.tsx        # 64px sticky, scroll → shadow-sm; primary CTA on right
    MobileNav.tsx         # drawer, focus trap, Escape closes, scroll lock
    MobileCtaBar.tsx      # <768px; shows after scrollY > 400, hides if hero/quote-form in viewport
    Button.tsx            # primary | secondary | tertiary | ghost | inverse
    Section.tsx           # band wrapper w/ semantic bg + 48/64/88 px padding
    SectionHeader.tsx     # eyebrow + title + subtitle + optional CTA
    Hero.tsx              # 7/5 split, mesh top 40%, dual CTA, microtrust
    HeroVisual.tsx        # static dispatch dashboard placeholder
    LogoStrip.tsx         # grayscale wordmark placeholders
    MetricStrip.tsx       # KPI strip + demo disclaimer
    MetricChip.tsx
    EquipmentGrid.tsx     # 3-up / 2-up / 1-up service cards (border-first)
    FeatureSplit.tsx      # 50/50 platform proof + broker thread mockup
    LanesMap.tsx          # flat SVG map + corridor table
    StepsTimeline.tsx     # 4-step process
    RequirementsChecklist.tsx
    TrustBandDark.tsx     # optional dark band (max 1/page)
    TestimonialCard.tsx
    Testimonials.tsx      # bg-section-warm (max 1 warm band/page)
    PricingTable.tsx
    PricingCard.tsx       # featured = dark fill, inverse CTA
    QuoteForm.tsx         # Intercom-level: blur + submit validation, focus first invalid
    FormField.tsx         # input/select/textarea/checkbox-group/checkbox + states
    FAQAccordion.tsx      # native <details>
    CTABand.tsx           # inset card on bg-section, single primary
    SiteFooter.tsx        # legal + demo disclaimers
  pages/
    Home.tsx              # STRICT section order
    Services.tsx
    HowItWorks.tsx
    Pricing.tsx
    About.tsx
    Contact.tsx
    Faq.tsx
  data/
    content.ts            # copy blocks, FAQ, pricing tiers, testimonials, lanes
  styles/
    tokens.css            # semantic CSS variables (single source of truth)
    globals.css           # Tailwind + base layer + reduced-motion overrides
  lib/
    cn.ts                 # classnames helper
```

## Home section order

`#hero → #logos → #metrics → #equipment → #dispatch-platform → #lanes → #how-it-works → #requirements → #trust → #testimonials → #pricing → #quote-form → #faq → #final-cta` → footer.

## Design system enforcement

- **Tokens:** All component styling consumes the semantic layer in `src/styles/tokens.css`. Primitives are never used directly in components.
- **Accent:** Only `#4f5fd4` (`--action-primary`).
- **One filled primary CTA per viewport:** Hero is the only viewport with primary + secondary (allowed by spec). Pricing has filled primary only on the featured (dark) tier; other tiers use secondary. The mobile sticky bar is the only filled CTA when it's visible (hero/quote-form are not).
- **Border-first:** Cards use 1px hairline only; `shadow-sm` reserved for sticky header, mockup frames, and mobile CTA bar.
- **No stock hero photo:** `HeroVisual.tsx` is a static dispatch dashboard mockup.
- **Tabular numerics:** KPI values, rates, and prices use `.tabular` (`font-variant-numeric: tabular-nums`).
- **Demo-safe proof:** All KPIs are labeled `Example:`, `Up to`, `Typically`, or qualitative; required disclaimers appear under KPI strip, near pricing, and in the footer.

## Forms (Intercom-level)

- Visible labels + required `*`.
- Help text reserves 20px slot to prevent layout shift.
- **Blur validation** on individual fields; **submit validates all** and focuses first invalid field.
- After a field has been errored or submit-triggered, it revalidates on change so users see the error clear as they type.
- Error message uses `role="alert"`; input gets `aria-invalid="true"` and `aria-describedby` pointing at the error.
- **Error + focus:** keeps red border AND adds focus ring (does not revert to accent).
- On success: inline success banner (`status-success-bg`, `min-height: 48px`) above the form and form is disabled.

## Accessibility

- Skip-to-content link on `Tab`.
- Focus-visible ring (`focus-ring` shadow) on all interactives.
- Mobile drawer: focus trap, Escape closes, scroll lock, scrim click closes, `aria-modal="true"`.
- All form inputs have `for`/`id` labels and `aria-describedby` linkage.
- `prefers-reduced-motion: reduce` disables transforms, hover lifts, and scroll reveals (opacity-only fallback).
- Touch targets ≥ 44px.
- Mobile CTA bar is `aria-hidden` when hidden and its button is `tabindex={-1}` so it's not in the tab order off-screen.

## QA checklist (self-check)

- [x] Home renders exactly 14 sections in the required order: hero → logos → metrics → equipment → dispatch-platform → lanes → how-it-works → requirements → trust → testimonials → pricing → quote-form → faq → final-cta → footer.
- [x] All section IDs match `#hero`, `#logos`, `#metrics`, `#equipment`, `#dispatch-platform`, `#lanes`, `#how-it-works`, `#requirements`, `#trust`, `#testimonials`, `#pricing`, `#quote-form`, `#faq`, `#final-cta`.
- [x] Only `#4f5fd4` accent is used; no other brand color appears on CTAs or links.
- [x] One filled primary CTA per viewport (hero allowed primary + secondary).
- [x] No stock hero photos — `HeroVisual` is a custom dashboard mockup with browser frame, `radius-xl`, `shadow-md`.
- [x] Cards are border-first; `shadow-sm` only on sticky header + mobile CTA; `shadow-md` only on mockup frames.
- [x] All required disclaimers present (KPI strip, pricing, footer).
- [x] Routes: `/`, `/services`, `/how-it-works`, `/pricing`, `/about`, `/contact`, `/faq` — all build, all reachable from header.
- [x] QuoteForm: blur validates the field, submit validates all + focuses first invalid, error message is `role="alert"`, error+focus keeps error border + focus ring, success shows inline banner and disables form.
- [x] MobileNav: focus trap, Escape closes, scroll lock, scrim click closes.
- [x] MobileCtaBar: only `<768px`, only after scrollY > 400, hidden when hero or quote-form intersects viewport.
- [x] `prefers-reduced-motion: reduce` disables transforms and reveal animations.
- [x] `npm run build` passes (TypeScript + Vite); `npm run lint` passes.
```
