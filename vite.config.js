import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    disabled: "dev",
    noDiscovery: true,
  },
  resolve: {
    preserveSymlinks: true,
  },
});
