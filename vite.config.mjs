import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [
    react(),
    {
      name: "portfolio-static-html",
      apply: "build",
      transformIndexHtml: {
        order: "post",
        handler(html) {
          const source = readFileSync(new URL("./src/portfolio.html", import.meta.url), "utf8");
          const slot = '<div id="root"></div>';
          if (!html.includes(slot)) throw new Error("Elemento root não encontrado");
          // Use the same content for the first response and the animated React view.
          return html.replace(slot, () =>
            `<div id="root"><div class="replica-shell replica-live replica-ready"><div class="reference-document">${source}</div></div></div>`
          );
        },
      },
    },
  ],
});

