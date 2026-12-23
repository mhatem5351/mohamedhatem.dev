/**
 * Product pictures of a case study, for the home page, /work/, the service pages and the "next" cards. The files come
 * from the case's own folder (assets/screens/<slug>/, described in content/profile.ts `screens`); its `cover` when it
 * has one; then a home screen from its own folder, or (logic-controls.com) the older showcase shots. Never another
 * project's picture.
 */
import type { ImageMetadata } from "astro";
import type { CaseStudy, Screen } from "@content/profile.ts";
import type { Locale } from "./i18n";

const screens = import.meta.glob<{ default: ImageMetadata }>("../assets/screens/*/*.webp", { eager: true });
const showcase = import.meta.glob<{ default: ImageMetadata }>("../assets/showcase/*.webp", { eager: true });

/** A case's image by file name: its own folder first, then the showcase folder. */
export function shotFile(slug: string, file: string): ImageMetadata | undefined {
  return (screens[`../assets/screens/${slug}/${file}`] ?? showcase[`../assets/showcase/${file}`])?.default;
}

export interface Shot {
  img: ImageMetadata;
  /** Text alternative; empty for a picture whose caption says it all. */
  alt: string;
  /** A crop that reads at phone width, when there is one. */
  phone?: ImageMetadata;
  screen?: Screen;
}

/** Desktop screens, the page's language first ("…-ar.webp" on Arabic pages), the listed order kept otherwise. */
export function desktopScreens(cs: CaseStudy, locale: Locale): Screen[] {
  const all = (cs.screens ?? []).filter((s) => s.frame === "desktop");
  const mine = (s: Screen) => new RegExp(`-${locale}(-dark)?\\.webp$`).test(s.file);
  return [...all.filter(mine), ...all.filter((s) => !mine(s))];
}

/** The crop made for phones: named by the screen, or the file beside it called "<name>-phone.webp". */
const cropOf = (slug: string, file: string, named?: string): ImageMetadata | undefined => shotFile(slug, named ?? file.replace(/\.webp$/, "-phone.webp"));

const toShot = (cs: CaseStudy, s: Screen, locale: Locale): Shot | undefined => {
  const img = shotFile(cs.slug, s.file);
  if (!img) return undefined;
  const phone = cropOf(cs.slug, s.file, s.phone);
  return { img, alt: s.alt[locale], screen: s, ...(phone ? { phone } : {}) };
};

/** The one picture that stands for a case: its desktop screen `n` in the page's language, else its cover. */
export function coverOf(cs: CaseStudy, locale: Locale, n = 0): Shot | undefined {
  // A home screen explains a product better than an answer cut off at the fold, when both are in the page's language.
  const all = desktopScreens(cs, locale);
  const homeAt = all.findIndex((s) => s.file.includes(`-home-${locale}`));
  const list = homeAt > 0 ? [all[homeAt]!, ...all.filter((_, i) => i !== homeAt)] : all;
  const screen = list[Math.min(n, list.length - 1)];
  const shot = screen && toShot(cs, screen, locale);
  if (shot) return shot;
  const cover = cs.cover && shotFile(cs.slug, cs.cover.file);
  if (cover) return { img: cover, alt: cs.cover!.alt[locale] };
  const homes = Object.keys(screens).filter((k) => k.includes(`/screens/${cs.slug}/`) && /-home-(en|ar)\.webp$/.test(k));
  const own = (homes.find((k) => k.endsWith(`-${locale}.webp`)) ?? homes[0])?.split("/").pop();
  const img = own ? shotFile(cs.slug, own) : cs.slug === "logic-controls-website" ? shotFile(cs.slug, `lc-desktop-${locale}-1440.webp`) : undefined;
  const phone = own && cropOf(cs.slug, own);
  return img && { img, alt: cs.shortTitle[locale], ...(phone ? { phone } : {}) };
}

/** A phone screen of the same product, for the small device beside the desktop one: an answer before a sign-in. */
export function phoneOf(cs: CaseStudy, locale: Locale): Shot | undefined {
  const phones = (cs.screens ?? []).filter((s) => s.frame === "phone");
  const screen = phones.find((s) => /answer|home/.test(s.file)) ?? phones[0];
  const shot = screen && toShot(cs, screen, locale);
  if (shot) return shot;
  const lc = cs.slug === "logic-controls-website" ? shotFile(cs.slug, `lc-phone-${locale}-780.webp`) : undefined;
  return lc && { img: lc, alt: "" };
}
