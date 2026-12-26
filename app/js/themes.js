// 16 Non-Cartoony Star Wars Tactical Themes
// Eras: Old Republic, High Republic, Prequel / Clone Wars, Rebels, Rogue One, Original Trilogy, Mandalorian
// Strictly NO Sequel Series content.

export const STAR_WARS_THEMES = [
  {
    id: 'galactic-empire',
    miniShape: 'imperial-gear',
    name: 'Galactic Empire',
    subtitle: 'Imperial Navy // Death Star Tactical Deck',
    era: 'Imperial Era (OT / Rogue One)',
    sector: 'Coruscant & Outer Rim Fleets',
    surfaceStyle: 'durasteel',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Emblem_of_the_First_Galactic_Empire.svg',
    invertOnDark: true,
    terminology: {
      focus: 'Tactical Engagement',
      shortBreak: 'Reactor Cool-Down',
      longBreak: 'Fleet Stand-Down',
      tasks: 'Imperial Directives',
      schedule: 'Sector Duty Roster'
    },
    palette: {
      '--bg-deep': '#080a0e',
      '--bg-panel': '#10141c',
      '--bg-elevated': '#171d28',
      '--border-primary': '#2c3545',
      '--border-glow': 'rgba(225, 29, 72, 0.45)',
      '--accent-primary': '#e11d48',
      '--accent-secondary': '#cbd5e1',
      '--accent-muted': 'rgba(225, 29, 72, 0.16)',
      '--text-primary': '#f1f5f9',
      '--text-secondary': '#94a3b8',
      '--text-dim': '#64748b',
      '--grid-color': 'rgba(148, 163, 184, 0.06)',
      '--scanline-opacity': '0.18',
      '--success': '#10b981',
      '--warning': '#f59e0b',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="44" stroke-opacity="0.9" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="32" stroke-opacity="0.45"/>
      <circle cx="50" cy="50" r="14" fill="currentColor" fill-opacity="0.18"/>
      <path d="M50 6 L56 26 L44 26 Z M50 94 L56 74 L44 74 Z M6 50 L26 44 L26 56 Z M94 50 L74 44 L74 56 Z" fill="currentColor" fill-opacity="0.85"/>
      <path d="M19 19 L34 30 L28 36 Z M81 81 L66 70 L72 64 Z M81 19 L70 34 L64 28 Z M19 81 L30 66 L36 72 Z" fill="currentColor" fill-opacity="0.85"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="185" stroke-width="0.7" stroke-dasharray="6 4" opacity="0.25"/>
      <circle cx="200" cy="200" r="140" stroke-width="1" opacity="0.2"/>
      <polygon points="200,25 350,112 350,288 200,375 50,288 50,112" stroke-width="0.8" opacity="0.18"/>
      <line x1="0" y1="200" x2="400" y2="200" stroke-width="0.6" opacity="0.15"/>
      <line x1="200" y1="0" x2="200" y2="400" stroke-width="0.6" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'rebel-alliance',
    miniShape: 'starbird-crest',
    name: 'Rebel Alliance',
    subtitle: 'Alliance Starfighter Command // Yavin IV',
    era: 'Galactic Civil War (OT)',
    sector: 'Yavin Base & Secret Outposts',
    surfaceStyle: 'durasteel',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Rebel_Alliance_logo.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Attack Run',
      shortBreak: 'Hyperspace Jump',
      longBreak: 'Base Debrief',
      tasks: 'Mission Briefings',
      schedule: 'Squadron Sortie Plan'
    },
    palette: {
      '--bg-deep': '#0c0b09',
      '--bg-panel': '#161410',
      '--bg-elevated': '#201c16',
      '--border-primary': '#3c3326',
      '--border-glow': 'rgba(249, 115, 22, 0.45)',
      '--accent-primary': '#f97316',
      '--accent-secondary': '#eab308',
      '--accent-muted': 'rgba(249, 115, 22, 0.16)',
      '--text-primary': '#faf5eb',
      '--text-secondary': '#c2b59b',
      '--text-dim': '#857862',
      '--grid-color': 'rgba(249, 115, 22, 0.05)',
      '--scanline-opacity': '0.14',
      '--success': '#22c55e',
      '--warning': '#facc15',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="44" stroke-opacity="0.35"/>
      <path d="M50 14 C32 30, 22 50, 28 70 C36 58, 42 56, 50 78 C58 56, 64 58, 72 70 C78 50, 68 30, 50 14 Z" fill="currentColor" fill-opacity="0.22" stroke-width="2.2"/>
      <path d="M50 22 L54 44 L50 56 L46 44 Z" fill="currentColor"/>
      <line x1="20" y1="84" x2="80" y2="84" stroke-opacity="0.5"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <rect x="40" y="40" width="320" height="320" stroke-width="0.7" opacity="0.18"/>
      <line x1="40" y1="40" x2="160" y2="160" stroke-width="0.9" opacity="0.24"/>
      <line x1="360" y1="40" x2="240" y2="160" stroke-width="0.9" opacity="0.24"/>
      <line x1="40" y1="360" x2="160" y2="240" stroke-width="0.9" opacity="0.24"/>
      <line x1="360" y1="360" x2="240" y2="240" stroke-width="0.9" opacity="0.24"/>
      <circle cx="200" cy="200" r="95" stroke-width="1" stroke-dasharray="12 6" opacity="0.25"/>
    </svg>`
  },
  {
    id: 'jedi-order',
    miniShape: 'kyber-decagon',
    name: 'Jedi Order',
    subtitle: 'Coruscant High Council // Kyber Archive',
    era: 'High Republic & Clone Wars',
    sector: 'Coruscant Temple Spire',
    surfaceStyle: 'marble',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_the_Jedi_Order_%28brown%29.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Kyber Focus',
      shortBreak: 'Force Breath',
      longBreak: 'Chamber Meditation',
      tasks: 'Council Assignments',
      schedule: 'Padawan & Master Disciplines'
    },
    palette: {
      '--bg-deep': '#091017',
      '--bg-panel': '#0f1a24',
      '--bg-elevated': '#162432',
      '--border-primary': '#284056',
      '--border-glow': 'rgba(56, 189, 248, 0.45)',
      '--accent-primary': '#38bdf8',
      '--accent-secondary': '#fbbf24',
      '--accent-muted': 'rgba(56, 189, 248, 0.14)',
      '--text-primary': '#f0f9ff',
      '--text-secondary': '#bae6fd',
      '--text-dim': '#6488a3',
      '--grid-color': 'rgba(56, 189, 248, 0.05)',
      '--scanline-opacity': '0.08',
      '--success': '#34d399',
      '--warning': '#fbbf24',
      '--danger': '#fb7185'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="42" stroke-opacity="0.4"/>
      <path d="M50 12 L55 48 L50 86 L45 48 Z" fill="currentColor" fill-opacity="0.8"/>
      <path d="M22 62 C20 38, 34 24, 42 20 C32 34, 30 50, 40 66 Z" fill="currentColor" fill-opacity="0.35"/>
      <path d="M78 62 C80 38, 66 24, 58 20 C68 34, 70 50, 60 66 Z" fill="currentColor" fill-opacity="0.35"/>
      <circle cx="50" cy="24" r="5" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="170" stroke-width="0.8" opacity="0.22"/>
      <circle cx="200" cy="200" r="120" stroke-width="0.8" opacity="0.2"/>
      <polygon points="200,30 370,200 200,370 30,200" stroke-width="0.7" opacity="0.18"/>
      <polygon points="80,80 320,80 320,320 80,320" stroke-width="0.6" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'sith-empire',
    miniShape: 'sith-hex-star',
    name: 'Sith Empire',
    subtitle: 'Korriban Citadel // Old Republic',
    era: 'Old Republic',
    sector: 'Korriban & Dromund Kaas',
    surfaceStyle: 'obsidian',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Logo-sith-empire.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Crucible Trial',
      shortBreak: 'Dark Recalibration',
      longBreak: 'Sanctum Isolation',
      tasks: 'Imperial Edicts',
      schedule: 'Academy Conclave'
    },
    palette: {
      '--bg-deep': '#070406',
      '--bg-panel': '#12080c',
      '--bg-elevated': '#1c0c12',
      '--border-primary': '#421521',
      '--border-glow': 'rgba(239, 68, 68, 0.5)',
      '--accent-primary': '#dc2626',
      '--accent-secondary': '#f59e0b',
      '--accent-muted': 'rgba(220, 38, 38, 0.18)',
      '--text-primary': '#fef2f2',
      '--text-secondary': '#fca5a5',
      '--text-dim': '#88464c',
      '--grid-color': 'rgba(220, 38, 38, 0.06)',
      '--scanline-opacity': '0.16',
      '--success': '#10b981',
      '--warning': '#f59e0b',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" stroke-opacity="0.85"/>
      <polygon points="50,18 78,34 78,66 50,82 22,66 22,34" stroke-opacity="0.45"/>
      <polygon points="50,24 72,68 28,68" fill="currentColor" fill-opacity="0.22"/>
      <line x1="50" y1="6" x2="50" y2="94" stroke-opacity="0.5"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <polygon points="200,20 380,320 20,320" stroke-width="1" opacity="0.22"/>
      <polygon points="200,380 380,80 20,80" stroke-width="0.8" opacity="0.16"/>
      <circle cx="200" cy="200" r="150" stroke-width="0.7" stroke-dasharray="4 6" opacity="0.2"/>
    </svg>`
  },
  {
    id: 'mandalorian',
    miniShape: 'beskar-visor',
    name: 'Mandalorian',
    subtitle: 'Beskar Forge // Mandalore Sector',
    era: 'Clone Wars & Mandalorian',
    sector: 'Mandalore & Concordia',
    surfaceStyle: 'beskar',
    emblemUrl: 'https://static.wikia.nocookie.net/starwars/images/e/e1/MythosaurSkull-SW100Objects.png',
    invertOnDark: false,
    terminology: {
      focus: 'Beskar Hunt',
      shortBreak: 'Visor Recalibration',
      longBreak: 'Covert Respite',
      tasks: 'Clan Contracts',
      schedule: 'Warrior Watch Rotation'
    },
    palette: {
      '--bg-deep': '#090c0e',
      '--bg-panel': '#12181d',
      '--bg-elevated': '#1a232a',
      '--border-primary': '#334552',
      '--border-glow': 'rgba(45, 212, 191, 0.42)',
      '--accent-primary': '#2dd4bf',
      '--accent-secondary': '#d97706',
      '--accent-muted': 'rgba(45, 212, 191, 0.14)',
      '--text-primary': '#e2e8f0',
      '--text-secondary': '#94a3b8',
      '--text-dim': '#5e7180',
      '--grid-color': 'rgba(45, 212, 191, 0.05)',
      '--scanline-opacity': '0.15',
      '--success': '#10b981',
      '--warning': '#d97706',
      '--danger': '#f43f5e'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M26 24 C18 38, 20 56, 34 68 L40 88 L46 72 L54 72 L60 88 L66 68 C80 56, 82 38, 74 24 L62 32 L50 22 L38 32 Z" fill="currentColor" fill-opacity="0.2"/>
      <path d="M24 14 C12 22, 10 40, 22 48 M76 14 C88 22, 90 40, 78 48" stroke-width="2.5"/>
      <polygon points="36,44 46,48 38,54" fill="currentColor"/>
      <polygon points="64,44 54,48 62,54" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <path d="M60 80 H340 V150 H225 V330 H175 V150 H60 Z" stroke-width="1" opacity="0.18"/>
      <circle cx="200" cy="200" r="165" stroke-width="0.7" stroke-dasharray="10 5" opacity="0.2"/>
    </svg>`
  },
  {
    id: 'galactic-republic',
    miniShape: 'republic-wheel',
    name: 'Galactic Republic',
    subtitle: 'Grand Army of the Republic // Venator Bridge',
    era: 'Clone Wars (Prequel Era)',
    sector: 'Anaxes & Republic Core',
    surfaceStyle: 'durasteel',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Emblem_of_the_Galactic_Republic.svg',
    invertOnDark: true,
    terminology: {
      focus: 'Campaign Phase',
      shortBreak: 'Holo-Debrief',
      longBreak: 'Fleet Resupply',
      tasks: 'GAR Operations',
      schedule: 'Battalion Deployment'
    },
    palette: {
      '--bg-deep': '#070b14',
      '--bg-panel': '#0e1626',
      '--bg-elevated': '#152036',
      '--border-primary': '#2b3e63',
      '--border-glow': 'rgba(96, 165, 250, 0.45)',
      '--accent-primary': '#60a5fa',
      '--accent-secondary': '#dc2626',
      '--accent-muted': 'rgba(96, 165, 250, 0.16)',
      '--text-primary': '#f8fafc',
      '--text-secondary': '#cbd5e1',
      '--text-dim': '#64748b',
      '--grid-color': 'rgba(96, 165, 250, 0.06)',
      '--scanline-opacity': '0.12',
      '--success': '#22c55e',
      '--warning': '#f59e0b',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="42"/>
      <circle cx="50" cy="50" r="24" stroke-opacity="0.5"/>
      <path d="M50 8 V26 M50 74 V92 M8 50 H26 M74 50 H92 M20 20 L33 33 M67 67 L80 80 M80 20 L67 33 M33 67 L20 80" stroke-width="3"/>
      <circle cx="50" cy="50" r="10" fill="currentColor" fill-opacity="0.3"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="180" stroke-width="0.9" opacity="0.2"/>
      <circle cx="200" cy="200" r="130" stroke-width="0.6" stroke-dasharray="14 6" opacity="0.2"/>
      <polygon points="200,30 350,310 50,310" stroke-width="0.8" opacity="0.14"/>
    </svg>`
  },
  {
    id: 'separatist-alliance',
    miniShape: 'cis-hex-bevel',
    name: 'Separatist Alliance',
    subtitle: 'CIS Tactical Droid Network // Geonosis',
    era: 'Clone Wars (Prequel Era)',
    sector: 'Raxus & Outer Rim Foundries',
    surfaceStyle: 'durasteel',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Confederacy_of_Independent_Systems.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Tactical Computation',
      shortBreak: 'Power Cycle',
      longBreak: 'Foundry Sync',
      tasks: 'Droid Directives',
      schedule: 'Fleet Coordination Matrix'
    },
    palette: {
      '--bg-deep': '#070a10',
      '--bg-panel': '#0e1420',
      '--bg-elevated': '#141d2e',
      '--border-primary': '#263859',
      '--border-glow': 'rgba(59, 130, 246, 0.45)',
      '--accent-primary': '#3b82f6',
      '--accent-secondary': '#d4b483',
      '--accent-muted': 'rgba(59, 130, 246, 0.16)',
      '--text-primary': '#e2e8f0',
      '--text-secondary': '#93c5fd',
      '--text-dim': '#5b7296',
      '--grid-color': 'rgba(59, 130, 246, 0.06)',
      '--scanline-opacity': '0.16',
      '--success': '#10b981',
      '--warning': '#eab308',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.2">
      <polygon points="50,8 86,29 86,71 50,92 14,71 14,29"/>
      <path d="M50 8 V32 M86 29 L65 41 M86 71 L65 59 M50 92 V68 M14 71 L35 59 M14 29 L35 41"/>
      <polygon points="50,32 65,41 65,59 50,68 35,59 35,41" fill="currentColor" fill-opacity="0.22"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <polygon points="200,20 356,110 356,290 200,380 44,290 44,110" stroke-width="1" opacity="0.22"/>
      <polygon points="200,70 312,135 312,265 200,330 88,265 88,135" stroke-width="0.7" opacity="0.18"/>
    </svg>`
  },
  {
    id: 'tatooine-outer-rim',
    miniShape: 'fob-reticle',
    name: "Bounty Hunter's Guild",
    subtitle: 'Outer Rim Bounty Fob & Cantina Telemetry',
    era: 'Prequel, OT & Mandalorian',
    sector: 'Arkanis Sector // Tatooine',
    surfaceStyle: 'beskar',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Republic_credit_symbol.svg',
    invertOnDark: true,
    terminology: {
      focus: 'Active Contract',
      shortBreak: 'Sensor Sweep',
      longBreak: 'Cantina Respite',
      tasks: 'Bounty Pucks',
      schedule: 'Target Roster'
    },
    palette: {
      '--bg-deep': '#110c09',
      '--bg-panel': '#1b1410',
      '--bg-elevated': '#261c16',
      '--border-primary': '#4d382c',
      '--border-glow': 'rgba(217, 119, 6, 0.45)',
      '--accent-primary': '#d97706',
      '--accent-secondary': '#dc2626',
      '--accent-muted': 'rgba(217, 119, 6, 0.16)',
      '--text-primary': '#fef3c7',
      '--text-secondary': '#d6b694',
      '--text-dim': '#8c6e54',
      '--grid-color': 'rgba(217, 119, 6, 0.05)',
      '--scanline-opacity': '0.14',
      '--success': '#84cc16',
      '--warning': '#f59e0b',
      '--danger': '#dc2626'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="38" cy="40" r="18" fill="currentColor" fill-opacity="0.25"/>
      <circle cx="66" cy="50" r="12" fill="currentColor" fill-opacity="0.4"/>
      <path d="M10 74 Q35 64 55 72 T90 70" stroke-width="2.5"/>
      <path d="M14 84 H86" stroke-opacity="0.45"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="165" cy="160" r="75" stroke-width="0.9" opacity="0.2"/>
      <circle cx="255" cy="195" r="50" stroke-width="0.9" opacity="0.18"/>
      <path d="M20 290 Q140 245 260 285 T380 275" stroke-width="1" opacity="0.2"/>
    </svg>`
  },
  {
    id: 'hoth-echo-base',
    miniShape: 'cryo-crystal',
    name: 'Hoth // Echo Base',
    subtitle: 'Sub-Zero Perimeter Sensor Array',
    era: 'Galactic Civil War (OT)',
    sector: 'Anoat Sector // Hoth System',
    surfaceStyle: 'glacial',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Antu_Rebels.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Perimeter Watch',
      shortBreak: 'Thermal Check',
      longBreak: 'Hangar Shelter',
      tasks: 'Echo Base Logs',
      schedule: 'Snowspeeder Patrols'
    },
    palette: {
      '--bg-deep': '#071018',
      '--bg-panel': '#0d1b28',
      '--bg-elevated': '#132638',
      '--border-primary': '#264663',
      '--border-glow': 'rgba(125, 211, 252, 0.45)',
      '--accent-primary': '#7dd3fc',
      '--accent-secondary': '#fb923c',
      '--accent-muted': 'rgba(125, 211, 252, 0.15)',
      '--text-primary': '#f0f9ff',
      '--text-secondary': '#bae6fd',
      '--text-dim': '#648dae',
      '--grid-color': 'rgba(125, 211, 252, 0.06)',
      '--scanline-opacity': '0.14',
      '--success': '#34d399',
      '--warning': '#fb923c',
      '--danger': '#f43f5e'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="40" stroke-dasharray="6 4"/>
      <circle cx="50" cy="50" r="24" stroke-opacity="0.5"/>
      <line x1="50" y1="6" x2="50" y2="94"/>
      <line x1="6" y1="50" x2="94" y2="50"/>
      <path d="M50 50 L78 24" stroke-width="3"/>
      <circle cx="72" cy="30" r="3" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="180" stroke-width="0.8" opacity="0.22"/>
      <circle cx="200" cy="200" r="120" stroke-width="0.8" opacity="0.18"/>
      <circle cx="200" cy="200" r="60" stroke-width="0.8" opacity="0.15"/>
      <line x1="200" y1="20" x2="200" y2="380" stroke-width="0.6" opacity="0.15"/>
      <line x1="20" y1="200" x2="380" y2="200" stroke-width="0.6" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'endor-sanctuary-moon',
    miniShape: 'bunker-shield',
    name: 'Endor // Forest Moon',
    subtitle: 'Shield Generator Bunker & Recon Grid',
    era: 'Galactic Civil War (OT)',
    sector: 'Moddell Sector // Endor',
    surfaceStyle: 'canopy',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/63/New_Republic_flag_from_The_Mandalorian_%282023%29.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Recon Sweep',
      shortBreak: 'Canopy Hold',
      longBreak: 'Bunker Stand-Down',
      tasks: 'Strike Team Objectives',
      schedule: 'Perimeter Patrols'
    },
    palette: {
      '--bg-deep': '#060e09',
      '--bg-panel': '#0c1a11',
      '--bg-elevated': '#13261a',
      '--border-primary': '#244530',
      '--border-glow': 'rgba(52, 211, 153, 0.42)',
      '--accent-primary': '#34d399',
      '--accent-secondary': '#eab308',
      '--accent-muted': 'rgba(52, 211, 153, 0.14)',
      '--text-primary': '#ecfdf5',
      '--text-secondary': '#a7f3d0',
      '--text-dim': '#5a8770',
      '--grid-color': 'rgba(52, 211, 153, 0.05)',
      '--scanline-opacity': '0.12',
      '--success': '#22c55e',
      '--warning': '#eab308',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <polygon points="50,12 84,78 16,78" fill="currentColor" fill-opacity="0.16"/>
      <polygon points="50,30 70,78 30,78" stroke-opacity="0.7"/>
      <line x1="50" y1="78" x2="50" y2="92" stroke-width="3"/>
      <circle cx="50" cy="48" r="4" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="170" stroke-width="0.8" stroke-dasharray="16 8" opacity="0.2"/>
      <path d="M40 320 L200 60 L360 320 Z" stroke-width="0.8" opacity="0.16"/>
    </svg>`
  },
  {
    id: 'bespin-cloud-city',
    miniShape: 'cloud-disc',
    name: 'Bespin // Cloud City',
    subtitle: 'Tibanna Gas Platform & Atmospheric Control',
    era: 'Galactic Civil War (OT)',
    sector: 'Anoat Sector // Bespin',
    surfaceStyle: 'marble',
    emblemUrl: 'https://static.wikia.nocookie.net/starwars/images/5/5b/Havoc_Squad_Insignia.svg/revision/latest?cb=20100824233744',
    invertOnDark: false,
    terminology: {
      focus: 'Tibanna Extraction',
      shortBreak: 'Promenade Pause',
      longBreak: 'Sunset Deck',
      tasks: 'Platform Operations',
      schedule: 'Atmospheric Shifts'
    },
    palette: {
      '--bg-deep': '#120b10',
      '--bg-panel': '#1d121a',
      '--bg-elevated': '#281924',
      '--border-primary': '#4d2f42',
      '--border-glow': 'rgba(251, 146, 60, 0.45)',
      '--accent-primary': '#fb923c',
      '--accent-secondary': '#f472b6',
      '--accent-muted': 'rgba(251, 146, 60, 0.16)',
      '--text-primary': '#fff7ed',
      '--text-secondary': '#fed7aa',
      '--text-dim': '#9c6e7f',
      '--grid-color': 'rgba(251, 146, 60, 0.05)',
      '--scanline-opacity': '0.1',
      '--success': '#34d399',
      '--warning': '#fbbf24',
      '--danger': '#fb7185'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <ellipse cx="50" cy="40" rx="38" ry="12" fill="currentColor" fill-opacity="0.2"/>
      <line x1="20" y1="44" x2="46" y2="88"/>
      <line x1="80" y1="44" x2="54" y2="88"/>
      <line x1="50" y1="14" x2="50" y2="90"/>
      <circle cx="50" cy="36" r="8" stroke-opacity="0.8"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <ellipse cx="200" cy="180" rx="165" ry="50" stroke-width="0.9" opacity="0.2"/>
      <circle cx="200" cy="200" r="145" stroke-width="0.7" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'coruscant-underworld',
    miniShape: 'cyber-crosshair',
    name: 'Coruscant // Level 1313',
    subtitle: 'Sub-Level Holo-Grid & Bounty Traffic',
    era: 'Prequel & Clone Wars',
    sector: 'Coruscant Core // Lower Levels',
    surfaceStyle: 'neon-slate',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Crimson_Dawn_Emblem.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Slice Window',
      shortBreak: 'Signal Scrub',
      longBreak: 'Safe-House Cycle',
      tasks: 'Underworld Contracts',
      schedule: 'Nocturnal Grid'
    },
    palette: {
      '--bg-deep': '#070712',
      '--bg-panel': '#0e0f20',
      '--bg-elevated': '#161730',
      '--border-primary': '#2d2f5e',
      '--border-glow': 'rgba(34, 211, 238, 0.45)',
      '--accent-primary': '#22d3ee',
      '--accent-secondary': '#e879f9',
      '--accent-muted': 'rgba(34, 211, 238, 0.15)',
      '--text-primary': '#ecfeff',
      '--text-secondary': '#a5f3fc',
      '--text-dim': '#666b99',
      '--grid-color': 'rgba(232, 121, 249, 0.06)',
      '--scanline-opacity': '0.2',
      '--success': '#2dd4bf',
      '--warning': '#facc15',
      '--danger': '#f43f5e'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="18" y="20" width="16" height="62" fill="currentColor" fill-opacity="0.18"/>
      <rect x="42" y="10" width="18" height="72" fill="currentColor" fill-opacity="0.28"/>
      <rect x="68" y="28" width="14" height="54" fill="currentColor" fill-opacity="0.18"/>
      <line x1="10" y1="82" x2="90" y2="82" stroke-width="2.5"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <line x1="0" y1="100" x2="400" y2="100" stroke-width="0.6" opacity="0.18"/>
      <line x1="0" y1="200" x2="400" y2="200" stroke-width="0.6" opacity="0.18"/>
      <line x1="0" y1="300" x2="400" y2="300" stroke-width="0.6" opacity="0.18"/>
      <rect x="80" y="60" width="240" height="280" stroke-width="0.8" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'kamino-tipoca',
    miniShape: 'hydro-pod',
    name: 'Kamino // Tipoca City',
    subtitle: 'Cloning Facility & Storm Telemetry',
    era: 'Prequel & Clone Wars',
    sector: 'Wild Space // Kamino System',
    surfaceStyle: 'clinical',
    emblemUrl: 'https://static.wikia.nocookie.net/starwars/images/4/4c/Kamino_Security_emblem.svg/revision/latest?cb=20250709231212',
    invertOnDark: true,
    terminology: {
      focus: 'Sequence Protocol',
      shortBreak: 'Chamber Purge',
      longBreak: 'Tidal Recess',
      tasks: 'Genetic & Squad Logs',
      schedule: 'Facility Cadence'
    },
    palette: {
      '--bg-deep': '#071114',
      '--bg-panel': '#0e1d22',
      '--bg-elevated': '#142930',
      '--border-primary': '#264b57',
      '--border-glow': 'rgba(20, 184, 166, 0.45)',
      '--accent-primary': '#14b8a6',
      '--accent-secondary': '#f8fafc',
      '--accent-muted': 'rgba(20, 184, 166, 0.16)',
      '--text-primary': '#f8fafc',
      '--text-secondary': '#99f6e4',
      '--text-dim': '#5f8691',
      '--grid-color': 'rgba(20, 184, 166, 0.05)',
      '--scanline-opacity': '0.1',
      '--success': '#2dd4bf',
      '--warning': '#f59e0b',
      '--danger': '#fb7185'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="40" stroke-opacity="0.4"/>
      <path d="M34 18 C66 34, 34 66, 66 82" stroke-width="2.5"/>
      <path d="M66 18 C34 34, 66 66, 34 82" stroke-width="2.5"/>
      <line x1="38" y1="34" x2="62" y2="34" stroke-opacity="0.6"/>
      <line x1="38" y1="66" x2="62" y2="66" stroke-opacity="0.6"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="175" stroke-width="0.8" opacity="0.2"/>
      <circle cx="200" cy="200" r="115" stroke-width="0.8" stroke-dasharray="4 4" opacity="0.2"/>
    </svg>`
  },
  {
    id: 'mustafar-forge',
    miniShape: 'obsidian-shard',
    name: 'Mustafar // Obsidian Spire',
    subtitle: 'Volcanic Extraction & Fortress Telemetry',
    era: 'Prequel & Rogue One',
    sector: 'Atravis Sector // Mustafar',
    surfaceStyle: 'volcanic',
    emblemUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Sith_Emblem_%28Star_Wars%29.svg',
    invertOnDark: false,
    terminology: {
      focus: 'Magma Forge',
      shortBreak: 'Heat Venting',
      longBreak: 'Sanctum Cooling',
      tasks: 'Fortress Directives',
      schedule: 'Thermal Cycles'
    },
    palette: {
      '--bg-deep': '#0b0504',
      '--bg-panel': '#170a07',
      '--bg-elevated': '#24100b',
      '--border-primary': '#4d1f14',
      '--border-glow': 'rgba(249, 115, 22, 0.5)',
      '--accent-primary': '#ea580c',
      '--accent-secondary': '#ef4444',
      '--accent-muted': 'rgba(234, 88, 12, 0.18)',
      '--text-primary': '#fff7ed',
      '--text-secondary': '#fdba74',
      '--text-dim': '#8f523e',
      '--grid-color': 'rgba(234, 88, 12, 0.06)',
      '--scanline-opacity': '0.16',
      '--success': '#22c55e',
      '--warning': '#f59e0b',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <polygon points="50,8 64,86 36,86" fill="currentColor" fill-opacity="0.25"/>
      <polygon points="22,86 36,44 44,86" fill="currentColor" fill-opacity="0.18"/>
      <polygon points="78,86 64,44 56,86" fill="currentColor" fill-opacity="0.18"/>
      <line x1="12" y1="88" x2="88" y2="88" stroke-width="2.5"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <polygon points="200,30 270,350 130,350" stroke-width="1" opacity="0.22"/>
      <circle cx="200" cy="200" r="160" stroke-width="0.7" opacity="0.16"/>
    </svg>`
  },
  {
    id: 'lothal-phoenix',
    miniShape: 'lothal-compass',
    name: 'Lothal // Phoenix Cell',
    subtitle: 'Jedi Temple Star-Map & Ghost Telemetry',
    era: 'Early Rebellion (Rebels)',
    sector: 'Lothal Sector // Outer Rim',
    surfaceStyle: 'sandstone',
    emblemUrl: 'https://static.wikia.nocookie.net/starwars/images/e/e9/Modified_Wren_phoenix_crest.png/revision/latest?cb=20161227104413',
    invertOnDark: false,
    terminology: {
      focus: 'Ghost Sortie',
      shortBreak: 'Signal Cloaking',
      longBreak: 'Temple Vigil',
      tasks: 'Cell Operations',
      schedule: 'Spectre Watch'
    },
    palette: {
      '--bg-deep': '#0a0e12',
      '--bg-panel': '#121921',
      '--bg-elevated': '#1b2530',
      '--border-primary': '#324457',
      '--border-glow': 'rgba(245, 158, 11, 0.42)',
      '--accent-primary': '#f59e0b',
      '--accent-secondary': '#38bdf8',
      '--accent-muted': 'rgba(245, 158, 11, 0.15)',
      '--text-primary': '#f8fafc',
      '--text-secondary': '#cbd5e1',
      '--text-dim': '#64748b',
      '--grid-color': 'rgba(56, 189, 248, 0.05)',
      '--scanline-opacity': '0.1',
      '--success': '#34d399',
      '--warning': '#f59e0b',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="38" stroke-dasharray="10 4"/>
      <path d="M50 16 L58 44 L86 50 L58 56 L50 84 L42 56 L14 50 L42 44 Z" fill="currentColor" fill-opacity="0.22"/>
      <circle cx="50" cy="50" r="7" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="170" stroke-width="0.8" opacity="0.2"/>
      <circle cx="200" cy="200" r="90" stroke-width="0.8" stroke-dasharray="8 4" opacity="0.22"/>
      <line x1="60" y1="60" x2="340" y2="340" stroke-width="0.6" opacity="0.15"/>
      <line x1="340" y1="60" x2="60" y2="340" stroke-width="0.6" opacity="0.15"/>
    </svg>`
  },
  {
    id: 'bounty-hunters-guild',
    miniShape: 'fob-reticle',
    name: "Bounty Hunters' Guild",
    subtitle: 'Tracking Fob // Nevarro & Hutt Space',
    era: 'Galactic Civil War & Mandalorian',
    sector: 'Outer Rim Territories',
    surfaceStyle: 'beskar',
    emblemUrl: 'https://static.wikia.nocookie.net/starwars/images/4/41/Shadow_Collective_-_insignia.svg/revision/latest?cb=20220601051739',
    invertOnDark: false,
    terminology: {
      focus: 'Target Lock',
      shortBreak: 'Fob Ping',
      longBreak: 'Cantina Downtime',
      tasks: 'Active Bounties',
      schedule: 'Contract Ledger'
    },
    palette: {
      '--bg-deep': '#0a0909',
      '--bg-panel': '#151313',
      '--bg-elevated': '#211d1d',
      '--border-primary': '#423836',
      '--border-glow': 'rgba(220, 38, 38, 0.45)',
      '--accent-primary': '#ef4444',
      '--accent-secondary': '#d97706',
      '--accent-muted': 'rgba(239, 68, 68, 0.16)',
      '--text-primary': '#f5f5f4',
      '--text-secondary': '#d6d3d1',
      '--text-dim': '#78716c',
      '--grid-color': 'rgba(239, 68, 68, 0.05)',
      '--scanline-opacity': '0.16',
      '--success': '#22c55e',
      '--warning': '#d97706',
      '--danger': '#ef4444'
    },
    emblemSvg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="50" cy="50" r="36"/>
      <circle cx="50" cy="50" r="22" stroke-dasharray="5 5"/>
      <line x1="50" y1="6" x2="50" y2="30" stroke-width="2.5"/>
      <line x1="50" y1="70" x2="50" y2="94" stroke-width="2.5"/>
      <line x1="6" y1="50" x2="30" y2="50" stroke-width="2.5"/>
      <line x1="70" y1="50" x2="94" y2="50" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="6" fill="currentColor"/>
    </svg>`,
    hudPatternSvg: `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor">
      <circle cx="200" cy="200" r="165" stroke-width="0.9" stroke-dasharray="12 6" opacity="0.22"/>
      <circle cx="200" cy="200" r="110" stroke-width="0.7" opacity="0.18"/>
      <line x1="20" y1="200" x2="120" y2="200" stroke-width="1" opacity="0.2"/>
      <line x1="280" y1="200" x2="380" y2="200" stroke-width="1" opacity="0.2"/>
    </svg>`
  }
];

export function getThemeById(id) {
  return STAR_WARS_THEMES.find((t) => t.id === id) || STAR_WARS_THEMES[0];
}
