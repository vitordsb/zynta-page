import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1B2150",
          900: "#0F1334",
          800: "#161B44",
          700: "#1B2150",
          600: "#252C66",
        },
        gold: {
          DEFAULT: "#E5B53C",
          400: "#F0C95E",
          500: "#E5B53C",
          600: "#C99A28",
          700: "#A07A1A",
        },
        cream: {
          DEFAULT: "#F6F1E4",
          50: "#FBF9F2",
          100: "#F6F1E4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-serif", "Georgia"],
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(circle at 20% 0%, rgba(229,181,60,0.15), transparent 50%)",
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both",
        marquee: "marquee 40s linear infinite",
        "marquee-y": "marqueeY 35s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeY: {
          "0%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
