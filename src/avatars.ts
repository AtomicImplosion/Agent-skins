import type { AvatarState, Persona } from "./types";

function wandererScene(): string {
  return `
<svg class="scene-svg wanderer-svg" viewBox="0 0 900 980" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The Wanderer walking a dusk path into an autumn forest">
  <defs>
    <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a2744"/>
      <stop offset="48%" stop-color="#3d3458"/>
      <stop offset="78%" stop-color="#b85a32"/>
      <stop offset="100%" stop-color="#d4893a"/>
    </linearGradient>
    <linearGradient id="w-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3f7d6a"/>
      <stop offset="100%" stop-color="#245246"/>
    </linearGradient>
    <linearGradient id="w-path" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c49258"/>
      <stop offset="100%" stop-color="#8a5a32"/>
    </linearGradient>
    <radialGradient id="w-lantern" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffe9a0"/>
      <stop offset="55%" stop-color="#f0b429" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#f0b429" stop-opacity="0"/>
    </radialGradient>
    <filter id="w-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <rect width="900" height="980" fill="#e2c27a"/>
  <rect x="22" y="22" width="856" height="936" rx="26" fill="url(#w-sky)" stroke="#1a120c" stroke-width="12"/>

  <g class="stars" fill="#f3e2b0">
    <circle cx="130" cy="88" r="2.2"/><circle cx="198" cy="64" r="1.5"/><circle cx="270" cy="108" r="1.8"/>
    <circle cx="620" cy="70" r="2"/><circle cx="710" cy="112" r="1.6"/><circle cx="540" cy="58" r="1.3"/>
    <circle cx="760" cy="80" r="1.4"/><circle cx="160" cy="140" r="1.2"/>
  </g>
  <path class="moon" d="M742 128c-34 10-56 42-50 76 34-8 60-36 64-70-4-3-9-5-14-6z" fill="#f6e7b8" stroke="#1a120c" stroke-width="4"/>

  <path d="M34 455 C170 385, 280 430, 390 392 C520 348, 640 410, 866 360 L866 560 L34 560 Z" fill="url(#w-hill)" stroke="#1a120c" stroke-width="5"/>
  <path d="M34 520 C200 470, 340 540, 500 500 C640 468, 760 530, 866 500 L866 620 L34 620 Z" fill="#2f6b5a" stroke="#1a120c" stroke-width="4"/>

  <g class="castle" fill="#1a2744" stroke="#1a120c" stroke-width="3.5">
    <rect x="528" y="318" width="62" height="54"/>
    <rect x="514" y="300" width="18" height="72"/>
    <rect x="586" y="300" width="18" height="72"/>
    <polygon points="514,300 523,280 532,300"/>
    <polygon points="586,300 595,280 604,300"/>
    <rect x="548" y="336" width="18" height="36" fill="#c47a3a"/>
    <rect x="538" y="312" width="10" height="10" fill="#f0d24a"/>
  </g>

  <g fill="#7a301c" stroke="#1a120c" stroke-width="4">
    <ellipse cx="150" cy="400" rx="78" ry="108"/>
    <ellipse cx="250" cy="430" rx="58" ry="86"/>
    <ellipse cx="760" cy="410" rx="86" ry="116"/>
    <ellipse cx="830" cy="450" rx="50" ry="78"/>
  </g>
  <g fill="#c45a28" stroke="#1a120c" stroke-width="4">
    <ellipse cx="108" cy="455" rx="70" ry="92"/>
    <ellipse cx="800" cy="470" rx="74" ry="96"/>
  </g>
  <g fill="#8a3a22" stroke="#1a120c" stroke-width="3">
    <ellipse cx="190" cy="470" rx="46" ry="60"/>
    <ellipse cx="740" cy="490" rx="48" ry="62"/>
  </g>

  <path d="M168 930 L732 930 L548 560 L392 560 Z" fill="#6e4524" stroke="#1a120c" stroke-width="5"/>
  <path class="path-scroll" d="M210 930 L690 930 L530 572 L410 572 Z" fill="url(#w-path)"/>
  <path d="M300 900 L430 620 M600 900 L500 620" fill="none" stroke="#a87440" stroke-width="4" opacity="0.55"/>

  <g class="grass" stroke="#1a120c" stroke-width="3" fill="none">
    <path d="M70 860 q12 -58 4 -92"/><path d="M96 872 q-8 -70 10 -104"/>
    <path d="M790 868 q10 -62 0 -98"/><path d="M822 880 q-12 -58 8 -96"/>
    <path d="M160 900 q14 -48 2 -82"/><path d="M720 900 q-10 -52 8 -86"/>
    <path d="M120 840 q8 -40 0 -64"/><path d="M760 830 q-6 -44 8 -70"/>
  </g>

  <g class="toadstools">
    <g transform="translate(128 820)">
      <rect x="12" y="22" width="12" height="26" fill="#f3e2b0" stroke="#1a120c" stroke-width="3"/>
      <ellipse cx="18" cy="20" rx="24" ry="14" fill="#c4332a" stroke="#1a120c" stroke-width="3"/>
      <circle cx="10" cy="17" r="3" fill="#f3e2b0"/><circle cx="24" cy="15" r="2.4" fill="#f3e2b0"/>
    </g>
    <g transform="translate(700 838)">
      <rect x="10" y="18" width="10" height="22" fill="#f3e2b0" stroke="#1a120c" stroke-width="3"/>
      <ellipse cx="15" cy="16" rx="20" ry="12" fill="#c4332a" stroke="#1a120c" stroke-width="3"/>
      <circle cx="8" cy="14" r="2.2" fill="#f3e2b0"/>
    </g>
    <g transform="translate(168 868)">
      <rect x="8" y="14" width="8" height="16" fill="#f3e2b0" stroke="#1a120c" stroke-width="2.5"/>
      <ellipse cx="12" cy="12" rx="14" ry="9" fill="#a82824" stroke="#1a120c" stroke-width="2.5"/>
    </g>
  </g>

  <g class="lamp-post" transform="translate(640 500)">
    <rect x="0" y="46" width="12" height="300" fill="#2a241c" stroke="#1a120c" stroke-width="3"/>
    <rect x="-18" y="32" width="48" height="20" fill="#2a241c" stroke="#1a120c" stroke-width="3"/>
    <circle class="lamp-glow" cx="6" cy="24" r="18" fill="#f0d24a" filter="url(#w-glow)"/>
  </g>

  <g class="mist mist-a" fill="#f3e2b0" opacity="0.26">
    <ellipse cx="240" cy="640" rx="180" ry="30"/>
    <ellipse cx="620" cy="700" rx="200" ry="26"/>
  </g>
  <g class="mist mist-b" fill="#f7edd0" opacity="0.18">
    <ellipse cx="450" cy="780" rx="250" ry="28"/>
  </g>

  <g class="fireflies" fill="#f0d24a">
    <circle class="fly f1" cx="190" cy="580" r="3.2"/>
    <circle class="fly f2" cx="320" cy="520" r="2.5"/>
    <circle class="fly f3" cx="700" cy="560" r="3"/>
    <circle class="fly f4" cx="520" cy="490" r="2.3"/>
    <circle class="fly f5" cx="270" cy="740" r="2.7"/>
    <circle class="fly f6" cx="610" cy="760" r="2.4"/>
  </g>

  <g transform="translate(318 368)">
    <g class="figure">
      <ellipse class="shadow" cx="108" cy="508" rx="86" ry="13" fill="#1a120c" opacity="0.28"/>

      <g class="leg-back">
        <path d="M86 318 C70 372, 62 430, 74 486" fill="none" stroke="#3a5f8a" stroke-width="32" stroke-linecap="round"/>
        <path d="M64 430 h24" stroke="#c9b48a" stroke-width="9"/>
        <ellipse cx="76" cy="496" rx="24" ry="11" fill="#d7b08a" stroke="#1a120c" stroke-width="3.5"/>
      </g>
      <g class="leg-front">
        <path d="M128 318 C154 368, 176 424, 168 486" fill="none" stroke="#2f5278" stroke-width="34" stroke-linecap="round"/>
        <rect x="124" y="372" width="24" height="17" rx="2" fill="#d8c49a" stroke="#1a120c" stroke-width="2.5"/>
        <rect x="148" y="418" width="20" height="15" rx="2" fill="#c4a878" stroke="#1a120c" stroke-width="2.5"/>
        <ellipse cx="172" cy="496" rx="26" ry="12" fill="#d7b08a" stroke="#1a120c" stroke-width="3.5"/>
      </g>

      <path d="M68 262 C62 304, 70 328, 84 338 L146 338 C164 324, 172 292, 164 262 Z" fill="#355f86" stroke="#1a120c" stroke-width="4.5"/>
      <path d="M92 278 h28 v15 h-28z" fill="#d8c49a" stroke="#1a120c" stroke-width="2.5"/>

      <path d="M58 164 C50 228, 60 268, 78 284 L154 284 C174 264, 182 214, 172 164 Z" fill="#6b3a28" stroke="#1a120c" stroke-width="4.5"/>
      <path d="M90 176 v96" stroke="#1a120c" stroke-width="2"/>
      <circle cx="110" cy="208" r="3.8" fill="#d8c49a"/>
      <circle cx="110" cy="234" r="3.8" fill="#d8c49a"/>

      <path d="M48 170 C34 228, 44 288, 72 304 L98 228 L78 170 Z" fill="#b5442a" stroke="#1a120c" stroke-width="4.5"/>
      <path d="M176 170 C198 228, 190 290, 160 306 L134 228 L158 170 Z" fill="#a33b26" stroke="#1a120c" stroke-width="4.5"/>
      <path d="M54 176 C80 156, 148 156, 176 176" fill="none" stroke="#1a120c" stroke-width="4"/>

      <g class="arm-lantern">
        <path d="M54 196 C20 230, 16 272, 34 304" fill="none" stroke="#b5442a" stroke-width="24" stroke-linecap="round"/>
        <circle cx="36" cy="310" r="12" fill="#d7b08a" stroke="#1a120c" stroke-width="3.5"/>
        <g transform="translate(6 308)">
          <g class="lantern">
            <circle class="lantern-halo" cx="26" cy="42" r="52" fill="url(#w-lantern)"/>
            <rect x="10" y="16" width="32" height="42" rx="4" fill="#f0d24a" stroke="#1a120c" stroke-width="3.5"/>
            <rect x="17" y="6" width="18" height="12" fill="#2a241c" stroke="#1a120c" stroke-width="2.5"/>
            <path d="M26 6 v-14" stroke="#1a120c" stroke-width="3.5"/>
            <path d="M16 32 h20" stroke="#c47a3a" stroke-width="2"/>
          </g>
        </g>
      </g>

      <g class="hair-back">
        <path d="M54 100 C6 132, 0 230, 34 300 C54 250, 46 160, 70 124 Z" fill="#d9d3c7" stroke="#1a120c" stroke-width="4.5"/>
        <path d="M164 98 C222 134, 230 236, 188 306 C172 252, 182 164, 150 122 Z" fill="#cfc8bb" stroke="#1a120c" stroke-width="4.5"/>
        <path d="M42 168 C26 214, 36 262, 56 286" fill="none" stroke="#b7b0a4" stroke-width="3"/>
        <path d="M184 172 C204 220, 194 268, 172 292" fill="none" stroke="#b7b0a4" stroke-width="3"/>
        <path d="M50 190 C40 230, 48 268, 64 290" fill="none" stroke="#ece7dc" stroke-width="3"/>
      </g>

      <circle cx="114" cy="114" r="54" fill="#d7b08a" stroke="#1a120c" stroke-width="4.5"/>
      <path d="M88 136 q12 -8 20 0" fill="none" stroke="#c49a78" stroke-width="2"/>
      <g class="glasses" filter="url(#w-glow)">
        <circle cx="92" cy="116" r="20" fill="#f0d24a" stroke="#1a120c" stroke-width="3.5"/>
        <circle cx="138" cy="116" r="20" fill="#f0d24a" stroke="#1a120c" stroke-width="3.5"/>
        <path d="M112 116 h6" stroke="#1a120c" stroke-width="3.5"/>
        <circle cx="92" cy="116" r="8" fill="#ffe9a0" opacity="0.75"/>
        <circle cx="138" cy="116" r="8" fill="#ffe9a0" opacity="0.75"/>
      </g>
      <path d="M100 144 q14 9 28 0" fill="none" stroke="#1a120c" stroke-width="2.5"/>

      <g class="beard">
        <path d="M70 140 C64 214, 80 274, 114 294 C150 274, 166 214, 158 140 C142 164, 88 164, 70 140 Z" fill="#e6e0d4" stroke="#1a120c" stroke-width="4.5"/>
        <path d="M86 180 q28 28 56 0" fill="none" stroke="#b7b0a4" stroke-width="2.5"/>
        <path d="M92 216 q22 22 44 0" fill="none" stroke="#cfc8bb" stroke-width="2.5"/>
        <path d="M100 248 q14 16 28 0" fill="none" stroke="#b7b0a4" stroke-width="2"/>
      </g>
      <g class="hair-front">
        <path d="M60 90 C70 34, 162 30, 172 92 C148 66, 86 66, 60 90 Z" fill="#ece7dc" stroke="#1a120c" stroke-width="4.5"/>
        <path d="M78 72 C100 52, 134 52, 156 74" fill="none" stroke="#cfc8bb" stroke-width="3"/>
      </g>

      <g transform="translate(78 -6)">
        <g class="crow">
          <ellipse cx="38" cy="34" rx="34" ry="18" fill="#141414" stroke="#1a120c" stroke-width="3"/>
          <circle cx="66" cy="26" r="13" fill="#141414" stroke="#1a120c" stroke-width="3"/>
          <polygon points="78,26 100,22 78,34" fill="#c47a3a" stroke="#1a120c" stroke-width="2.5"/>
          <circle cx="70" cy="23" r="2.6" fill="#f0d24a"/>
          <path d="M12 40 q-20 14 -8 28" fill="none" stroke="#141414" stroke-width="6"/>
          <path d="M28 48 l-7 16 M42 48 l5 16" stroke="#141414" stroke-width="4"/>
          <path d="M22 30 q16 -12 34 -4" fill="none" stroke="#3a3a3a" stroke-width="2.5"/>
        </g>
      </g>
    </g>
  </g>
</svg>`;
}

function detectiveScene(): string {
  return `
<svg class="scene-svg detective-svg" viewBox="0 0 800 920" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Noir detective under a streetlamp">
  <rect width="800" height="920" fill="#1b1d22"/>
  <rect x="28" y="28" width="744" height="864" rx="18" fill="#1c2230" stroke="#d9a441" stroke-width="6"/>
  <g class="rain" stroke="#8a93a3" stroke-width="2" opacity="0.45">
    <path d="M80 60 l-12 40"/><path d="M140 90 l-12 40"/><path d="M220 50 l-12 40"/>
    <path d="M300 80 l-12 40"/><path d="M500 40 l-12 40"/><path d="M620 70 l-12 40"/>
    <path d="M700 100 l-12 40"/><path d="M400 60 l-12 40"/><path d="M180 200 l-12 40"/>
    <path d="M560 180 l-12 40"/><path d="M260 240 l-12 40"/>
  </g>
  <rect x="40" y="640" width="720" height="240" fill="#0d0f14"/>
  <g transform="translate(470 280)">
    <rect x="0" y="40" width="12" height="360" fill="#2c313a"/>
    <circle class="lamp-glow" cx="6" cy="28" r="22" fill="#f0c36a"/>
  </g>
  <g transform="translate(300 340)">
    <g class="figure detective-figure">
      <ellipse cx="80" cy="360" rx="70" ry="12" fill="#000" opacity="0.4"/>
      <path d="M40 180 L30 340 L70 340 L78 200 Z" fill="#3d4554"/>
      <path d="M100 180 L120 340 L160 340 L130 200 Z" fill="#343c4a"/>
      <path d="M30 120 L20 250 L150 250 L140 120 Z" fill="#6a5340" stroke="#d9a441" stroke-width="3"/>
      <circle cx="86" cy="86" r="38" fill="#e0c4a4"/>
      <path d="M40 70 Q86 20 132 70 L120 78 Q86 48 52 78 Z" fill="#2a241c"/>
      <rect x="48" y="78" width="76" height="10" fill="#2a241c"/>
      <circle cx="72" cy="90" r="3.5" fill="#1a120c"/>
      <circle cx="100" cy="90" r="3.5" fill="#1a120c"/>
    </g>
  </g>
</svg>`;
}

function guideScene(): string {
  return `
<svg class="scene-svg guide-svg" viewBox="0 0 800 920" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Cheerful trail guide on a sunny path">
  <rect width="800" height="920" fill="#fff4d6"/>
  <rect x="28" y="28" width="744" height="864" rx="36" fill="#7ec8e3" stroke="#243018" stroke-width="8"/>
  <circle class="sun" cx="640" cy="140" r="54" fill="#ffd36a" stroke="#243018" stroke-width="5"/>
  <path d="M40 520 C180 460, 300 540, 460 490 C600 450, 700 520, 760 500 L760 860 L40 860 Z" fill="#3aa36a" stroke="#243018" stroke-width="5"/>
  <path d="M280 860 C320 740, 360 700, 400 620" fill="none" stroke="#e2c27a" stroke-width="70" stroke-linecap="round"/>
  <g transform="translate(320 360)">
    <g class="figure guide-figure">
      <ellipse cx="70" cy="340" rx="60" ry="12" fill="#243018" opacity="0.2"/>
      <path d="M40 190 L36 320 L68 320 L70 200 Z" fill="#3a6ea5"/>
      <path d="M86 190 L100 320 L132 320 L112 200 Z" fill="#345f90"/>
      <path d="M34 120 L28 210 L118 210 L112 120 Z" fill="#ef7a3a" stroke="#243018" stroke-width="4"/>
      <circle cx="74" cy="84" r="36" fill="#f0c7a0" stroke="#243018" stroke-width="4"/>
      <path d="M40 70 Q74 30 110 72" fill="#5a3a22" stroke="#243018" stroke-width="4"/>
      <circle cx="62" cy="86" r="3" fill="#243018"/>
      <circle cx="88" cy="86" r="3" fill="#243018"/>
      <path d="M62 100 q12 10 24 0" fill="none" stroke="#243018" stroke-width="3"/>
      <g class="wave-arm">
        <path d="M112 140 C150 120, 160 90, 150 70" fill="none" stroke="#ef7a3a" stroke-width="16" stroke-linecap="round"/>
        <circle cx="150" cy="66" r="10" fill="#f0c7a0" stroke="#243018" stroke-width="3"/>
      </g>
    </g>
  </g>
</svg>`;
}

function scientistScene(): string {
  return `
<svg class="scene-svg scientist-svg" viewBox="0 0 800 920" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dry scientist at a lab bench">
  <rect width="800" height="920" fill="#e7eef4"/>
  <rect x="28" y="28" width="744" height="864" rx="12" fill="#f7fafc" stroke="#2b6cb0" stroke-width="6"/>
  <rect x="80" y="620" width="640" height="28" fill="#cbd5e0" stroke="#1b2833" stroke-width="4"/>
  <g class="flask" transform="translate(560 500)">
    <path d="M30 0 v50 l30 70 H0 L30 50 Z" fill="#90cdf4" stroke="#1b2833" stroke-width="4"/>
    <circle class="bubble b1" cx="28" cy="96" r="5" fill="#fff"/>
    <circle class="bubble b2" cx="40" cy="110" r="3.5" fill="#fff"/>
  </g>
  <g transform="translate(280 300)">
    <g class="figure scientist-figure">
      <ellipse cx="90" cy="400" rx="70" ry="12" fill="#1b2833" opacity="0.15"/>
      <path d="M50 210 L46 370 L86 370 L88 220 Z" fill="#4a5568"/>
      <path d="M104 210 L120 370 L160 370 L130 220 Z" fill="#3d4754"/>
      <path d="M40 120 L30 230 L160 230 L150 120 Z" fill="#edf2f7" stroke="#1b2833" stroke-width="4"/>
      <circle cx="96" cy="84" r="38" fill="#e2c2a4" stroke="#1b2833" stroke-width="4"/>
      <rect x="62" y="74" width="28" height="16" rx="3" fill="none" stroke="#1b2833" stroke-width="3"/>
      <rect x="102" y="74" width="28" height="16" rx="3" fill="none" stroke="#1b2833" stroke-width="3"/>
      <path d="M90 82 h12" stroke="#1b2833" stroke-width="3"/>
      <path d="M70 40 h52 v18 H70z" fill="#2b6cb0"/>
    </g>
  </g>
</svg>`;
}

function customScene(persona: Persona): string {
  const src = persona.avatarDataUrl || "";
  const safe = src.startsWith("data:image/") ? src : "";
  return `
<div class="custom-scene">
  ${
    safe
      ? `<img class="custom-avatar" src="${safe}" alt="${escapeAttr(persona.name)}" />`
      : `<div class="custom-fallback">${escapeHtml(persona.name.slice(0, 1) || "?")}</div>`
  }
</div>`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value: string): string {
  return escapeHtml(value);
}

export function renderScene(persona: Persona, state: AvatarState): string {
  let inner = "";
  switch (persona.scene) {
    case "wanderer":
      inner = wandererScene();
      break;
    case "detective":
      inner = detectiveScene();
      break;
    case "guide":
      inner = guideScene();
      break;
    case "scientist":
      inner = scientistScene();
      break;
    default:
      inner = customScene(persona);
  }
  return `<div class="scene state-${state}" data-scene="${persona.scene}">${inner}</div>`;
}
