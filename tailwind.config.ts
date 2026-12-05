import type { Config } from "tailwindcss";

const config: Config = {  
  darkMode: 'selector',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        'green-light': '#88b413',
        'green-dark': '#005219',
        'yellow-light': '#e1a517',
        'yellow-dark': '#be620d',
        'amber-dark': '#d36207',
        'amber-lgith': '#ecaa64',
      },
      fontFamily: {
        'body': ['Roboto', 'sans-serif'],
        'heading': ['DM Serif Text', 'sans'],
      }
    }
  },
  plugins: [],
};
export default config;
