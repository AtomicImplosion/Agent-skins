export type SearchHit = {
  title: string;
  url: string;
  description: string;
};

export type ScrapedPage = {
  url: string;
  markdown: string;
};

const FIRECRAWL_BASE = "https://api.firecrawl.dev/v2";

type FetchLike = typeof fetch;

function headers(apiKey: string): HeadersInit {
  const result: Record<string, string> = { "Content-Type": "application/json" };
  if (apiKey.trim()) result.Authorization = `Bearer ${apiKey.trim()}`;
  return result;
}

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string; message?: string };
    return body.error || body.message || `Firecrawl returned ${response.status}`;
  } catch {
    return `Firecrawl returned ${response.status}`;
  }
}

export async function searchWeb(
  query: string,
  apiKey: string,
  fetchImpl: FetchLike = fetch,
): Promise<SearchHit[]> {
  const response = await fetchImpl(`${FIRECRAWL_BASE}/search`, {
    method: "POST",
    headers: headers(apiKey),
    body: JSON.stringify({
      query,
      limit: 5,
      sources: [{ type: "web" }],
    }),
  });
  if (!response.ok) throw new Error(await readError(response));
  const payload = (await response.json()) as {
    data?: { web?: Array<{ title?: string; url?: string; description?: string }> };
  };
  return (payload.data?.web ?? [])
    .filter((hit) => hit.url)
    .map((hit) => ({
      title: hit.title || hit.url || "Untitled",
      url: hit.url as string,
      description: hit.description || "",
    }));
}

export async function scrapePage(
  url: string,
  apiKey: string,
  fetchImpl: FetchLike = fetch,
): Promise<ScrapedPage> {
  const response = await fetchImpl(`${FIRECRAWL_BASE}/scrape`, {
    method: "POST",
    headers: headers(apiKey),
    body: JSON.stringify({
      url,
      formats: ["markdown"],
      onlyMainContent: true,
    }),
  });
  if (!response.ok) throw new Error(await readError(response));
  const payload = (await response.json()) as { data?: { markdown?: string } };
  return { url, markdown: payload.data?.markdown || "" };
}

export function clipMarkdown(markdown: string, max = 3500): string {
  const trimmed = markdown.replace(/\s+/g, " ").trim();
  return trimmed.length > max ? `${trimmed.slice(0, max)}…` : trimmed;
}
