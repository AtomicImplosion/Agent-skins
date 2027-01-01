import type { CustomPersonaDraft, Persona, Settings } from "./types";

const SETTINGS_KEY = "agent-skins.settings";
const CUSTOM_KEY = "agent-skins.customPersonas";
const SELECTED_KEY = "agent-skins.selectedPersona";

export const DEFAULT_SETTINGS: Settings = {
  firecrawlKey: "",
  llmBaseUrl: "https://api.openai.com/v1",
  llmKey: "",
  llmModel: "gpt-4o-mini",
  muted: false,
  makeNoMistakes: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...readJson<Partial<Settings>>(SETTINGS_KEY, {}) };
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadSelectedPersonaId(): string {
  return localStorage.getItem(SELECTED_KEY) || "wanderer";
}

export function saveSelectedPersonaId(id: string): void {
  localStorage.setItem(SELECTED_KEY, id);
}

export function loadCustomPersonas(): Persona[] {
  const list = readJson<Persona[]>(CUSTOM_KEY, []);
  return Array.isArray(list) ? list.filter((item) => item && item.id && item.name) : [];
}

export function saveCustomPersonas(personas: Persona[]): void {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(personas));
}

export function draftToPersona(draft: CustomPersonaDraft): Persona {
  const id = `custom-${crypto.randomUUID()}`;
  return {
    id,
    name: draft.name.trim() || "Homemade skin",
    tagline: "A skin you made",
    greeting: `Hello. I am ${draft.name.trim() || "your custom skin"}. Ask me anything.`,
    style: draft.description.trim(),
    theme: {
      paper: "#f4efe6",
      ink: "#1d1a16",
      accent: draft.accent || "#b5442a",
      accent2: "#3d5a4c",
      panel: "#fffaf3",
      panelText: "#1d1a16",
      muted: "#6d6458",
      glow: draft.accent || "#b5442a",
      sky: "#d9cbb3",
    },
    voice: {
      prefer: draft.voiceName ? [draft.voiceName] : [],
      lang: "en-US",
      rate: draft.rate,
      pitch: draft.pitch,
    },
    scene: "custom",
    avatarDataUrl: draft.avatarDataUrl,
    builtin: false,
  };
}

export type PersonaExport = {
  version: 1;
  personas: Persona[];
};

export function exportCustomPersonas(personas: Persona[]): string {
  const payload: PersonaExport = { version: 1, personas };
  return JSON.stringify(payload, null, 2);
}

export function importCustomPersonas(raw: string): Persona[] {
  const parsed = JSON.parse(raw) as PersonaExport | Persona[];
  const list = Array.isArray(parsed) ? parsed : parsed.personas;
  if (!Array.isArray(list)) {
    throw new Error("That file does not look like an Agent Skins persona export.");
  }
  return list
    .filter((item) => item && typeof item.name === "string" && typeof item.style === "string")
    .map((item) => ({
      ...item,
      id: item.id?.startsWith("custom-") ? item.id : `custom-${crypto.randomUUID()}`,
      builtin: false,
      scene: "custom" as const,
    }));
}

export function hasLiveKeys(settings: Settings): boolean {
  return Boolean(settings.llmKey.trim() && settings.llmModel.trim() && settings.llmBaseUrl.trim());
}
