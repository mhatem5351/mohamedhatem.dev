/** A day as people read it ("23 December 2026", «23 ديسمبر 2026»), with Western digits in both languages. */
import type { Locale } from "./i18n";

export function formatDay(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number) as [number, number, number];
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(y, m - 1, d));
}
