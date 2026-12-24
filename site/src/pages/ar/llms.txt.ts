/** /ar/llms.txt: the Arabic summary for AI assistants (src/lib/llms.ts). */
import type { APIRoute } from "astro";
import { llmsTxtAr } from "~/lib/llms";

export const GET: APIRoute = () => new Response(llmsTxtAr(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
