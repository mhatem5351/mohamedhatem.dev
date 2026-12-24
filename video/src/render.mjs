// node render.mjs <lang> <shape> <fps> <workers> → out/<lang>-<shape>.mkv (near-lossless; the final encode comes after)
import { createRequire } from "node:module"; import { createServer } from "node:http"; import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs"; import { join, extname } from "node:path"; import { spawn, execFileSync } from "node:child_process"; import { once } from "node:events";
const require = createRequire(new URL("../../site/package.json", import.meta.url)); const { chromium } = require("playwright");
const root = new URL("..", import.meta.url).pathname, [lang, shape, fpsS = "30", wS = "3"] = process.argv.slice(2), fps = +fpsS, workers = +wS, total = Math.round(67.5 * fps), name = `${lang}-${shape}`, tmp = join(root, "out", `parts-${name}`);
rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
const T = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const srv = createServer((q, r) => { try { const p = decodeURIComponent(new URL(q.url, "http://x").pathname); r.setHeader("content-type", T[extname(p)] ?? "text/plain"); r.end(readFileSync(join(root, p))); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const t0 = Date.now();
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", (e) => { console.error("ERR", e.message); process.exit(1); });
  await p.goto(`http://127.0.0.1:${srv.address().port}/src/index.html?lang=${lang}&shape=${shape}`); await p.evaluate(() => window.ready);
  const a = Math.floor((total * w) / workers), z = Math.floor((total * (w + 1)) / workers);
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", String(fps), "-i", "-", "-vf", "scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "9", "-threads", "2", "-r", String(fps), join(tmp, `${w}.mkv`)], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = a; i < z; i++) { const d = await p.evaluate((x) => window.frame(x), i / fps); if (!ff.stdin.write(Buffer.from(d.slice(d.indexOf(",") + 1), "base64"))) await once(ff.stdin, "drain"); }
  ff.stdin.end(); await once(ff, "close"); await b.close();
}));
writeFileSync(join(tmp, "list.txt"), Array.from({ length: workers }, (_, w) => `file ${w}.mkv`).join("\n"));
execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(tmp, "list.txt"), "-c", "copy", join(root, "out", `${name}.mkv`)]);
rmSync(tmp, { recursive: true }); console.log(name, total, "frames", ((Date.now() - t0) / 1000).toFixed(0) + "s"); process.exit(0);
