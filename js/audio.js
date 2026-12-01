// ============================================================
//  Procedural audio. Synth drones, distant bells, and the sounds
//  of things being opened.
// ============================================================

const NOTE = { c: 261.63, d: 293.66, e: 329.63, f: 349.23, g: 392.00, a: 440.00, b: 493.88 };
const SCALES = {
  wood:    [NOTE.d, NOTE.f, NOTE.g, NOTE.a, NOTE.c / 2, NOTE.d / 2],
  village: [NOTE.a, NOTE.c, NOTE.d, NOTE.e, NOTE.g / 2, NOTE.a / 2],
  keep:    [NOTE.c, NOTE.d, NOTE.f, NOTE.g, NOTE.a / 2, NOTE.c / 2],
  temple:  [NOTE.e, NOTE.g, NOTE.a, NOTE.b, NOTE.d / 2, NOTE.e / 2],
  cave:    [NOTE.c, NOTE.d, NOTE.f, NOTE.a / 2, NOTE.c / 2, NOTE.d / 2],
  kingdom: [NOTE.f, NOTE.g, NOTE.a, NOTE.c / 2, NOTE.d / 2, NOTE.f / 2],
  abyss:   [NOTE.c, NOTE.e, NOTE.f, NOTE.g, NOTE.b / 2, NOTE.c / 2],
  abyss2:  [NOTE.d, NOTE.f, NOTE.a, NOTE.c / 2, NOTE.e / 2, NOTE.d / 2],
  boss:    [NOTE.c, NOTE.e, NOTE.f, NOTE.g, NOTE.a / 2, NOTE.c / 2],
  ignit:   [NOTE.c, NOTE.d / 2, NOTE.f, NOTE.g / 2, NOTE.b / 2, NOTE.c / 2],
  title:   [NOTE.a, NOTE.c, NOTE.e, NOTE.f, NOTE.g / 2, NOTE.a / 2],
};

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = localStorage.getItem('abyss-muted') === '1';
    this.track = null;
    this.drone = [];
    this.noteTimer = null;
    this.pulseTimer = null;
    this.step = 0;
    this.tension = 0;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : .62;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = .38;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = .7;
    this.sfxGain.connect(this.master);
    if (this.track) this.music(this.track, true);
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('abyss-muted', this.muted ? '1' : '0');
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : .62, this.ctx.currentTime, .05);
    return this.muted;
  }

  stopDrone() {
    for (const o of this.drone) {
      try { o.stop(); } catch {}
    }
    this.drone = [];
    if (this.noteTimer) clearInterval(this.noteTimer);
    if (this.pulseTimer) clearInterval(this.pulseTimer);
    this.noteTimer = this.pulseTimer = null;
  }

  music(track, force = false) {
    if (!this.ctx || (!force && this.track === track)) return;
    this.track = track;
    this.stopDrone();
    const c = this.ctx;
    const t = c.currentTime;
    const scale = SCALES[track] || SCALES.wood;
    const isBoss = track === 'boss' || track === 'ignit';
    const base = scale[0] / (isBoss ? 2 : 4);
    const chord = isBoss ? [1, 1.1892, 1.3348] : [1, 1.5, 2.0];
    // layered low drone
    for (let i = 0; i < chord.length; i++) {
      const o = c.createOscillator();
      const g = c.createGain();
      const f = c.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = isBoss ? 320 : 240;
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = base * chord[i] * (i === 2 ? 1.006 : 1);
      g.gain.value = i === 0 ? .055 : .022;
      o.connect(f); f.connect(g); g.connect(this.musicGain);
      // slow tremolo
      const lfo = c.createOscillator(); const lg = c.createGain();
      lfo.frequency.value = .05 + i * .017; lg.gain.value = .008;
      lfo.connect(lg); lg.connect(g.gain);
      o.start(t); lfo.start(t);
      this.drone.push(o, lfo);
    }
    // distant bell / note pulses
    let next = t + 1.5;
    this.noteTimer = setInterval(() => {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const note = scale[Math.floor(Math.random() * scale.length)] / 2;
      this.pluck(note, .05, 2.8, track === 'title' ? 'sine' : 'triangle');
      if (Math.random() < .28) setTimeout(() => this.pluck(note * 1.5, .025, 2.2, 'sine'), 420);
    }, isBoss ? 1700 : 2900 + Math.random() * 900);
    if (isBoss) {
      this.pulseTimer = setInterval(() => {
        if (!this.ctx) return;
        this.thump(.055);
        if (track === 'ignit') this.thump(.035, 1.5);
      }, 620);
    }
  }

  pluck(freq, vol, dur, type = 'triangle') {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .04);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.musicGain);
    o.start(t); o.stop(t + dur + .1);
  }

  thump(vol = .07, rat = 1) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(90 * rat, t); o.frequency.exponentialRampToValueAtTime(36, t + .35);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + .38);
    o.connect(g); g.connect(this.musicGain);
    o.start(t); o.stop(t + .4);
  }

  tone(freq, dur, type = 'sine', vol = .1, when = 0, slide = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.sfxGain);
    o.start(t); o.stop(t + dur + .02);
  }

  noise(dur, vol = .1, filterFreq = 900, when = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + when;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filterFreq;
    const g = c.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(this.sfxGain);
    src.start(t);
  }

  sfx(name) {
    if (!this.ctx) return;
    switch (name) {
      case 'swing': this.noise(.09, .08, 1400); this.tone(180, .08, 'sawtooth', .035, 0, -100); break;
      case 'hit': this.noise(.14, .16, 700); this.tone(95, .11, 'square', .08, 0, -45); break;
      case 'crit': this.noise(.2, .22, 1200); this.tone(180, .2, 'sawtooth', .1, 0, -140); this.tone(80, .25, 'sine', .1); break;
      case 'hurt': this.noise(.2, .14, 500); this.tone(70, .3, 'sawtooth', .07, 0, -30); break;
      case 'dash': this.noise(.16, .06, 2200); this.tone(300, .12, 'sine', .03, 0, 260); break;
      case 'heal': this.tone(392, .3, 'sine', .06); this.tone(523, .4, 'sine', .05, .08); this.tone(659, .5, 'sine', .04, .16); break;
      case 'pickup': this.tone(523, .12, 'triangle', .06); this.tone(784, .18, 'triangle', .05, .08); break;
      case 'level': [392, 523, 659, 784].forEach((f, i) => this.tone(f, .45, 'triangle', .06, i * .1)); break;
      case 'menu': this.tone(440, .08, 'triangle', .035); break;
      case 'dialogue': this.tone(300 + Math.random() * 30, .05, 'square', .012); break;
      case 'death': this.noise(.8, .18, 300); this.tone(110, 1.2, 'sawtooth', .1, 0, -70); this.tone(55, 1.5, 'sine', .1); break;
      case 'abyss': this.noise(1.4, .2, 240); this.tone(60, 2, 'sawtooth', .08, 0, -25); this.tone(41, 2.4, 'sine', .12); break;
      case 'gate': this.noise(.5, .1, 600); this.tone(98, .6, 'triangle', .06, 0, 50); break;
      case 'quest': [523, 659, 784].forEach((f, i) => this.tone(f, .3, 'sine', .05, i * .12)); break;
      case 'error': this.tone(110, .15, 'square', .06); this.tone(90, .2, 'square', .05, .08); break;
      case 'roar': this.noise(.7, .2, 260); this.tone(72, .9, 'sawtooth', .12, 0, -30); this.tone(48, 1.1, 'sine', .12); break;
      case 'explosion': this.noise(.5, .24, 420); this.tone(55, .5, 'sine', .14); break;
      case 'beam': this.tone(700, .6, 'sawtooth', .05, 0, -500); this.noise(.5, .07, 1800); break;
      case 'bossphase': this.noise(1, .24, 300); this.tone(146, 1.4, 'sawtooth', .09, 0, -80); break;
      case 'flask': this.tone(330, .2, 'sine', .05); this.tone(440, .3, 'sine', .05, .1); break;
      case 'open': this.noise(.3, .09, 500); this.tone(220, .2, 'triangle', .04); break;
      case 'secret': this.tone(660, .2, 'sine', .05); this.tone(880, .4, 'sine', .04, .1); break;
    }
  }
}

export const audio = new AudioEngine();
