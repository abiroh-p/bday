import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#050816",
        plum: "#7c3aed",
        roseglow: "#f9a8d4",
        stargold: "#facc15",
        moonblue: "#93c5fd",
        lavender: "#c4b5fd",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(249, 168, 212, 0.28)",
        gold: "0 0 34px rgba(250, 204, 21, 0.22)",
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        float: "float 7s ease-in-out infinite",
        drift: "drift 16s ease-in-out infinite",
        flame: "flame 1.4s ease-in-out infinite",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.25)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(-2%, 0, 0)" },
          "50%": { transform: "translate3d(2%, -2%, 0)" },
        },
        flame: {
          "0%, 100%": { transform: "scale(1) rotate(-2deg)", opacity: "0.9" },
          "50%": { transform: "scale(1.12) rotate(3deg)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
