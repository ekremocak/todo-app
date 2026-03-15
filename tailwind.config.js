/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        cream: {
          50: "#fdfaf5",
          100: "#f9f2e4",
          200: "#f0e2c4",
        },
        ink: {
          900: "#1a1208",
          800: "#2d2010",
          700: "#4a3520",
        },
        amber: {
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        sage: {
          400: "#84a98c",
          500: "#6a9174",
        },
        rose: {
          400: "#f87171",
          500: "#ef4444",
        },
      },
      boxShadow: {
        paper: "4px 4px 0px #2d2010",
        "paper-sm": "2px 2px 0px #2d2010",
        "paper-lg": "6px 6px 0px #2d2010",
      },
      animation: {
        "slide-in": "slideIn 0.3s ease-out",
        "fade-in": "fadeIn 0.2s ease-out",
        wiggle: "wiggle 0.3s ease-in-out",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
      },
    },
  },
  plugins: [],
};
