import type { VoiceProfile } from "./types";

/** Swap this later for a cloud TTS provider without changing the UI. */
export interface TtsEngine {
  speak(text: string, profile: VoiceProfile): Promise<void>;
  cancel(): void;
  listVoices(): SpeechSynthesisVoice[];
}

function pickVoice(voices: SpeechSynthesisVoice[], profile: VoiceProfile): SpeechSynthesisVoice | undefined {
  for (const name of profile.prefer) {
    const exact = voices.find((voice) => voice.name === name);
    if (exact) return exact;
    const partial = voices.find((voice) => voice.name.toLowerCase().includes(name.toLowerCase()));
    if (partial) return partial;
  }
  return (
    voices.find((voice) => voice.lang.toLowerCase().startsWith(profile.lang.toLowerCase().slice(0, 2))) ??
    voices[0]
  );
}

export function createBrowserTts(): TtsEngine {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;

  return {
    listVoices() {
      return synth?.getVoices() ?? [];
    },
    cancel() {
      synth?.cancel();
    },
    speak(text, profile) {
      if (!synth || !text.trim()) return Promise.resolve();
      synth.cancel();
      return new Promise((resolve) => {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = synth.getVoices();
        const voice = pickVoice(voices, profile);
        if (voice) utterance.voice = voice;
        utterance.lang = profile.lang;
        utterance.rate = profile.rate;
        utterance.pitch = profile.pitch;
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        synth.speak(utterance);
      });
    },
  };
}

export function plainSpeech(text: string): string {
  return text
    .replace(/\[(.*?)\]\((.*?)\)/g, "$1")
    .replace(/[*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
