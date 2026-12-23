/**
 * Page copy that arrived after the shared contract: read here, once, so a page simply leaves the part out where the
 * content isn't written.
 */
import type { Block, Faq } from "@content/services.ts";
import * as services from "@content/services.ts";
import * as guides from "@content/guides.ts";

interface Optional {
  homeFaqs?: readonly Faq[];
  servicesHubBody?: Readonly<Record<"en" | "ar", readonly Block[]>>;
  servicesHubFaqs?: readonly Faq[];
  guidesHubBody?: Readonly<Record<"en" | "ar", readonly Block[]>>;
}
const all: Optional = { ...(services as object), ...(guides as object) };

export const homeFaqs: readonly Faq[] = all.homeFaqs ?? [];
export const servicesHubBody = all.servicesHubBody ?? { en: [], ar: [] };
export const servicesHubFaqs: readonly Faq[] = all.servicesHubFaqs ?? [];
export const guidesHubBody = all.guidesHubBody ?? { en: [], ar: [] };
