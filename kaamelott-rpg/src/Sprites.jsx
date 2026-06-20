const PLAYER_SPRITES = {
  chevalier: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="90" width="12" height="40" rx="4" fill="#4a5a7a"/>
    <rect x="52" y="90" width="12" height="40" rx="4" fill="#4a5a7a"/>
    <rect x="28" y="38" width="44" height="55" rx="6" fill="#5a6a9a"/>
    <rect x="14" y="42" width="16" height="42" rx="5" fill="#5a6a9a"/>
    <rect x="70" y="42" width="16" height="42" rx="5" fill="#5a6a9a"/>
    <rect x="36" y="18" width="28" height="26" rx="14" fill="#d4a87a"/>
    <rect x="32" y="12" width="36" height="14" rx="5" fill="#7a8aaa" opacity="0.9"/>
    <rect x="34" y="15" width="32" height="8" fill="#5a6a8a"/>
    <rect x="82" y="28" width="5" height="68" rx="2" fill="#c0c0c0"/>
    <rect x="76" y="30" width="17" height="5" rx="2" fill="#c0c0c0"/>
    <rect x="14" y="60" width="18" height="22" rx="4" fill="#4a5a8a" opacity="0.8"/>
  </svg>`,
  mage: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="95" width="11" height="38" rx="4" fill="#3a1a5a"/>
    <rect x="53" y="95" width="11" height="38" rx="4" fill="#3a1a5a"/>
    <rect x="26" y="36" width="48" height="62" rx="8" fill="#5a2a8a"/>
    <rect x="12" y="40" width="16" height="46" rx="6" fill="#5a2a8a"/>
    <rect x="72" y="40" width="16" height="46" rx="6" fill="#5a2a8a"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <polygon points="50,0 34,20 66,20" fill="#3a1a5a"/>
    <rect x="83" y="18" width="5" height="58" rx="2" fill="#8B6914"/>
    <circle cx="85" cy="14" r="10" fill="#D4A843" opacity="0.85"/>
    <circle cx="85" cy="14" r="6" fill="#FFD700" opacity="0.6"/>
  </svg>`,
  barde: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="92" width="12" height="40" rx="4" fill="#6B3410"/>
    <rect x="52" y="92" width="12" height="40" rx="4" fill="#6B3410"/>
    <rect x="26" y="36" width="48" height="58" rx="7" fill="#8B4513"/>
    <rect x="12" y="40" width="16" height="44" rx="5" fill="#8B4513"/>
    <rect x="72" y="40" width="16" height="44" rx="5" fill="#8B4513"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <rect x="32" y="10" width="36" height="12" rx="6" fill="#6B3410"/>
    <ellipse cx="18" cy="58" rx="10" ry="16" fill="#D4A843" opacity="0.8"/>
    <line x1="18" y1="42" x2="18" y2="74" stroke="#8B6914" strokeWidth="2.5"/>
    <line x1="11" y1="50" x2="25" y2="50" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="11" y1="58" x2="25" y2="58" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="11" y1="66" x2="25" y2="66" stroke="#8B6914" strokeWidth="1.5"/>
  </svg>`,
  cuisinier: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="94" width="12" height="38" rx="4" fill="#c0c0b0"/>
    <rect x="52" y="94" width="12" height="38" rx="4" fill="#c0c0b0"/>
    <rect x="26" y="36" width="48" height="60" rx="6" fill="#f0f0e0"/>
    <rect x="12" y="40" width="16" height="44" rx="5" fill="#f0f0e0"/>
    <rect x="72" y="40" width="16" height="44" rx="5" fill="#f0f0e0"/>
    <rect x="36" y="16" width="28" height="26" rx="14" fill="#d4a87a"/>
    <ellipse cx="50" cy="8" rx="18" ry="12" fill="#ffffff"/>
    <rect x="72" y="48" width="20" height="10" rx="5" fill="#d4a87a"/>
    <circle cx="82" cy="53" r="8" fill="#3a2010" opacity="0.6"/>
    <text x="79" y="57" fontSize="8" fill="#c8a87a">♨</text>
  </svg>`,
};

const ENEMY_SPRITES = {
  bandit: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="28" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="36" y="92" width="12" height="40" rx="4" fill="#2a2a1a"/>
    <rect x="52" y="92" width="12" height="40" rx="4" fill="#2a2a1a"/>
    <rect x="24" y="36" width="52" height="58" rx="6" fill="#3a3a2a"/>
    <rect x="10" y="40" width="16" height="44" rx="5" fill="#3a3a2a"/>
    <rect x="74" y="40" width="16" height="44" rx="5" fill="#3a3a2a"/>
    <rect x="34" y="14" width="32" height="28" rx="14" fill="#b8906a"/>
    <rect x="30" y="10" width="40" height="14" fill="#1a1a1a" rx="4" opacity="0.9"/>
    <rect x="32" y="20" width="36" height="8" fill="#2a2a2a" opacity="0.7"/>
    <rect x="8" y="28" width="6" height="72" rx="3" fill="#888"/>
    <rect x="2" y="30" width="18" height="6" rx="3" fill="#888"/>
    <rect x="2" y="52" width="8" height="6" rx="3" fill="#666"/>
  </svg>`,
  chevalier_noir: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="30" ry="6" fill="rgba(0,0,0,0.4)"/>
    <rect x="34" y="90" width="14" height="44" rx="4" fill="#111"/>
    <rect x="52" y="90" width="14" height="44" rx="4" fill="#111"/>
    <rect x="22" y="32" width="56" height="62" rx="5" fill="#1a1a1a"/>
    <rect x="8" y="36" width="16" height="48" rx="5" fill="#1a1a1a"/>
    <rect x="76" y="36" width="16" height="48" rx="5" fill="#1a1a1a"/>
    <rect x="28" y="10" width="44" height="28" rx="5" fill="#111"/>
    <rect x="32" y="14" width="36" height="18" fill="#0a0a0a"/>
    <rect x="38" y="16" width="24" height="10" fill="#C0392B" opacity="0.5"/>
    <rect x="22" y="32" width="56" height="6" fill="#C0392B" opacity="0.4"/>
    <rect x="6" y="20" width="6" height="76" rx="3" fill="#2a2a2a"/>
    <rect x="0" y="22" width="20" height="7" rx="3" fill="#2a2a2a"/>
    <rect x="8" y="56" width="20" height="6" rx="3" fill="#1a1a1a"/>
  </svg>`,
  gobelin: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="24" ry="5" fill="rgba(0,0,0,0.3)"/>
    <rect x="38" y="86" width="10" height="36" rx="4" fill="#2a5a10"/>
    <rect x="52" y="86" width="10" height="36" rx="4" fill="#2a5a10"/>
    <rect x="28" y="40" width="44" height="48" rx="8" fill="#3a6a1a"/>
    <rect x="16" y="44" width="14" height="36" rx="5" fill="#3a6a1a"/>
    <rect x="70" y="44" width="14" height="36" rx="5" fill="#3a6a1a"/>
    <ellipse cx="50" cy="26" rx="26" ry="22" fill="#4a7a2a"/>
    <ellipse cx="28" cy="16" rx="8" ry="12" fill="#5a8a3a"/>
    <ellipse cx="72" cy="16" rx="8" ry="12" fill="#5a8a3a"/>
    <circle cx="40" cy="26" r="5" fill="#ffff00"/>
    <circle cx="60" cy="26" r="5" fill="#ffff00"/>
    <circle cx="40" cy="26" r="2" fill="#000"/>
    <circle cx="60" cy="26" r="2" fill="#000"/>
    <path d="M38 36 Q50 42 62 36" stroke="#1a0a0a" strokeWidth="2" fill="none"/>
    <rect x="16" y="52" width="22" height="8" rx="4" fill="#fff" opacity="0.9"/>
    <text x="18" y="59" fontSize="6" fill="#C0392B" fontWeight="bold">CGT</text>
  </svg>`,
  gardien_ultime: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="136" rx="32" ry="6" fill="rgba(212,168,67,0.25)"/>
    <circle cx="50" cy="70" r="48" fill="#D4A843" opacity="0.06"/>
    <circle cx="50" cy="70" r="38" fill="#FFD700" opacity="0.05"/>
    <path d="M28 60 Q24 130 32 132 L68 132 Q76 130 72 60 Z" fill="#5a4a3a"/>
    <path d="M28 60 Q50 52 72 60 L70 90 Q50 84 30 90 Z" fill="#6a5848"/>
    <rect x="46" y="60" width="8" height="68" fill="#4a3a2a"/>
    <circle cx="50" cy="74" r="2.5" fill="#8a6a4a"/>
    <circle cx="50" cy="88" r="2.5" fill="#8a6a4a"/>
    <circle cx="50" cy="102" r="2.5" fill="#8a6a4a"/>
    <rect x="20" y="64" width="14" height="46" rx="6" fill="#6a5848"/>
    <rect x="66" y="64" width="14" height="46" rx="6" fill="#6a5848"/>
    <circle cx="50" cy="38" r="20" fill="#e8d4b8"/>
    <path d="M30 38 Q50 20 70 38 Q70 30 50 26 Q30 30 30 38 Z" fill="#e0e0e0"/>
    <path d="M32 50 Q50 78 68 50 L66 64 Q50 72 34 64 Z" fill="#f0f0f0"/>
    <path d="M36 48 Q50 68 64 48" fill="#f8f8f8"/>
    <ellipse cx="42" cy="38" rx="6" ry="5" fill="#fff" opacity="0.9"/>
    <ellipse cx="58" cy="38" rx="6" ry="5" fill="#fff" opacity="0.9"/>
    <circle cx="42" cy="38" r="2.5" fill="#3a5a7a"/>
    <circle cx="58" cy="38" r="2.5" fill="#3a5a7a"/>
    <circle cx="42" cy="38" r="6" fill="none" stroke="#aaa" stroke-width="1.2"/>
    <circle cx="58" cy="38" r="6" fill="none" stroke="#aaa" stroke-width="1.2"/>
    <line x1="48" y1="38" x2="52" y2="38" stroke="#aaa" stroke-width="1.2"/>
    <path d="M34 30 Q40 26 46 29" stroke="#ccc" stroke-width="2" fill="none"/>
    <path d="M54 29 Q60 26 66 30" stroke="#ccc" stroke-width="2" fill="none"/>
    <rect x="78" y="30" width="5" height="85" rx="2" fill="#8B6914"/>
    <circle cx="80.5" cy="26" r="11" fill="#D4A843" opacity="0.5"/>
    <circle cx="80.5" cy="26" r="7" fill="#FFD700" opacity="0.7"/>
    <circle cx="80.5" cy="26" r="3" fill="#FFF080"/>
    <circle cx="50" cy="120" r="7" fill="#D4A843" opacity="0.4"/>
    <circle cx="50" cy="120" r="3.5" fill="#FFD700" opacity="0.6"/>
  </svg>`,
  creature_eau: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="136" rx="32" ry="6" fill="rgba(26,74,106,0.4)"/>
    <path d="M50 30 Q78 40 74 90 Q70 120 50 128 Q30 120 26 90 Q22 40 50 30 Z" fill="#1a3a4a" opacity="0.85"/>
    <path d="M50 36 Q70 44 68 84 Q64 108 50 116 Q36 108 32 84 Q30 44 50 36 Z" fill="#2a5a6a" opacity="0.7"/>
    <circle cx="42" cy="60" r="6" fill="#aef" opacity="0.8"/>
    <circle cx="58" cy="60" r="6" fill="#aef" opacity="0.8"/>
    <circle cx="42" cy="60" r="2.5" fill="#0a2a3a"/><circle cx="58" cy="60" r="2.5" fill="#0a2a3a"/>
    <path d="M40 78 Q50 72 60 78 Q54 86 50 84 Q46 86 40 78 Z" fill="#0a2a3a"/>
    <circle cx="30" cy="50" r="3" fill="#aef" opacity="0.5"/>
    <circle cx="72" cy="56" r="3.5" fill="#aef" opacity="0.4"/>
    <circle cx="35" cy="100" r="2.5" fill="#aef" opacity="0.5"/>
    <circle cx="66" cy="104" r="3" fill="#aef" opacity="0.4"/>
    <path d="M26 90 Q18 96 22 104" stroke="#2a5a6a" stroke-width="3" fill="none" opacity="0.6"/>
    <path d="M74 90 Q82 96 78 104" stroke="#2a5a6a" stroke-width="3" fill="none" opacity="0.6"/>
  </svg>`,
  spectre_corrompu: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="136" rx="26" ry="5" fill="rgba(82,248,168,0.25)"/>
    <circle cx="50" cy="64" r="42" fill="#52F8A8" opacity="0.07"/>
    <path d="M50 24 Q76 24 74 70 Q72 104 66 120 L58 110 L50 122 L42 110 L34 120 Q28 104 26 70 Q24 24 50 24 Z" fill="#aaccbb" opacity="0.4"/>
    <path d="M38 38 Q50 32 62 38 L60 46 Q50 40 40 46 Z" fill="#7a9a8a" opacity="0.5"/>
    <ellipse cx="42" cy="56" rx="5" ry="7" fill="#0a2a1a"/><ellipse cx="58" cy="56" rx="5" ry="7" fill="#0a2a1a"/>
    <circle cx="42" cy="55" r="2.5" fill="#7FFFD4"/><circle cx="58" cy="55" r="2.5" fill="#7FFFD4"/>
    <ellipse cx="50" cy="74" rx="5" ry="8" fill="#0a2a1a" opacity="0.6"/>
    <path d="M30 50 L26 44 M70 50 L74 44" stroke="#52F8A8" stroke-width="2" opacity="0.5"/>
    <circle cx="30" cy="86" r="2.5" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="70" cy="92" r="3" fill="#7FFFD4" opacity="0.5"/>
  </svg>`,
  entite_graal: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="136" rx="30" ry="6" fill="rgba(82,248,168,0.3)"/>
    <circle cx="50" cy="60" r="46" fill="#52F8A8" opacity="0.08"/>
    <circle cx="50" cy="60" r="36" fill="#52F8A8" opacity="0.1"/>
    <path d="M30 36 Q50 26 70 36 L66 70 Q50 82 34 70 Z" fill="#1a5a3a"/>
    <path d="M30 36 Q50 30 70 36 L69 46 Q50 40 31 46 Z" fill="#2a7a4a" opacity="0.8"/>
    <rect x="44" y="80" width="12" height="24" fill="#1a5a3a"/>
    <ellipse cx="50" cy="108" rx="20" ry="6" fill="#1a5a3a"/>
    <ellipse cx="50" cy="50" rx="14" ry="10" fill="#0a2a1a"/>
    <circle cx="43" cy="50" r="4" fill="#7FFFD4"/><circle cx="57" cy="50" r="4" fill="#7FFFD4"/>
    <circle cx="43" cy="50" r="2" fill="#000"/><circle cx="57" cy="50" r="2" fill="#000"/>
    <path d="M38 62 Q50 56 62 62 Q56 68 50 66 Q44 68 38 62 Z" fill="#0a2a1a"/>
    <path d="M20 30 Q14 20 22 24 Q18 28 24 32 Z" fill="#52F8A8" opacity="0.5"/>
    <path d="M80 30 Q86 20 78 24 Q82 28 76 32 Z" fill="#52F8A8" opacity="0.5"/>
    <circle cx="25" cy="70" r="2.5" fill="#7FFFD4" opacity="0.7"/>
    <circle cx="75" cy="64" r="3" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="30" cy="95" r="2" fill="#7FFFD4" opacity="0.5"/>
    <circle cx="70" cy="100" r="2.5" fill="#7FFFD4" opacity="0.6"/>
  </svg>`,
  dragon: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="135" rx="34" ry="6" fill="rgba(0,0,0,0.4)"/>
    <ellipse cx="50" cy="80" rx="30" ry="40" fill="#3a6a1a"/>
    <ellipse cx="50" cy="78" rx="20" ry="30" fill="#4a7a2a"/>
    <path d="M20 70 Q5 50 12 85 Q18 80 25 88 Z" fill="#2a5a12"/>
    <path d="M80 70 Q95 50 88 85 Q82 80 75 88 Z" fill="#2a5a12"/>
    <ellipse cx="50" cy="40" rx="22" ry="18" fill="#4a7a2a"/>
    <polygon points="38,26 42,14 46,28" fill="#2a5a12"/>
    <polygon points="54,28 58,14 62,26" fill="#2a5a12"/>
    <circle cx="42" cy="38" r="6" fill="#F0C040"/>
    <circle cx="58" cy="38" r="6" fill="#F0C040"/>
    <circle cx="42" cy="38" r="2.5" fill="#000"/>
    <circle cx="58" cy="38" r="2.5" fill="#000"/>
    <ellipse cx="42" cy="38" rx="7" ry="7" fill="none" stroke="#888" stroke-width="1.5"/>
    <ellipse cx="58" cy="38" rx="7" ry="7" fill="none" stroke="#888" stroke-width="1.5"/>
    <line x1="49" y1="38" x2="51" y2="38" stroke="#888" stroke-width="1.5"/>
    <ellipse cx="50" cy="50" rx="10" ry="6" fill="#3a6a1a"/>
    <circle cx="46" cy="50" r="1.5" fill="#000"/><circle cx="54" cy="50" r="1.5" fill="#000"/>
    <path d="M40 58 Q50 64 60 58" stroke="#1a3a0a" stroke-width="2" fill="none"/>
  </svg>`,
  graal_veritable: `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="136" rx="38" ry="7" fill="rgba(127,255,212,0.35)"/>
    <circle cx="50" cy="56" r="52" fill="#7FFFD4" opacity="0.1"/>
    <circle cx="50" cy="56" r="40" fill="#52F8A8" opacity="0.12"/>
    <path d="M22 28 Q50 16 78 28 L70 76 Q50 92 30 76 Z" fill="#0a4a2a"/>
    <path d="M22 28 Q50 20 78 28 L76 42 Q50 32 24 42 Z" fill="#1a7a4a"/>
    <rect x="42" y="88" width="16" height="28" fill="#0a4a2a"/>
    <ellipse cx="50" cy="120" rx="26" ry="8" fill="#0a4a2a"/>
    <ellipse cx="50" cy="48" rx="18" ry="13" fill="#052a18"/>
    <circle cx="40" cy="48" r="6" fill="#7FFFD4"/><circle cx="60" cy="48" r="6" fill="#7FFFD4"/>
    <circle cx="40" cy="48" r="3" fill="#000"/><circle cx="60" cy="48" r="3" fill="#000"/>
    <path d="M34 62 Q50 54 66 62 Q58 72 50 70 Q42 72 34 62 Z" fill="#052a18"/>
    <path d="M14 24 Q6 12 16 18 Q10 24 18 28 Z" fill="#7FFFD4" opacity="0.6"/>
    <path d="M86 24 Q94 12 84 18 Q90 24 82 28 Z" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="20" cy="64" r="3.5" fill="#7FFFD4" opacity="0.7"/>
    <circle cx="80" cy="58" r="4" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="24" cy="100" r="3" fill="#7FFFD4" opacity="0.6"/>
    <circle cx="78" cy="106" r="3.5" fill="#7FFFD4" opacity="0.5"/>
  </svg>`,
};

const ARENA_BG = {
  bandit: { sky: "#2a1a0a", ground: "#3a2810", groundLine: "#4a3820", accent: "#C0392B" },
  chevalier_noir: { sky: "#0a0a1a", ground: "#1a1a2a", groundLine: "#2a2a3a", accent: "#7B5EA7" },
  gobelin: { sky: "#0a1a0a", ground: "#1a2a10", groundLine: "#2a3a1a", accent: "#2D6A4F" },
  tournoi_chevalier: { sky: "#2a200a", ground: "#3a3010", groundLine: "#4a4020", accent: "#D4A843" },
  spectre: { sky: "#0a0a14", ground: "#14141a", groundLine: "#1a1a24", accent: "#88aacc" },
  garde_leodagan: { sky: "#1a1410", ground: "#2a2018", groundLine: "#3a3028", accent: "#8B6914" },
  gardien_ultime: { sky: "#1a0a2a", ground: "#2a1a3a", groundLine: "#D4A843", accent: "#FFD700" },
  dragon: { sky: "#2a0a08", ground: "#3a1410", groundLine: "#5a2418", accent: "#D4A843" },
  entite_graal: { sky: "#0a2018", ground: "#0a3a28", groundLine: "#1a6a4a", accent: "#52F8A8" },
  creature_eau: { sky: "#0a1a2a", ground: "#0a2438", groundLine: "#1a4a6a", accent: "#3a8aca" },
  spectre_corrompu: { sky: "#0a1a14", ground: "#0a2a1e", groundLine: "#1a5a3a", accent: "#52F8A8" },
  graal_veritable: { sky: "#082a1a", ground: "#0a4a30", groundLine: "#2a8a5a", accent: "#7FFFD4" },
  nain_champion: { sky: "#2a1d10", ground: "#3a2818", groundLine: "#5a4530", accent: "#F0C040" },
};

export { PLAYER_SPRITES, ENEMY_SPRITES, ARENA_BG };
