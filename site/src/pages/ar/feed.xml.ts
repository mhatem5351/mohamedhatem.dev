/** /ar/feed.xml: the guides as an Atom feed (src/lib/feed.ts). */
import type { APIRoute } from "astro";
import { feed } from "~/lib/feed";

export const GET: APIRoute = () => new Response(feed("ar"), { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
