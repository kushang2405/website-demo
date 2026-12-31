/* ==========================================================================
   TailwindCSS Runtime Theme Configuration — Hallmark Dose Tokens
   Maps utility colors and fonts directly to :root CSS custom properties.
   ========================================================================== */

if (typeof tailwind !== "undefined") {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          paper: "var(--color-paper)",
          "paper-2": "var(--color-paper-2)",
          "paper-3": "var(--color-paper-3)",
          surface: "var(--color-surface)",
          ink: "var(--color-ink)",
          "ink-2": "var(--color-ink-2)",
          muted: "var(--color-muted)",
          accent: "var(--color-accent)",
          "accent-deep": "var(--color-accent-deep)",
          "accent-soft": "var(--color-accent-soft)",
          "accent-ink": "var(--color-accent-ink)",
          obsidian: "var(--color-obsidian)",
          "obsidian-ink": "var(--color-obsidian-ink)",
          "obsidian-muted": "var(--color-obsidian-muted)",
          rule: "var(--color-rule)",
          "rule-strong": "var(--color-rule-strong)",
        },
        fontFamily: {
          display: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
          sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
          mono: ["JetBrains Mono", "ui-monospace", "monospace"],
        },
      },
    },
  };
}
