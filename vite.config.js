import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 1600
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: [".e2b.app"]
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: [".e2b.app"]
  }
});
