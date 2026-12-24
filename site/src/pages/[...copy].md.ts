/** The Markdown copy of every content page in both languages: /services/ai-chatbots.md, /ar/about.md (src/lib/markdown.ts). */
import type { APIRoute } from "astro";
import { pageByPath } from "@content/routes.ts";
import { LOCALES } from "~/lib/i18n";
import { markdownOf, markdownPages, markdownPath } from "~/lib/markdown";

export const getStaticPaths = () =>
  markdownPages.flatMap((page) => LOCALES.map((locale) => ({ params: { copy: markdownPath(page.path, locale).slice(1, -3) }, props: { path: page.path, locale } })));

export const GET: APIRoute = ({ props }) => new Response(markdownOf(pageByPath(props.path)!, props.locale), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
