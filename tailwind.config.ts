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
        background: "var(--background)",
        foreground: "var(--foreground)",
        pastel: {
          mint: "#a7f3d0",
          peach: "#fed7aa",
          lavender: "#ddd6fe",
          yellow: "#fef08a",
          pink: "#fbcfe8",
          blue: "#bfdbfe",
        },
        brutal: {
          dark: "#1e293b",
          light: "#f8fafc",
          border: "#0f172a",
        }
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px rgba(15, 23, 42, 1)',
        'brutal-lg': '8px 8px 0px 0px rgba(15, 23, 42, 1)',
        'brutal-active': '2px 2px 0px 0px rgba(15, 23, 42, 1)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
};
export default config;
