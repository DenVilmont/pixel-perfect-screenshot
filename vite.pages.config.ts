import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

// Standalone static demo. The original Lovable/TanStack Start configuration is unchanged.
export default defineConfig({
  root: path("./pages-preview"),
  base: "./",
  publicDir: path("./public"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path("./src") },
    dedupe: ["react", "react-dom", "@tanstack/react-router"],
  },
  define: {
    "import.meta.env.VITE_ED_DEMO": JSON.stringify("true"),
  },
  build: {
    outDir: path("./dist-pages"),
    emptyOutDir: true,
  },
});
