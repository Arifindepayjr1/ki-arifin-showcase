import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#15183a",
        midnight: "#1d2345",
        cream: "#f1e4c9",
        ivory: "#f7edd6",
        dusk: "#e9a987",
        haze: "#a9c8d4",
        gold: "#f0bf62",
        seal: "#c9553f",
        rose: "#e3b9a4",
      },
      fontFamily: {
        sans: ['"Zen Kaku Gothic New"', "system-ui", "sans-serif"],
        title: ['"Shippori Mincho B1"', "Georgia", "serif"],
        mono: ['"M PLUS 1 Code"', "ui-monospace", "monospace"],
        hand: ['"Zen Kurenaido"', "cursive"],
      },
      keyframes: {
        train: { from: { left: "-42%" }, to: { left: "104%" } },
        drift: { to: { transform: "translateX(-7%)" } },
      },
      animation: {
        train: "train 46s linear infinite",
        drift: "drift 70s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
} satisfies Config;
