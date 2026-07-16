import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// User site (koshtiakanksha.github.io) is served from the domain root,
// so the base path stays "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
