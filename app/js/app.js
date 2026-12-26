import { STAR_WARS_THEMES, getThemeById } from './themes.js?v=24';
import {
  formatDateStr,
  parseDateStr,
  timeToMinutes,
  expandOccurrencesForDate,
  describeRecurrence
} from './recurrence.js?v=24';
import { tacticalAudio } from './audio.js?v=24';
import { loadState, saveState, getDefaultState } from './storage.js?v=24';

let state = loadState();
let selectedSchedDate = formatDateStr(new Date());
let deferredInstallPrompt = null;
let pipWindow = null;

// Pomodoro Runtime State
let pomoMode = 'focus'; // 'focus' | 'shortBreak' | 'longBreak'
let pomoRunning = false;
let pomoAwaitingContinue = false;
let pomoRemainingSec = state.pomodoro.focusMinutes * 60;
let pomoTotalSec = pomoRemainingSec;
let pomoInterval = null;

const CIRCUMFERENCE = 2 * Math.PI * 102; // r=102

// DOM Helpers (searches main document and active PiP window if open)
const $ = (id) => document.getElementById(id) || pipWindow?.document?.getElementById(id) || null;

function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderEmblemMarkup(theme) {
  if (!theme.emblemUrl) return theme.emblemSvg;
  const cls = theme.invertOnDark ? 'theme-symbol-img invert-on-dark' : 'theme-symbol-img';
  return `<img class="${cls}" src="${escapeHtml(theme.emblemUrl)}" alt="${escapeHtml(theme.name)} emblem" referrerpolicy="no-referrer" loading="lazy" />`;
}

// ==========================================
// 1. THEME ENGINE (16 Star Wars Themes)
// ==========================================
function applyTheme(themeId) {
  const theme = getThemeById(themeId);
  state.themeId = theme.id;
  saveState(state);

  const root = document.documentElement;
  for (const [k, v] of Object.entries(theme.palette)) {
    root.style.setProperty(k, v);
    if (pipWindow?.document?.documentElement) {
      pipWindow.document.documentElement.style.setProperty(k, v);
    }
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme.palette['--bg-deep']);

  const emblemEl = $('active-emblem');
  emblemEl.innerHTML = renderEmblemMarkup(theme);
  const img = emblemEl.querySelector('img');
  if (img) img.addEventListener('error', () => { emblemEl.innerHTML = theme.emblemSvg; });

  const shape = theme.miniShape || 'circle';
  renderChronoOuterFrame(shape);
  renderPomoOuterRing(shape);
  renderMiniShapeSvg(shape);
  $('hud-pattern-layer').innerHTML = theme.hudPatternSvg;
  $('theme-era-badge').textContent = theme.era;
  $('theme-subtitle').textContent = `${theme.name} // ${theme.subtitle}`;
  $('chrono-sector').textContent = theme.sector.toUpperCase();

  // Lore-accurate terminology
  $('btn-mode-focus').textContent = theme.terminology.focus;
  $('btn-mode-short').textContent = theme.terminology.shortBreak;
  $('btn-mode-long').textContent = theme.terminology.longBreak;
  $('nav-label-tasks').textContent = theme.terminology.tasks;
  $('tasks-panel-title').textContent = theme.terminology.tasks.toUpperCase();
  $('nav-label-schedule').textContent = theme.terminology.schedule;

  updatePomoHeaderTitle();
  renderThemesGrid();
}

function renderThemesGrid() {
  const grid = $('themes-grid');
  grid.innerHTML = STAR_WARS_THEMES.map((t) => {
    const isActive = t.id === state.themeId;
    return `
      <div class="theme-card ${isActive ? 'active' : ''}" data-theme-id="${t.id}">
        <div class="theme-card-top">
          <div class="theme-card-emblem" style="color:${t.palette['--accent-primary']}">
            ${renderEmblemMarkup(t)}
          </div>
          <div>
            <div class="theme-card-name">${escapeHtml(t.name)}</div>
            <div class="theme-card-era">${escapeHtml(t.era)}</div>
          </div>
        </div>
        <div style="font-size:0.78rem;color:var(--text-secondary)">${escapeHtml(t.subtitle)}</div>
        <div class="theme-swatches">
          <span class="swatch" style="background:${t.palette['--bg-deep']}"></span>
          <span class="swatch" style="background:${t.palette['--bg-elevated']}"></span>
          <span class="swatch" style="background:${t.palette['--accent-primary']}"></span>
          <span class="swatch" style="background:${t.palette['--accent-secondary']}"></span>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.theme-card').forEach((card) => {
    const img = card.querySelector('.theme-card-emblem img');
    if (img) {
      const t = getThemeById(card.dataset.themeId);
      img.addEventListener('error', () => {
        card.querySelector('.theme-card-emblem').innerHTML = t.emblemSvg;
      });
    }
    card.addEventListener('click', () => {
      tacticalAudio.select();
      applyTheme(card.dataset.themeId);
    });
  });
}

// ==========================================
// 2. GALACTIC CHRONOMETER
// ==========================================
function buildChronoTicks() {
  const g = $('chrono-hour-ticks');
  let svg = '';
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    const x1 = 130 + Math.sin(angle) * 96;
    const y1 = 130 - Math.cos(angle) * 96;
    const x2 = 130 + Math.sin(angle) * 105;
    const y2 = 130 - Math.cos(angle) * 105;
    svg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="currentColor" stroke-width="${i % 3 === 0 ? 2.5 : 1.2}" opacity="${i % 3 === 0 ? 0.9 : 0.45}"/>`;
  }
  g.innerHTML = svg;
}

function updateChronometer() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;

  $('hand-second').setAttribute('transform', `rotate(${secDeg} 130 130)`);
  $('hand-minute').setAttribute('transform', `rotate(${minDeg} 130 130)`);
  $('hand-hour').setAttribute('transform', `rotate(${hourDeg} 130 130)`);

  if (state.clock24h) {
    $('chrono-time').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    $('mini-time').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  } else {
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    $('chrono-time').textContent = `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ${suffix}`;
    $('mini-time').textContent = `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
  }

  $('chrono-date').textContent = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  $('mini-date').textContent = now.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  updateActiveScheduleReadout(now);
}

function getExpandedBlocksForDate(dateStr) {
  const items = [];
  for (const blk of state.activeBlocks) {
    const occs = expandOccurrencesForDate(
      blk.recurrence,
      dateStr,
      blk.startTime,
      blk.durationMinutes
    );
    for (const occ of occs) {
      items.push({
        ...blk,
        occStart: occ.startTime,
        occEnd: occ.endTime
      });
    }
  }
  items.sort((a, b) => timeToMinutes(a.occStart) - timeToMinutes(b.occStart));
  return items;
}

function updateActiveScheduleReadout(now) {
  const todayStr = formatDateStr(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const blocks = getExpandedBlocksForDate(todayStr);

  let current = null;
  let next = null;
  for (const b of blocks) {
    const startM = timeToMinutes(b.occStart);
    const endM = timeToMinutes(b.occEnd);
    if (nowMins >= startM && nowMins < endM) {
      current = b;
    } else if (startM > nowMins && !next) {
      next = b;
    }
  }

  $('current-block-title').textContent = current
    ? `${current.title} (${current.occStart}–${current.occEnd})`
    : 'Standby // No active routine block';
  $('next-block-info').textContent = next
    ? `Next: ${next.occStart} — ${next.title}`
    : 'No further blocks scheduled today';
}

// ==========================================
// 3. POMODORO ENGINE & 16 INTRICATE THEME SHAPES
// ==========================================
function radialPts(cx, cy, r, pairs) {
  // pairs: array of [angleDeg, radiusScale]
  return pairs.map(([deg, scale]) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + Math.sin(rad) * r * scale, cy - Math.cos(rad) * r * scale];
  });
}

function getPerimeterPathD(shape, cx, cy, r) {
  const poly = (pts) => `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')} Z`;
  const regular = (sides, offsetDeg = 0, scale = 1) => {
    const pairs = [];
    for (let i = 0; i < sides; i++) pairs.push([i * (360 / sides) + offsetDeg, scale]);
    return radialPts(cx, cy, r, pairs);
  };

  switch (shape) {
    case 'imperial-gear': {
      // 6-sector notched Imperial cog aperture
      const pairs = [];
      for (let i = 0; i < 6; i++) {
        const a = i * 60;
        pairs.push([a - 14, 1.0], [a + 14, 1.0], [a + 18, 0.84], [a + 42, 0.84], [a + 46, 1.0]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'starbird-crest': {
      // Swept Rebel Starbird / targeting crest (rounded top & flared wings)
      return `M ${cx} ${(cy - r).toFixed(1)}
        C ${(cx + r * 0.42).toFixed(1)} ${(cy - r * 0.78).toFixed(1)}, ${(cx + r * 1.02).toFixed(1)} ${(cy - r * 0.35).toFixed(1)}, ${(cx + r * 0.94).toFixed(1)} ${(cy + r * 0.32).toFixed(1)}
        C ${(cx + r * 0.82).toFixed(1)} ${(cy + r * 0.82).toFixed(1)}, ${(cx + r * 0.38).toFixed(1)} ${(cy + r * 0.98).toFixed(1)}, ${cx} ${(cy + r * 0.86).toFixed(1)}
        C ${(cx - r * 0.38).toFixed(1)} ${(cy + r * 0.98).toFixed(1)}, ${(cx - r * 0.82).toFixed(1)} ${(cy + r * 0.82).toFixed(1)}, ${(cx - r * 0.94).toFixed(1)} ${(cy + r * 0.32).toFixed(1)}
        C ${(cx - r * 1.02).toFixed(1)} ${(cy - r * 0.35).toFixed(1)}, ${(cx - r * 0.42).toFixed(1)} ${(cy - r * 0.78).toFixed(1)}, ${cx} ${(cy - r).toFixed(1)} Z`;
    }
    case 'kyber-decagon': {
      // Faceted 10-point Jedi Kyber crystal contour
      const pairs = [];
      for (let i = 0; i < 10; i++) {
        pairs.push([i * 36, i % 2 === 0 ? 1.02 : 0.88]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'sith-hex-star': {
      // Sleek Sith Holocron / Korriban Citadel silhouette (sharp apex, angled flanks, notched base)
      return poly(radialPts(cx, cy, r, [
        [0, 1.04], [48, 0.90], [82, 0.96], [116, 1.02],
        [142, 0.92], [166, 0.88], [180, 0.94], [194, 0.88],
        [218, 0.92], [244, 1.02], [278, 0.96], [312, 0.90]
      ]));
    }
    case 'beskar-visor': {
      // Angular Mandalorian Beskar helmet / crest contour
      return poly(radialPts(cx, cy, r, [
        [0, 0.96], [32, 0.98], [62, 1.0], [88, 0.9], [118, 0.86],
        [152, 0.94], [180, 1.04], [208, 0.94], [242, 0.86], [272, 0.9],
        [298, 1.0], [328, 0.98]
      ]));
    }
    case 'republic-wheel': {
      // 8-spoke Venator / Republic crest with 4 cardinal recessed notches
      const pairs = [];
      for (let i = 0; i < 4; i++) {
        const a = i * 90;
        pairs.push([a - 8, 0.85], [a + 8, 0.85], [a + 14, 1.0], [a + 45, 0.96], [a + 76, 1.0]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'cis-hex-bevel': {
      // Double-stepped CIS Separatist tactical hexagon
      const pairs = [];
      for (let i = 0; i < 6; i++) {
        const a = i * 60;
        pairs.push([a - 10, 0.98], [a + 10, 0.98], [a + 22, 0.86], [a + 38, 0.86]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'twin-orbit': {
      // Smooth wide orbital ellipse (Twin Suns horizon)
      return `M ${cx} ${(cy - r * 0.88).toFixed(1)} A ${(r * 1.04).toFixed(1)} ${(r * 0.88).toFixed(1)} 0 1 1 ${(cx - 0.01).toFixed(2)} ${(cy - r * 0.88).toFixed(1)} Z`;
    }
    case 'cryo-crystal': {
      // 6-point Hoth ice-crystal radar perimeter
      const pairs = [];
      for (let i = 0; i < 6; i++) {
        const a = i * 60;
        pairs.push([a, 1.03], [a + 16, 0.82], [a + 30, 0.91], [a + 44, 0.82]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'bunker-shield': {
      // Broad-shouldered Endor shield-bunker heptagon
      return poly(radialPts(cx, cy, r, [
        [0, 0.98], [42, 0.96], [78, 1.02], [122, 0.92], [160, 0.88],
        [200, 0.88], [238, 0.92], [282, 1.02], [318, 0.96]
      ]));
    }
    case 'cloud-disc': {
      // Sleek Bespin Cloud City saucer disc (curved lateral wings)
      return `M ${cx} ${(cy - r * 0.92).toFixed(1)}
        C ${(cx + r * 0.65).toFixed(1)} ${(cy - r * 0.92).toFixed(1)}, ${(cx + r * 1.06).toFixed(1)} ${(cy - r * 0.35).toFixed(1)}, ${(cx + r * 1.04).toFixed(1)} ${cy}
        C ${(cx + r * 1.06).toFixed(1)} ${(cy + r * 0.35).toFixed(1)}, ${(cx + r * 0.65).toFixed(1)} ${(cy + r * 0.92).toFixed(1)}, ${cx} ${(cy + r * 0.92).toFixed(1)}
        C ${(cx - r * 0.65).toFixed(1)} ${(cy + r * 0.92).toFixed(1)}, ${(cx - r * 1.06).toFixed(1)} ${(cy + r * 0.35).toFixed(1)}, ${(cx - r * 1.04).toFixed(1)} ${cy}
        C ${(cx - r * 1.06).toFixed(1)} ${(cy - r * 0.35).toFixed(1)}, ${(cx - r * 0.65).toFixed(1)} ${(cy - r * 0.92).toFixed(1)}, ${cx} ${(cy - r * 0.92).toFixed(1)} Z`;
    }
    case 'cyber-crosshair': {
      // Coruscant 1313 stepped octagon with 4 diagonal corner notches
      const pairs = [];
      for (let i = 0; i < 4; i++) {
        const a = i * 90 + 45;
        pairs.push([a - 18, 0.98], [a - 7, 0.84], [a + 7, 0.84], [a + 18, 0.98]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'hydro-pod': {
      // Smooth Kaminoan squircle cloning-pod curve
      const k = r * 0.96;
      const c = r * 0.56;
      return `M ${cx} ${cy - k}
        C ${cx + c} ${cy - k}, ${cx + k} ${cy - c}, ${cx + k} ${cy}
        C ${cx + k} ${cy + c}, ${cx + c} ${cy + k}, ${cx} ${cy + k}
        C ${cx - c} ${cy + k}, ${cx - k} ${cy + c}, ${cx - k} ${cy}
        C ${cx - k} ${cy - c}, ${cx - c} ${cy - k}, ${cx} ${cy - k} Z`;
    }
    case 'obsidian-shard': {
      // Tall sharp Mustafar volcanic spire / diamond
      return poly(radialPts(cx, cy, r, [
        [0, 1.05], [38, 0.84], [90, 0.92], [142, 0.84],
        [180, 1.05], [218, 0.84], [270, 0.92], [322, 0.84]
      ]));
    }
    case 'lothal-compass': {
      // 4-point Lothal Jedi Temple star-compass
      const pairs = [];
      for (let i = 0; i < 4; i++) {
        const a = i * 90;
        pairs.push([a, 1.04], [a + 24, 0.82], [a + 45, 0.92], [a + 66, 0.82]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    case 'fob-reticle': {
      // 12-sided Bounty Guild tracking fob with 4 deep cardinal target locks
      const pairs = [];
      for (let i = 0; i < 4; i++) {
        const a = i * 90;
        pairs.push([a - 5, 0.82], [a + 5, 0.82], [a + 18, 0.98], [a + 45, 0.98], [a + 72, 0.98]);
      }
      return poly(radialPts(cx, cy, r, pairs));
    }
    default:
      return poly(regular(12, 0, 0.96));
  }
}

function renderChronoOuterFrame(shape) {
  const frame = $('chrono-outer-frame');
  if (!frame) return;
  const d = getPerimeterPathD(shape, 130, 130, 118);
  frame.innerHTML = `<path class="dial-ring-outer" d="${d}" />`;
}

function renderPomoOuterRing(shape) {
  const svg = $('pomo-svg');
  if (!svg) return;
  const dOuter = getPerimeterPathD(shape, 120, 120, 102);
  const dInner = getPerimeterPathD(shape, 120, 120, 90);
  svg.innerHTML = `
    <path class="pomo-track" d="${dOuter}" />
    <path class="pomo-track-dashed" d="${dInner}" />
    <path id="pomo-progress-ring" class="pomo-progress" d="${dOuter}" />
  `;
  renderPomoDisplay();
}

function getMiniSliceCount() {
  const mins = Math.max(1, Math.round(pomoTotalSec / 60));
  for (const n of [8, 6, 5, 7, 4]) {
    if (mins >= n && mins % n === 0) return n;
  }
  if (mins <= 4) return 4;
  if (mins <= 10) return 5;
  if (mins <= 20) return 6;
  if (mins <= 35) return 5;
  return 8;
}

function renderMiniShapeSvg(shape) {
  const svg = $('mini-shape-svg');
  if (!svg) return;
  const d = getPerimeterPathD(shape, 90, 90, 74);
  const count = getMiniSliceCount();
  const radius = 120;

  let slicesHtml = '';
  for (let i = 0; i < count; i++) {
    const a1 = (i * 2 * Math.PI) / count;
    const a2 = ((i + 1) * 2 * Math.PI) / count;
    const x1 = 90 + Math.sin(a1) * radius;
    const y1 = 90 - Math.cos(a1) * radius;
    const x2 = 90 + Math.sin(a2) * radius;
    const y2 = 90 - Math.cos(a2) * radius;
    slicesHtml += `<polygon class="mini-slice" data-slice="${i}" points="90,90 ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" />`;
  }

  svg.innerHTML = `
    <defs>
      <clipPath id="mini-shape-clip"><path d="${d}" /></clipPath>
    </defs>
    <g clip-path="url(#mini-shape-clip)">
      ${slicesHtml}
    </g>
    <path d="${d}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5"/>
  `;
  updateMiniFillLevel();
}

function updateMiniFillLevel() {
  const rootDoc = pipWindow?.document || document;
  const slices = rootDoc.querySelectorAll('#mini-shape-svg .mini-slice');
  if (!slices.length) return;

  const totalSlices = slices.length;
  const elapsedFraction = pomoTotalSec > 0 ? Math.min(1, Math.max(0, 1 - pomoRemainingSec / pomoTotalSec)) : 0;

  if (pomoAwaitingContinue) {
    slices.forEach((s) => {
      s.classList.toggle('filled', true);
      s.classList.toggle('active-blink', false);
    });
    return;
  }

  const filledCount = Math.floor(elapsedFraction * totalSlices);
  slices.forEach((s, idx) => {
    const shouldBeFilled = idx < filledCount;
    const shouldBlink = idx === filledCount && pomoRunning;
    s.classList.toggle('filled', shouldBeFilled);
    s.classList.toggle('active-blink', shouldBlink);
  });
}

const MINI_PHASE_ICONS = {
  focus: {
    title: 'Focus',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
      <circle cx="12" cy="12" r="7"/>
      <line x1="12" y1="2" x2="12" y2="6"/>
      <line x1="12" y1="18" x2="12" y2="22"/>
      <line x1="2" y1="12" x2="6" y2="12"/>
      <line x1="18" y1="12" x2="22" y2="12"/>
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
    </svg>`
  },
  shortBreak: {
    title: 'Short Break',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
      <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" fill-opacity="0.35"/>
      <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" fill-opacity="0.35"/>
    </svg>`
  },
  longBreak: {
    title: 'Long Break',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="4" y="7" width="14" height="10" rx="1.5"/>
      <line x1="20" y1="10" x2="20" y2="14" stroke-width="2.5"/>
      <rect x="6.5" y="9.5" width="2.5" height="5" fill="currentColor"/>
      <rect x="10" y="9.5" width="2.5" height="5" fill="currentColor"/>
      <rect x="13.5" y="9.5" width="2.5" height="5" fill="currentColor"/>
    </svg>`
  }
};

function updatePomoHeaderTitle() {
  const theme = getThemeById(state.themeId);
  const map = {
    focus: theme.terminology.focus,
    shortBreak: theme.terminology.shortBreak,
    longBreak: theme.terminology.longBreak
  };
  $('pomo-panel-title').textContent = map[pomoMode].toUpperCase();
  $('pomo-cycle-counter').textContent = `CYCLE ${state.pomodoro.completedCycles} / ${state.pomodoro.cyclesBeforeLongBreak}`;

  const badge = $('mini-phase-badge');
  const icon = MINI_PHASE_ICONS[pomoMode] || MINI_PHASE_ICONS.focus;
  if (badge) {
    badge.innerHTML = icon.svg;
    badge.title = icon.title;
    badge.setAttribute('aria-label', icon.title);
    badge.dataset.phase = pomoMode;
  }
}

function setPomoMode(mode) {
  pomoRunning = false;
  pomoAwaitingContinue = false;
  clearInterval(pomoInterval);
  pomoMode = mode;

  document.querySelectorAll('.pomo-mode-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });

  const mins =
    mode === 'focus'
      ? state.pomodoro.focusMinutes
      : mode === 'shortBreak'
      ? state.pomodoro.shortBreakMinutes
      : state.pomodoro.longBreakMinutes;

  pomoTotalSec = mins * 60;
  pomoRemainingSec = pomoTotalSec;
  $('btn-pomo-start').textContent = 'Engage';
  $('btn-mini-action').textContent = 'Engage';
  $('pomo-status-text').textContent = 'STANDBY';
  $('mini-pomo-phase').classList.add('hidden');
  updatePomoHeaderTitle();
  renderMiniShapeSvg(getThemeById(state.themeId).miniShape || 'circle');
  renderPomoDisplay();
}

function renderPomoDisplay() {
  const m = Math.floor(pomoRemainingSec / 60);
  const s = pomoRemainingSec % 60;
  const formatted = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  $('pomo-display').textContent = formatted;

  const ring = $('pomo-progress-ring');
  if (ring) {
    const len = typeof ring.getTotalLength === 'function' ? ring.getTotalLength() : CIRCUMFERENCE;
    ring.style.strokeDasharray = `${len}`;
    const fraction = pomoTotalSec > 0 ? pomoRemainingSec / pomoTotalSec : 0;
    ring.style.strokeDashoffset = `${len * (1 - fraction)}`;
  }
  updateMiniFillLevel();
}

function togglePomodoro() {
  if (pomoRunning) {
    pomoRunning = false;
    clearInterval(pomoInterval);
    $('btn-pomo-start').textContent = 'Resume';
    $('btn-mini-action').textContent = 'Resume';
    $('pomo-status-text').textContent = 'PAUSED';
    $('mini-pomo-phase').classList.add('hidden');
    updateMiniFillLevel();
    tacticalAudio.click();
    return;
  }

  pomoRunning = true;
  pomoAwaitingContinue = false;
  $('btn-pomo-start').textContent = 'Pause';
  $('btn-mini-action').textContent = 'Pause';
  const statusLabel = pomoMode === 'focus' ? 'ENGAGED' : 'RECOVERY';
  $('pomo-status-text').textContent = statusLabel;
  $('mini-pomo-phase').classList.add('hidden');
  updateMiniFillLevel();
  tacticalAudio.startFocus(pomoMode !== 'focus');

  pomoInterval = setInterval(() => {
    if (pomoRemainingSec > 0) {
      pomoRemainingSec--;
      renderPomoDisplay();
    } else {
      completePomodoroPhase();
    }
  }, 1000);
}

function completePomodoroPhase() {
  pomoRunning = false;
  clearInterval(pomoInterval);
  const wasFocus = pomoMode === 'focus';
  tacticalAudio.completeCycle(wasFocus);

  const theme = getThemeById(state.themeId);
  if (wasFocus) {
    state.pomodoro.completedCycles += 1;
    saveState(state);
    const isLong = state.pomodoro.completedCycles % state.pomodoro.cyclesBeforeLongBreak === 0;
    triggerAlert(`${theme.terminology.focus} complete. Initiating ${isLong ? theme.terminology.longBreak : theme.terminology.shortBreak}.`, false);
    setPomoMode(isLong ? 'longBreak' : 'shortBreak');
  } else {
    triggerAlert(`Break interval complete. Ready for ${theme.terminology.focus}.`, false);
    setPomoMode('focus');
  }

  if (state.pomodoro.autoStartNext) {
    togglePomodoro();
  } else {
    pomoAwaitingContinue = true;
    $('btn-pomo-start').textContent = 'Continue';
    $('btn-mini-action').textContent = 'Continue';
    $('pomo-status-text').textContent = 'COMPLETE // CONTINUE';
    $('mini-pomo-phase').textContent = 'COMPLETE';
    $('mini-pomo-phase').classList.remove('hidden');
    updateMiniFillLevel();
  }
}

// ==========================================
// 4. REMINDERS & NOTIFICATIONS
// ==========================================
function triggerAlert(message, playSound = true, priority = 'medium') {
  $('alert-message').textContent = message;
  $('alert-banner').classList.remove('hidden');
  if (playSound) tacticalAudio.reminderAlert(priority);

  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification('CHRONO // Priority Transmission', {
        body: message,
        icon: './icons/icon-192.svg'
      });
    } catch {
      // Ignore if browser blocks background notification constructor
    }
  }
}

function checkReminders() {
  const now = new Date();
  const todayStr = formatDateStr(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();

  // Check Tasks
  let changed = false;
  for (const task of state.tasks) {
    if (task.completed) continue;
    const occs = expandOccurrencesForDate(task.recurrence, todayStr, task.dueTime, 15);
    for (const occ of occs) {
      const dueM = timeToMinutes(occ.startTime);
      const lead = Number(task.remindLeadMinutes) || 0;
      const triggerM = dueM - lead;
      const key = `${todayStr}|${occ.startTime}`;
      if (nowMins === triggerM && task.notifiedKey !== key) {
        task.notifiedKey = key;
        changed = true;
        triggerAlert(`TASK REMINDER (${occ.startTime}): ${task.title}`, true, task.priority);
      }
    }
  }
  if (changed) saveState(state);
}

function updateNotificationUI() {
  const dot = $('notify-dot');
  const label = $('notify-label');
  if (!('Notification' in window)) {
    label.textContent = 'Alerts: N/A';
    return;
  }
  if (Notification.permission === 'granted') {
    dot.classList.add('granted');
    label.textContent = 'Alerts: ON';
  } else {
    dot.classList.remove('granted');
    label.textContent = 'Enable Alerts';
  }
}

// ==========================================
// 5. RENDERING: COMMAND, SCHEDULER, TEMPLATES, TASKS
// ==========================================
function renderAllLists() {
  renderCommandQuickFeed();
  renderDailyTimeline();
  renderTemplatesList();
  renderTasksList();
}

function renderCommandQuickFeed() {
  const todayStr = formatDateStr(new Date());
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const blocks = getExpandedBlocksForDate(todayStr);

  const blkWrap = $('command-today-blocks');
  blkWrap.innerHTML = blocks.length
    ? blocks
        .map((b) => {
          const isNow = nowMins >= timeToMinutes(b.occStart) && nowMins < timeToMinutes(b.occEnd);
          return `
            <div class="item-card ${isNow ? 'is-now' : ''}">
              <div>
                <div class="item-title">${escapeHtml(b.title)}</div>
                <div class="item-meta">${b.occStart} – ${b.occEnd} · ${escapeHtml(b.category.toUpperCase())}</div>
              </div>
              ${b.linkedPomodoro ? `<button class="hud-btn hud-btn-sm" data-launch-pomo="${b.durationMinutes}">Focus</button>` : ''}
            </div>
          `;
        })
        .join('')
    : `<div class="item-meta">No routine blocks scheduled for today.</div>`;

  blkWrap.querySelectorAll('[data-launch-pomo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setPomoMode('focus');
      togglePomodoro();
    });
  });

  const pendingTasks = state.tasks.filter((t) => !t.completed).slice(0, 5);
  const tskWrap = $('command-priority-tasks');
  tskWrap.innerHTML = pendingTasks.length
    ? pendingTasks
        .map(
          (t) => `
          <div class="item-card">
            <div>
              <div class="item-title">
                <span class="priority-pill priority-${t.priority}">${t.priority}</span>
                ${escapeHtml(t.title)}
              </div>
              <div class="item-meta">${t.dueTime} · ${escapeHtml(describeRecurrence(t.recurrence))}</div>
            </div>
            <button class="hud-btn hud-btn-sm" data-complete-task="${t.id}">Done</button>
          </div>
        `
        )
        .join('')
    : `<div class="item-meta">All priority directives cleared.</div>`;

  tskWrap.querySelectorAll('[data-complete-task]').forEach((btn) => {
    btn.addEventListener('click', () => toggleTaskComplete(btn.dataset.completeTask));
  });
}

function renderDailyTimeline() {
  $('sched-date-picker').value = selectedSchedDate;
  const blocks = getExpandedBlocksForDate(selectedSchedDate);
  const now = new Date();
  const isToday = selectedSchedDate === formatDateStr(now);
  const nowMins = now.getHours() * 60 + now.getMinutes();

  const container = $('daily-timeline-list');
  if (!blocks.length) {
    container.innerHTML = `<div class="item-meta">No routine blocks match ${selectedSchedDate}. Add a block or deploy a schedule template.</div>`;
    return;
  }

  container.innerHTML = blocks
    .map((b) => {
      const isNow = isToday && nowMins >= timeToMinutes(b.occStart) && nowMins < timeToMinutes(b.occEnd);
      return `
        <div class="item-card ${isNow ? 'is-now' : ''}">
          <div>
            <div class="item-title">${escapeHtml(b.title)}</div>
            <div class="item-meta">${b.occStart} – ${b.occEnd} (${b.durationMinutes}m) · ${escapeHtml(describeRecurrence(b.recurrence))}</div>
          </div>
          <div class="item-actions">
            <button class="hud-btn hud-btn-sm" data-edit-block="${b.id}">Edit</button>
            <button class="hud-btn hud-btn-sm hud-btn-danger" data-del-block="${b.id}">Del</button>
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-edit-block]').forEach((btn) => {
    btn.addEventListener('click', () => openEditorModal('activeBlock', btn.dataset.editBlock));
  });
  container.querySelectorAll('[data-del-block]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeBlocks = state.activeBlocks.filter((b) => b.id !== btn.dataset.delBlock);
      saveState(state);
      renderAllLists();
    });
  });
}

function renderTemplatesList() {
  const container = $('templates-list');
  if (!state.templates.length) {
    container.innerHTML = `<div class="item-meta">No routine templates saved yet.</div>`;
    return;
  }

  container.innerHTML = state.templates
    .map((tpl) => {
      const blocksHtml = tpl.blocks
        .map(
          (b) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:rgba(0,0,0,0.22);border-left:2px solid var(--accent-secondary);margin-top:6px;font-size:0.78rem;">
            <div>
              <strong>${escapeHtml(b.title)}</strong>
              <span style="color:var(--text-secondary);margin-left:6px;">${b.startTime} (${b.durationMinutes}m) · ${escapeHtml(describeRecurrence(b.recurrence))}</span>
            </div>
            <div style="display:flex;gap:4px;">
              <button class="hud-btn hud-btn-sm" data-edit-tpl-blk="${tpl.id}|${b.id}">Edit</button>
              <button class="hud-btn hud-btn-sm hud-btn-danger" data-del-tpl-blk="${tpl.id}|${b.id}">X</button>
            </div>
          </div>
        `
        )
        .join('');

      return `
        <div class="item-card" style="flex-direction:column;align-items:stretch;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
            <div>
              <div class="item-title">${escapeHtml(tpl.name)}</div>
              <div class="item-meta">${escapeHtml(tpl.description || '')} (${tpl.blocks.length} blocks)</div>
            </div>
            <div class="item-actions">
              <button class="hud-btn hud-btn-sm hud-btn-primary" data-apply-tpl="${tpl.id}">Deploy</button>
              <button class="hud-btn hud-btn-sm" data-add-tpl-blk="${tpl.id}">+ Block</button>
              <button class="hud-btn hud-btn-sm hud-btn-danger" data-del-tpl="${tpl.id}">Delete</button>
            </div>
          </div>
          <div>${blocksHtml}</div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-apply-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => applyTemplateToActive(btn.dataset.applyTpl));
  });
  container.querySelectorAll('[data-add-tpl-blk]').forEach((btn) => {
    btn.addEventListener('click', () => openEditorModal('templateBlock', null, btn.dataset.addTplBlk));
  });
  container.querySelectorAll('[data-del-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.templates = state.templates.filter((t) => t.id !== btn.dataset.delTpl);
      saveState(state);
      renderAllLists();
    });
  });
  container.querySelectorAll('[data-edit-tpl-blk]').forEach((btn) => {
    const [tplId, blkId] = btn.dataset.editTplBlk.split('|');
    btn.addEventListener('click', () => openEditorModal('templateBlock', blkId, tplId));
  });
  container.querySelectorAll('[data-del-tpl-blk]').forEach((btn) => {
    const [tplId, blkId] = btn.dataset.delTplBlk.split('|');
    btn.addEventListener('click', () => {
      const tpl = state.templates.find((t) => t.id === tplId);
      if (tpl) {
        tpl.blocks = tpl.blocks.filter((b) => b.id !== blkId);
        saveState(state);
        renderAllLists();
      }
    });
  });
}

function applyTemplateToActive(tplId) {
  const tpl = state.templates.find((t) => t.id === tplId);
  if (!tpl) return;
  const replace = confirm(`Deploy "${tpl.name}"?\n\nOK = Replace current active schedule\nCancel = Merge into current active schedule`);
  const cloned = tpl.blocks.map((b) => ({
    ...JSON.parse(JSON.stringify(b)),
    id: uid('act')
  }));
  state.activeBlocks = replace ? cloned : [...state.activeBlocks, ...cloned];
  saveState(state);
  renderAllLists();
  triggerAlert(`Routine template "${tpl.name}" deployed to active schedule.`);
}

function renderTasksList() {
  const filter = $('task-filter').value;
  const list = state.tasks.filter((t) => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const container = $('tasks-list');
  if (!list.length) {
    container.innerHTML = `<div class="item-meta">No directives match the selected filter.</div>`;
    return;
  }

  container.innerHTML = list
    .map(
      (t) => `
      <div class="item-card ${t.completed ? 'completed' : ''}">
        <div>
          <div class="item-title">
            <span class="priority-pill priority-${t.priority}">${t.priority}</span>
            ${escapeHtml(t.title)}
          </div>
          <div class="item-meta">Due ${t.dueTime} · Alert ${t.remindLeadMinutes}m prior · ${escapeHtml(describeRecurrence(t.recurrence))}</div>
        </div>
        <div class="item-actions">
          <button class="hud-btn hud-btn-sm" data-toggle-task="${t.id}">${t.completed ? 'Reopen' : 'Complete'}</button>
          <button class="hud-btn hud-btn-sm" data-edit-task="${t.id}">Edit</button>
          <button class="hud-btn hud-btn-sm hud-btn-danger" data-del-task="${t.id}">Del</button>
        </div>
      </div>
    `
    )
    .join('');

  container.querySelectorAll('[data-toggle-task]').forEach((b) => {
    b.addEventListener('click', () => toggleTaskComplete(b.dataset.toggleTask));
  });
  container.querySelectorAll('[data-edit-task]').forEach((b) => {
    b.addEventListener('click', () => openEditorModal('task', b.dataset.editTask));
  });
  container.querySelectorAll('[data-del-task]').forEach((b) => {
    b.addEventListener('click', () => {
      state.tasks = state.tasks.filter((t) => t.id !== b.dataset.delTask);
      saveState(state);
      renderAllLists();
    });
  });
}

function toggleTaskComplete(taskId) {
  const t = state.tasks.find((x) => x.id === taskId);
  if (t) {
    t.completed = !t.completed;
    if (t.completed) tacticalAudio.taskDone();
    else tacticalAudio.click();
    saveState(state);
    renderAllLists();
  }
}

// ==========================================
// 6. EDITOR MODAL & RECURRENCE BUILDER
// ==========================================
function openEditorModal(kind, itemId = null, templateId = null) {
  $('edit-kind').value = kind;
  $('edit-id').value = itemId || '';
  $('edit-template-id').value = templateId || '';

  const isTask = kind === 'task';
  $('field-duration').classList.toggle('hidden', isTask);
  $('field-category').classList.toggle('hidden', isTask);
  $('field-linked-pomo').classList.toggle('hidden', isTask);
  $('field-priority').classList.toggle('hidden', !isTask);
  $('field-lead').classList.toggle('hidden', !isTask);

  $('modal-title').textContent = itemId
    ? isTask ? 'EDIT TASK REMINDER' : 'EDIT ROUTINE TIME BLOCK'
    : isTask ? 'NEW TASK REMINDER' : 'NEW ROUTINE TIME BLOCK';

  let item = null;
  if (itemId) {
    if (kind === 'task') item = state.tasks.find((t) => t.id === itemId);
    else if (kind === 'activeBlock') item = state.activeBlocks.find((b) => b.id === itemId);
    else if (kind === 'templateBlock') {
      const tpl = state.templates.find((t) => t.id === templateId);
      item = tpl?.blocks.find((b) => b.id === itemId);
    }
  }

  $('edit-title').value = item?.title || '';
  $('edit-time').value = isTask ? (item?.dueTime || '09:00') : (item?.startTime || '09:00');
  $('edit-duration').value = item?.durationMinutes || 30;
  $('edit-category').value = item?.category || 'focus';
  $('edit-linked-pomo').checked = Boolean(item?.linkedPomodoro);
  $('edit-priority').value = item?.priority || 'medium';
  $('edit-lead').value = String(item?.remindLeadMinutes ?? 10);

  const rec = item?.recurrence || {
    type: 'daily',
    interval: 1,
    dailyFilter: 'all',
    startDate: selectedSchedDate,
    endType: 'never'
  };

  $('rec-type').value = rec.type || 'daily';
  $('rec-interval').value = rec.interval || 1;
  $('rec-start-date').value = rec.startDate || selectedSchedDate;
  $('rec-end-type').value = rec.endType || 'never';
  $('rec-end-date').value = rec.endDate || '';
  $('rec-win-start').value = rec.hourlyWindow?.start || '08:00';
  $('rec-win-end').value = rec.hourlyWindow?.end || '20:00';
  $('rec-times-list').value = (rec.timesOfDay || ['08:00', '12:30', '17:00']).join(', ');
  $('rec-daily-filter').value = rec.dailyFilter || 'all';
  $('rec-monthly-mode').value = rec.monthlyMode || 'day_of_month';
  $('rec-dom').value = rec.dayOfMonth || '1';
  $('rec-nth-week').value = String(rec.nthWeek ?? 1);
  $('rec-nth-weekday').value = String(rec.nthWeekday ?? 1);

  const activeDays = new Set(rec.daysOfWeek || [1, 3, 5]);
  document.querySelectorAll('#rec-weekdays .day-pill').forEach((p) => {
    p.classList.toggle('active', activeDays.has(Number(p.dataset.day)));
  });

  syncRecurrenceUI();
  $('editor-modal').classList.remove('hidden');
}

function buildRecurrenceFromForm() {
  const type = $('rec-type').value;
  const daysOfWeek = Array.from(document.querySelectorAll('#rec-weekdays .day-pill.active')).map((p) =>
    Number(p.dataset.day)
  );
  const timesOfDay = $('rec-times-list').value
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^\d{2}:\d{2}$/.test(s));

  const domRaw = $('rec-dom').value.trim().toLowerCase();
  const dayOfMonth = domRaw === 'last' ? 'last' : Math.max(1, Math.min(31, Number(domRaw) || 1));

  return {
    type,
    interval: Math.max(1, Number($('rec-interval').value) || 1),
    startDate: $('rec-start-date').value || formatDateStr(new Date()),
    endType: $('rec-end-type').value,
    endDate: $('rec-end-date').value || '',
    hourlyWindow: {
      start: $('rec-win-start').value || '08:00',
      end: $('rec-win-end').value || '20:00'
    },
    timesOfDay: timesOfDay.length ? timesOfDay : ['09:00'],
    dailyFilter: $('rec-daily-filter').value,
    daysOfWeek,
    monthlyMode: $('rec-monthly-mode').value,
    dayOfMonth,
    nthWeek: Number($('rec-nth-week').value),
    nthWeekday: Number($('rec-nth-weekday').value)
  };
}

function syncRecurrenceUI() {
  const type = $('rec-type').value;
  $('rec-sub-hourly').classList.toggle('hidden', type !== 'hourly');
  $('rec-sub-times').classList.toggle('hidden', type !== 'times_per_day');
  $('rec-sub-daily').classList.toggle('hidden', type !== 'daily');
  $('rec-sub-weekly').classList.toggle('hidden', type !== 'weekly');
  $('rec-sub-monthly').classList.toggle('hidden', type !== 'monthly');
  $('rec-interval-wrap').classList.toggle('hidden', type === 'once' || type === 'times_per_day');

  const endType = $('rec-end-type').value;
  $('rec-end-date-wrap').classList.toggle('hidden', endType !== 'on_date');

  const mMode = $('rec-monthly-mode').value;
  $('rec-dom-wrap').classList.toggle('hidden', mMode !== 'day_of_month');
  $('rec-nth-wrap').classList.toggle('hidden', mMode !== 'nth_weekday');
  $('rec-nth-wd-wrap').classList.toggle('hidden', mMode !== 'nth_weekday');

  $('recurrence-preview-text').textContent = describeRecurrence(buildRecurrenceFromForm());
}

// ==========================================
// 7. EVENT WIRING & INITIALIZATION
// ==========================================
function wireEvents() {
  // Navigation
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      tacticalAudio.click();
      document.querySelectorAll('.nav-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.view-section').forEach((v) => v.classList.remove('active'));
      tab.classList.add('active');
      $(`view-${tab.dataset.view}`).classList.add('active');
    });
  });

  // Top Controls
  $('btn-sound-toggle').textContent = `Audio: ${state.soundEnabled ? 'ON' : 'OFF'}`;
  tacticalAudio.enabled = state.soundEnabled;
  tacticalAudio.setCategories(state.sfxSettings);
  $('btn-sound-toggle').addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    tacticalAudio.enabled = state.soundEnabled;
    $('btn-sound-toggle').textContent = `Audio: ${state.soundEnabled ? 'ON' : 'OFF'}`;
    saveState(state);
  });

  const sfxMap = [
    ['btn-sfx-clicks', 'clicks'],
    ['btn-sfx-pomo', 'pomodoro'],
    ['btn-sfx-alerts', 'reminders']
  ];
  const syncSfxPills = () => {
    for (const [btnId, key] of sfxMap) {
      const btn = $(btnId);
      if (btn) btn.classList.toggle('active', Boolean(state.sfxSettings[key]));
    }
  };
  syncSfxPills();
  for (const [btnId, key] of sfxMap) {
    $(btnId).addEventListener('click', () => {
      state.sfxSettings[key] = !state.sfxSettings[key];
      tacticalAudio.setCategories(state.sfxSettings);
      syncSfxPills();
      saveState(state);
      if (state.sfxSettings[key]) {
        if (key === 'clicks') tacticalAudio.click();
        else if (key === 'pomodoro') tacticalAudio.startFocus(true);
        else if (key === 'reminders') tacticalAudio.taskDone();
      }
    });
  }

  $('btn-clock-format').textContent = state.clock24h ? '24H' : '12H';
  $('btn-clock-format').addEventListener('click', () => {
    state.clock24h = !state.clock24h;
    $('btn-clock-format').textContent = state.clock24h ? '24H' : '12H';
    saveState(state);
    updateChronometer();
  });

  $('btn-notify-perm').addEventListener('click', async () => {
    if ('Notification' in window) {
      await Notification.requestPermission();
      updateNotificationUI();
    }
  });

  $('btn-alert-dismiss').addEventListener('click', () => {
    $('alert-banner').classList.add('hidden');
  });

  // Pomodoro Controls
  document.querySelectorAll('.pomo-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tacticalAudio.click();
      setPomoMode(btn.dataset.mode);
    });
  });
  $('btn-pomo-start').addEventListener('click', togglePomodoro);
  $('btn-pomo-reset').addEventListener('click', () => setPomoMode(pomoMode));
  $('btn-pomo-skip').addEventListener('click', completePomodoroPhase);

  // Mini HUD / Always-On-Top Document PiP Controls
  async function enterMiniMode() {
    tacticalAudio.click();
    const miniDeck = $('mini-deck');
    const alertBanner = $('alert-banner');

    if ('documentPictureInPicture' in window && !pipWindow) {
      try {
        pipWindow = await Promise.race([
          window.documentPictureInPicture.requestWindow({ width: 224, height: 248 }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('PiP timeout')), 800))
        ]);

        // Copy stylesheets & theme CSS variables into the PiP window
        [...document.styleSheets].forEach((sheet) => {
          try {
            const cssRules = [...sheet.cssRules].map((r) => r.cssText).join('\n');
            const style = pipWindow.document.createElement('style');
            style.textContent = cssRules;
            pipWindow.document.head.appendChild(style);
          } catch {
            if (sheet.href) {
              const link = pipWindow.document.createElement('link');
              link.rel = 'stylesheet';
              link.href = sheet.href;
              pipWindow.document.head.appendChild(link);
            }
          }
        });

        const theme = getThemeById(state.themeId);
        for (const [k, v] of Object.entries(theme.palette)) {
          pipWindow.document.documentElement.style.setProperty(k, v);
        }

        const openedAt = Date.now();
        pipWindow.document.body.className = 'pip-mode';
        miniDeck.classList.remove('hidden');
        pipWindow.document.body.append(alertBanner, miniDeck);

        pipWindow.addEventListener('pagehide', () => {
          const autoClosed = Date.now() - openedAt < 500;
          const shell = document.querySelector('.app-shell');
          const nav = document.querySelector('.nav-rail');
          if (shell && nav) {
            shell.insertBefore(alertBanner, nav);
            shell.appendChild(miniDeck);
          }
          pipWindow = null;
          if (autoClosed) {
            document.body.classList.add('is-minimized');
            miniDeck.classList.remove('hidden');
          } else {
            miniDeck.classList.add('hidden');
            document.body.classList.remove('is-minimized');
          }
        });
        return;
      } catch {
        pipWindow = null;
      }
    }

    // Fallback: in-page bottom-right mini dock
    document.body.classList.add('is-minimized');
    miniDeck.classList.remove('hidden');
  }

  function exitMiniMode() {
    tacticalAudio.click();
    if (pipWindow) {
      pipWindow.close();
      return;
    }
    document.body.classList.remove('is-minimized');
    $('mini-deck').classList.add('hidden');
  }

  $('btn-minimize').addEventListener('click', enterMiniMode);
  $('btn-expand').addEventListener('click', exitMiniMode);
  $('btn-mini-action').addEventListener('click', togglePomodoro);
  $('btn-mini-reset').addEventListener('click', () => setPomoMode(pomoMode));
  $('btn-mini-skip').addEventListener('click', completePomodoroPhase);

  $('inp-pomo-focus').value = state.pomodoro.focusMinutes;
  $('inp-pomo-short').value = state.pomodoro.shortBreakMinutes;
  $('inp-pomo-long').value = state.pomodoro.longBreakMinutes;
  $('chk-pomo-auto').checked = state.pomodoro.autoStartNext;

  ['inp-pomo-focus', 'inp-pomo-short', 'inp-pomo-long', 'chk-pomo-auto'].forEach((id) => {
    $(id).addEventListener('change', () => {
      state.pomodoro.focusMinutes = Math.max(1, Number($('inp-pomo-focus').value) || 25);
      state.pomodoro.shortBreakMinutes = Math.max(1, Number($('inp-pomo-short').value) || 5);
      state.pomodoro.longBreakMinutes = Math.max(1, Number($('inp-pomo-long').value) || 15);
      state.pomodoro.autoStartNext = $('chk-pomo-auto').checked;
      saveState(state);
      if (!pomoRunning) setPomoMode(pomoMode);
    });
  });

  // Date Nav
  $('sched-date-picker').addEventListener('change', (e) => {
    if (e.target.value) {
      selectedSchedDate = e.target.value;
      renderDailyTimeline();
    }
  });
  $('btn-date-prev').addEventListener('click', () => {
    const d = parseDateStr(selectedSchedDate);
    d.setDate(d.getDate() - 1);
    selectedSchedDate = formatDateStr(d);
    renderDailyTimeline();
  });
  $('btn-date-next').addEventListener('click', () => {
    const d = parseDateStr(selectedSchedDate);
    d.setDate(d.getDate() + 1);
    selectedSchedDate = formatDateStr(d);
    renderDailyTimeline();
  });
  $('btn-date-today').addEventListener('click', () => {
    selectedSchedDate = formatDateStr(new Date());
    renderDailyTimeline();
  });

  // Add Buttons
  $('btn-add-block').addEventListener('click', () => openEditorModal('activeBlock'));
  $('btn-add-task').addEventListener('click', () => openEditorModal('task'));
  $('btn-quick-add-task').addEventListener('click', () => openEditorModal('task'));
  $('task-filter').addEventListener('change', renderTasksList);

  $('btn-new-template').addEventListener('click', () => {
    const name = prompt('Enter Routine Template Name:');
    if (!name) return;
    const desc = prompt('Optional description:') || '';
    state.templates.push({ id: uid('tpl'), name: name.trim(), description: desc.trim(), blocks: [] });
    saveState(state);
    renderTemplatesList();
  });

  $('btn-save-as-template').addEventListener('click', () => {
    const name = prompt('Save current active schedule as template named:');
    if (!name) return;
    state.templates.push({
      id: uid('tpl'),
      name: name.trim(),
      description: 'Saved from active schedule',
      blocks: state.activeBlocks.map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid('blk') }))
    });
    saveState(state);
    renderTemplatesList();
  });

  // Modal Controls
  $('btn-modal-close').addEventListener('click', () => $('editor-modal').classList.add('hidden'));
  $('btn-modal-cancel').addEventListener('click', () => $('editor-modal').classList.add('hidden'));

  document.querySelectorAll('#rec-weekdays .day-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
      syncRecurrenceUI();
    });
  });

  ['rec-type', 'rec-interval', 'rec-start-date', 'rec-end-type', 'rec-end-date',
   'rec-win-start', 'rec-win-end', 'rec-times-list', 'rec-daily-filter',
   'rec-monthly-mode', 'rec-dom', 'rec-nth-week', 'rec-nth-weekday'].forEach((id) => {
    $(id).addEventListener('input', syncRecurrenceUI);
    $(id).addEventListener('change', syncRecurrenceUI);
  });

  $('editor-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const kind = $('edit-kind').value;
    const id = $('edit-id').value;
    const tplId = $('edit-template-id').value;
    const recurrence = buildRecurrenceFromForm();

    if (kind === 'task') {
      const payload = {
        id: id || uid('tsk'),
        title: $('edit-title').value.trim(),
        priority: $('edit-priority').value,
        dueDate: recurrence.startDate,
        dueTime: $('edit-time').value,
        remindLeadMinutes: Number($('edit-lead').value) || 0,
        completed: false,
        notifiedKey: '',
        recurrence
      };
      if (id) {
        const idx = state.tasks.findIndex((t) => t.id === id);
        if (idx >= 0) payload.completed = state.tasks[idx].completed;
        state.tasks[idx] = payload;
      } else {
        state.tasks.push(payload);
      }
    } else {
      const payload = {
        id: id || uid('blk'),
        title: $('edit-title').value.trim(),
        startTime: $('edit-time').value,
        durationMinutes: Math.max(5, Number($('edit-duration').value) || 30),
        category: $('edit-category').value,
        linkedPomodoro: $('edit-linked-pomo').checked,
        recurrence
      };
      if (kind === 'activeBlock') {
        if (id) {
          const idx = state.activeBlocks.findIndex((b) => b.id === id);
          if (idx >= 0) state.activeBlocks[idx] = payload;
        } else {
          state.activeBlocks.push(payload);
        }
      } else if (kind === 'templateBlock') {
        const tpl = state.templates.find((t) => t.id === tplId);
        if (tpl) {
          if (id) {
            const idx = tpl.blocks.findIndex((b) => b.id === id);
            if (idx >= 0) tpl.blocks[idx] = payload;
          } else {
            tpl.blocks.push(payload);
          }
        }
      }
    }

    saveState(state);
    $('editor-modal').classList.add('hidden');
    renderAllLists();
  });

  // System & Backup Modal
  $('btn-backup').addEventListener('click', () => $('system-modal').classList.remove('hidden'));
  $('btn-sys-close').addEventListener('click', () => $('system-modal').classList.add('hidden'));

  $('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chrono-backup-${formatDateStr(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  $('inp-import-json').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      state = { ...getDefaultState(), ...parsed };
      saveState(state);
      applyTheme(state.themeId);
      renderAllLists();
      $('system-modal').classList.add('hidden');
      triggerAlert('Holocron backup imported successfully.');
    } catch {
      alert('Invalid JSON backup file.');
    }
  });

  $('btn-reset-defaults').addEventListener('click', () => {
    if (!confirm('Reset all tasks, templates, and settings to defaults?')) return;
    state = getDefaultState();
    saveState(state);
    applyTheme(state.themeId);
    renderAllLists();
    $('system-modal').classList.add('hidden');
  });

  // PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('btn-install-app').classList.remove('hidden');
  });

  $('btn-install-app').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    $('btn-install-app').classList.add('hidden');
  });
}

// ==========================================
// BOOTSTRAP
// ==========================================
buildChronoTicks();
applyTheme(state.themeId);
setPomoMode('focus');
wireEvents();
renderAllLists();
updateNotificationUI();
updateChronometer();

setInterval(updateChronometer, 1000);
setInterval(checkReminders, 15000);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
