/**
 * The films (GET /media/*.mp4): every form of a Range request, conditional requests, HEAD, and what is never sent. The two
 * runtime extras the handler uses, FixedLengthStream and readAtLeast, are stood in for here; the scenarios against the real
 * runtime are in site/tests/e2e/story.spec.ts (`npm run dev:worker`).
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { handleMedia, isFilm } from "../src/media/handler";
import { PIECE_BYTES, resolveRange } from "../src/media/range";
import worker from "../src/index";
import { makeCtx, makeEnv, ORIGIN } from "./helpers";

const SIZE = PIECE_BYTES * 2 + 12_345;
/** Each byte tells its own position, so a piece from the wrong place can't pass. */
const FILM = Uint8Array.from({ length: SIZE }, (_, i) => (i * 31 + (i >> 8) * 7 + (i >> 16)) & 255);
const PATH = "/media/film.0123abcd.mp4";
const HASH = "0123456789abcdef0123456789abcdef";
const FILES = { [PATH]: { bytes: SIZE, hash: HASH }, "/media/plain.mp4": { bytes: SIZE, hash: HASH } };

beforeAll(() => {
  vi.stubGlobal(
    "FixedLengthStream",
    class extends TransformStream<Uint8Array, Uint8Array> {
      constructor(length: number) {
        let seen = 0;
        super({
          transform(chunk, c) {
            seen += chunk.byteLength;
            // A copy: the real stream has taken the bytes by the time a write ends, and the handler reuses its buffer.
            c.enqueue(chunk.slice());
          },
          flush() {
            if (seen !== length) throw new TypeError(`FixedLengthStream did not see all expected bytes: ${seen} of ${length}`);
          },
        });
      }
    },
  );
  const proto = ReadableStreamBYOBReader.prototype as unknown as Record<string, unknown>;
  proto.readAtLeast ??= function (this: { read(v: Uint8Array, o: { min: number }): unknown }, min: number, view: Uint8Array) {
    return this.read(view, { min });
  };
});
afterAll(() => vi.unstubAllGlobals());

/** The assets as Cloudflare serves them: 200 and the whole file, in chunks of a size of its own, whatever Range says. */
function assets(chunk = 70_000) {
  const seen: Request[] = [];
  let sent = 0;
  const fetch = async (r: Request) => {
    seen.push(r);
    if (!(new URL(r.url).pathname in FILES)) return new Response("not found", { status: 404 });
    let at = 0;
    const body = new ReadableStream({
      type: "bytes",
      pull(c) {
        if (at >= SIZE) return void (c.close(), c.byobRequest?.respond(0));
        const part = FILM.slice(at, at + chunk);
        at += part.length;
        sent += part.length;
        c.enqueue(part);
      },
    } as UnderlyingByteSource as never);
    return new Response(body, { headers: { "Content-Type": "video/mp4", ETag: '"asset"' } });
  };
  return { env: makeEnv({ ASSETS: { fetch } as unknown as Fetcher }), seen, sent: () => sent };
}

async function get(headers: Record<string, string> = {}, { method = "GET", path = PATH, chunk = 70_000 } = {}) {
  const a = assets(chunk);
  const ctx = makeCtx();
  const res = await handleMedia(new Request(`${ORIGIN}${path}`, { method, headers }), a.env, ctx, FILES);
  const body = new Uint8Array(await res.arrayBuffer());
  await Promise.all(ctx.pending);
  return { res, body, ...a };
}
const same = (body: Uint8Array, start: number, end: number) => Buffer.compare(Buffer.from(body), Buffer.from(FILM.subarray(start, end + 1))) === 0;

describe("resolveRange", () => {
  const part = (start: number, end: number) => ({ kind: "part", start, end });
  it.each([
    [null, { kind: "full" }],
    ["", { kind: "full" }],
    ["bytes=0-1", part(0, 1)],
    ["bytes=0-0", part(0, 0)],
    ["bytes=5-9", part(5, 9)],
    ["bytes=0-", part(0, 99)],
    ["bytes=950-", part(950, 999)],
    ["bytes=999-", part(999, 999)],
    ["bytes=900-5000", part(900, 999)],
    ["bytes=0-999", part(0, 999)],
    ["bytes=-10", part(990, 999)],
    ["bytes=-5000", part(0, 999)],
    ["bytes=1000-", { kind: "unsatisfiable" }],
    ["bytes=1000-2000", { kind: "unsatisfiable" }],
    ["bytes=-0", { kind: "unsatisfiable" }],
    // Not ranges a server has to answer: the whole file.
    ["bytes=9-5", { kind: "full" }],
    ["bytes=-", { kind: "full" }],
    ["bytes=", { kind: "full" }],
    ["bytes=a-b", { kind: "full" }],
    ["bytes=1.5-3", { kind: "full" }],
    ["items=0-5", { kind: "full" }],
    ["bytes=0-1,5-6", { kind: "full" }],
    // Spelling the RFC allows.
    ["Bytes = 0-1", part(0, 1)],
    ["bytes= 5-9 ", part(5, 9)],
    ["bytes=5-9,", part(5, 9)],
  ] as const)("%s", (header, answer) => {
    expect(resolveRange(header, 1000, 100)).toEqual(answer);
  });
  it("has nothing to give from an empty file", () => {
    for (const h of ["bytes=0-", "bytes=-1", "bytes=0-1"]) expect(resolveRange(h, 0).kind).toBe("unsatisfiable");
  });
});

describe("GET /media/*.mp4", () => {
  it("answers Safari's first question, two bytes, with exactly two", async () => {
    const { res, body } = await get({ Range: "bytes=0-1" });
    expect(res.status).toBe(206);
    expect(res.headers.get("Content-Range")).toBe(`bytes 0-1/${SIZE}`);
    expect(res.headers.get("Content-Length")).toBe("2");
    expect(res.headers.get("Accept-Ranges")).toBe("bytes");
    expect(res.headers.get("Content-Type")).toBe("video/mp4");
    expect(same(body, 0, 1)).toBe(true);
  });

  it("answers an open-ended range with one piece, from the start, the middle and near the end", async () => {
    for (const start of [0, 1, 300_000, PIECE_BYTES, PIECE_BYTES + 77, SIZE - 10]) {
      const end = Math.min(SIZE, start + PIECE_BYTES) - 1;
      const { res, body } = await get({ Range: `bytes=${start}-` });
      expect(res.status, String(start)).toBe(206);
      expect(res.headers.get("Content-Range")).toBe(`bytes ${start}-${end}/${SIZE}`);
      expect(res.headers.get("Content-Length")).toBe(String(end - start + 1));
      expect(same(body, start, end), String(start)).toBe(true);
    }
  });

  it("gives a closed range all it asked for, whatever the size of the assets' chunks", async () => {
    for (const chunk of [1_000, 4_096, 262_144, 262_145, SIZE])
      for (const [start, end] of [[0, SIZE - 1], [5, 1_500_000], [262_144, 524_287], [SIZE - 1, SIZE - 1]] as const) {
        const { res, body } = await get({ Range: `bytes=${start}-${end}` }, { chunk });
        expect(res.status).toBe(206);
        expect(res.headers.get("Content-Range")).toBe(`bytes ${start}-${end}/${SIZE}`);
        expect(same(body, start, end), `${start}-${end} in chunks of ${chunk}`).toBe(true);
      }
  });

  it("the pieces a player asks for one after another make the whole film", async () => {
    const parts: Uint8Array[] = [];
    for (let at = 0; at < SIZE; ) {
      const { res, body } = await get({ Range: `bytes=${at}-`, "If-Range": `"${HASH}"` });
      const [, end] = /bytes \d+-(\d+)\//.exec(res.headers.get("Content-Range")!)!;
      parts.push(body);
      at = Number(end) + 1;
    }
    expect(parts).toHaveLength(3);
    expect(same(new Uint8Array(Buffer.concat(parts)), 0, SIZE - 1)).toBe(true);
  });

  it("stops reading the file once the piece is out", async () => {
    const { sent } = await get({ Range: "bytes=0-" });
    expect(sent()).toBeLessThan(PIECE_BYTES + 500_000);
  });

  it("sends the last bytes for a suffix, and 416 outside the file", async () => {
    const tail = await get({ Range: "bytes=-500" });
    expect(tail.res.headers.get("Content-Range")).toBe(`bytes ${SIZE - 500}-${SIZE - 1}/${SIZE}`);
    expect(same(tail.body, SIZE - 500, SIZE - 1)).toBe(true);
    const beyond = await get({ Range: `bytes=${SIZE}-` });
    expect(beyond.res.status).toBe(416);
    expect(beyond.res.headers.get("Content-Range")).toBe(`bytes */${SIZE}`);
    expect(beyond.res.headers.get("Cache-Control")).toBe("no-store");
    expect(beyond.seen).toHaveLength(0);
  });

  it("sends the whole film without a Range, and for one it may ignore", async () => {
    for (const headers of [{}, { Range: "bytes=0-1,5-6" }, { Range: "lines=1-2" }] as Record<string, string>[]) {
      const { res, body } = await get(headers);
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Length")).toBe(String(SIZE));
      expect(res.headers.has("Content-Range")).toBe(false);
      expect(res.headers.get("Accept-Ranges")).toBe("bytes");
      expect(same(body, 0, SIZE - 1)).toBe(true);
    }
  });

  it("If-Range: the piece only when the visitor has this version, else the whole film", async () => {
    expect((await get({ Range: "bytes=0-9", "If-Range": `"${HASH}"` })).res.status).toBe(206);
    for (const other of ['"old"', `W/"${HASH}"`, "Wed, 23 Dec 2026 10:00:00 GMT"]) {
      const { res } = await get({ Range: "bytes=0-9", "If-Range": other });
      expect(res.status, other).toBe(200);
      expect(res.headers.get("Content-Length")).toBe(String(SIZE));
    }
  });

  it("If-None-Match: 304 without a body, before the range; If-Match: 412 for another version", async () => {
    for (const tag of [`"${HASH}"`, `W/"${HASH}"`, `"x", "${HASH}"`, "*"]) {
      const { res, body, seen } = await get({ "If-None-Match": tag, Range: "bytes=0-9" });
      expect(res.status, tag).toBe(304);
      expect(res.headers.get("ETag")).toBe(`"${HASH}"`);
      expect(body.length + seen.length).toBe(0);
    }
    expect((await get({ "If-None-Match": '"x"', Range: "bytes=0-9" })).res.status).toBe(206);
    expect((await get({ "If-Match": '"x"' })).res.status).toBe(412);
    expect((await get({ "If-Match": `"${HASH}"`, Range: "bytes=0-9" })).res.status).toBe(206);
  });

  it("HEAD: the size and the promise of ranges, no body, and Range means nothing", async () => {
    const { res, body, seen } = await get({ Range: "bytes=0-9" }, { method: "HEAD" });
    expect([res.status, res.headers.get("Content-Length"), res.headers.get("Accept-Ranges")]).toEqual([200, String(SIZE), "bytes"]);
    expect(res.headers.has("Content-Range")).toBe(false);
    expect(body.length + seen.length).toBe(0);
  });

  it("other methods: 405 with Allow", async () => {
    const { res } = await get({}, { method: "POST" });
    expect([res.status, res.headers.get("Allow")]).toEqual([405, "GET, HEAD"]);
  });

  it("keeps a file named by its content for a year, any other only with a check; never noindex", async () => {
    const hashed = await get({ Range: "bytes=0-1" });
    expect(hashed.res.headers.get("Cache-Control")).toBe("public, max-age=31536000, immutable");
    const plain = await get({ Range: "bytes=0-1" }, { path: "/media/plain.mp4" });
    expect(plain.res.headers.get("Cache-Control")).toBe("public, max-age=0, must-revalidate");
    // Google needs the file itself to be indexable to show the video in results.
    expect(hashed.res.headers.has("X-Robots-Tag")).toBe(false);
    expect(hashed.res.headers.get("X-Content-Type-Options")).toBe("nosniff");
  });

  it("asks the assets for the plain file, without the visitor's headers or query", async () => {
    const a = assets();
    const ctx = makeCtx();
    const res = await handleMedia(new Request(`${ORIGIN}${PATH}?t=30`, { headers: { Range: "bytes=0-9", "If-Range": `"${HASH}"`, Cookie: "x=1" } }), a.env, ctx, FILES);
    await res.arrayBuffer();
    expect(a.seen).toHaveLength(1);
    expect(a.seen[0]!.url).toBe(`${ORIGIN}${PATH}`);
    expect([...a.seen[0]!.headers.keys()]).toEqual([]);
  });

  it("a film that isn't there is the assets' 404, also through the Worker's own routing", async () => {
    expect((await get({}, { path: "/media/nope.mp4" })).res.status).toBe(404);
    expect((await get({}, { path: "/media/__proto__.mp4" })).res.status).toBe(404);
    const a = assets();
    expect((await worker.fetch(new Request(`${ORIGIN}/media/none.mp4`), a.env, makeCtx())).status).toBe(404);
  });

  it("only the films run this: posters and pages don't", () => {
    expect(["/media/a.mp4", "/media/a.12345678.mp4"].every(isFilm)).toBe(true);
    expect(["/media/a.jpg", "/media/a.mp4.vtt", "/story/", "/a.mp4"].some(isFilm)).toBe(false);
  });
});
