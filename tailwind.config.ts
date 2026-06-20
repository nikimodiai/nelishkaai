import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep blue base — runs from the page floor up to raised surfaces.
        // Cooled and deepened slightly so cards and seams read against it.
        navy: {
          975: "#050B16",
          950: "#070F1F",
          925: "#0A1426",
          900: "#0C1B33",
          850: "#102341",
          800: "#13294B",
          700: "#173256",
          600: "#1D3E6B",
        },
        // Neutral text + surface scale. Warmed and lifted from the original
        // so body copy clears WCAG AA on the dark navy floor — the old
        // slate-400 mid-grey was the worst offender (~3.8:1) and is gone.
        ink: {
          50: "#F6F8FC",
          100: "#E8EEF6",
          200: "#CDD8E8",
          300: "#A9B8CF", // smallest text we allow on dark; ~7:1 on navy-950
          400: "#8294B2", // labels/captions only, never body
          500: "#5E7090",
        },
        // Supporting steel-blue — structure, borders, quiet UI.
        steel: {
          DEFAULT: "#5E83AD",
          300: "#9DB6D4",
          400: "#5E83AD",
          500: "#4A6B92",
          600: "#3B5675",
        },
        // The focal accent, pulled directly from the logo's two blues:
        // a deep royal blue (the N letterform) and a lighter sky blue (the
        // circuit arc). Sampled from the source logo file, not approximated.
        // `cyan` keeps its key name so components don't need renaming, but
        // it's the logo's sky blue now, not turquoise.
        cyan: {
          DEFAULT: "#2EA9E8",
          200: "#9AD6F6",
          300: "#5FC0F0",
          400: "#2EA9E8", // sky blue — CTAs, glow, anywhere dark text sits on the fill
          500: "#1B8FD1",
          600: "#1868D8", // logo's deep royal blue — links, borders, hover states
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
      },
      // Strict, deliberate scale: display → h1 → h2 → h3 → body → caption.
      // Line-heights and tracking baked in so headings stay tight and body
      // stays readable without per-element overrides everywhere.
      fontSize: {
        caption: ["0.8125rem", { lineHeight: "1.5", letterSpacing: "0.01em" }],
        sm: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.65" }],
        lg: ["1.125rem", { lineHeight: "1.6" }],
        xl: ["1.3rem", { lineHeight: "1.45", letterSpacing: "-0.01em" }],
        "2xl": ["1.6rem", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        "3xl": ["2.05rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "4xl": ["2.7rem", { lineHeight: "1.08", letterSpacing: "-0.022em" }],
        "5xl": ["3.4rem", { lineHeight: "1.04", letterSpacing: "-0.025em" }],
        "6xl": ["4.1rem", { lineHeight: "1", letterSpacing: "-0.028em" }],
      },
      fontWeight: {
        "500": "500",
        "600": "600",
        "700": "700",
      },
      maxWidth: {
        // ~68 characters — the body measure we hold copy to.
        prose: "34rem",
      },
      boxShadow: {
        // Depth through light, not heavy drop shadows. A faint top highlight
        // plus a long soft floor reads as a raised surface, not a sticker.
        card: "inset 0 1px 0 0 rgba(255,255,255,0.05), 0 24px 48px -28px rgba(0,0,0,0.75)",
        "card-lg":
          "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 40px 80px -36px rgba(0,0,0,0.8)",
        glow: "0 0 0 1px rgba(46,169,232,0.22), 0 10px 34px -12px rgba(46,169,232,0.32)",
        cta: "0 1px 0 0 rgba(255,255,255,0.18) inset, 0 12px 30px -10px rgba(46,169,232,0.5)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
