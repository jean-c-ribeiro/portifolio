import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    outDir: "dist/client",
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        construction: fileURLToPath(new URL("./construcao.html", import.meta.url)),
      },
    },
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
      transformIndexHtml: {
        order: "post",
        handler(html, context) {
          const construction = context.path === "/construcao.html";
          const template = construction ? "portfolio.html" : "home.html";
          const source = readFileSync(new URL(`./src/${template}`, import.meta.url), "utf8");
          const slot = '<div id="root"></div>';
          if (!html.includes(slot)) throw new Error("Elemento root não encontrado");
          if (!construction) return html.replace(slot, () => source);
          // Match the rendered markup of the optional animation.
          return html.replace(slot, () =>
            `<div id="root"><div class="replica-shell replica-live replica-ready"><div class="reference-document">${source}</div></div></div>`
          );
        },
      },
    },
  ],
});

