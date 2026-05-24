/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // Custom coffee-inspired palette
        espresso: {
          50: "#fdf8f0",
          100: "#faefd9",
          200: "#f4d9a8",
          300: "#ecbc6d",
          400: "#e29a3a",
          500: "#d4801e",
          600: "#b86215",
          700: "#964913",
          800: "#7a3b16",
          900: "#653215",
          950: "#3a1808",
        },
        cream: {
          50: "#fefdf8",
          100: "#fef9ec",
          200: "#fdf1c8",
          300: "#fbe48e",
          400: "#f7cf52",
          500: "#f3ba27",
          600: "#da970f",
          700: "#b6720f",
          800: "#935a14",
          900: "#794a17",
        },
        roast: {
          light: "#c8a97e",
          medium: "#8B5E3C",
          dark: "#3d1c02",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Lato", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "coffee-pattern":
          "radial-gradient(ellipse at top, #1a0a00 0%, #2d1500 50%, #1a0a00 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
      },
      animation: {
        "bounce-subtle": "bounceSubtle 0.3s ease-in-out",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        bounceSubtle: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
