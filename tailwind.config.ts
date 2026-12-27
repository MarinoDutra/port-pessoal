import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  // Efeitos de hover só valem em aparelhos com mouse. No celular,
  // um toque não deixa mais o card "preso" no estado de hover.
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Cores e fontes da identidade "Marino Dutra". Índigo (indigo-600),
      // céu (sky-400) e menta (emerald-400) já existem na paleta do Tailwind.
      colors: {
        tinta: "#0b1120",
        mardut: { DEFAULT: "#003d1f", ouro: "#e3b565", papel: "#f3f0e7" },
        folha: { DEFAULT: "#143d26", clara: "#e3efe2" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        cursor: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
      },
      animation: {
        cursor: "cursor 1.1s steps(1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
