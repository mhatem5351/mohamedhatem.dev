// node publish.mjs <repo>: posters + content-hashed names into <repo>/site/public/media, prints the `files` block for content/story.ts
import { createRequire } from "node:module"; import { createHash } from "node:crypto"; import { copyFileSync, readFileSync, writeFileSync, readdirSync, rmSync, statSync, mkdirSync } from "node:fs"; import { join } from "node:path";
const [repo, shots] = process.argv.slice(2), require = createRequire(new URL("../../site/package.json", import.meta.url)), sharp = require("sharp"), media = join(repo, "site/public/media"), root = new URL("..", import.meta.url).pathname;
mkdirSync(media, { recursive: true }); for (const f of readdirSync(media)) if (/^story-(en|ar)-(wide|tall)\b.*\.(mp4|jpg)$/.test(f)) rmSync(join(media, f));
const h = (b) => createHash("sha256").update(b).digest("hex").slice(0, 10), out = {};
for (const l of ["en", "ar"]) for (const s of ["wide", "tall"]) {
  const mp4 = readFileSync(join(root, "out/final", `${l}-${s}.mp4`)), src = `story-${l}-${s}.${h(mp4)}.mp4`; writeFileSync(join(media, src), mp4);
  const jpg = await sharp(join(shots, `${l}-${s}-00003.jpg`)).resize({ width: s === "wide" ? 1280 : 864 }).jpeg({ quality: 80, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer(), poster = `story-${l}-${s}.${h(jpg)}.jpg`; writeFileSync(join(media, poster), jpg);
  (out[l] ??= {})[s] = `{ src: "/media/${src}", poster: "/media/${poster}", width: ${s === "wide" ? 1920 : 1080}, height: ${s === "wide" ? 1080 : 1350}, bytes: ${mp4.length} }`; console.error(src, mp4.length, poster, jpg.length);
}
console.log(Object.entries(out).map(([l, o]) => `    ${l}: {\n      wide: ${o.wide},\n      tall: ${o.tall},\n    },`).join("\n"));
