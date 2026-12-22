import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, "../output");

const MIME_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function serveOutputAssets(): Plugin {
  const middleware = (req: { url?: string }, res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b?: Buffer) => void }, next: () => void) => {
    const rawUrl = (req.url || "").split("?")[0];
    if (!/^\/(?:avvisi|volantini|imm)\//.test(rawUrl)) return next();
    let decoded: string;
    try {
      decoded = decodeURIComponent(rawUrl).replace(/^\/+/, "");
    } catch {
      return next();
    }
    const parts = decoded.split("/");
    if (parts.some((p) => !p || p === "." || p === ".." || p.startsWith(".") || p.includes("\\"))) {
      return next();
    }
    const ext = path.extname(decoded).toLowerCase();
    const mime = MIME_TYPES[ext];
    if (!mime) return next();
    const filePath = path.resolve(OUTPUT_DIR, decoded);
    if (!filePath.startsWith(OUTPUT_DIR + path.sep)) return next();
    try {
      if (!fs.existsSync(filePath) || fs.lstatSync(filePath).isSymbolicLink() || !fs.statSync(filePath).isFile()) {
        return next();
      }
      res.statusCode = 200;
      res.setHeader("Content-Type", mime);
      res.end(fs.readFileSync(filePath));
    } catch {
      next();
    }
  };

  return {
    name: "serve-output-assets",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

const buildDate = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), serveOutputAssets()],
  define: {
    __BUILD_DATE__: JSON.stringify(buildDate),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
