import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#4f46e5",
        teal: "#0d9488",
        surface: "#ffffff",
        muted: "#64748b",
        border: "#e2e8f0",
        bg: "#f8fafc"
      }
    }
  },
  plugins: []
} satisfies Config;
