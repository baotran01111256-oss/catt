import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 1600,
    // SVG giữ dưới dạng file riêng để Phaser dựng texture đúng kích thước 2x.
    assetsInlineLimit: 0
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
