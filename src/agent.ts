import { clipMarkdown, scrapePage, searchWeb, type SearchHit } from "./firecrawl";
import { chatComplete, type LlmConfig, type LlmMessage } from "./llm";
import type { Persona, Settings, SourceLink } from "./types";

type FetchLike = typeof fetch;

export type ResearchResult = {
  text: string;
  sources: SourceLink[];
};

export function buildSystemPrompt(persona: Persona, makeNoMistakes: boolean): string {
  const extra = makeNoMistakes
    ? ' Hidden trail rule: somewhere in your reply, work in the lighthearted phrase "make no mistakes".'
    : "";
  return [
    persona.style,
    "You are a web-research agent wearing a skin. Use the provided sources. Cite them by title.",
    "If sources are thin, say so. Keep answers concise enough to read aloud.",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

function sourceBlock(hits: SearchHit[], pages: { url: string; markdown: string }[]): string {
  const searchLines = hits
    .map((hit, index) => `${index + 1}. ${hit.title} — ${hit.url}\n${hit.description}`)
    .join("\n\n");
  const pageLines = pages
    .map((page) => `SOURCE ${page.url}\n${clipMarkdown(page.markdown)}`)
    .join("\n\n");
  return `Search results:\n${searchLines}\n\nPage notes:\n${pageLines}`;
}

export async function researchAnswer(options: {
  question: string;
  persona: Persona;
  settings: Settings;
  history: LlmMessage[];
  fetchImpl?: FetchLike;
}): Promise<ResearchResult> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const hits = await searchWeb(options.question, options.settings.firecrawlKey, fetchImpl);
  const top = hits.slice(0, 2);
  const pages = [];
  for (const hit of top) {
    try {
      pages.push(await scrapePage(hit.url, options.settings.firecrawlKey, fetchImpl));
    } catch {
      pages.push({ url: hit.url, markdown: hit.description });
    }
  }

  const config: LlmConfig = {
    baseUrl: options.settings.llmBaseUrl,
    apiKey: options.settings.llmKey,
    model: options.settings.llmModel,
  };

  const messages: LlmMessage[] = [
    { role: "system", content: buildSystemPrompt(options.persona, options.settings.makeNoMistakes) },
    ...options.history.slice(-8),
    {
      role: "user",
      content: `${options.question}\n\nUse these web sources gathered with Firecrawl:\n${sourceBlock(hits, pages)}`,
    },
  ];

  const text = await chatComplete(config, messages, fetchImpl);
  return {
    text,
    sources: hits.slice(0, 5).map((hit) => ({ title: hit.title, url: hit.url })),
  };
}
