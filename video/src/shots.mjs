// node shots.mjs <lang> <shape> <outDir> t1 t2 …   Stills for looking at.
import { createRequire } from "node:module"; import { createServer } from "node:http"; import { readFileSync, writeFileSync, mkdirSync } from "node:fs"; import { join, extname } from "node:path";
const require = createRequire(new URL("../../site/package.json", import.meta.url)); const { chromium } = require("playwright");
const root = new URL("..", import.meta.url).pathname, [lang, shape, out, ...ts] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const T = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const srv = createServer((q, r) => { try { const f = readFileSync(join(root, decodeURIComponent(new URL(q.url, "http://x").pathname))); r.setHeader("content-type", T[extname(new URL(q.url, "http://x").pathname)] ?? ""); r.end(f); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", (e) => console.log("ERR", e.message)); p.on("console", (m) => m.type() === "error" && console.log("LOG", m.text()));
await p.goto(`http://127.0.0.1:${srv.address().port}/src/index.html?lang=${lang}&shape=${shape}`); await p.evaluate(() => window.ready);
for (const t of ts) { const d = await p.evaluate((x) => window.frame(x, "image/jpeg", 0.96), +t); writeFileSync(join(out, `${lang}-${shape}-${String(t).padStart(5, "0")}.jpg`), Buffer.from(d.split(",")[1], "base64")); }
await b.close(); process.exit(0);
