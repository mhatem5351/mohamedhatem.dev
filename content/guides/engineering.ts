/**
 * Engineering and buying guides: agent design, release tests, GPU sizing, data law and the request for proposals. Same
 * rules as ../guides.ts; each guide has a file of its own beside this one.
 */
import type { Guide } from "../guides.ts";
import { llmGpuCalculator } from "./llm-gpu-calculator.ts";
import { multiAgentDesign } from "./multi-agent-design.ts";
import { llmReleaseTests } from "./llm-release-tests.ts";
import { aiDataLaw } from "./ai-data-law-saudi-egypt.ts";
import { chatbotRfpChecklist } from "./chatbot-rfp-checklist.ts";

export const engineeringGuides: readonly Guide[] = [llmGpuCalculator, multiAgentDesign, llmReleaseTests, aiDataLaw, chatbotRfpChecklist];
