import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#101828",
          muted: "#475467",
          soft: "#667085",
        },
        signal: {
          50: "#EEF3FF",
          100: "#DCE7FF",
          200: "#B7CBFF",
          300: "#8FADFF",
          400: "#5E87F5",
          500: "#3A63E0",
          600: "#1849D6",
          700: "#1339AD",
          800: "#102E86",
          900: "#0C2264",
        },
        amber: {
          50: "#FFF7E8",
          100: "#FFEBC2",
          200: "#FFD98A",
          300: "#FCC257",
          400: "#F5A524",
          500: "#E08E0B",
          600: "#B96F06",
        },
        canvas: {
          DEFAULT: "#F7F8FB",
          card: "#FFFFFF",
          line: "#E4E7EC",
        },
        success: "#16A34A",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 6px rgba(16, 24, 40, 0.05)",
        raised: "0 4px 14px rgba(16, 24, 40, 0.08)",
      },
      backgroundImage: {
        "signal-fade": "linear-gradient(180deg, #EEF3FF 0%, #F7F8FB 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
