// "Every job added a node": the career film, drawn frame by frame. render(t) is pure: same t, same picture.
import { COPY, PAIRS } from "./copy.js";
import { BAR, BEAT, LAND, S } from "./timeline.js";

const q = new URLSearchParams(location.search);
const LANG = q.get("lang") === "ar" ? "ar" : "en";
const TALL = q.get("shape") === "tall";
const RTL = LANG === "ar";
const C = COPY[LANG];
const W = TALL ? 1080 : 1920, H = TALL ? 1350 : 1080;
const cv = document.querySelector("canvas");
cv.width = W; cv.height = H;
const g = cv.getContext("2d", { alpha: false });
// A node that has only just landed is smaller than its own inner ring: never ask for a negative radius.
const arc0 = g.arc.bind(g); g.arc = (x, y, r, ...rest) => arc0(x, y, Math.max(0, r), ...rest);

// ---------------------------------------------------------------- palette (the site's dark theme, Lapis)
const P = { bg: "#080E1C", bg2: "#0B1835", surf: "#131F3A", line: "#2E3B56", line2: "#485773", ink: "#F4F0E7", ink2: "#CBD1DC", muted: "#ADB6C9", gold: "#E8B458", gold2: "#F3D68F", lapis: "#2348A1", lapis2: "#6591E1" };
const CAT = {
  teal: ["#5AC0BC", "#0B2827", "#82D9D5"], saffron: ["#E8B458", "#2E2006", "#E9BB61"], coral: ["#DA6C50", "#371911", "#F3957B"],
  sky: ["#6591E1", "#162339", "#9EBEF8"], sage: ["#DFBCEB", "#281F2B", "#E5C3EF"], slate: ["#94A0B3", "#202327", "#B3BFCE"], cream: ["#F4F0E7", "#1C2946", "#F4F0E7"], lapis: ["#4F7FE0", "#10224A", "#9EBEF8"],
};
const NODE = {
  data: { x: 200, y: 548, r: 27, c: "cream", lab: "s" }, gpu: { x: 400, y: 548, r: 27, c: "lapis", lab: "s" },
  orchestrator: { x: 300, y: 242, r: 40, c: "teal", lab: "s" }, guard: { x: 122, y: 242, r: 25, c: "sage", lab: "s" },
  retrieve: { x: 190, y: 82, r: 25, c: "saffron", lab: "n" }, rerank: { x: 410, y: 82, r: 25, c: "saffron", lab: "n" },
  generate: { x: 478, y: 242, r: 25, c: "coral", lab: "e" }, evaluate: { x: 410, y: 402, r: 25, c: "sky", lab: "s" }, tools: { x: 190, y: 402, r: 25, c: "slate", lab: "s" },
};
if (RTL) for (const n of Object.values(NODE)) n.x = 600 - n.x;
const PORT = { query: { x: 40, y: 98 }, answer: { x: 560, y: 462 } };
if (RTL) for (const n of Object.values(PORT)) n.x = 600 - n.x;
const mx = (x) => (RTL ? 600 - x : x);

// ---------------------------------------------------------------- maths
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const io = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const out = (k) => 1 - Math.pow(1 - k, 4);
const inn = (k) => k * k * k;
const spring = (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(2, -9 * k) * Math.cos(k * 9.5));
/** 0 → 1 → 0 with soft ends. */
const env = (t, a, b, i = 0.4, o = 0.4) => Math.min(io(seg(t, a, a + i)), 1 - io(seg(t, b - o, b)));
const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const hexA = (h, a) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${clamp(a)})`;
const mix = (a, b, k) => { const p = (h, i) => parseInt(h.slice(i, i + 2), 16); return "#" + [1, 3, 5].map((i) => Math.round(lerp(p(a, i), p(b, i), k)).toString(16).padStart(2, "0")).join(""); };

// ---------------------------------------------------------------- camera: keys [time, x, y, zoom], world units of the graph
const stage = TALL ? { x: W / 2, y: 905, r: 520 } : { x: RTL ? 560 : 1360, y: 520, r: 560 };
const Z = TALL ? 1.12 : 1.5;
const cams = [
  [0, 300, 300, Z * 0.94], [4.3, 300, 420, Z * 1.05], [5.2, mx(200), 540, Z * 1.62], [9.6, mx(205), 540, Z * 1.72], [10.4, mx(200), 545, Z * 1.16], [13.4, mx(200), 545, Z * 1.16],
  [14.4, mx(196), 325, Z * 1.02], [17.2, mx(196), 318, Z * 1.05], [18.1, mx(200), 520, Z * 1.24], [22.0, mx(210), 505, Z * 1.28], [22.6, 300, 250, Z * 1.42], [26.2, 300, 244, Z * 1.3], [29.6, 300, 246, Z * 1.36],
  [30.6, 300, 190, Z * 1.42], [32.4, 300, 205, Z * 1.46], [33.4, TALL ? mx(392) : mx(392), TALL ? 572 : 470, Z * (TALL ? 1.62 : 1.5)], [37.0, TALL ? mx(396) : mx(396), TALL ? 575 : 474, Z * (TALL ? 1.7 : 1.6)], [38.0, mx(196), 400, Z * 1.7], [40.9, mx(196), 398, Z * 1.78], [41.9, mx(330), 360, Z * (TALL ? 1.16 : 1.42)], [44.6, 300, 320, Z * (TALL ? 1.0 : 1.12)],
  [45.8, 300, 318, Z], [50, 300, 318, Z * 1.02], [57.2, 300, 318, Z * 1.0], [58.6, 300, 300, Z * 0.94], [70, 300, 300, Z * 0.94],
];
function cam(t) {
  let i = 0;
  while (i < cams.length - 2 && t >= cams[i + 1][0]) i++;
  const a = cams[i], b = cams[i + 1], k = io(seg(t, a[0], b[0]));
  return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z: Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), k)) };
}
let K = cam(0);
const X = (x) => stage.x + (x - K.x) * K.z, Y = (y) => stage.y + (y - K.y) * K.z;
/** Drawing far from the stage fades out, so nothing runs under the words. */
function near(sx, sy) {
  const dx = (sx - stage.x) / (TALL ? 520 : 600), dy = (sy - stage.y) / (TALL ? 440 : 520);
  return 1 - io(clamp((Math.hypot(dx, dy) - 0.72) / 0.36));
}

// ---------------------------------------------------------------- assets
const img = {};
const load = (k, src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => { img[k] = i; ok(); }; i.onerror = () => no(new Error(src)); i.src = src; });
const LOGO = { mdp: ["mdp-dark.svg", 0.873, 74], emp: ["empoweromics.png", 3.943, 82], tab: ["tabaqat-dark.png", 2.2296, 104], ars: ["arabsstock-dark.svg", 8.6893, 48], wak: ["wakeb-dark.svg", 3.92, 80], glo: ["globant-dark.svg", 5.0941, 66] };
const FONT = RTL ? '"PlexAr","SG"' : '"SG","PlexAr"', BODY = RTL ? '"PlexAr","Inter"' : '"Inter","PlexAr"', MONO = RTL ? '"PlexAr","Mono"' : '"Mono","PlexAr"';

// ---------------------------------------------------------------- text
function words(str) {
  let gold = false; const list = [];
  for (const w of str.split(" ")) {
    let s = w; const open = s.startsWith("*"); if (open) { gold = true; s = s.slice(1); }
    // A star before or after closing punctuation ends the gold run; "و*96" starts it inside the word.
    let pre = ""; const mid = s.indexOf("*");
    let end = false;
    if (mid > -1 && !gold) { pre = s.slice(0, mid); s = s.slice(mid + 1); gold = true; if (s.includes("*")) { s = s.replace("*", ""); end = true; } }
    else if (s.includes("*")) { s = s.replace("*", ""); end = true; }
    list.push({ s: pre + s, gold }); if (end) gold = false;
  }
  return list;
}
function layout(str, font, maxW) {
  g.font = font; const sp = g.measureText(" ").width, lines = [[]]; let w = 0;
  for (const it of words(str)) {
    const ww = g.measureText(it.s).width;
    if (w && w + sp + ww > maxW) { lines.push([]); w = 0; }
    lines.at(-1).push({ ...it, w: ww, x: w ? w + sp : 0 }); w = (w ? w + sp : 0) + ww;
  }
  // No single short word alone on the last line: pull one down when there is room for it.
  if (lines.length > 1 && lines.at(-1).length === 1 && lines.at(-2).length > 2 && lines.at(-1)[0].w < maxW * 0.4) {
    const moved = lines.at(-2).pop(), last = lines.at(-1)[0];
    if (moved.w + sp + last.w <= maxW) { moved.x = 0; last.x = moved.w + sp; lines.at(-1).unshift(moved); } else lines.at(-2).push(moved);
  }
  return lines;
}
/** Words rise into place one after the other and leave together. (x, y) = start edge and first baseline. */
function say(t, str, x, y, { size, weight = 600, fam = FONT, lh = 1.14, maxW = 760, color = P.ink, a, b, step = 0.055, inD = 0.6, outD = 0.35, center = false }) {
  if (t < a || t > b) return 0;
  const font = `${weight} ${size}px ${fam}`, lines = layout(str, font, maxW), away = io(seg(t, b - outD, b));
  g.save(); g.font = font; g.textBaseline = "alphabetic"; g.direction = RTL ? "rtl" : "ltr"; g.textAlign = RTL ? "right" : "left";
  let n = 0;
  lines.forEach((ln, i) => {
    const by = y + i * size * lh, last = ln.at(-1), wide = last.x + last.w, x0 = center ? (RTL ? x + wide / 2 : x - wide / 2) : x;
    for (const w of ln) {
      const k = out(seg(t, a + n * step, a + n * step + inD)); n++;
      if (k <= 0) continue;
      const wx = RTL ? x0 - w.x : x0 + w.x;
      g.save(); g.beginPath(); g.rect(RTL ? wx - w.w - size * 0.2 : wx - size * 0.2, by - size * 1.12, w.w + size * 0.4, size * 1.6); g.clip();
      g.globalAlpha = k * (1 - away); g.fillStyle = w.gold ? P.gold : color;
      g.fillText(w.s, wx, by + (1 - k) * size * 0.85 - away * size * 0.3); g.restore();
    }
  });
  g.restore();
  return lines.length;
}
const TX = TALL ? (RTL ? W - 84 : 84) : RTL ? W - 120 : 120;
const TW = TALL ? W - 168 : 800;
const HEAD = TALL ? 84 : 96, SUB = TALL ? 37 : 38;
let under = 0;
/** A company's title block: logo, years and role, headline, one line under it; optionally a second headline. */
function block(t, key, a, b, turn) {
  const c = C[key], top = TALL ? 70 : 236;
  const [, asp, h0] = LOGO[key], h = h0 * (TALL ? 0.92 : 1), w = h * asp, k = out(seg(t, a, a + 0.6)), away = io(seg(t, b - 0.35, b));
  if (t < a || t > b) return;
  g.save(); g.globalAlpha = k * (1 - away);
  const lx = RTL ? TX - w : TX, ly = top + (TALL ? 96 : 104) - h - (1 - k) * -18;
  g.drawImage(img[key], lx, ly, w, h);
  if (key === "mdp") { g.font = `600 ${h * 0.82}px "SG"`; g.fillStyle = P.ink; g.textAlign = RTL ? "right" : "left"; g.direction = "ltr"; g.fillText("MDP", RTL ? lx - 20 : lx + w + 20, ly + h * 0.8); }
  g.restore();
  const meta = `${c.when}  |  ${c.role}`;
  const my = top + (TALL ? 150 : 172), hy = my + (TALL ? 104 : 124);
  say(t, meta.replace(/ /g, "\u00a0"), TX, my, { size: TALL ? 28 : 28, weight: 500, fam: MONO, color: P.muted, a: a + 0.12, b, maxW: 2000 });
  const one = (head, sub, a1, b1) => {
    const n = say(t, head, TX, hy, { size: HEAD, a: a1, b: b1, maxW: TW });
    if (n) { const y = hy + (n - 1) * HEAD * 1.14 + (TALL ? 66 : 74), m = say(t, sub, TX, y, { size: SUB, weight: 400, fam: BODY, color: P.ink2, a: a1 + 0.35, b: b1, maxW: TALL ? TW : 700, lh: 1.42, step: 0.03 }); under = y + (Math.max(1, m) - 1) * SUB * 1.42; }
  };
  one(c.head, c.sub, a + 0.2, turn ?? b);
  if (turn) one(c.head2, c.sub2, turn + 0.05, b);
}

// ---------------------------------------------------------------- background
const back = document.createElement("canvas"); back.width = W; back.height = H;
{
  const b = back.getContext("2d");
  const l = b.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#070C19"); l.addColorStop(1, "#0A1429"); b.fillStyle = l; b.fillRect(0, 0, W, H);
  let r = b.createRadialGradient(stage.x, stage.y, 0, stage.x, stage.y, TALL ? 760 : 900); r.addColorStop(0, "rgba(35,72,161,.46)"); r.addColorStop(0.5, "rgba(28,58,139,.2)"); r.addColorStop(1, "rgba(8,14,28,0)"); b.fillStyle = r; b.fillRect(0, 0, W, H);
  const gx = RTL ? 0 : W; r = b.createRadialGradient(gx, 0, 0, gx, 0, 760); r.addColorStop(0, "rgba(232,180,88,.07)"); r.addColorStop(1, "rgba(232,180,88,0)"); b.fillStyle = r; b.fillRect(0, 0, W, H);
  // A still grid of dots, brightest around the drawing. (Moving it cost more bytes than the rest of the film.)
  b.fillStyle = P.lapis2;
  for (let y = stage.y % 30; y < H; y += 30) for (let x = stage.x % 30; x < W; x += 30) { const d = Math.hypot(x - stage.x, y - stage.y); b.globalAlpha = 0.1 + 0.18 * Math.max(0, 1 - d / 760); b.fillRect(x - 1, y - 1, 2, 2); }
  b.globalAlpha = 1;
  // Dither: a touch of fixed noise, so the dark gradients don't band after compression.
  const im = b.getImageData(0, 0, W, H), R = rng(7);
  for (let i = 0; i < im.data.length; i += 4) { const n = (R() - 0.5) * 3.2; im.data[i] += n; im.data[i + 1] += n; im.data[i + 2] += n; }
  b.putImageData(im, 0, 0);
}
const cover = document.createElement("canvas"); cover.width = W; cover.height = H;
{
  const c = cover.getContext("2d"); let m;
  if (TALL) { m = c.createLinearGradient(0, 0, 0, H); m.addColorStop(0, "#000"); m.addColorStop(546 / H, "#000"); m.addColorStop(590 / H, "rgba(0,0,0,0)"); m.addColorStop(1230 / H, "rgba(0,0,0,0)"); m.addColorStop(1256 / H, "#000"); m.addColorStop(1, "#000"); }
  else { m = c.createLinearGradient(RTL ? W : 0, 0, RTL ? 0 : W, 0); m.addColorStop(0, "#000"); m.addColorStop(845 / W, "#000"); m.addColorStop(925 / W, "rgba(0,0,0,0)"); m.addColorStop(1, "rgba(0,0,0,0)"); }
  c.fillStyle = m; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-in"; c.drawImage(back, 0, 0);
}
function field() { g.globalAlpha = 1; g.drawImage(back, 0, 0); }

// ---------------------------------------------------------------- graph
const GL = {
  orchestrator: ["M12 10.1V7M10.3 13.7l-3.1 2.4M13.7 13.7l3.1 2.4", [[12, 4.6, 2.3], [5.2, 17.7, 2.3], [18.8, 17.7, 2.3]], [12, 12.3, 2]],
  guard: ["M12 3.2l6.8 2.7v5.3c0 4.4-2.9 7.9-6.8 9.6-3.9-1.7-6.8-5.2-6.8-9.6V5.9z", [], [12, 11.8, 1.6]],
  retrieve: ["M15.1 15.1l4.6 4.6", [[10.6, 10.6, 6.1]]], rerank: ["M6 4.5v15M3.5 17l2.5 2.5 2.5-2.5M11 6.5h9M11 12h6.5M11 17.5h3.5", []],
  generate: ["M4.5 6.5h15M4.5 12h11M4.5 17.5h6.5M14.8 14.8v5.4", []], evaluate: ["M6 18.5A8.5 8.5 0 1 1 18 18.5M8.7 12.7l2.3 2.3 4.4-4.6", []],
  tools: ["M9 3.5v4M15 3.5v4M6.5 7.5h11v3a5.5 5.5 0 0 1-11 0zM12 16v4.5", []],
  data: ["M5 6.2c0-1.7 3.1-2.9 7-2.9s7 1.2 7 2.9-3.1 2.9-7 2.9-7-1.2-7-2.9zM5 6.2v11.6c0 1.7 3.1 2.9 7 2.9s7-1.2 7-2.9V6.2M5 12c0 1.7 3.1 2.9 7 2.9s7-1.2 7-2.9", []],
  gpu: ["M7 7h10v10H7zM10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5", []],
};
const PATHS = Object.fromEntries(Object.entries(GL).map(([k, v]) => [k, new Path2D(v[0])]));
const FLIP = { rerank: 1, generate: 1 };
const lit = {};   // node → 0..1 this frame
const glow = (x, y, r, c, a) => { if (a <= 0) return; const r2 = g.createRadialGradient(x, y, 0, x, y, r); r2.addColorStop(0, hexA(c, a)); r2.addColorStop(1, hexA(c, 0)); g.fillStyle = r2; g.fillRect(x - r, y - r, r * 2, r * 2); };

function node(t, id, o = 1, at) {
  const n = NODE[id], age = t - LAND[id];
  if (age < 0 && !at) return;
  const [fill, tint, text] = CAT[n.c], L = clamp(lit[id] ?? 0), s = at ? at.s : spring(clamp(age / 0.9)), x = at ? at.x : X(n.x), y = at ? at.y : Y(n.y), z = at ? at.z : K.z, r = n.r * z * s;
  if (r <= 0.2) return;
  g.save(); g.globalAlpha = o;
  glow(x, y, r * (2.1 + L * 0.8), fill, 0.12 + 0.3 * L);
  if (!at && age < 1.5) for (let i = 0; i < 2; i++) { const k = out(seg(age, i * 0.14, 1.1 + i * 0.3)); if (k > 0 && k < 1) { g.globalAlpha = o * (1 - k) * 0.9; g.strokeStyle = fill; g.lineWidth = 3 * (1 - k) + 0.5; g.beginPath(); g.arc(x, y, r + k * 95 * z * (i ? 1.5 : 1), 0, 7); g.stroke(); } }
  g.globalAlpha = o; g.fillStyle = mix(tint, fill, 0.1 * L); g.strokeStyle = fill; g.lineWidth = (id === "orchestrator" ? 2.6 : 2.2) * z * (0.75 + 0.25 * s);
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
  g.globalAlpha = o * 0.22; g.lineWidth = 6 * z; g.beginPath(); g.arc(x, y, r + 5 * z, 0, 7); g.stroke();
  if (id === "orchestrator") { g.globalAlpha = o * 0.75; g.lineWidth = 1.4 * z; g.setLineDash([5 * z, 5 * z]); g.lineDashOffset = -t * 14; g.beginPath(); g.arc(x, y, r + 11 * z, 0, 7); g.stroke(); g.setLineDash([]); g.globalAlpha = o * 0.5; g.beginPath(); g.arc(x, y, r - 6 * z, 0, 7); g.stroke(); }
  const gs = (n.r / 25) * 1.02 * z * s * (id === "orchestrator" ? 0.86 : 1), [, circles, dot] = GL[id];
  g.globalAlpha = o; g.save(); g.translate(x, y); g.scale((RTL && FLIP[id] ? -1 : 1) * gs, gs); g.translate(-12, -12);
  g.strokeStyle = g.fillStyle = text; g.lineWidth = 1.75; g.lineCap = g.lineJoin = "round"; g.stroke(PATHS[id]);
  for (const [cx, cy, cr] of circles) { g.beginPath(); g.arc(cx, cy, cr, 0, 7); g.stroke(); }
  if (dot) { g.beginPath(); g.arc(...dot, 0, 7); g.fill(); }
  g.restore();
  const la = at ? 0 : out(seg(age, 0.35, 0.9)) * o * (n.lab === "e" ? Math.max(1 - seg(t, 41.15, 41.4), seg(t, 41.45, 41.8)) : 1);
  if (la > 0) {
    const fs = 17.5 * Math.min(z, 1.75) , pad = (n.r + (id === "orchestrator" ? 24 : 13)) * z;
    g.globalAlpha = la; g.font = `500 ${fs}px ${MONO}`; g.textAlign = "center"; g.direction = RTL ? "rtl" : "ltr"; g.textBaseline = "alphabetic";
    const side = n.lab === "e" && t > 41.42, ty = side ? y + fs * 0.34 : n.lab === "n" ? y - pad : y + pad + fs * 0.72, tx = side ? x + (RTL ? -pad : pad) : x;
    if (side) g.textAlign = RTL ? "right" : "left";
    if (id === "orchestrator") { const tw = g.measureText(C.node[id]).width + 22 * z; g.fillStyle = tint; g.strokeStyle = hexA(fill, 0.5); g.lineWidth = 1.2 * z; g.beginPath(); g.roundRect(x - tw / 2, ty - fs * 1.15, tw, fs * 1.65, 7 * z); g.fill(); g.stroke(); }
    g.fillStyle = id === "orchestrator" ? text : mix(P.ink2, text, 0.35 + 0.65 * L); g.fillText(C.node[id], tx, ty);
  }
  g.restore();
}

// Edges: [from, to, bend, start time, style]
const EDGE = [
  ["retrieve", "rerank", 22, 30.5, "rim"], ["rerank", "generate", 16, 31.4, "rim"], ["generate", "evaluate", 16, 41.7, "rim"],
  ["orchestrator", "guard", 0, 25.2, "spoke"], ["orchestrator", "retrieve", 0, 22.8, "spoke"], ["orchestrator", "rerank", 0, 30.3, "spoke"], ["orchestrator", "generate", 0, 26.4, "spoke"],
  ["orchestrator", "evaluate", 0, 41.5, "spoke"], ["orchestrator", "tools", 0, 37.8, "spoke"], ["data", "orchestrator", 0, 23.1, "base"], ["gpu", "orchestrator", 0, 33.5, "base"],
  ["query", "guard", 0, 45.1, "port"], ["evaluate", "answer", 0, 45.4, "port"], ["data", "gpu", 0, 33.7, "floor"],
];
const at0 = (id) => NODE[id] ?? PORT[id];
const rad = (id) => (id === "orchestrator" ? 57 : NODE[id] ? NODE[id].r + 6 : 11);
function curve(a, b, bend) {
  const A = at0(a), B = at0(b); let c = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  if (a === "query") c = { x: A.x, y: B.y }; else if (b === "answer") c = { x: B.x, y: A.y };
  else if (bend) { const O = NODE.orchestrator, dx = c.x - O.x, dy = c.y - O.y, d = Math.hypot(dx, dy); c = { x: c.x + (dx / d) * bend, y: c.y + (dy / d) * bend }; }
  const u = (p) => { const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy) || 1; return { x: dx / d, y: dy / d }; }, ua = u(A), ub = u(B);
  return [{ x: A.x + ua.x * rad(a), y: A.y + ua.y * rad(a) }, c, { x: B.x + ub.x * rad(b), y: B.y + ub.y * rad(b) }];
}
const CUR = Object.fromEntries(EDGE.map(([a, b, bd]) => [`${a}>${b}`, curve(a, b, bd)]));
const along = ([p, c, r], k) => { const u = 1 - k; return { x: u * u * p.x + 2 * u * k * c.x + k * k * r.x, y: u * u * p.y + 2 * u * k * c.y + k * k * r.y }; };
function stroke(cu, k0, k1, w, c, a, dash) {
  if (k1 <= k0 || a <= 0) return;
  g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; if (dash) g.setLineDash(dash);
  g.beginPath(); for (let i = 0; i <= 28; i++) { const p = along(cu, lerp(k0, k1, i / 28)); i ? g.lineTo(X(p.x), Y(p.y)) : g.moveTo(X(p.x), Y(p.y)); } g.stroke(); g.setLineDash([]);
}
function edges(t, o) {
  for (const [a, b, , st, kind] of EDGE) {
    const k = io(seg(t, st, st + 0.7)); if (k <= 0) continue;
    const cu = CUR[`${a}>${b}`], ca = CAT[NODE[a]?.c ?? "teal"][0], cb = CAT[NODE[b]?.c ?? "sky"][0], z = K.z, p0 = cu[0], p2 = cu[2];
    const gr = g.createLinearGradient(X(p0.x), Y(p0.y), X(p2.x), Y(p2.y)); gr.addColorStop(0, ca); gr.addColorStop(1, cb);
    if (kind === "rim" || kind === "port") stroke(cu, 0, k, 2 * z, gr, 0.72 * o);
    else if (kind === "floor") stroke(cu, 0, k, 2.4 * z, gr, 0.6 * o);
    else stroke(cu, 0, k, 1.7 * z, gr, (kind === "base" ? 0.5 : 0.55) * o, [0.1, 6.5 * z]);
  }
  for (const id of ["query", "answer"]) {
    const k = spring(clamp((t - LAND[id]) / 0.7)); if (k <= 0) continue;
    const p = PORT[id], c = id === "query" ? CAT.teal[0] : CAT.sky[0], x = X(p.x), y = Y(p.y), r = 7 * K.z * k;
    g.globalAlpha = o; g.fillStyle = P.bg2; g.strokeStyle = c; g.lineWidth = 2 * K.z; g.beginPath(); g.roundRect(x - r, y - r, 2 * r, 2 * r, 3 * K.z); g.fill(); g.stroke(); glow(x, y, r * 4, c, 0.3 * o);
    g.fillStyle = P.ink2; g.font = `500 ${17.5 * Math.min(K.z, 1.75)}px ${MONO}`; g.textAlign = "center"; g.direction = RTL ? "rtl" : "ltr"; g.globalAlpha = o * k; g.fillText(C.node[id], x, id === "query" ? y - 17 * K.z : y + 32 * K.z);
  }
  g.globalAlpha = 1;
}
/** A comet from a to b between t0 and t1; both ends light up as it passes. */
function pulse(t, a, b, t0, t1, c, o = 1) {
  const fwd = CUR[`${a}>${b}`], rev = CUR[`${b}>${a}`]; let cu = fwd ?? (rev && [rev[2], rev[1], rev[0]]); if (!cu) return;
  const mark = (id, when) => { if (NODE[id]) lit[id] = Math.max(lit[id] ?? 0, env(t, when - 0.12, when + 0.75, 0.12, 0.6)); }; mark(a, t0); mark(b, t1);
  const k = seg(t, t0, t1); if (k <= 0 || k >= 1) return;
  const e = lerp(k, io(k), 0.5), z = K.z; c ??= CAT[NODE[a]?.c ?? "teal"][0];
  for (let i = 0; i < 7; i++) stroke(cu, Math.max(0, e - 0.34 + i * 0.045), e, (1.4 + i * 0.35) * z, c, o * 0.2);
  const p = along(cu, e), x = X(p.x), y = Y(p.y); g.globalAlpha = o; glow(x, y, 24 * z, c, 0.75); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 3.6 * z, 0, 7); g.fill(); g.globalAlpha = 1;
}

// ---------------------------------------------------------------- scenes
/** Intro and end: his photo inside the ring; the parts of the system on its orbit. k: 0 = graph, 1 = ring. */
const ORDER = ["data", "retrieve", "orchestrator", "guard", "generate", "rerank", "gpu", "tools", "evaluate"];
const PR = TALL ? 232 : 268;
function portrait(t, x, y, r, o) {
  if (o <= 0 || r <= 1) return;
  g.save(); g.globalAlpha = o; glow(x, y, r * 2.1, P.lapis2, 0.34);
  g.beginPath(); g.arc(x, y, r, 0, 7); g.save(); g.clip(); const s = r * 2.42; g.drawImage(img.me, x - s * 0.478, y - s * 0.515, s, s);
  const sh = g.createRadialGradient(x, y, r * 0.55, x, y, r); sh.addColorStop(0, "rgba(8,14,28,0)"); sh.addColorStop(1, "rgba(8,14,28,.34)"); g.fillStyle = sh; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  g.strokeStyle = P.gold; g.lineWidth = r * 0.02; g.beginPath(); g.arc(x, y, r + r * 0.055, 0, 7); g.stroke();
  g.globalAlpha = o * 0.6; g.strokeStyle = P.line2; g.lineWidth = 2; g.setLineDash([4, 9]); g.lineCap = "round"; g.lineDashOffset = -t * 16; g.beginPath(); g.arc(x, y, r * 1.36, 0, 7); g.stroke(); g.setLineDash([]); g.restore();
}
const orbit = (i, t, r) => { const a = -Math.PI / 2 + (i / 9) * Math.PI * 2 + t * 0.16 * (RTL ? -1 : 1); return { x: stage.x + Math.cos(a) * r * 1.36, y: stage.y + Math.sin(a) * r * 1.36 }; };

function sIntro(t) {
  if (t > 5.4) return;
  const y0 = stage.y - (TALL ? 0 : 0), leave = io(seg(t, 4.1, 4.85)), r = PR * (0.94 + 0.06 * out(seg(t, 0, 1.4))) * (1 - 0.9 * leave);
  portrait(t, stage.x, y0, r, 1 - seg(t, 4.55, 4.85));
  ORDER.forEach((id, i) => {
    const p = orbit(i, t, PR), c = CAT[NODE[id].c][0], k = out(seg(t, -0.6 + i * 0.12, 0.2 + i * 0.12)), gone = io(seg(t, 3.7 + i * 0.05, 4.3 + i * 0.05));
    if (id === "data") {
      // The first dot stays, crosses to the middle and falls: it lands on the first beat of 2020.
      const m = io(seg(t, 4.0, 4.55)), f = inn(seg(t, 4.55, 5)), x = lerp(p.x, stage.x, m), y = lerp(lerp(p.y, stage.y - 330, m), Y(NODE.data.y), f), gx = lerp(x, X(NODE.data.x), f);
      if (t < 5) { g.globalAlpha = k; glow(gx, y, 60 + 50 * m, P.gold, 0.6); for (let j = 1; j < 9; j++) { g.globalAlpha = 0.1 * f; g.fillStyle = P.gold; g.beginPath(); g.arc(gx, y - j * 24 * f, 13 - j, 0, 7); g.fill(); } g.globalAlpha = k; g.fillStyle = mix(P.ink, P.gold, m); g.beginPath(); g.arc(gx, y, 13 + 5 * m, 0, 7); g.fill(); }
    } else { g.globalAlpha = k * (1 - gone); glow(p.x, p.y, 44, c, 0.42); g.fillStyle = c; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); }
  });
  g.globalAlpha = 1;
  const top = TALL ? 130 : 400;
  say(t + 0.5, C.intro.kicker.replace(/ /g, "\u00a0"), TX, top, { size: TALL ? 30 : 30, weight: 500, fam: BODY, color: P.muted, a: 0, b: 4.95, maxW: 3000 });
  const n = say(t + 0.35, C.intro.head, TX, top + (TALL ? 108 : 136), { size: TALL ? 104 : 116, a: 0, b: 4.8, maxW: TALL ? TW : 860, lh: 1.1 });
  say(t, C.intro.sub, TX, top + (TALL ? 108 : 136) + (n - 1) * (TALL ? 104 : 116) * 1.1 + (TALL ? 72 : 82), { size: TALL ? 38 : 40, weight: 400, fam: BODY, color: P.ink2, a: 0.7, b: 4.45, maxW: TW, step: 0.03 });
}

const SQL = ["SELECT merchant, SUM(amount)", "FROM   transactions", "WHERE  status = 'settled'", "GROUP  BY merchant"];
function sMdp(t) {
  const o = env(t, 5.1, 10, 0.5, 0.5); if (o <= 0) return;
  const n = NODE.data, R = rng(11), x0 = X(n.x), y0 = Y(n.y), dir = RTL ? -1 : 1, z = K.z;
  for (let i = 0; i < 40; i++) {
    const lane = (i % 8) - 5.6, off = Math.floor(i / 8) * 0.32 + R() * 0.12, sp = 0.4, u = (((t - 5.1) * sp + off) % 1.6) - 0.25, w1 = 26 + R() * 30, w2 = 16 + R() * 26, ok = R() > 0.12;
    if (u < 0 || u > 1 || t - 5.1 < off * 0.3) continue;
    const e = inn(u) * 0.55 + u * 0.45, y = lerp(y0 + lane * 34 * z * 0.62, y0, Math.pow(u, 2.6)), s = 1 - Math.pow(u, 5), x = x0 - dir * (1 - e) * (TALL ? 420 : RTL ? 345 : 400);
    const a = o * near(x, y) * seg(u, 0, 0.12) * s; if (a <= 0) continue;
    g.save(); g.translate(x, y); g.scale(dir * s * z * 0.52, s * z * 0.52); g.globalAlpha = a * 0.95; g.fillStyle = P.surf; g.strokeStyle = P.line2; g.lineWidth = 1.2; g.beginPath(); g.roundRect(-86, -11, 172, 22, 6); g.fill(); g.stroke();
    g.fillStyle = P.muted; g.beginPath(); g.roundRect(-76, -3.5, w1, 7, 3.5); g.fill(); g.fillStyle = P.lapis2; g.beginPath(); g.roundRect(-8, -3.5, w2, 7, 3.5); g.fill();
    g.fillStyle = ok ? CAT.teal[0] : CAT.coral[0]; g.beginPath(); g.arc(70, 0, 5, 0, 7); g.fill(); g.restore();
  }
  const chars = Math.floor(Math.max(0, t - 5.6) * 46); let left = chars; const fs = TALL ? 25 : 26, sx = TALL ? 318 : stage.x - 210, sy = y0 + (TALL ? 168 : 190);
  g.globalAlpha = 1; g.font = `500 ${fs}px "Mono"`; g.textAlign = "left"; g.direction = "ltr"; g.textBaseline = "alphabetic";
  SQL.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length; if (!s) return; const kw = s.match(/^[A-Z]+/)?.[0] ?? ""; g.globalAlpha = o * 0.92; g.fillStyle = CAT.saffron[0]; g.fillText(kw, sx, sy + i * fs * 1.5); g.fillStyle = P.ink2; g.fillText(s.slice(kw.length), sx + g.measureText(kw).width, sy + i * fs * 1.5); });
  g.globalAlpha = 1;
}

const DOTS = (() => { const R = rng(42), cl = [], out = []; for (let i = 0; i < 17; i++) cl.push({ a: (i / 17) * 6.283 + R() * 0.2, r: 225 + R() * 150, c: ["#E8B458", "#5AC0BC", "#DA6C50", "#6591E1", "#DFBCEB", "#94A0B3"][i % 6] }); for (let i = 0; i < 3008; i++) { const c = cl[i % 17], a = R() * 6.283, d = Math.sqrt(R()) * 74; out.push({ x: Math.cos(c.a) * c.r * 1.02 + Math.cos(a) * d, y: Math.sin(c.a) * c.r * (TALL ? 0.72 : 0.94) + Math.sin(a) * d, c: c.c, d: R(), s: 1.7 + R() * 1.9, sq: i % 17 % 3 === 0 }); } return out; })();
function sEmp(t) {
  const a0 = 10;
  if (t > a0 && t < 14.6) {
    const n = NODE.data, x0 = X(n.x), y0 = Y(n.y); let inside = 0; const sc = TALL ? 0.96 : 1.04;
    for (const d of DOTS) {
      const b = out(seg(t, a0 + d.d * 0.9, a0 + 0.6 + d.d * 0.9)), k = inn(seg(t, 11.5 + d.d * 1.5, 12.5 + d.d * 1.5)); if (k >= 1) { inside++; continue; } if (b <= 0) continue;
      const tw = k * 2.4, cs = Math.cos(tw), sn = Math.sin(tw), m = (1 - k) * sc * (0.75 + 0.25 * b), x = x0 + (d.x * cs - d.y * sn) * m, y = y0 + (d.x * sn + d.y * cs) * m;
      g.globalAlpha = b * 0.95; g.fillStyle = k > 0 ? mix(d.c, P.ink, k) : d.c; if (d.sq) g.fillRect(x - d.s, y - d.s, d.s * 2, d.s * 2); else { g.beginPath(); g.arc(x, y, d.s, 0, 7); g.fill(); }
    }
    lit.data = Math.max(lit.data ?? 0, inside > 0 && inside < 3008 ? 1 : 0);
    const o = env(t, 11.4, 14.35, 0.4, 0.4); g.globalAlpha = o * 0.86; glow(x0, y0 - 80 * K.z, 190, "#080E1C", 0.95); g.globalAlpha = o; g.font = `600 ${TALL ? 64 : 70}px "SG"`; g.fillStyle = P.gold; g.textAlign = "center"; g.direction = "ltr"; g.fillText(inside >= 3008 ? "3,008+" : inside.toLocaleString("en-US"), x0, y0 - 62 * K.z);
  }
  // Before the orchestrator exists, data and search are joined directly; its arrival plucks this line apart.
  const k = io(seg(t, 13.9, 14.5)), gone = seg(t, 22.45, 22.95);
  if (k > 0 && gone < 1) { const A = NODE.data, B = NODE.retrieve, bow = gone > 0 ? out(gone) * 110 : 0, mid = { x: (A.x + B.x) / 2 + (RTL ? -bow : bow), y: 315 }; g.globalAlpha = 1 - gone; g.strokeStyle = P.gold; g.lineWidth = 2 * K.z; g.beginPath(); for (let i = 0; i <= 24; i++) { const p = along([{ x: A.x, y: A.y - 33 }, mid, { x: B.x, y: B.y + 31 }], (i / 24) * k); i ? g.lineTo(X(p.x), Y(p.y)) : g.moveTo(X(p.x), Y(p.y)); } g.stroke(); }
  // The search box under the retrieve node: a name typed wrong, the right record found.
  const o = env(t, 14.7, 17.5, 0.35, 0.35);
  if (o > 0) {
    const n = NODE.retrieve, w = TALL ? 500 : 520, h = 76, x = X(n.x) - w / 2, y = Y(n.y) + 60 * K.z, [bad, good] = C.typo, typed = bad.slice(0, Math.floor(seg(t, 14.85, 15.6) * bad.length)), found = out(seg(t, 15.75, 16.15)), s = RTL ? "right" : "left", tx = RTL ? x + w - 34 : x + 34;
    g.globalAlpha = o; g.fillStyle = hexA(P.bg, 0.94); g.strokeStyle = P.line2; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, h, 18); g.fill(); g.stroke();
    g.font = `500 32px ${BODY}`; g.textAlign = s; g.direction = RTL ? "rtl" : "ltr"; g.fillStyle = P.ink; g.fillText(typed, tx, y + 49);
    if (t < 15.7 && Math.floor(t * 3) % 2 === 0) { const cw = g.measureText(typed).width + 5; g.fillStyle = P.gold; g.fillRect(RTL ? tx - cw : tx + cw - 3, y + 21, 3, 35); }
    if (found > 0) { g.globalAlpha = o * found; const y2 = y + h + 14 + (1 - found) * -14; g.fillStyle = CAT.teal[1]; g.strokeStyle = CAT.teal[0]; g.beginPath(); g.roundRect(x, y2, w, h, 18); g.fill(); g.stroke(); g.fillStyle = CAT.teal[2]; g.fillText(good, tx, y2 + 49); const cx = RTL ? x + 46 : x + w - 46, cy = y2 + 38; g.lineWidth = 4.5; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(cx - 12, cy); g.lineTo(cx - 3, cy + 10); g.lineTo(cx + 13, cy - 10); g.stroke(); lit.retrieve = Math.max(lit.retrieve ?? 0, found); }
  }
  g.globalAlpha = 1;
}

// Contour lines of a made-up landscape (marching squares), and five pipelines running to the data node.
const CONT = (() => {
  const R = rng(5), hills = Array.from({ length: 11 }, () => [R() * 620 - 310, R() * 460 - 230, 55 + R() * 85, 0.5 + R() * 0.9]), f = (x, y) => hills.reduce((s, [a, b, r, h]) => s + h * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * r * r)), 0) + 0.06 * Math.sin(x * 0.03) * Math.cos(y * 0.035);
  const st = 6, out = [];
  for (let lv = 0; lv < 22; lv++) { const L = 0.1 + lv * 0.13, segs = []; for (let y = -270; y < 270; y += st) for (let x = -360; x < 360; x += st) { const v = [f(x, y), f(x + st, y), f(x + st, y + st), f(x, y + st)], e = [], pt = (i, j, ax, ay, bx, by) => { if (v[i] > L !== v[j] > L) { const k = (L - v[i]) / (v[j] - v[i]); e.push([ax + (bx - ax) * k, ay + (by - ay) * k]); } }; pt(0, 1, x, y, x + st, y); pt(1, 2, x + st, y, x + st, y + st); pt(2, 3, x + st, y + st, x, y + st); pt(3, 0, x, y + st, x, y); for (let i = 0; i + 1 < e.length; i += 2) segs.push([...e[i], ...e[i + 1], Math.hypot(x, y)]); } out.push(segs); }
  return out;
})();
const PIPES = [[-250, -150, -120, 30], [-120, -205, -10, -110], [110, -190, 90, -80], [255, -110, 120, 20], [-275, 60, -120, 90], [250, 95, 120, 95]];
function sTab(t) {
  const o = env(t, 17.4, 22.5, 0.6, 0.45); if (o <= 0) return;
  const n = NODE.data, x0 = X(n.x), y0 = Y(n.y), z = K.z * 0.86, rv = out(seg(t, 17.4, 20.2)) * 460; g.lineWidth = 1.7; g.lineCap = "round";
  CONT.forEach((segs, lv) => { const c = mix(CAT.teal[0], CAT.saffron[0], clamp((lv - 5) / 14)); for (let band = 0; band < 4; band++) { g.beginPath(); let any = 0; for (const s of segs) { if (s[4] > rv) continue; const ax = x0 + s[0] * z, ay = y0 + s[1] * z, b = Math.min(3, Math.floor((1 - near(ax, ay)) * 4)); if (b !== band) continue; any = 1; g.moveTo(ax, ay); g.lineTo(x0 + s[2] * z, y0 + s[3] * z); } if (any) { g.strokeStyle = c; g.globalAlpha = o * (0.8 - band * 0.23) * (lv % 4 === 0 ? 1 : 0.55); g.stroke(); } } });
  PIPES.forEach(([px, py, cx, cy], i) => {
    const st = 18.4 + i * 0.3125, k = io(seg(t, st, st + 0.6)); if (k <= 0) return;
    const f = (u) => { const v = 1 - u; return [x0 + (v * v * px + 2 * v * u * cx) * z, y0 + (v * v * py + 2 * v * u * cy) * z]; }, [ax, ay] = f(0), pin = spring(clamp((t - st) / 0.6));
    g.globalAlpha = o; g.strokeStyle = P.gold; g.lineWidth = 3; g.beginPath(); for (let j = 0; j <= 24; j++) { const [x, y] = f((j / 24) * k * 0.88); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = P.gold; g.beginPath(); g.arc(ax, ay - 24 * pin, 13 * pin, Math.PI * 0.8, Math.PI * 2.2); g.lineTo(ax, ay); g.closePath(); g.fill(); g.fillStyle = P.bg; g.beginPath(); g.arc(ax, ay - 25 * pin, 5 * pin, 0, 7); g.fill();
    for (let j = 0; j < 2; j++) { const u = ((t - st) * 0.62 + j * 0.5) % 1; if (t > st + 0.7) { const [x, y] = f(u * 0.88); glow(x, y, 22, P.gold2, 0.8 * o); g.fillStyle = "#fff"; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); if (u > 0.9) lit.data = Math.max(lit.data ?? 0, 0.8); } }
  });
  g.globalAlpha = 1;
}

const TILES = (() => { const R = rng(77), list = []; for (let i = -7; i <= 7; i++) for (let j = -5; j <= 5; j++) list.push({ x: 300 + i * 62 + (j % 2) * 20, y: 242 + j * 52, h: Math.floor(R() * 6), k: Math.floor(R() * 4), d: R() }); return list; })();
const KEEP = ["retrieve", "guard", "generate"].flatMap((id) => { const n = NODE[id]; return [[n.x, n.y], [n.x, n.y + (n.lab === "n" ? -42 : 46)]]; });
const HUE = [["#2348A1", "#6591E1"], ["#7C4E0F", "#E8B458"], ["#0F5B5A", "#5AC0BC"], ["#7a2e1c", "#DA6C50"], ["#5d3a6a", "#DFBCEB"], ["#26324c", "#7C8795"]];
function sats(t, n, a, b, r0, col, ticks) {
  const o = env(t, a, b, 0.2, 0.4); if (o <= 0) return; const O = NODE.orchestrator, x0 = X(O.x), y0 = Y(O.y), away = io(seg(t, b - 0.4, b));
  for (let i = 0; i < n; i++) { const s = a + 0.2 + i * ticks, k = spring(clamp((t - s) / 0.55)); if (k <= 0) continue; const an = -Math.PI / 2 + (i / n) * 6.2832 + (t - a) * 0.22, r = r0 * K.z * k * (1 - away), x = x0 + Math.cos(an) * r, y = y0 + Math.sin(an) * r; g.globalAlpha = 0.5 * o; g.strokeStyle = col[0]; g.lineWidth = 1.4 * K.z; g.beginPath(); g.moveTo(x0 + Math.cos(an) * 46 * K.z, y0 + Math.sin(an) * 46 * K.z); g.lineTo(x, y); g.stroke(); g.globalAlpha = o; glow(x, y, 20 * K.z, col[0], 0.35); g.fillStyle = col[1]; g.strokeStyle = col[0]; g.lineWidth = 2 * K.z; g.beginPath(); g.arc(x, y, 9 * K.z * k, 0, 7); g.fill(); g.stroke(); g.fillStyle = col[2]; g.beginPath(); g.arc(x, y, 3 * K.z * k, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
function sArs(t) {
  const o = env(t, 23.6, 30, 1.2, 0.5);
  if (o > 0) {
    const wave = seg(t, 26.9, 28.1) * 520; g.lineWidth = 1.5;
    for (const m of TILES) {
      const x = X(m.x), y = Y(m.y + Math.sin(t * 0.7 + m.d * 6) * 5), d = Math.hypot(m.x - 300, m.y - 242); if (d < 146 || KEEP.some(([a, b]) => Math.abs(m.x - a) < 58 && Math.abs(m.y - b) < 36)) continue;
      const a = near(x, y) * o * out(seg(t, 23.6 + m.d * 0.9, 24.6 + m.d * 0.9)); if (a <= 0.01) continue;
      const hit = m.h === 1 && d < wave ? 1 : 0, dim = wave > d && !hit ? 0.4 : 1, s = K.z * 0.8 * (1 + 0.24 * hit), w = 44 * s, h = 34 * s;
      const gr = g.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2); gr.addColorStop(0, HUE[m.h][0]); gr.addColorStop(1, HUE[m.h][1]); g.globalAlpha = a * (hit ? 1 : 0.42 * dim); if (hit) glow(x, y, w, P.gold, 0.4 * a);
      g.fillStyle = gr; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 6 * s); g.fill(); g.fillStyle = "rgba(255,255,255,.6)";
      if (m.k === 0) { g.beginPath(); g.moveTo(x - 5 * s, y - 7 * s); g.lineTo(x + 8 * s, y); g.lineTo(x - 5 * s, y + 7 * s); g.fill(); } else if (m.k === 1) for (let i = -3; i <= 3; i++) g.fillRect(x + i * 4.6 * s - 1, y - (4 + ((i * i * 3 + m.h) % 7)) * s, 2.2 * s, 2 * (4 + ((i * i * 3 + m.h) % 7)) * s); else { g.beginPath(); g.moveTo(x - 15 * s, y + 11 * s); g.lineTo(x - 4 * s, y - 5 * s); g.lineTo(x + 3 * s, y + 4 * s); g.lineTo(x + 8 * s, y - 1 * s); g.lineTo(x + 16 * s, y + 11 * s); g.fill(); }
      if (hit) { g.strokeStyle = P.gold2; g.lineWidth = 2.6; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 6 * s); g.stroke(); }
    }
    if (wave > 0 && wave < 520) { g.globalAlpha = (1 - wave / 520) * 0.9; g.strokeStyle = P.gold; g.lineWidth = 3; g.beginPath(); g.arc(X(300), Y(242), wave * K.z, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
  }
}
function sWords(t) {
  const o = env(t, 30.2, 33.0, 0.5, 0.4), O = NODE.orchestrator;
  if (o > 0) PAIRS.forEach(([ar, en], i) => {
    const st = 30.35 + i * 0.3125, k = seg(t, st, st + 1.5); if (k <= 0 || k >= 1) return; const e = io(k), y = Y(O.y + (i % 2 ? 96 : -84)), side = i % 4 < 2 ? 1 : -1;
    for (const [w, sd, f, c] of [[ar, 1, '"PlexAr"', P.gold2], [en, -1, '"SG"', CAT.sky[2]]]) { const x = X(O.x) + sd * side * (1 - e) * 330 * (K.z / 2) ; g.globalAlpha = o * Math.min(1, k * 5) * (1 - io(seg(e, 0.62, 0.86))) * near(x, y); g.font = `600 ${40 * (1 - 0.45 * e)}px ${f}`; g.textAlign = "center"; g.direction = sd > 0 ? "rtl" : "ltr"; g.fillStyle = c; g.fillText(w, x, lerp(y, Y(O.y), e * e)); }
    if (k > 0.8) lit.orchestrator = Math.max(lit.orchestrator ?? 0, 1);
  });
  g.globalAlpha = 1;
}
function sWak(t) {
  const p = env(t, 33.3, 37.5, 0.5, 0.45);
  if (p > 0) {
    // One processor, its cells filling with work.
    const n = NODE.gpu, x0 = X(n.x), y0 = Y(n.y), w = TALL ? 620 : 660, h = 190, x = x0 - w / 2, y = y0 + 62 * K.z, cols = 24, rows = 6, cw = (w - 150) / cols, ch = (h - 40) / rows, cx0 = RTL ? x + 20 : x + 130;
    g.globalAlpha = p; g.fillStyle = "#0E1B3A"; g.strokeStyle = CAT.lapis[0]; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x, y, w, h, 20); g.fill(); g.stroke();
    g.strokeStyle = hexA(CAT.lapis[0], 0.7); for (let i = 0; i < 21; i++) { const px = x + 30 + i * ((w - 60) / 20); g.beginPath(); g.moveTo(px, y - 13); g.lineTo(px, y); g.moveTo(px, y + h); g.lineTo(px, y + h + 13); g.stroke(); }
    g.fillStyle = P.ink; g.font = '600 38px "SG"'; g.textAlign = "center"; g.direction = "ltr"; g.fillText("A100", RTL ? x + w - 66 : x + 68, y + h / 2 + 2); g.font = '500 19px "Mono"'; g.fillStyle = P.muted; g.fillText("vLLM", RTL ? x + w - 66 : x + 68, y + h / 2 + 30);
    const R = rng(9); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const v = R(), run = Math.sin(t * 5.2 - c * 0.42 + r * 0.9 + v * 1.4) * 0.5 + 0.5, on = seg(t, 33.7 + c * 0.035 + v * 0.2, 34 + c * 0.035 + v * 0.2); g.globalAlpha = p * (0.18 + 0.82 * on * run); g.fillStyle = mix(CAT.lapis[0], P.gold, clamp(run * on * 1.5 - 0.7)); g.beginPath(); g.roundRect(cx0 + c * cw + 1.5, y + 20 + r * ch + 1.5, cw - 4, ch - 4, 3); g.fill(); }
    lit.gpu = Math.max(lit.gpu ?? 0, 0.7);
  }
  g.globalAlpha = 1;
}
function sTeam(t) {
  // A team of seven: him and six others, on one line under the words.
  const q7 = env(t, 42.3, 45, 0.2, 0.35);
  if (q7 > 0) { const y = under + (TALL ? 62 : 84), step = TALL ? 88 : 92; for (let i = 0; i < 7; i++) { const k = spring(clamp((t - 42.5 - i * 0.09) / 0.6)); if (k <= 0) continue; const x = TX + (RTL ? -1 : 1) * (30 + i * step), c = i ? P.lapis2 : P.gold; if (i) { g.globalAlpha = q7 * 0.5; g.strokeStyle = P.line2; g.lineWidth = 2; g.beginPath(); g.moveTo(x - (RTL ? -1 : 1) * (step - 26), y); g.lineTo(x - (RTL ? -1 : 1) * 26, y); g.stroke(); } g.globalAlpha = q7; glow(x, y, 60, c, 0.3); g.strokeStyle = c; g.fillStyle = P.surf; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 26 * k, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(x, y - 6 * k, 6.5 * k, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y + 17 * k, 12 * k, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); } }
  g.globalAlpha = 1;
}
function sGlo(t) {
  const o = env(t, 37.6, 41.9, 0.2, 0.5), n = NODE.tools;
  if (o > 0) {
    // 96 ticks, one per tool; the 27 a visitor's assistant may use are gold.
    const x0 = X(n.x), y0 = Y(n.y), grow = 1 - 0.35 * io(seg(t, 41.4, 41.9));
    for (let i = 0; i < 96; i++) { const s = 37.72 + i * 0.0155, k = spring(clamp((t - s) / 0.45)); if (k <= 0) continue; const a = -Math.PI / 2 + (i / 96) * 6.28319 + (t - 37.5) * 0.05, gold = i < 27, r1 = 62 * K.z * grow, r2 = r1 + (gold ? 30 : 20) * K.z * k; g.globalAlpha = o * (gold ? 1 : 0.62); g.strokeStyle = gold ? P.gold : P.ink2; g.lineWidth = (gold ? 2.6 : 1.9) * K.z * 0.8; g.lineCap = "round"; g.beginPath(); g.moveTo(x0 + Math.cos(a) * r1, y0 + Math.sin(a) * r1); g.lineTo(x0 + Math.cos(a) * r2, y0 + Math.sin(a) * r2); g.stroke(); }
    lit.tools = Math.max(lit.tools ?? 0, 0.8);
  }
  const p = env(t, 39.4, 41.9, 0.35, 0.35);
  if (p > 0) {
    const w = TALL ? 560 : 600, h = 104, x = X(n.x) - w / 2, y = Y(n.y) + (TALL ? 112 : 118) * K.z * (TALL ? 1 : 0.98), press = seg(t, 40.55, 40.7), done = out(seg(t, 40.66, 41.0)), bw = 150, bx = RTL ? x + 18 : x + w - bw - 18, by = y + 17, bh = h - 34;
    g.globalAlpha = p; g.fillStyle = hexA(P.bg, 0.95); g.strokeStyle = done ? CAT.teal[0] : P.line2; g.lineWidth = 2.4; g.beginPath(); g.roundRect(x, y, w, h, 24); g.fill(); g.stroke(); g.fillStyle = P.ink; g.font = `500 33px ${BODY}`; g.textAlign = RTL ? "right" : "left"; g.direction = RTL ? "rtl" : "ltr"; g.fillText(C.ask, RTL ? x + w - 34 : x + 34, y + 63);
    const sq = 1 - 0.07 * Math.sin(press * Math.PI); g.save(); g.translate(bx + bw / 2, by + bh / 2); g.scale(sq, sq); g.fillStyle = mix(P.gold, CAT.teal[0], done); g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 16); g.fill(); g.fillStyle = "#091123"; g.font = `600 32px ${BODY}`; g.textAlign = "center"; if (done < 0.5) g.fillText(C.yes, 0, 11); else { g.strokeStyle = "#091123"; g.lineWidth = 5.5; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(-15, 0); g.lineTo(-4, 12); g.lineTo(17, -12); g.stroke(); } g.restore();
    if (press > 0 && done < 1) { g.globalAlpha = 1 - done; g.strokeStyle = P.gold2; g.lineWidth = 3; g.beginPath(); g.arc(bx + bw / 2, by + bh / 2, 40 + done * 90, 0, 7); g.stroke(); }
  }
  g.globalAlpha = 1;
}

/** The request route, in beats from `a`. */
const ROUTE = [["query", "guard", 0, 0.5], ["guard", "orchestrator", 0.55, 0.95], ["data", "orchestrator", 0.75, 1.15], ["orchestrator", "retrieve", 1.0, 1.4], ["retrieve", "rerank", 1.45, 1.9], ["orchestrator", "tools", 1.5, 1.9], ["gpu", "orchestrator", 1.8, 2.2], ["rerank", "generate", 1.95, 2.4], ["generate", "evaluate", 2.45, 2.9], ["evaluate", "answer", 2.95, 3.45]];
const route = (t, a, sp, o) => ROUTE.forEach(([x, y, s, e]) => pulse(t, x, y, a + s * sp, a + e * sp, undefined, o));
function chip(t, txt, px, py, a, b, col, below, extra) {
  const o = env(t, a, b, 0.35, 0.35); if (o <= 0) return; const s = spring(clamp((t - a) / 0.6)), fs = TALL ? 29 : 30; g.font = `600 ${fs}px ${BODY}`; const w = g.measureText(txt).width + 44 + (extra ? 96 : 0), h = 62; let x = X(px) - w / 2; if (!below) x = X(px) + (RTL ? -1 : 1) * (w / 2 - 70) - w / 2 - (RTL ? -1 : 1) * (w - 100); x = clamp(x, 30, W - 30 - w); const y = below ? Y(py) + 46 * K.z : Y(py) - 44 * K.z - h;
  g.save(); g.globalAlpha = o; g.translate(x + w / 2, y + h / 2); g.scale(s, s); g.fillStyle = CAT[col][1]; g.strokeStyle = CAT[col][0]; g.lineWidth = 2.2; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 18); g.fill(); g.stroke(); g.fillStyle = CAT[col][2]; g.textAlign = RTL ? "right" : "left"; g.direction = RTL ? "rtl" : "ltr"; g.fillText(txt, RTL ? w / 2 - 22 : -w / 2 + 22, 10);
  if (extra) for (let i = 0; i < 2; i++) { const cx = (RTL ? -1 : 1) * (w / 2 - 30 - (1 - i) * 42); g.fillStyle = P.gold; g.beginPath(); g.roundRect(cx - 16, -16, 32, 32, 8); g.fill(); g.fillStyle = "#091123"; g.font = '700 20px "SG"'; g.textAlign = "center"; g.direction = "ltr"; g.fillText(String(i + 1), cx, 7); }
  g.restore();
}
function sRoute(t) {
  if (t < 45 || t > 58) return; route(t, 45.625, 1.02, 1);
  for (let i = 0; i < 3; i++) route(t, 50 + i * 2.5, 0.68, 0.8);
}
function sRun(t) {
  if (t < 45 || t > 50) return;
  chip(t, C.q, PORT.query.x, PORT.query.y, 45.3, 47.6, "teal", false); chip(t, C.a, PORT.answer.x, PORT.answer.y, 48.6, 50, "sky", true, true);
  const a = 45.25, b = 50, top = TALL ? 150 : 420; const n = say(t, C.run.head, TX, top + 40, { size: TALL ? 92 : 108, a, b, maxW: TW, lh: 1.1 }); if (n) say(t, C.run.sub, TX, top + 40 + (n - 1) * (TALL ? 92 : 108) * 1.1 + (TALL ? 72 : 84), { size: SUB, weight: 400, fam: BODY, color: P.ink2, a: a + 0.4, b, maxW: TALL ? TW : 700, lh: 1.42, step: 0.03 });
}
const LIT = [["orchestrator", "tools", "guard"], ["generate", "query", "answer"], ["data", "retrieve"], ["retrieve", "rerank"], ["gpu"], ["evaluate", "guard"]];
function sCan(t) {
  const a = S.can, b = S.cta; if (t < a || t > b) return;
  const top = TALL ? 104 : 292, items = C.can.items, leave = io(seg(t, b - 0.35, b));
  say(t, C.can.kicker, TX, top, { size: TALL ? 34 : 36, weight: 500, fam: BODY, color: P.muted, a, b, maxW: 1500 });
  const step = TALL ? 62 : 92, size = TALL ? 45 : 58;
  g.save(); g.direction = RTL ? "rtl" : "ltr"; g.textAlign = RTL ? "right" : "left"; g.textBaseline = "alphabetic";
  items.forEach((s, j) => {
    const at = a + 0.1 + j * 1.25, k = out(seg(t, at, at + 0.45)); if (k <= 0) return;
    const act = j < 5 ? 1 - io(seg(t, at + 1.15, at + 1.45)) : 1, y = top + (TALL ? 78 : 112) + j * step + (1 - k) * 34 - leave * 18; let fs = size; g.font = `600 ${fs}px ${FONT}`; const mw = g.measureText(s).width; if (mw > TW) { fs *= TW / mw; g.font = `600 ${fs}px ${FONT}`; }
    g.globalAlpha = k * (1 - leave); g.fillStyle = mix(P.ink2, P.gold, act); g.fillText(s, TX, y);
    const bw = Math.min(mw, TW) * io(seg(t, at + 0.15, at + 0.6)); g.globalAlpha *= act; g.fillRect(RTL ? TX - bw : TX, y + fs * 0.27, bw, 4);
  });
  g.restore();
}
function lights(t) {
  if (t < S.can || t > S.cta) return; const pos = clamp((t - S.can - 0.05) / 1.25, 0, 5.999), i = Math.floor(pos);
  for (const id of LIT[i]) if (NODE[id]) lit[id] = Math.max(lit[id] ?? 0, env(pos - i, 0, 1, 0.12, 0.25));
}
function sCta(t) {
  if (t < 57.3) return;
  const k = io(seg(t, 57.5, 58.75)), r = PR * spring(clamp((t - 58.4) / 1.1));
  portrait(t, stage.x, stage.y, r, seg(t, 58.4, 58.7));
  // Every node flies from its place in the graph to the ring around him.
  ORDER.forEach((id, i) => { const p = orbit(i, t, PR), n = NODE[id], kk = io(seg(t, 57.5 + i * 0.04, 58.6 + i * 0.05)), x = lerp(X(n.x), p.x, kk), y = lerp(Y(n.y), p.y, kk) - Math.sin(kk * Math.PI) * 40; lit[id] = env(t, 58.6 + i * 0.1, 59.6 + i * 0.1, 0.15, 0.7); node(t, id, 1, { x, y, s: 1, z: lerp(K.z, id === "orchestrator" ? 0.8 : 1.12, kk) }); });
  const a = 58.1, b = 99, top = TALL ? 156 : 410; const hs = TALL ? 100 : 118, n = say(t, C.cta.head, TX, top, { size: hs, a, b, maxW: TW, lh: 1.08 });
  const y = top + ((n || 1) - 1) * hs * 1.08, k2 = out(seg(t, a + 0.7, a + 1.3)), us = TALL ? 60 : 64;
  if (k2 > 0) { g.save(); g.globalAlpha = k2; g.font = `600 ${us}px "SG"`; g.direction = "ltr"; g.textAlign = RTL ? "right" : "left"; g.fillStyle = P.gold; g.fillText(C.cta.url, TX, y + (TALL ? 96 : 122) + (1 - k2) * 24); const w = g.measureText(C.cta.url).width * io(seg(t, a + 1.1, a + 1.8)); g.fillRect(RTL ? TX - w : TX, y + (TALL ? 116 : 144), w, 4); g.restore(); }
  say(t, C.cta.sub.replace(/ /g, "\u00a0"), TX, y + (TALL ? 178 : 220), { size: TALL ? 38 : 40, weight: 500, fam: BODY, color: P.ink2, a: a + 1.1, b, maxW: 3000 });
}

/** The career line along the foot: one stop per company. */
const STOPS = [["mdp", "2020"], ["emp", "2022"], ["tab", "2023"], ["ars", "2023"], ["wak", "2024"], ["glo", "2026"]];
function career(t) {
  const o = env(t, 5, 57.4, 0.8, 0.5); if (o <= 0) return; const y = TALL ? H - 46 : H - 92, x0 = TALL ? 84 : RTL ? W - 880 : 120, x1 = TALL ? W - 84 : RTL ? W - 120 : 880, px = (i) => { const k = i / 5; return RTL ? x1 - k * (x1 - x0) : x0 + k * (x1 - x0); };
  let done = 0; STOPS.forEach(([k], i) => { const nx = i < 5 ? S[STOPS[i + 1][0]] : 41; done = Math.max(done, t >= S[k] ? i + (i < 5 ? io(seg(t, nx - 1.1, nx)) : 0) : 0); });
  g.lineCap = "round"; g.globalAlpha = o * 0.55; g.strokeStyle = P.line2; g.lineWidth = 2.5; g.beginPath(); g.moveTo(px(0), y); g.lineTo(px(5), y); g.stroke(); g.globalAlpha = o; g.strokeStyle = P.gold; g.lineWidth = 3.5; g.beginPath(); g.moveTo(px(0), y); g.lineTo(px(Math.min(5, done)), y); g.stroke();
  STOPS.forEach(([k, yr], i) => { const on = clamp(done - i + 1) >= 1 && t >= S[k] ? spring(clamp((t - S[k]) / 0.6)) : 0; g.globalAlpha = o; g.fillStyle = on ? P.gold : P.bg2; g.strokeStyle = on ? P.gold : P.line2; g.lineWidth = 2.5; g.beginPath(); g.arc(px(i), y, 7 + 3 * on, 0, 7); g.fill(); g.stroke(); g.font = `500 ${TALL ? 23 : 22}px "Mono"`; g.direction = "ltr"; g.textAlign = i === 0 ? (RTL ? "right" : "left") : i === 5 ? (RTL ? "left" : "right") : "center"; g.fillStyle = on ? P.ink : P.muted; g.fillText(yr, px(i) + (i === 0 ? (RTL ? 9 : -9) : i === 5 ? (RTL ? -9 : 9) : 0), y - 24); });
  g.globalAlpha = 1;
}

function render(t) {
  K = cam(t); for (const k in lit) delete lit[k]; field(t);
  const go = t < 57.5 ? 1 : 1 - io(seg(t, 57.4, 57.9));
  sTab(t); sArs(t); sMdp(t);
  // Lights first (they only fill `lit`), then the drawing.
  if (t >= LAND.data) {
    for (const id of ORDER) lit[id] = Math.max(lit[id] ?? 0, t >= LAND[id] ? 1 - seg(t, LAND[id] + 0.9, LAND[id] + 2.2) : 0);
    edges(t, go);
    if (t > 22.5 && t < 30) { [[24.2, "data", "orchestrator"], [24.9, "orchestrator", "retrieve"], [27.0, "orchestrator", "generate"], [28.2, "data", "orchestrator"], [28.8, "orchestrator", "retrieve"]].forEach(([a, x, y]) => pulse(t, x, y, a, a + 0.55)); }
    if (t > 30 && t < 37.5) { [[31.2, "retrieve", "rerank"], [31.9, "rerank", "generate"], [34.4, "gpu", "orchestrator"], [35.6, "gpu", "orchestrator"], [36.6, "gpu", "orchestrator"]].forEach(([a, x, y]) => pulse(t, x, y, a, a + 0.6)); }
    if (t > 37.5 && t < 45) { [[38.6, "orchestrator", "tools"], [40.75, "tools", "orchestrator"], [42.2, "orchestrator", "evaluate"], [43.0, "generate", "evaluate"], [43.4, "data", "orchestrator"], [43.7, "gpu", "orchestrator"]].forEach(([a, x, y]) => pulse(t, x, y, a, a + 0.55)); }
  }
  sEmp(t); sRoute(t); lights(t);
  sats(t, 14, 22.7, 30.1, 114, CAT.teal, 0.0893); sats(t, 6, 30.1, 33.4, 114, CAT.saffron, 0.156); sWords(t);
  if (t >= LAND.data && t < 57.5) for (const id of ORDER) node(t, id, go);
  sWak(t); sGlo(t);
  if (t > 5 && t < 57.9) { g.globalAlpha = Math.min(seg(t, 5, 5.3), 1 - seg(t, 57.5, 57.9)); g.drawImage(cover, 0, 0); g.globalAlpha = 1; }
  sCta(t); sIntro(t); sRun(t); sCan(t);
  block(t, "mdp", 5.15, 10.0); block(t, "emp", 10.05, 17.5, 14.1); block(t, "tab", 17.55, 22.5); block(t, "ars", 22.55, 30.0); block(t, "wak", 30.05, 37.5, 33.1); block(t, "glo", 37.55, 45.1, 41.9); sTeam(t);
  career(t);
}
window.render = render;
window.frame = (t, type = "image/jpeg", ql = 0.97) => { render(t); return cv.toDataURL(type, ql); };
const F = (n, f, w) => new FontFace(n, `url(../assets/fonts/${f})`, { weight: w }).load().then((x) => document.fonts.add(x));
window.ready = Promise.all([
  F("SG", "space-grotesk-latin-wght.woff2", "300 700"), F("Inter", "inter-latin-wght.woff2", "100 900"), F("Mono", "jetbrains-mono-ascii-wght.woff2", "100 800"),
  F("PlexAr", "ibm-plex-sans-arabic-400.woff2", "400"), F("PlexAr", "ibm-plex-sans-arabic-500.woff2", "500"), F("PlexAr", "ibm-plex-sans-arabic-600.woff2", "600"), F("PlexAr", "ibm-plex-sans-arabic-700.woff2", "700"),
  load("me", "../assets/profile-photo.jpg"), ...Object.entries(LOGO).map(([k, [f]]) => load(k, `../assets/${f}`)),
]).then(() => { render(+(q.get("t") ?? 0)); return true; });
if (q.has("play")) window.ready.then(() => { const t0 = performance.now(); (function f() { render(((performance.now() - t0) / 1000) % S.end); requestAnimationFrame(f); })(); });
