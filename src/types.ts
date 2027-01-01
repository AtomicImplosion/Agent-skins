export type AvatarState = "idle" | "thinking" | "speaking";

export type VoiceProfile = {
  /** Preferred browser voice names, first match wins. */
  prefer: string[];
  lang: string;
  rate: number;
  pitch: number;
};

export type ThemeTokens = {
  paper: string;
  ink: string;
  accent: string;
  accent2: string;
  panel: string;
  panelText: string;
  muted: string;
  glow: string;
  sky: string;
};

export type Persona = {
  id: string;
  name: string;
  tagline: string;
  /** Short writing-style instructions sent to the LLM. */
  style: string;
  greeting: string;
  theme: ThemeTokens;
  voice: VoiceProfile;
  /** Built-in SVG scene id, or "custom" when the user uploaded an image. */
  scene: "wanderer" | "detective" | "guide" | "scientist" | "custom";
  avatarDataUrl?: string;
  builtin: boolean;
};

export type ChatRole = "user" | "assistant" | "system";

export type SourceLink = {
  title: string;
  url: string;
};

export type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  sources?: SourceLink[];
  demo?: boolean;
};

export type Settings = {
  firecrawlKey: string;
  llmBaseUrl: string;
  llmKey: string;
  llmModel: string;
  muted: boolean;
  makeNoMistakes: boolean;
};

export type CustomPersonaDraft = {
  name: string;
  description: string;
  voiceName: string;
  rate: number;
  pitch: number;
  avatarDataUrl: string;
  accent: string;
};
