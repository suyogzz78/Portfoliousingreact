// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#040A1C", 900: "#071330", 800: "#0B1D47", 700: "#13306B", 600: "#1D4396" },
        steel: "#8FA6CC",
        silk: "#E8EEFA",
        signal: "#E5383B",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        sans: ['"Geist"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
