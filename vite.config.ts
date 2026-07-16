import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base ("./") so the built site works whether it's served from a
// domain root (user page, e.g. koshtiakanksha.github.io) or a subpath
// (project page, e.g. koshtiakanksha.github.io/akoshti.github.io/).
// Runtime public assets are resolved via import.meta.env.BASE_URL (see lib/asset.ts).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
