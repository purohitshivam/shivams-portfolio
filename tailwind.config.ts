import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "alpine-ivory": "#EAE6DC",
        "midnight-alpine": "#182B36",
        "glacier-slate": "#566A75",
        "frozen-blue": "#9CAFB8",
        "summit-orange": "#FF7628",
        "sunrise-amber": "#FFB647",
        "snow-white": "#F8F7F4",
        "deep-alpine": "#101A22",
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "sans-serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "sunrise-gradient": "linear-gradient(135deg, #FF7628 0%, #FFB647 100%)",
      },
      boxShadow: {
        editorial: "0 20px 60px -24px rgba(16, 26, 34, 0.28)",
        card: "0 8px 30px -12px rgba(24, 43, 54, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
