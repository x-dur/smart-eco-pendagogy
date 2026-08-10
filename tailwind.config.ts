import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./mock/**/*.{js,ts,jsx,tsx,mdx}",
    "./services/**/*.{js,ts,jsx,tsx,mdx}",
    "./stores/**/*.{js,ts,jsx,tsx,mdx}",
    "./types/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        eco: {
          sky: "#CDE9F2",
          grass: "#E8F7EE",
          card: "#FFFDF7",
          brown: "#6B4226",
          darkgreen: "#2D5A27",
        },
        nav: {
          red: "#F26D6D",
          orange: "#F2994A",
          yellow: "#F2C94C",
          green: "#6FCF97",
          blue: "#56CCF2",
          purple: "#9B51E0",
        },
      },
      fontFamily: {
        baloo: ['"Baloo 2"', 'cursive'],
        nunito: ['"Nunito"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)',
      },
    },
  },
  plugins: [],
};

export default config;
