import { describe, expect, it, vi } from "vitest";
import { buildSystemPrompt, researchAnswer } from "../src/agent";
import { demoAnswer } from "../src/demo";
import { searchWeb, scrapePage } from "../src/firecrawl";
import { chatComplete } from "../src/llm";
import { escapeHtml, renderAssistantHtml, safeHttpUrl } from "../src/markup";
import { BUILTIN_PERSONAS } from "../src/personas";
import { exportCustomPersonas, importCustomPersonas } from "../src/storage";
import type { Persona, Settings } from "../src/types";

const wanderer = BUILTIN_PERSONAS[0];

const settings: Settings = {
  firecrawlKey: "fc-test",
  llmBaseUrl: "https://example.test/v1",
  llmKey: "sk-test",
  llmModel: "demo-model",
  muted: true,
  makeNoMistakes: false,
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("personas", () => {
  it("defaults to The Wanderer", () => {
    expect(wanderer.id).toBe("wanderer");
    expect(wanderer.name).toBe("The Wanderer");
  });

  it("writes demo answers in character", () => {
    expect(demoAnswer(wanderer, "old roads")).toMatch(/lantern/i);
    expect(demoAnswer(BUILTIN_PERSONAS[1], "old roads")).toMatch(/Demo mode/);
  });
});

describe("markup safety", () => {
  it("escapes html and only allows http links", () => {
    expect(escapeHtml(`<img src=x onerror=alert(1)>`)).toContain("&lt;img");
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("https://docs.firecrawl.dev/")).toContain("https://");
    expect(renderAssistantHtml("See [docs](https://docs.firecrawl.dev/)")).toContain("<a href=");
  });
});

describe("Firecrawl client", () => {
  it("searches and scrapes through the public v2 API", async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/search")) {
        return jsonResponse({
          data: { web: [{ title: "Firecrawl", url: "https://www.firecrawl.dev/", description: "API" }] },
        });
      }
      return jsonResponse({ data: { markdown: "Firecrawl scrape markdown" } });
    }) as unknown as typeof fetch;

    const hits = await searchWeb("firecrawl", "fc-test", fetchImpl);
    expect(hits[0]?.url).toBe("https://www.firecrawl.dev/");
    const page = await scrapePage(hits[0].url, "fc-test", fetchImpl);
    expect(page.markdown).toContain("markdown");
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });
});

describe("research pipeline", () => {
  it("uses mocked Firecrawl and LLM keys to produce a sourced answer", async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/search")) {
        const headers = init?.headers as Record<string, string>;
        expect(headers.Authorization).toBe("Bearer fc-test");
        return jsonResponse({
          data: {
            web: [{ title: "Firecrawl", url: "https://www.firecrawl.dev/", description: "Web data API" }],
          },
        });
      }
      if (url.includes("/scrape")) {
        return jsonResponse({ data: { markdown: "Search and scrape are public endpoints." } });
      }
      if (url.includes("/chat/completions")) {
        return jsonResponse({
          choices: [{ message: { content: "Firecrawl turns pages into markdown for agents." } }],
        });
      }
      throw new Error(`unexpected ${url}`);
    }) as unknown as typeof fetch;

    const result = await researchAnswer({
      question: "What is Firecrawl?",
      persona: wanderer,
      settings,
      history: [],
      fetchImpl,
    });
    expect(result.text).toMatch(/markdown/);
    expect(result.sources[0]?.title).toBe("Firecrawl");
  });

  it("can append the make-no-mistakes trail rule", () => {
    expect(buildSystemPrompt(wanderer, true)).toMatch(/make no mistakes/);
    expect(buildSystemPrompt(wanderer, false)).not.toMatch(/make no mistakes/);
  });
});

describe("custom persona JSON", () => {
  it("round-trips an export", () => {
    const custom: Persona = {
      ...wanderer,
      id: "custom-1",
      name: "Librarian",
      builtin: false,
      scene: "custom",
      style: "A quiet librarian.",
    };
    const imported = importCustomPersonas(exportCustomPersonas([custom]));
    expect(imported[0]?.name).toBe("Librarian");
    expect(imported[0]?.scene).toBe("custom");
  });
});

describe("LLM client", () => {
  it("posts to an OpenAI-compatible chat completions URL", async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe("https://example.test/v1/chat/completions");
      return jsonResponse({ choices: [{ message: { content: "Hello from the model." } }] });
    }) as unknown as typeof fetch;
    const text = await chatComplete(
      { baseUrl: "https://example.test/v1", apiKey: "sk", model: "m" },
      [{ role: "user", content: "Hi" }],
      fetchImpl,
    );
    expect(text).toBe("Hello from the model.");
  });
});
