import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// /api wird im Dev-Server an FastAPI (Port 8000) weitergeleitet.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": process.env.API_PROXY_TARGET ?? "http://localhost:8000",
    },
  },
});
