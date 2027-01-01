export type LlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmConfig = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

type FetchLike = typeof fetch;

function completionsUrl(baseUrl: string): string {
  return `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
}

export async function chatComplete(
  config: LlmConfig,
  messages: LlmMessage[],
  fetchImpl: FetchLike = fetch,
): Promise<string> {
  const response = await fetchImpl(completionsUrl(config.baseUrl), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.6,
      messages,
    }),
  });

  if (!response.ok) {
    let detail = `The language model returned ${response.status}`;
    try {
      const body = (await response.json()) as { error?: { message?: string } | string };
      if (typeof body.error === "string") detail = body.error;
      else if (body.error?.message) detail = body.error.message;
    } catch {
      /* keep status text */
    }
    throw new Error(detail);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = payload.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("The language model returned an empty answer.");
  return text;
}
