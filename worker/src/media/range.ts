/**
 * What a Range request header asks of a file of a known size (RFC 9110, section 14). Pure, and without imports: the
 * Worker (handler.ts) and the local static server (site/scripts/serve.mjs) answer from the same rules.
 */

/** The answer to an open-ended range ("bytes=0-"): the first seconds of a film, so a visitor who leaves at once has loaded no more. */
export const PIECE_BYTES = 1024 * 1024;

export type RangeAnswer =
  /** 200 with the whole file: no Range, or one the server may ignore. */
  | { readonly kind: "full" }
  /** 206 with these bytes, both ends included. */
  | { readonly kind: "part"; readonly start: number; readonly end: number }
  /** 416: well formed, but outside the file. */
  | { readonly kind: "unsatisfiable" };

const FULL: RangeAnswer = { kind: "full" };

/**
 * - `bytes=a-b`: exactly those bytes (b past the end stops at the end). Safari first asks for "0-1" and gives up on a
 *   server that sends anything else.
 * - `bytes=a-`: at most `piece` bytes from a. A 206 may hold less than was asked for: its Content-Range says how much, and
 *   players ask for the next piece when they need it.
 * - `bytes=-n`: the last n bytes.
 * - Another unit, a malformed value or several ranges at once: ignored, as the RFC allows, so the whole file is sent.
 */
export function resolveRange(header: string | null | undefined, size: number, piece: number = PIECE_BYTES): RangeAnswer {
  const value = /^\s*bytes\s*=(.*)$/i.exec(header ?? "")?.[1];
  if (value === undefined) return FULL;
  const ranges = value.split(",").map((s) => s.trim()).filter(Boolean);
  const range = ranges.length === 1 ? /^(\d*)-(\d*)$/.exec(ranges[0]!) : null;
  if (!range) return FULL;
  const [, from = "", to = ""] = range;
  if (from === "") {
    if (to === "") return FULL;
    const last = Number(to);
    return last === 0 || size === 0 ? { kind: "unsatisfiable" } : { kind: "part", start: Math.max(0, size - last), end: size - 1 };
  }
  const start = Number(from);
  if (to !== "" && Number(to) < start) return FULL;
  if (start >= size) return { kind: "unsatisfiable" };
  return { kind: "part", start, end: Math.min(size - 1, to === "" ? start + piece - 1 : Number(to)) };
}
