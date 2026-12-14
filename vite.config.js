import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, "/");
          if (id.includes("/node_modules/three/")) {
            return "three-core";
          }
          if (
            id.includes("/node_modules/@react-three/") ||
            id.includes("/node_modules/three-stdlib/") ||
            id.includes("/node_modules/troika-")
          ) {
            return "r3f-drei";
          }
          if (id.includes("/node_modules/framer-motion/")) {
            return "motion-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
