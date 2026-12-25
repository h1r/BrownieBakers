import { BaseIngredientId, FandomId } from '../data/ingredients';
import { TextureId } from '../data/textures';

export type AudioMode = 'all' | 'sfx' | 'muted';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private mode: AudioMode = 'all';

  public setMode(mode: AudioMode) {
    this.mode = mode;
    if (mode !== 'all') {
      this.stopSpeech();
    }
  }

  public getMode(): AudioMode {
    return this.mode;
  }

  private getContext(): AudioContext | null {
    if (this.mode === 'muted') return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public speak(text: string) {
    if (this.mode !== 'all') return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.03;
      utter.pitch = 1.18;
      utter.volume = 0.95;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en') && /Samantha|Google US English|Karen|Zira|Natural/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {
      // Speech synthesis not supported or blocked
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.18,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private noise(duration: number, volume = 0.12, delay = 0, filterFreq = 1200) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + duration + 0.02);
  }

  public playPop() {
    this.tone(420, 0.1, 'sine', 0.16, 0, 680);
  }

  public playBaseIngredient(id: BaseIngredientId, count: number) {
    const pitchBoost = count * 55;
    switch (id) {
      case 'eggs':
        // Crisp crack + plop
        this.noise(0.05, 0.16, 0, 2600);
        this.tone(240 + pitchBoost, 0.14, 'triangle', 0.18, 0.04, 460 + pitchBoost);
        break;
      case 'flour':
        // Soft fluffy poof
        this.noise(0.16, 0.11, 0, 900);
        this.tone(360 + pitchBoost, 0.12, 'sine', 0.12, 0.02, 520 + pitchBoost);
        break;
      case 'cocoa':
        // Rich deep chocolate bloop
        this.tone(190 + pitchBoost * 0.6, 0.16, 'sine', 0.22, 0, 340 + pitchBoost);
        this.tone(310 + pitchBoost, 0.1, 'triangle', 0.12, 0.06, 440 + pitchBoost);
        break;
      case 'butter':
        // Squishy splat
        this.tone(300 + pitchBoost, 0.12, 'triangle', 0.18, 0, 170);
        this.tone(220 + pitchBoost, 0.1, 'sine', 0.14, 0.07, 360 + pitchBoost);
        break;
      case 'sugar':
        // Sparkling chimes
        this.tone(660 + pitchBoost, 0.1, 'sine', 0.13, 0);
        this.tone(880 + pitchBoost, 0.12, 'sine', 0.13, 0.05);
        this.tone(1100 + pitchBoost, 0.14, 'sine', 0.12, 0.1);
        break;
    }
  }

  public playSpecialSplash(fandom: FandomId) {
    // Splashy bowl plop first
    this.tone(220, 0.14, 'sine', 0.2, 0, 520);
    // Distinct mini fandom motif!
    switch (fandom) {
      case 'paw-patrol':
        // Heroic rescue triad
        this.tone(523.25, 0.12, 'triangle', 0.16, 0.08);
        this.tone(659.25, 0.12, 'triangle', 0.16, 0.17);
        this.tone(783.99, 0.2, 'triangle', 0.18, 0.26);
        break;
      case 'peppa-pig':
        // Playful bouncy splash boing
        this.tone(392, 0.11, 'sine', 0.18, 0.08, 523);
        this.tone(587, 0.12, 'sine', 0.18, 0.18, 440);
        this.tone(659, 0.18, 'sine', 0.18, 0.28, 784);
        break;
      case 'kpop-hunters':
        // Shimmering synth K-Pop sparkle chord
        this.tone(587.33, 0.14, 'sawtooth', 0.08, 0.08);
        this.tone(739.99, 0.14, 'triangle', 0.14, 0.14);
        this.tone(880, 0.18, 'sine', 0.16, 0.2);
        this.tone(1174.66, 0.24, 'sine', 0.15, 0.26);
        break;
      case 'the-grinch':
        // Playful sneaky pizzicato step-up
        this.tone(329.63, 0.09, 'triangle', 0.16, 0.08);
        this.tone(349.23, 0.09, 'triangle', 0.16, 0.17);
        this.tone(392.0, 0.09, 'triangle', 0.16, 0.26);
        this.tone(523.25, 0.18, 'triangle', 0.18, 0.35);
        break;
    }
  }

  public playStirSwish() {
    this.noise(0.11, 0.09, 0, 750);
    this.tone(290 + Math.random() * 140, 0.12, 'sine', 0.12, 0, 440 + Math.random() * 120);
  }

  public playOvenStart() {
    this.tone(330, 0.12, 'triangle', 0.15, 0, 220);
    this.tone(440, 0.16, 'sine', 0.14, 0.1, 550);
  }

  public playOvenDing() {
    this.tone(1046.5, 0.55, 'sine', 0.22, 0);
    this.tone(2093, 0.4, 'sine', 0.1, 0);
    this.tone(1318.5, 0.45, 'sine', 0.16, 0.16);
  }

  public playSlice(textureId: TextureId) {
    // Sparkly knife swoosh
    this.noise(0.2, 0.14, 0, 2200);
    this.tone(700, 0.2, 'sine', 0.15, 0, 260);

    if (textureId === 'rock-brick') {
      // Metallic CLINK!
      this.tone(1480, 0.25, 'square', 0.12, 0.1);
      this.tone(1980, 0.2, 'triangle', 0.14, 0.14);
    } else if (textureId === 'lava-soup') {
      // Squishy ooze bubbles
      this.tone(220, 0.16, 'sine', 0.18, 0.08, 420);
      this.tone(320, 0.16, 'sine', 0.16, 0.18, 560);
    } else if (textureId === 'eggy-omelette') {
      // Bouncy BOING!
      this.tone(200, 0.28, 'sine', 0.2, 0.08, 620);
    } else if (textureId === 'sugar-bomb') {
      // Glitter cascade
      [784, 987, 1174, 1568].forEach((f, idx) => {
        this.tone(f, 0.18, 'sine', 0.13, 0.08 + idx * 0.06);
      });
    } else {
      // Satisfying rich reveal chime
      this.tone(523.25, 0.16, 'triangle', 0.16, 0.1);
      this.tone(659.25, 0.16, 'triangle', 0.16, 0.18);
      this.tone(783.99, 0.26, 'triangle', 0.18, 0.26);
    }
  }

  public playFanfare(stars: 1 | 2 | 3) {
    if (stars === 3) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.tone(n, 0.24, 'triangle', 0.18, i * 0.1));
    } else if (stars === 2) {
      const notes = [440, 554.37, 659.25];
      notes.forEach((n, i) => this.tone(n, 0.2, 'triangle', 0.16, i * 0.1));
    } else {
      // Goofy playful cartoon boing-boing
      this.tone(440, 0.15, 'triangle', 0.16, 0, 392);
      this.tone(349.23, 0.22, 'triangle', 0.16, 0.16, 293.66);
      this.tone(392, 0.18, 'sine', 0.16, 0.34, 523.25);
    }
  }

  public playChomp(textureId: TextureId) {
    if (textureId === 'rock-brick') {
      this.tone(1600, 0.12, 'square', 0.1, 0, 900);
      this.noise(0.08, 0.16, 0.02, 3200);
    } else if (textureId === 'lava-soup') {
      this.tone(240, 0.22, 'sine', 0.18, 0, 680);
    } else if (textureId === 'eggy-omelette') {
      this.tone(220, 0.2, 'sine', 0.2, 0, 560);
    } else if (textureId === 'butter-slide') {
      this.tone(620, 0.18, 'sine', 0.16, 0, 260);
    } else {
      // Classic juicy cartoon CRUNCH-CHOMP!
      this.noise(0.07, 0.18, 0, 1400);
      this.tone(280, 0.09, 'triangle', 0.18, 0, 140);
      this.noise(0.07, 0.15, 0.09, 1800);
      this.tone(320, 0.09, 'triangle', 0.16, 0.09, 180);
    }
  }

  public playDiceRoll() {
    [400, 520, 660, 480, 740, 880].forEach((f, i) => {
      this.tone(f, 0.07, 'triangle', 0.14, i * 0.05);
    });
  }
}

export const soundEngine = new SoundEngine();
