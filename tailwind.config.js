// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        brand: {
          bg: "var(--lp-bg, #F8FAFC)",
          surface: "var(--lp-surface, #FFFFFF)",
          subtle: "var(--lp-surface-subtle, #F1F5F9)",
          border: "var(--lp-border, #E2E8F0)",
          text: "var(--lp-text, #0F172A)",
          muted: "var(--lp-text-muted, #64748B)",
          primary: "var(--lp-primary, #4338CA)",
          secondary: "var(--lp-secondary, #4F46E5)",
          accent: "var(--lp-accent, #6366F1)",
          nav: "var(--lp-nav-bg, #0F172A)",
          soft: "var(--lp-soft-bg, #EEF2FF)",
        },
        role: {
          shopkeeper: "#4338CA",
          "shopkeeper-secondary": "#4F46E5",
          "shopkeeper-accent": "#6366F1",
          "shopkeeper-nav": "#0F172A",
          "shopkeeper-soft": "#EEF2FF",
          user: "#2563EB",
          "user-secondary": "#1D4ED8",
          "user-accent": "#3B82F6",
          "user-nav": "#0F172A",
          "user-soft": "#EFF6FF",
          employee: "#7C3AED",
          "employee-secondary": "#6D28D9",
          "employee-accent": "#8B5CF6",
          "employee-nav": "#1E1B4B",
          "employee-soft": "#F5F3FF",
        },
        status: {
          success: "#059669",
          "success-soft": "#ECFDF5",
          warning: "#D97706",
          "warning-soft": "#FFFBEB",
          danger: "#DC2626",
          "danger-soft": "#FEF2F2",
        },
      },
      borderRadius: {
        xs: "0.25rem",
        sm: "0.375rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 0 0 1px rgba(226, 232, 240, 0.85)",
        "card-hover": "0 4px 12px -2px rgba(15, 23, 42, 0.06), 0 0 0 1px rgba(203, 213, 225, 0.95)",
        header: "0 1px 2px 0 rgba(15, 23, 42, 0.03)",
        dropdown: "0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 4px 10px -2px rgba(15, 23, 42, 0.04)",
      },
    },
  },
  plugins: [],
};