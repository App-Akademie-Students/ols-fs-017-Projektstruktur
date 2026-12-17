import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Ziel per API_PROXY_TARGET überschreibbar.
// /api wird im Dev-Server an Spring Boot (Port 8080) weitergeleitet.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": process.env.API_PROXY_TARGET ?? "http://127.0.0.1:8080",
    },
  },
});
