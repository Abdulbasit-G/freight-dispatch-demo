/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Semantic tokens (mapped to CSS vars in tokens.css)
        bg: {
          default: "var(--bg-default)",
          section: "var(--bg-section)",
          "section-warm": "var(--bg-section-warm)",
          "section-dark": "var(--bg-section-dark)",
          elevated: "var(--bg-elevated)",
          muted: "var(--bg-muted)",
          disabled: "var(--bg-disabled)",
        },
        surface: {
          card: "var(--surface-card)",
          "card-muted": "var(--surface-card-muted)",
        },
        ink: {
          DEFAULT: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          subtle: "var(--text-subtle)",
        },
        action: {
          DEFAULT: "var(--action-primary)",
          hover: "var(--action-primary-hover)",
          press: "var(--action-primary-press)",
          soft: "var(--action-soft)",
          deep: "var(--action-deep)",
        },
        line: {
          DEFAULT: "var(--border-default)",
          strong: "var(--border-strong)",
          input: "var(--border-input)",
          focus: "var(--border-focus)",
          error: "var(--border-error)",
        },
        feedback: {
          error: "var(--text-error)",
          "error-bg": "var(--status-error-bg)",
          success: "var(--text-success)",
          "success-bg": "var(--status-success-bg)",
          warning: "var(--text-warning)",
          "warning-bg": "var(--status-warning-bg)",
        },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.5rem, 1.5rem + 3.2vw, 3.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "600" },
        ],
        "display-lg": [
          "clamp(2.25rem, 1.35rem + 2.8vw, 3rem)",
          { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "display-md": [
          "clamp(2rem, 1.25rem + 2.2vw, 2.5rem)",
          { lineHeight: "1.10", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        h1: [
          "clamp(1.75rem, 1.1rem + 1.6vw, 2rem)",
          { lineHeight: "1.12", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        h2: ["1.5rem", { lineHeight: "1.20", letterSpacing: "-0.017em", fontWeight: "600" }],
        h3: ["1.25rem", { lineHeight: "1.30", letterSpacing: "-0.01em", fontWeight: "500" }],
        "body-lg": ["1.125rem", { lineHeight: "1.55", letterSpacing: "-0.006em" }],
        body: ["1rem", { lineHeight: "1.50" }],
        "body-sm": ["0.875rem", { lineHeight: "1.50" }],
        caption: ["0.8125rem", { lineHeight: "1.40" }],
        label: ["0.875rem", { lineHeight: "1.30", fontWeight: "500" }],
        eyebrow: ["0.8125rem", { lineHeight: "1.30", letterSpacing: "0.02em", fontWeight: "500" }],
        button: ["0.9375rem", { lineHeight: "1.20", fontWeight: "500" }],
        "mono-sm": ["0.8125rem", { lineHeight: "1.50" }],
      },
      spacing: {
        section: "var(--space-section-desktop)",
        "section-md": "var(--space-section-tablet)",
        "section-sm": "var(--space-section-mobile)",
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        pill: "9999px",
      },
      boxShadow: {
        sm: "0 1px 3px rgba(13, 37, 61, 0.08)",
        md: "0 8px 24px rgba(13, 37, 61, 0.08), 0 2px 6px rgba(13, 37, 61, 0.04)",
        focus: "var(--focus-ring)",
      },
      maxWidth: {
        container: "1200px",
        wide: "1280px",
        narrow: "720px",
        form: "560px",
      },
      zIndex: {
        base: "0",
        raised: "10",
        dropdown: "100",
        header: "200",
        "mobile-cta": "250",
        overlay: "300",
        drawer: "310",
        "modal-overlay": "400",
        modal: "410",
        toast: "500",
      },
      transitionDuration: {
        fast: "150ms",
        transform: "200ms",
      },
    },
  },
  plugins: [],
};
