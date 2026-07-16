/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080b14",
          900: "#0b1020",
          800: "#111726",
          700: "#1a2233",
          600: "#26304a",
        },
        cream: {
          50: "#faf7f0",
          100: "#f3ede0",
          200: "#e6ddca",
        },
        saffron: {
          400: "#f5c86a",
          500: "#e8b454",
          600: "#d69a35",
        },
        teal: {
          300: "#7fe3d2",
          400: "#4fd1bd",
          500: "#25b6a0",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 12s ease infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
