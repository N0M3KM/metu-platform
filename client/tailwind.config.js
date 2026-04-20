/** @type {import('tailwindcss').Config} */

import { addDynamicIconSelectors } from '@iconify/tailwind';

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",      // Checks the app folder
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Checks your components folder
    "./src/**/*.{js,ts,jsx,tsx,mdx}",       // Checks src if you use it
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffd16c",
        "primary-dim": "#ecb200",
        "on-primary-fixed": "#3d2b00",
        surface: "#0e0e0e",
        "surface-container": "#1a1919",
        "surface-container-high": "#201f1f",
        "surface-container-highest": "#262626",
        "on-surface-variant": "#adaaaa",
        outline: "#767575",
        "outline-variant": "#484847",
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [
    addDynamicIconSelectors(),
  ],
};