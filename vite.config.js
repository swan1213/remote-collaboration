import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on IPv4 + IPv6 so http://localhost:5173 always works
    port: 5173,
    open: true, // open the browser automatically on `npm run dev`
  },
  preview: {
    host: true,
    port: 4173,
  },
});
