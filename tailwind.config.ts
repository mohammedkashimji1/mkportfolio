import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#edf5ff",
          surface: "#f5f9ff",
          pure: "#ffffff",
          muted: "#e1edfc",
        },
        ink: {
          DEFAULT: "#0c131f",
          secondary: "#3d4b60",
          tertiary: "#6b7d96",
          faint: "#9bb0cb",
        },
        grid: {
          line: "rgba(90, 130, 175, 0.16)",
          mobile: "rgba(90, 130, 175, 0.11)",
        },
        accent: {
          cyan: "#00b4d8",
          glow: "rgba(0, 180, 216, 0.12)",
          subtle: "rgba(79, 140, 201, 0.12)",
        }
      },
      fontFamily: {
        sans: ["var(--font-albert-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-fragment-mono)", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;