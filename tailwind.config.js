// tailwind.config.js;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontSize: {
        xs: ["0.8rem", "1.4"],
        sm: ["0.95rem", "1.5"],
        base: ["1.05rem", "1.7"],
        lg: ["1.2rem", "1.7"],
        xl: ["1.35rem", "1.6"],
        "2xl": ["1.7rem", "1.4"],
        "3xl": ["2.2rem", "1.2"],
        "4xl": ["3rem", "1.1"],
        "5xl": ["4rem", "1"],
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        heading: ["DM Sans", "Helvetica Neue", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#08080f",
          2: "#12121e",
          3: "#1c1c2e",
          4: "#26263e",
        },
        surface: {
          DEFAULT: "#0f0f1a",
          2: "#16162a",
          3: "#1e1e32",
        },
        accent: {
          DEFAULT: "#6366f1",
          2: "#818cf8",
          3: "#a5b4fc",
          dim: "rgba(99,102,241,0.15)",
        },
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          2: "rgba(255,255,255,0.12)",
          accent: "rgba(99,102,241,0.3)",
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      blur: {
        "4xl": "80px",
        "5xl": "120px",
      },
    },
  },
  plugins: [],
};
