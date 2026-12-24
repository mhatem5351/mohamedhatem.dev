/**
 * GET and HEAD /media/*.mp4: the site's films, in pieces. Workers static assets answer a Range request with 200 and the
 * whole file (measured in December 2026), and Safari plays no video from such a server; so these files run the Worker
 * (wrangler.jsonc → assets.run_worker_first), which reads them from the assets and answers 206, 304, 412 and 416 itself.
 * The rest of /media/ (posters, captions) stays plain, free assets.
 *
 * The file list with sizes and hashes comes from worker/scripts/gen-content.mjs (site/public/media): the assets' own
 * answer doesn't always state its length, and a Content-Range must be exact.
 *
 * Free plan: one request per piece (PIECE_BYTES), so a film of 10 MB is about 10 of the day's 100,000 requests; over that,
 * Cloudflare answers 429 and the page keeps its poster and transcript. CPU is spent only on copying bytes: large reads
 * into one reused buffer (readAtLeast), and a whole file goes through untouched. Measured numbers: worker/README.md.
 */
import type { Env } from "../env";
import { MEDIA_FILES } from "../generated/content";
import { PERMISSIONS_POLICY } from "../http";
import { resolveRange } from "./range";

export interface MediaFile {
  readonly bytes: number;
  /** First 32 hex characters of the content's SHA-256: the ETag. */
  readonly hash: string;
}

/** Bytes per read. A read into an own buffer can be this large; the default reader hands out 4 KB at a time. */
const CHUNK = 256 * 1024;
/** "/media/story-en-wide.3f9a1c20.mp4": the name changes with the content, so the file may be kept for a year. */
const HASHED = /\.[0-9a-f]{8,}\.mp4$/;

export const isFilm = (pathname: string): boolean => pathname.startsWith("/media/") && pathname.endsWith(".mp4");

/** True when an If-None-Match / If-Match list names the file ("*" names any). Weak tags count only where that is allowed. */
function names(list: string, etag: string, weak: boolean): boolean {
  return list.split(",").some((t) => {
    const tag = t.trim();
    return tag === "*" || tag === etag || (weak && tag === `W/${etag}`);
  });
}

export async function handleMedia(req: Request, env: Env, ctx: ExecutionContext, files: Readonly<Record<string, MediaFile>> = MEDIA_FILES): Promise<Response> {
  const url = new URL(req.url);
  const file = Object.hasOwn(files, url.pathname) ? files[url.pathname] : undefined;
  // Not one of the films: the assets answer it like any missing path (the 404 page).
  if (!file) return env.ASSETS.fetch(req);

  const etag = `"${file.hash}"`;
  const headers = new Headers({
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    ETag: etag,
    "Cache-Control": HASHED.test(url.pathname) ? "public, max-age=31536000, immutable" : "public, max-age=0, must-revalidate",
    // The film plays on this site only: other sites would spend its daily requests. Search engines fetch it directly.
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Content-Type-Options": "nosniff",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    // Browsers show a film opened on its own in a document of their own making: nothing else may load in it or frame it.
    "Content-Security-Policy": "default-src 'none'; media-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    "X-Frame-Options": "DENY",
    "Permissions-Policy": PERMISSIONS_POLICY,
  });
  const empty = (status: number) => new Response(null, { status, headers });

  if (req.method !== "GET" && req.method !== "HEAD") {
    headers.set("Allow", "GET, HEAD");
    headers.set("Cache-Control", "no-store");
    return empty(405);
  }
  // Preconditions, in the RFC's order (RFC 9110, 13.2.2).
  const ifMatch = req.headers.get("If-Match");
  if (ifMatch !== null && !names(ifMatch, etag, false)) return empty(412);
  const ifNoneMatch = req.headers.get("If-None-Match");
  if (ifNoneMatch !== null && names(ifNoneMatch, etag, true)) return empty(304);

  // Range is defined for GET only. If-Range names the version the visitor has: with any other (or a date, which this
  // answer never gives) the pieces wouldn't fit together, so the whole file is sent.
  const ifRange = req.headers.get("If-Range");
  const usable = req.method === "GET" && (ifRange === null || ifRange.trim() === etag);
  const range = resolveRange(usable ? req.headers.get("Range") : null, file.bytes);

  if (range.kind === "unsatisfiable") {
    headers.set("Content-Range", `bytes */${file.bytes}`);
    headers.set("Cache-Control", "no-store");
    return empty(416);
  }
  const start = range.kind === "part" ? range.start : 0;
  const length = range.kind === "part" ? range.end - range.start + 1 : file.bytes;
  headers.set("Content-Length", String(length));
  if (range.kind === "part") headers.set("Content-Range", `bytes ${range.start}-${range.end}/${file.bytes}`);
  if (req.method === "HEAD") return empty(200);

  // The whole file, without the visitor's range or conditions.
  const asset = await env.ASSETS.fetch(new Request(new URL(url.pathname, url)));
  if (!asset.ok || !asset.body) return env.ASSETS.fetch(req);
  const { readable, writable } = new FixedLengthStream(length);
  ctx.waitUntil(length === file.bytes ? asset.body.pipeTo(writable).catch(() => {}) : copyPiece(asset.body, writable, start, length));
  return new Response(readable, { status: range.kind === "part" ? 206 : 200, headers });
}

/** Copies `length` bytes from `start` on, then lets go of the rest of the file. A visitor who leaves ends it early. */
async function copyPiece(from: ReadableStream<Uint8Array>, to: WritableStream<Uint8Array>, start: number, length: number): Promise<void> {
  const reader = from.getReader({ mode: "byob" });
  const writer = to.getWriter();
  let buffer = new ArrayBuffer(CHUNK);
  let skip = start;
  let left = length;
  try {
    while (left > 0) {
      const want = Math.min(CHUNK, skip + left);
      const { done, value } = await reader.readAtLeast(want, new Uint8Array(buffer, 0, want));
      if (!value?.byteLength) break;
      const past = Math.min(skip, value.byteLength);
      skip -= past;
      if (value.byteLength > past) {
        left -= value.byteLength - past;
        await writer.write(value.subarray(past));
      }
      if (done) break;
      buffer = value.buffer as ArrayBuffer;
    }
    await writer.close();
  } catch {
    await writer.abort().catch(() => {});
  } finally {
    await reader.cancel().catch(() => {});
  }
}
