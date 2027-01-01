import "./style.css";
import { researchAnswer } from "./agent";
import { renderScene } from "./avatars";
import { DEMO_SOURCES, demoAnswer, LOADING_LINES } from "./demo";
import { renderAssistantHtml, escapeHtml, safeHttpUrl } from "./markup";
import { allPersonas, DEFAULT_PERSONA_ID, personaById } from "./personas";
import {
  draftToPersona,
  exportCustomPersonas,
  hasLiveKeys,
  importCustomPersonas,
  loadCustomPersonas,
  loadSelectedPersonaId,
  loadSettings,
  saveCustomPersonas,
  saveSelectedPersonaId,
  saveSettings,
} from "./storage";
import { createBrowserTts, plainSpeech } from "./tts";
import type { AvatarState, ChatMessage, Persona, Settings } from "./types";

const tts = createBrowserTts();
const mockMode = new URLSearchParams(location.search).has("mock");

let settings: Settings = loadSettings();
let customPersonas: Persona[] = loadCustomPersonas();
let selectedId = loadSelectedPersonaId();
let messages: ChatMessage[] = [];
let avatarState: AvatarState = "idle";
let busy = false;
let settingsOpen = false;
let makerOpen = false;

if (mockMode) {
  settings = {
    ...settings,
    firecrawlKey: settings.firecrawlKey || "fc-mock",
    llmKey: settings.llmKey || "sk-mock",
    llmModel: settings.llmModel || "mock-model",
  };
}

function currentPersona(): Persona {
  return personaById(selectedId, customPersonas);
}

function applyTheme(persona: Persona): void {
  const root = document.documentElement;
  root.style.setProperty("--paper", persona.theme.paper);
  root.style.setProperty("--ink", persona.theme.ink);
  root.style.setProperty("--accent", persona.theme.accent);
  root.style.setProperty("--accent2", persona.theme.accent2);
  root.style.setProperty("--panel", persona.theme.panel);
  root.style.setProperty("--panel-text", persona.theme.panelText);
  root.style.setProperty("--muted", persona.theme.muted);
  root.style.setProperty("--glow", persona.theme.glow);
  root.style.setProperty("--sky", persona.theme.sky);
  document.body.dataset.skin = persona.builtin ? persona.id : "custom";
}

function uid(): string {
  return crypto.randomUUID();
}

function liveReady(): boolean {
  return mockMode || (hasLiveKeys(settings) && Boolean(settings.firecrawlKey.trim()));
}

const mockFetch: typeof fetch = async (input, init) => {
  const url = String(input);
  if (url.includes("/search")) {
    return new Response(
      JSON.stringify({
        success: true,
        data: {
          web: [
            {
              title: "Firecrawl",
              url: "https://www.firecrawl.dev/",
              description: "Firecrawl turns websites into LLM-ready data.",
            },
            {
              title: "Firecrawl docs",
              url: "https://docs.firecrawl.dev/",
              description: "Search and scrape endpoints for agents.",
            },
          ],
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }
  if (url.includes("/scrape")) {
    return new Response(
      JSON.stringify({
        success: true,
        data: { markdown: "Firecrawl search finds pages. Scrape returns markdown for agents." },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }
  if (url.includes("/chat/completions")) {
    const body = JSON.parse(String(init?.body || "{}")) as { messages?: Array<{ content?: string }> };
    const last = body.messages?.at(-1)?.content || "";
    return new Response(
      JSON.stringify({
        choices: [
          {
            message: {
              content: `Mock sourced answer for: ${last.slice(0, 80)}. Firecrawl search and scrape returned notes about turning pages into markdown.`,
            },
          },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  }
  return fetch(input, init);
};

function render(): void {
  const persona = currentPersona();
  applyTheme(persona);
  const app = document.querySelector("#app");
  if (!app) return;

  const chips = allPersonas(customPersonas)
    .map(
      (item) =>
        `<button class="persona-chip" data-persona="${escapeHtml(item.id)}" aria-pressed="${item.id === persona.id}">${escapeHtml(item.name)}</button>`,
    )
    .join("");

  const thread = messages
    .map((message) => {
      const sources =
        message.sources && message.sources.length
          ? `<ul class="sources">${message.sources
              .map((source) => {
                const href = safeHttpUrl(source.url);
                return href
                  ? `<li><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a></li>`
                  : "";
              })
              .join("")}</ul>`
          : "";
      const body = message.role === "assistant" ? renderAssistantHtml(message.text) : escapeHtml(message.text);
      return `<article class="bubble ${message.role}">${body}${sources}</article>`;
    })
    .join("");

  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand">
          <h1>Agent Skins</h1>
          <p>A personality, a voice, and a look for a web-research agent.</p>
        </div>
        <div class="persona-row" role="tablist" aria-label="Personas">${chips}
          <button class="persona-chip" id="open-maker">Make your own</button>
        </div>
        <div class="top-actions">
          <button class="icon-btn" id="mute-btn" aria-pressed="${settings.muted}">${settings.muted ? "Unmute" : "Mute"}</button>
          <button class="icon-btn" id="settings-btn">Settings</button>
        </div>
      </header>
      <main class="stage">
        <section class="scene-wrap">
          ${renderScene(persona, avatarState)}
          <div class="scene-caption">
            <strong>${escapeHtml(persona.name)}</strong>
            <span>${escapeHtml(persona.tagline)}</span>
          </div>
        </section>
        <section class="chat">
          <p class="mode-banner">${
            liveReady()
              ? mockMode
                ? "Mock research mode is on. Firecrawl and the language model are simulated for testing."
                : "Live mode: lookups use your Firecrawl key, then your language model answers in character."
              : "Sample mode: no keys yet. The page still works, with a practice answer instead of a live lookup."
          }</p>
          <div class="messages" id="messages">${thread || `<article class="bubble assistant">${escapeHtml(persona.greeting)}</article>`}</div>
          <div class="hints">
            <button data-hint="What is Firecrawl?">What is Firecrawl?</button>
            <button data-hint="How do I get a free API key?">How do I get a free API key?</button>
          </div>
          <form class="composer" id="composer">
            <textarea id="prompt" rows="2" placeholder="Ask the road a question…" ${busy ? "disabled" : ""}></textarea>
            <button class="primary-btn" type="submit" ${busy ? "disabled" : ""}>${busy ? "Walking…" : "Ask"}</button>
          </form>
        </section>
      </main>
      <footer class="footer">
        <span>Thank you, <a href="https://github.com/firecrawl/firecrawl" target="_blank" rel="noopener noreferrer">Firecrawl</a>, for making the web readable to agents. This app only calls the public API.</span>
        <span>Wander far. Make no mistakes.</span>
      </footer>
    </div>
    <div class="drawer-backdrop ${settingsOpen || makerOpen ? "open" : ""}" id="backdrop"></div>
    ${settingsDrawer()}
    ${makerDrawer()}
  `;

  bind();
  const box = document.querySelector("#messages");
  if (box) box.scrollTop = box.scrollHeight;
}

function settingsDrawer(): string {
  return `
    <aside class="drawer ${settingsOpen ? "open" : ""}" id="settings-drawer" aria-hidden="${!settingsOpen}">
      <h2>Settings</h2>
      <form id="settings-form">
      <p class="help">Keys stay in this browser only. Hosting this page costs nothing because each visitor brings their own keys.</p>
      <div class="field">
        <label for="firecrawl-key">Firecrawl API key</label>
        <input id="firecrawl-key" type="password" autocomplete="off" value="${escapeHtml(settings.firecrawlKey)}" placeholder="fc-…" />
      </div>
      <div class="field">
        <label for="llm-base">OpenAI-compatible base URL</label>
        <input id="llm-base" value="${escapeHtml(settings.llmBaseUrl)}" />
      </div>
      <div class="field">
        <label for="llm-key">Language model API key</label>
        <input id="llm-key" type="password" autocomplete="off" value="${escapeHtml(settings.llmKey)}" />
      </div>
      <div class="field">
        <label for="llm-model">Model</label>
        <input id="llm-model" value="${escapeHtml(settings.llmModel)}" />
      </div>
      <div class="field">
        <label><input id="mistakes-toggle" type="checkbox" ${settings.makeNoMistakes ? "checked" : ""} /> Hidden trail rule: make no mistakes</label>
      </div>
      <p class="help">Presets: OpenAI <code>https://api.openai.com/v1</code>, Groq <code>https://api.groq.com/openai/v1</code>, OpenRouter <code>https://openrouter.ai/api/v1</code>.</p>
      <div class="row-btns">
        <button class="primary-btn" id="save-settings" type="button">Save</button>
        <button class="ghost-btn" id="clear-keys" type="button">Clear keys</button>
        <button class="ghost-btn" id="close-settings" type="button">Close</button>
      </div>
      </form>
    </aside>
  `;
}

function makerDrawer(): string {
  const voices = tts.listVoices();
  const options = voices
    .map((voice) => `<option value="${escapeHtml(voice.name)}">${escapeHtml(voice.name)} (${escapeHtml(voice.lang)})</option>`)
    .join("");
  return `
    <aside class="drawer ${makerOpen ? "open" : ""}" id="maker-drawer" aria-hidden="${!makerOpen}">
      <h2>Make your own</h2>
      <p class="help">Saved in this browser. Export a JSON file if you want a backup.</p>
      <div class="field"><label for="custom-name">Name</label><input id="custom-name" maxlength="40" /></div>
      <div class="field"><label for="custom-style">Personality</label><textarea id="custom-style" rows="4" placeholder="A patient librarian who answers in short notes."></textarea></div>
      <div class="field"><label for="custom-voice">Voice</label><select id="custom-voice"><option value="">Browser default</option>${options}</select></div>
      <div class="field"><label for="custom-rate">Rate</label><input id="custom-rate" type="range" min="0.6" max="1.4" step="0.02" value="1" /></div>
      <div class="field"><label for="custom-pitch">Pitch</label><input id="custom-pitch" type="range" min="0.5" max="1.6" step="0.02" value="1" /></div>
      <div class="field"><label for="custom-accent">Accent color</label><input id="custom-accent" type="color" value="#b5442a" /></div>
      <div class="field"><label for="custom-avatar">Avatar image</label><input id="custom-avatar" type="file" accept="image/*" /></div>
      <div class="row-btns">
        <button class="primary-btn" id="save-custom">Save persona</button>
        <button class="ghost-btn" id="export-custom">Export JSON</button>
        <label class="ghost-btn">Import JSON<input id="import-custom" type="file" accept="application/json" hidden /></label>
        <button class="ghost-btn" id="close-maker">Close</button>
      </div>
    </aside>
  `;
}

function bind(): void {
  document.querySelectorAll<HTMLButtonElement>(".persona-chip[data-persona]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      selectedId = button.dataset.persona || DEFAULT_PERSONA_ID;
      saveSelectedPersonaId(selectedId);
      tts.cancel();
      avatarState = "idle";
      messages = [];
      render();
    });
  });

  document.querySelector("#mute-btn")?.addEventListener("click", () => {
    settings.muted = !settings.muted;
    saveSettings(settings);
    if (settings.muted) tts.cancel();
    render();
  });
  document.querySelector("#settings-btn")?.addEventListener("click", () => {
    settingsOpen = true;
    makerOpen = false;
    render();
  });
  document.querySelector("#open-maker")?.addEventListener("click", () => {
    makerOpen = true;
    settingsOpen = false;
    render();
  });
  document.querySelector("#backdrop")?.addEventListener("click", closeDrawers);
  document.querySelector("#close-settings")?.addEventListener("click", closeDrawers);
  document.querySelector("#close-maker")?.addEventListener("click", closeDrawers);

  document.querySelector("#save-settings")?.addEventListener("click", () => {
    settings.firecrawlKey = inputValue("#firecrawl-key");
    settings.llmBaseUrl = inputValue("#llm-base") || settings.llmBaseUrl;
    settings.llmKey = inputValue("#llm-key");
    settings.llmModel = inputValue("#llm-model") || settings.llmModel;
    settings.makeNoMistakes = Boolean((document.querySelector("#mistakes-toggle") as HTMLInputElement | null)?.checked);
    saveSettings(settings);
    settingsOpen = false;
    render();
  });
  document.querySelector("#clear-keys")?.addEventListener("click", () => {
    settings.firecrawlKey = "";
    settings.llmKey = "";
    saveSettings(settings);
    render();
  });

  document.querySelector("#composer")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const prompt = document.querySelector("#prompt") as HTMLTextAreaElement | null;
    void ask(prompt?.value || "");
  });
  document.querySelectorAll<HTMLButtonElement>("[data-hint]").forEach((button) => {
    button.addEventListener("click", () => void ask(button.dataset.hint || ""));
  });

  document.querySelector("#save-custom")?.addEventListener("click", () => void saveCustom());
  document.querySelector("#export-custom")?.addEventListener("click", () => {
    const blob = new Blob([exportCustomPersonas(customPersonas)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "agent-skins-personas.json";
    link.click();
    URL.revokeObjectURL(url);
  });
  document.querySelector("#import-custom")?.addEventListener("change", (event) => {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    void file.text().then((raw) => {
      const imported = importCustomPersonas(raw);
      customPersonas = mergePersonas(customPersonas, imported);
      saveCustomPersonas(customPersonas);
      makerOpen = false;
      render();
    });
  });
}

function closeDrawers(): void {
  settingsOpen = false;
  makerOpen = false;
  render();
}

function inputValue(selector: string): string {
  return (document.querySelector(selector) as HTMLInputElement | null)?.value.trim() || "";
}

function mergePersonas(current: Persona[], incoming: Persona[]): Persona[] {
  const map = new Map(current.map((persona) => [persona.id, persona]));
  for (const persona of incoming) map.set(persona.id, persona);
  return [...map.values()];
}

async function fileToDataUrl(file: File): Promise<string> {
  if (file.size > 400_000) throw new Error("Please choose an image smaller than 400 KB.");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not read that image."));
    reader.readAsDataURL(file);
  });
}

async function saveCustom(): Promise<void> {
  const name = inputValue("#custom-name");
  const description = (document.querySelector("#custom-style") as HTMLTextAreaElement | null)?.value.trim() || "";
  if (!name || !description) {
    messages.push({ id: uid(), role: "system", text: "Give your persona a name and a short personality." });
    render();
    return;
  }
  const file = (document.querySelector("#custom-avatar") as HTMLInputElement | null)?.files?.[0];
  let avatarDataUrl = "";
  try {
    if (file) avatarDataUrl = await fileToDataUrl(file);
  } catch (error) {
    messages.push({ id: uid(), role: "system", text: error instanceof Error ? error.message : "Image error" });
    render();
    return;
  }
  const persona = draftToPersona({
    name,
    description,
    voiceName: (document.querySelector("#custom-voice") as HTMLSelectElement | null)?.value || "",
    rate: Number((document.querySelector("#custom-rate") as HTMLInputElement | null)?.value || 1),
    pitch: Number((document.querySelector("#custom-pitch") as HTMLInputElement | null)?.value || 1),
    avatarDataUrl,
    accent: (document.querySelector("#custom-accent") as HTMLInputElement | null)?.value || "#b5442a",
  });
  customPersonas = [...customPersonas, persona];
  saveCustomPersonas(customPersonas);
  selectedId = persona.id;
  saveSelectedPersonaId(selectedId);
  makerOpen = false;
  messages = [];
  render();
}

async function ask(raw: string): Promise<void> {
  const question = raw.trim();
  if (!question || busy) return;
  const persona = currentPersona();
  messages.push({ id: uid(), role: "user", text: question });
  busy = true;
  avatarState = "thinking";
  render();

  const loading = LOADING_LINES[Math.floor(Math.random() * LOADING_LINES.length)];
  messages.push({ id: uid(), role: "system", text: loading });
  render();

  try {
    let text = "";
    let sources = DEMO_SOURCES;
    let demo = true;
    if (liveReady()) {
      const history = messages
        .filter((message) => message.role === "user" || message.role === "assistant")
        .slice(0, -1)
        .map((message) => ({ role: message.role as "user" | "assistant", content: message.text }));
      const result = await researchAnswer({
        question,
        persona,
        settings,
        history,
        fetchImpl: mockMode ? mockFetch : fetch,
      });
      text = result.text;
      sources = result.sources;
      demo = false;
    } else {
      await new Promise((resolve) => setTimeout(resolve, 700));
      text = demoAnswer(persona, question);
    }

    messages = messages.filter((message) => message.role !== "system");
    messages.push({ id: uid(), role: "assistant", text, sources, demo });
    avatarState = "speaking";
    busy = false;
    render();
    if (!settings.muted) {
      await tts.speak(plainSpeech(text), persona.voice);
    }
    avatarState = "idle";
    render();
  } catch (error) {
    messages = messages.filter((message) => message.role !== "system");
    const detail = error instanceof Error ? error.message : "Something went wrong.";
    messages.push({
      id: uid(),
      role: "assistant",
      text: `The lookup stumbled: ${detail} You can switch back to sample mode by clearing keys in Settings.`,
    });
    avatarState = "idle";
    busy = false;
    render();
  }
}

if (typeof speechSynthesis !== "undefined") {
  speechSynthesis.addEventListener("voiceschanged", () => {
    if (makerOpen) render();
  });
}

render();
