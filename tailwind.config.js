/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F7F9",
        surface: "#FFFFFF",
        subtle: "#F0F2F5",
        ink: "#14181F",
        mute: "#58616E",
        line: "#DFE3EA",
        accent: "#C2410C",
        accentDark: "#9A3412",
        accentSoft: "#FFF4EE",
        ok: "#15803D",
        warn: "#B45309",
        bad: "#B91C1C",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        card: "0.75rem",
      },
    },
  },
  plugins: [],
};
