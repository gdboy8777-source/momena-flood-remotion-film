import path from "path";
import { createReadStream, copyFileSync, mkdirSync, statSync } from "fs";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const narration = path.resolve(__dirname, "narration/narration.wav");

// Keep the existing original audio as a separate seekable asset, not inside the HTML.
function narrationPreview(): Plugin {
  return {
    name: "narration-preview",
    configureServer(server) {
      server.middlewares.use("/narration-preview.wav", (req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const size = statSync(narration).size;
        const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
        const start = match ? Number(match[1]) : 0;
        const end = match && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
        if (start >= size || start > end) {
          res.writeHead(416, { "Content-Range": `bytes */${size}` });
          return res.end();
        }
        res.writeHead(match ? 206 : 200, {
          "Content-Type": "audio/wav", "Accept-Ranges": "bytes",
          "Content-Length": end - start + 1,
          ...(match ? { "Content-Range": `bytes ${start}-${end}/${size}` } : {}),
        });
        if (req.method === "HEAD") return res.end();
        createReadStream(narration, { start, end }).on("error", () => res.destroy()).pipe(res);
      });
    },
    writeBundle(options) {
      const dir = options.dir ?? path.resolve(__dirname, "dist");
      mkdirSync(dir, { recursive: true });
      copyFileSync(narration, path.join(dir, "narration-preview.wav"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile(), narrationPreview()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  server: { host: "0.0.0.0", allowedHosts: true },
});
