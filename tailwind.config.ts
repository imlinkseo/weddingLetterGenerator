import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-pretendard)", "sans-serif"],
      },
      screens: {
        min: "275px",
        xxxs: "320px",
        xxs: "375px",
        max: "480px",
      },
    },
  },
  plugins: [],
};
export default config;
