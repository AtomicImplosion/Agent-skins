# Agent Skins

Agent Skins is a free, open-source thank-you add-on. It gives a web-research agent a **skin**: a personality, a voice, and a look.

The default skin is **The Wanderer**, an old pilgrim with long grey hair, round glowing glasses, a crow on his head, and a lantern, walking an autumn path at dusk. Switch skins and the page, writing style, and voice change with him.

This project is a separate app. It **calls Firecrawl's public API** for search and scrape. It does not fork or copy Firecrawl's code. Firecrawl is [AGPL-3.0](https://github.com/firecrawl/firecrawl); Agent Skins is MIT.

Thank you, [Firecrawl](https://github.com/firecrawl/firecrawl), for making the web readable to agents.

## What you get

- A chat page with an animated avatar that reacts while the agent thinks and speaks
- Preset skins: The Wanderer, Noir Detective, Sunny Guide, and Dry Scientist
- Browser speech (`speechSynthesis`) with a mute button, plus a small TTS interface so a nicer voice provider can be added later
- **Make your own** skins: personality, voice, and avatar image, saved in the browser and exportable as JSON
- Bring-your-own keys for Firecrawl and any OpenAI-compatible language model
- Sample mode when keys are missing, so the page still loads and talks
- A lighthearted hidden trail rule: **make no mistakes**

Keys stay in `localStorage` in the visitor's browser. There is no backend and no shared key.

## Run locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/AtomicImplosion/Agent-skins.git
cd Agent-skins
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Other commands:

```bash
npm test
npm run build
npm run preview
```

To exercise the live lookup path without real keys, open `http://localhost:5173/?mock=1`. That mode fakes Firecrawl and the language model.

## Why there is no server

Firecrawl, OpenAI, Groq, and OpenRouter already send CORS headers that let a browser call them. A proxy would only hide keys, and this app never holds a shared key. Each visitor pastes their own keys into Settings.

If a future language-model host blocks browser calls, add a tiny proxy then. v1 does not need one.

## Get free keys

### Firecrawl

1. Sign up at [firecrawl.dev](https://www.firecrawl.dev/). The free plan needs no card and includes monthly credits.
2. Open the [API keys page](https://www.firecrawl.dev/app/api-keys) and copy the key that starts with `fc-`.
3. Paste it into **Settings → Firecrawl API key**.

Search and scrape can also run keyless at a low per-IP limit. This app still asks for your own key so lookups use your quota, not a shared one.

### Language model

The agent needs a model to speak in character. Any OpenAI-compatible `/chat/completions` endpoint works.

Free-friendly options:

- [Groq](https://console.groq.com/): create a key, set base URL to `https://api.groq.com/openai/v1`, and pick a model from their docs (for example `openai/gpt-oss-20b`).
- [OpenRouter](https://openrouter.ai/): create a key, set base URL to `https://openrouter.ai/api/v1`.
- [OpenAI](https://platform.openai.com/): base URL `https://api.openai.com/v1`, model such as `gpt-4o-mini`.

Paste the base URL, key, and model name into Settings.

Without keys, Agent Skins stays in sample mode and answers from bundled notes.

## Add a new preset persona

1. Open `src/personas.ts`.
2. Copy one of the objects in `BUILTIN_PERSONAS`.
3. Give it a new `id`, `name`, `tagline`, `greeting`, `style`, `theme`, and `voice`.
4. Set `scene` to an existing scene (`wanderer`, `detective`, `guide`, or `scientist`), or add a new SVG in `src/avatars.ts` and a matching `scene` value in `src/types.ts`.
5. Reload the page. The new chip appears in the top row.

Custom skins made in the UI do not need a code change. They live in the browser until you export them.

## Voices

Each persona sets a preferred browser voice name, language, rate, and pitch. The helper in `src/tts.ts` is a `TtsEngine`. To add a cloud voice later, implement that interface and swap `createBrowserTts()` in `src/main.ts`.

## License

MIT. See [LICENSE](LICENSE).

Firecrawl remains under its own license. This repository only calls the hosted API.
