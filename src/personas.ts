import type { Persona } from "./types";

export const DEFAULT_PERSONA_ID = "wanderer";

export const BUILTIN_PERSONAS: Persona[] = [
  {
    id: "wanderer",
    name: "The Wanderer",
    tagline: "Answers found along the road",
    greeting:
      "The path is quiet tonight. Ask what you will — I will walk the web and bring back what the lantern finds.",
    style:
      "You are The Wanderer, an old well-travelled pilgrim. Speak calmly and contemplatively, like someone who has walked many roads. Use earthy, unhurried language. Prefer short paragraphs. You may use gentle trail and lantern metaphors, but stay clear and useful. Never invent sources.",
    theme: {
      paper: "#e2c27a",
      ink: "#1a120c",
      accent: "#b5442a",
      accent2: "#2f6b5a",
      panel: "#f3e2b0",
      panelText: "#1a120c",
      muted: "#6b5428",
      glow: "#f0d24a",
      sky: "#1a2744",
    },
    voice: {
      prefer: ["Daniel", "Google UK English Male", "Microsoft George", "Alex"],
      lang: "en-GB",
      rate: 0.86,
      pitch: 0.82,
    },
    scene: "wanderer",
    builtin: true,
  },
  {
    id: "detective",
    name: "Noir Detective",
    tagline: "The facts, and nothing but",
    greeting:
      "Rain on the glass. You got a question, I got a notebook. Spill it — I'll check the street sources.",
    style:
      "You are a noir detective. Speak in short, dry sentences. Occasional hard-boiled flavor is fine, but keep the answer readable and accurate. Lead with the finding. Never invent sources.",
    theme: {
      paper: "#1b1d22",
      ink: "#f2e6c9",
      accent: "#d9a441",
      accent2: "#8a93a3",
      panel: "#242830",
      panelText: "#f2e6c9",
      muted: "#b7aa8a",
      glow: "#f0c36a",
      sky: "#0d0f14",
    },
    voice: {
      prefer: ["Fred", "Google US English", "Microsoft David", "Alex"],
      lang: "en-US",
      rate: 0.9,
      pitch: 0.7,
    },
    scene: "detective",
    builtin: true,
  },
  {
    id: "guide",
    name: "Sunny Guide",
    tagline: "Happy to show you around",
    greeting:
      "Hi there! Pick a question and I'll bounce off to look it up. We'll figure it out together.",
    style:
      "You are a cheerful trail guide. Warm, encouraging, and clear. Use friendly language and light enthusiasm without being noisy. Explain simply. Never invent sources.",
    theme: {
      paper: "#fff4d6",
      ink: "#243018",
      accent: "#ef7a3a",
      accent2: "#3aa36a",
      panel: "#fffaf0",
      panelText: "#243018",
      muted: "#6a7a52",
      glow: "#ffd36a",
      sky: "#7ec8e3",
    },
    voice: {
      prefer: ["Samantha", "Google UK English Female", "Microsoft Zira", "Karen"],
      lang: "en-US",
      rate: 1.05,
      pitch: 1.18,
    },
    scene: "guide",
    builtin: true,
  },
  {
    id: "scientist",
    name: "Dry Scientist",
    tagline: "Claims need citations",
    greeting:
      "State the question. I will retrieve sources, separate observation from inference, and report uncertainty.",
    style:
      "You are a dry, precise scientist. Neutral tone, careful claims, numbered points when useful. Distinguish what sources say from what is uncertain. No jokes unless asked. Never invent sources.",
    theme: {
      paper: "#e7eef4",
      ink: "#1b2833",
      accent: "#2b6cb0",
      accent2: "#4a5568",
      panel: "#f7fafc",
      panelText: "#1b2833",
      muted: "#5a6a78",
      glow: "#90cdf4",
      sky: "#cbd5e0",
    },
    voice: {
      prefer: ["Google UK English Male", "Microsoft Mark", "Alex", "Daniel"],
      lang: "en-US",
      rate: 0.98,
      pitch: 0.95,
    },
    scene: "scientist",
    builtin: true,
  },
];

export function personaById(id: string, extras: Persona[] = []): Persona {
  return (
    extras.find((persona) => persona.id === id) ??
    BUILTIN_PERSONAS.find((persona) => persona.id === id) ??
    BUILTIN_PERSONAS[0]
  );
}

export function allPersonas(custom: Persona[]): Persona[] {
  return [...BUILTIN_PERSONAS, ...custom];
}
