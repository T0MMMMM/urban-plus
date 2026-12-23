import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://urbanplus.fr",
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Google Sans",
      cssVariable: "--font-google-sans",
      options: { variants: [{ weight: "400 700", style: "normal", src: ["./src/assets/fonts/google-sans-latin-wght-normal.woff2"] }] },
    },
    {
      provider: fontProviders.local(),
      name: "Familjen Grotesk",
      cssVariable: "--font-familjen-grotesk",
      options: { variants: [{ weight: "400 700", style: "normal", src: ["./src/assets/fonts/familjen-grotesk-latin-wght-normal.woff2"] }] },
    },
    {
      provider: fontProviders.local(),
      name: "Instrument Serif",
      cssVariable: "--font-instrument-serif",
      fallbacks: ["serif"],
      options: { variants: [{ weight: 400, style: "italic", src: ["./src/assets/fonts/instrument-serif-latin-400-italic.woff2"] }] },
    },
  ],
});
