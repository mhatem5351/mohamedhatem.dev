#!/usr/bin/env node
/**
 * `npm run leads`: what visitors did to get in touch, from the daily totals in D1 (worker/migrations/0001_daily.sql).
 *
 *   npm run leads -- --remote               the live site, last 30 days (needs a Cloudflare login that can read D1)
 *   npm run leads -- --remote --days 7      another period
 *   npm run leads                           the local database of `npm run dev:worker`
 *
 * Reads only. A sent form is an enquiry; a WhatsApp or email click is intent (nobody knows whether a message followed),
 * so the two are never added up.
 */
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GROUPS = [
  ["Enquiries sent through the site", ["form_sent"]],
  ["Clicks that may have become a message", ["whatsapp", "email", "email_copy", "brief_send"]],
  ["Started or read, not contact yet", ["form_start", "form_failed", "brief_start", "brief_done", "chat_open", "chat_first", "linkedin", "cv_pdf", "vcard", "demo_use"]],
  // How many page views ran the career video, turned its sound on, and saw it to the end.
  ["Career video", ["video_play", "video_sound", "video_end"]],
];

const sum = (rows) => rows.reduce((n, r) => n + r.count, 0);

/** Totals of one column, largest first: [["/services/ai-chatbots/", 4], …]. */
export function totals(rows, column) {
  const by = new Map();
  for (const r of rows) by.set(r[column], (by.get(r[column]) ?? 0) + r.count);
  return [...by].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
}

/** The report as text. `rows`: rows of the table `daily`. */
export function report(rows, { days, remote }) {
  const out = [`mohamedhatem.dev, last ${days} day${days === 1 ? "" : "s"}, ${remote ? "live site" : "local database"} (days are UTC)`];
  if (!rows.length) return [...out, "", "Nothing counted in this period."].join("\n");
  const known = new Set(GROUPS.flatMap(([, events]) => events));
  const groups = [...GROUPS, ["Other", [...new Set(rows.map((r) => r.event))].filter((e) => !known.has(e))]];
  for (const [title, events] of groups) {
    const own = rows.filter((r) => events.includes(r.event));
    if (!own.length) continue;
    out.push("", `${title}: ${sum(own)}`);
    for (const [event, n] of totals(own, "event")) out.push(`  ${String(n).padStart(5)}  ${event}`);
  }
  // Where contact came from: the first two groups only.
  const contact = rows.filter((r) => [...GROUPS[0][1], ...GROUPS[1][1]].includes(r.event));
  for (const [title, column] of [["page", "page"], ["place on the page", "placement"], ["source", "source"], ["language", "language"]]) {
    if (!contact.length) break;
    out.push("", `Enquiries and contact clicks by ${title}`);
    for (const [value, n] of totals(contact, column).slice(0, 12)) out.push(`  ${String(n).padStart(5)}  ${value}`);
  }
  return out.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const remote = args.includes("--remote");
  const days = args.includes("--days") ? Number(args[args.indexOf("--days") + 1]) : 30;
  if (!Number.isInteger(days) || days < 1 || days > 3650) {
    console.error("leads: --days takes a whole number of days");
    process.exit(1);
  }
  const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const sql = `SELECT day, event, page, placement, language, source, count FROM daily WHERE day > date('now', '-${days} days')`;
  const res = spawnSync("npx", ["wrangler", "d1", "execute", "LEADS_DB", remote ? "--remote" : "--local", "--json", "--command", sql], { cwd: root, encoding: "utf8" });
  let rows;
  try {
    rows = JSON.parse(res.stdout)[0].results;
  } catch {
    /* below */
  }
  if (res.status || !Array.isArray(rows)) {
    console.error(`leads: the table could not be read.\n${(res.stderr || res.stdout).trim().slice(0, 1500)}`);
    process.exit(1);
  }
  console.log(report(rows, { days, remote }));
}
