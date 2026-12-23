/**
 * What WhatsApp itself charges a business for replying (the calculator in the WhatsApp cost guide). Pure functions; the
 * rates are read from the guide's own table (`ratesFromTable`), so a rate is written once, in content/guides.ts.
 *
 * Since 1 October 2026 a reply inside the customer-service window is charged per message, after the first 1,000 in a
 * month on each phone number. Money is counted in ten-thousandths of a dollar, the rate card's own precision, so a sum
 * never drifts the way 0.0107 × 4,000 can in floating point.
 */
export const FREE_REPLIES = 1000;
/** The calculator's upper limit: past this a business negotiates volume tiers, and a flat rate would mislead. */
export const MAX_REPLIES = 1_000_000;

export interface Rate {
  /** The country as the table writes it, in the page's language. */
  country: string;
  /** Price of one reply, in ten-thousandths of a US dollar ("$0.0107" → 107). */
  perReply: number;
}

const DOLLARS = /^\$?\s*(\d+)\.(\d{4})\s*\$?$/;

/** "$0.0107" → 107; anything that is not a four-decimal dollar price → undefined. */
export function parseRate(cell: string): number | undefined {
  const m = DOLLARS.exec(cell.trim());
  return m ? Number(m[1]) * 10_000 + Number(m[2]) : undefined;
}

/** Rates from a guide table whose first column is the country and whose second is the price of one reply. */
export const ratesFromTable = (rows: readonly (readonly string[])[]): Rate[] =>
  rows.flatMap((r) => {
    const perReply = parseRate(r[1] ?? "");
    return perReply === undefined ? [] : [{ country: r[0]!.replace(/\*/g, "").trim(), perReply }];
  });

/** A whole number of replies between 0 and the limit, whatever was typed (Arabic digits and separators included). */
export function parseReplies(input: string): number | undefined {
  const latin = input.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\s,٬،]/g, "");
  if (!/^\d+$/.test(latin)) return undefined;
  return Math.min(Number(latin), MAX_REPLIES);
}

export interface Cost {
  replies: number;
  free: number;
  charged: number;
  /** Ten-thousandths of a dollar. */
  total: number;
}

/** One phone number, one month. */
export function monthlyCost(perReply: number, replies: number): Cost {
  const charged = Math.max(0, replies - FREE_REPLIES);
  return { replies, free: replies - charged, charged, total: charged * perReply };
}

/** 428000 → "$42.80": dollars and cents, Western digits in both languages, rounded to the nearest cent. */
export function formatDollars(tenThousandths: number): string {
  const cents = Math.round(tenThousandths / 100);
  return `$${Math.floor(cents / 100).toLocaleString("en-US")}.${String(cents % 100).padStart(2, "0")}`;
}
