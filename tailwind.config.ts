
import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f3faf5',
          100: '#e6f6ea',
          200: '#c5ebd0',
          300: '#9edfb3',
          400: '#6ddf9a',
          500: '#39c071',
          600: '#29a25d',
          700: '#1f7e49',
          800: '#175f38',
          900: '#0f3b24',
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        "2xl": "1rem"
      }
    },
  },
  plugins: [],
} satisfies Config;
