import type { Persona, SourceLink } from "./types";

export const DEMO_SOURCES: SourceLink[] = [
  { title: "Firecrawl", url: "https://www.firecrawl.dev/" },
  { title: "Firecrawl docs", url: "https://docs.firecrawl.dev/" },
];

const SAMPLE_FACTS =
  "Firecrawl is a web-data API. Search finds pages; scrape turns a page into clean markdown an agent can read.";

export function demoAnswer(persona: Persona, question: string): string {
  const q = question.trim() || "the road ahead";
  switch (persona.id) {
    case "wanderer":
      return `I turned the lantern toward “${q}”. In this sample walk I did not spend anyone’s keys. What I can tell you from the trail notes: ${SAMPLE_FACTS} Add your own Firecrawl and language-model keys in Settings, and I will look up a living answer.`;
    case "detective":
      return `You asked about “${q}”. Demo mode. No keys, no live tail. The file on the desk says: ${SAMPLE_FACTS} Put keys in Settings and I’ll run a real search.`;
    case "guide":
      return `Ooh, “${q}”! We’re in sample mode, so this is a practice hike. Quick postcard: ${SAMPLE_FACTS} Pop your keys into Settings and I’ll fetch the real view.`;
    case "scientist":
      return `Query: ${q}. Mode: demonstration, no live retrieval. Observation from bundled notes: ${SAMPLE_FACTS} Provide a Firecrawl key and an OpenAI-compatible key to run a sourced lookup.`;
    default:
      return `${persona.name} here, still in sample mode. You asked: “${q}”. ${SAMPLE_FACTS} Add keys in Settings for a live, sourced answer.`;
  }
}

export const LOADING_LINES = [
  "Listening to the road…",
  "Lighting the lantern…",
  "Asking the trees…",
  "Make no mistakes… just kidding. Checking sources.",
];
