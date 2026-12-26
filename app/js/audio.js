// Star Wars Tactical Audio Engine (Katsarn SFX .wav + Web Audio synth fallback)

const SFX_FILES = {
  click: './assets/audio/consoleTypeConfirm_01.wav',
  select: './assets/audio/int_GEN_selThermDet_01.wav',
  startFocus: './assets/audio/fol_GEN_ccFol_HUDcomnd_01.wav',
  startBreak: './assets/audio/SW02_UX_Navigation_MatchmakingSuccess_02.wav',
  completeFocus: './assets/audio/SW02_UX_EOR_Victory_02.wav',
  completeBreak: './assets/audio/end_1.wav',
  reminderNormal: './assets/audio/drd_GEN_r5_whistle_01.wav',
  reminderOk: './assets/audio/drd_GEN_r5_OK_01.wav',
  reminderCritical: './assets/audio/drd_GEN_r5_angry_01.wav'
};

class TacticalAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.categories = {
      clicks: true,
      pomodoro: true,
      reminders: true
    };
    this.cache = new Map();
  }

  setCategories(cats) {
    this.categories = { ...this.categories, ...(cats || {}) };
  }

  _playFile(key, volume = 0.42, fallbackFn = null) {
    if (!this.enabled) return;
    const src = SFX_FILES[key];
    if (!src) {
      if (fallbackFn) fallbackFn();
      return;
    }
    try {
      let base = this.cache.get(key);
      if (!base) {
        base = new Audio(src);
        base.preload = 'auto';
        this.cache.set(key, base);
      }
      const inst = base.cloneNode();
      inst.volume = volume;
      const p = inst.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (fallbackFn) fallbackFn();
        });
      }
    } catch {
      if (fallbackFn) fallbackFn();
    }
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq = 660, duration = 0.08, type = 'sine', volume = 0.06, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    if (!this.enabled || !this.categories.clicks) return;
    this._playFile('click', 0.35, () => this.playTone(980, 0.035, 'triangle', 0.03));
  }

  select() {
    if (!this.enabled || !this.categories.clicks) return;
    this._playFile('select', 0.35, () => this.playTone(760, 0.04, 'triangle', 0.03));
  }

  startFocus(isBreak = false) {
    if (!this.enabled || !this.categories.pomodoro) return;
    this._playFile(isBreak ? 'startBreak' : 'startFocus', 0.45, () => {
      this.playTone(440, 0.09, 'sine', 0.06, 0);
      this.playTone(660, 0.12, 'sine', 0.06, 0.08);
      this.playTone(880, 0.16, 'triangle', 0.05, 0.16);
    });
  }

  completeCycle(wasFocus = true) {
    if (!this.enabled || !this.categories.pomodoro) return;
    this._playFile(wasFocus ? 'completeFocus' : 'completeBreak', 0.48, () => {
      this.playTone(880, 0.12, 'sine', 0.08, 0);
      this.playTone(660, 0.12, 'sine', 0.07, 0.13);
      this.playTone(990, 0.24, 'triangle', 0.08, 0.26);
    });
  }

  reminderAlert(priority = 'medium') {
    if (!this.enabled || !this.categories.reminders) return;
    const key = priority === 'critical' ? 'reminderCritical' : 'reminderNormal';
    this._playFile(key, 0.45, () => {
      this.playTone(740, 0.1, 'square', 0.04, 0);
      this.playTone(987, 0.14, 'sine', 0.06, 0.12);
      this.playTone(740, 0.1, 'square', 0.04, 0.28);
      this.playTone(1174, 0.22, 'sine', 0.07, 0.4);
    });
  }

  taskDone() {
    if (!this.enabled || !this.categories.reminders) return;
    this._playFile('reminderOk', 0.38, () => this.playTone(980, 0.05, 'triangle', 0.04));
  }
}

export const tacticalAudio = new TacticalAudio();
