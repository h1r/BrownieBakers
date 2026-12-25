import { BaseIngredientId, FandomId } from '../data/ingredients';
import { TextureId } from '../data/textures';

/**
 * Rich procedural Web Audio Foley & Musical Sound Engine.
 * Zero robotic browser TTS — pure tactile kitchen foley, expressive cartoon SFX,
 * drumrolls, cloche chimes, and triumphant musical stingers.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.16,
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
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private noise(
    duration: number,
    volume = 0.12,
    delay = 0,
    filterFreq = 1200,
    filterType: BiquadFilterType = 'bandpass',
    q = 1.4
  ) {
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
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(q, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + duration + 0.02);
  }

  public playPop() {
    this.tone(420, 0.08, 'sine', 0.14, 0, 690);
    this.tone(720, 0.05, 'triangle', 0.08, 0.03, 880);
  }

  public playBaseIngredient(id: BaseIngredientId, count: number) {
    if (count === 0) {
      // Gentle whoosh-out clear sound
      this.tone(420, 0.11, 'sine', 0.12, 0, 220);
      return;
    }
    const pitchBoost = (count - 1) * 65;
    switch (id) {
      case 'eggs':
        // Crisp shell tap + wet yolk plop
        this.noise(0.035, 0.22, 0, 3400, 'highpass', 1.2);
        this.noise(0.04, 0.16, 0.03, 2400, 'bandpass', 2.0);
        this.tone(210 + pitchBoost, 0.14, 'sine', 0.2, 0.05, 420 + pitchBoost);
        break;
      case 'flour':
        // Soft airy flour poof + wooden scoop clack
        this.noise(0.2, 0.13, 0, 750, 'lowpass', 0.8);
        this.tone(330 + pitchBoost, 0.09, 'triangle', 0.11, 0.02, 480 + pitchBoost);
        break;
      case 'cocoa':
        // Deep woody cocoa thump + warm marimba note
        this.tone(160 + pitchBoost * 0.5, 0.15, 'sine', 0.22, 0, 290 + pitchBoost);
        this.noise(0.12, 0.09, 0.02, 1100, 'bandpass', 1.5);
        this.tone(392 + pitchBoost, 0.14, 'triangle', 0.12, 0.05);
        break;
      case 'butter':
        // Satisfying soft squish-splat
        this.tone(280 + pitchBoost, 0.11, 'triangle', 0.18, 0, 140);
        this.noise(0.07, 0.09, 0.02, 900, 'lowpass', 1);
        this.tone(240 + pitchBoost, 0.09, 'sine', 0.13, 0.07, 360 + pitchBoost);
        break;
      case 'sugar':
        // Sparkling cascading sugar shaker chimes
        this.noise(0.14, 0.08, 0, 4600, 'highpass', 1.5);
        this.tone(784 + pitchBoost, 0.11, 'sine', 0.11, 0);
        this.tone(1046 + pitchBoost, 0.12, 'sine', 0.11, 0.045);
        this.tone(1318 + pitchBoost, 0.16, 'sine', 0.1, 0.09);
        break;
    }
  }

  public playSpecialSplash(fandom: FandomId) {
    // Rich batter splash
    this.tone(190, 0.15, 'sine', 0.22, 0, 490);
    this.noise(0.11, 0.11, 0.02, 950, 'bandpass', 1.6);

    switch (fandom) {
      case 'paw-patrol':
        // Bright heroic brassy triad
        this.tone(523.25, 0.11, 'triangle', 0.15, 0.07);
        this.tone(659.25, 0.11, 'triangle', 0.15, 0.15);
        this.tone(783.99, 0.22, 'triangle', 0.18, 0.23);
        break;
      case 'peppa-pig':
        // Playful muddy puddle boing-chirp
        this.tone(370, 0.1, 'sine', 0.17, 0.07, 540);
        this.tone(540, 0.1, 'sine', 0.15, 0.16, 410);
        this.tone(659.25, 0.18, 'triangle', 0.16, 0.25, 784);
        break;
      case 'kpop-hunters':
        // Crisp glittering K-Pop synth chord arpeggio
        this.tone(587.33, 0.13, 'triangle', 0.14, 0.07);
        this.tone(739.99, 0.13, 'triangle', 0.14, 0.12);
        this.tone(880.0, 0.16, 'sine', 0.16, 0.17);
        this.tone(1174.66, 0.26, 'sine', 0.16, 0.22);
        break;
      case 'the-grinch':
        // Mischievous tiptoe pizzicato climb
        this.tone(329.63, 0.08, 'triangle', 0.15, 0.07);
        this.tone(349.23, 0.08, 'triangle', 0.15, 0.15);
        this.tone(392.0, 0.08, 'triangle', 0.15, 0.23);
        this.tone(493.88, 0.2, 'triangle', 0.17, 0.31);
        break;
    }
  }

  /** Velocity-sensitive liquid/thick batter whisking foley */
  public playStirSwish(speed = 1, consistency: 'runny' | 'thick' | 'just-right' = 'just-right') {
    const clamped = Math.min(2.2, Math.max(0.5, speed));
    if (consistency === 'thick') {
      // Heavy sticky wooden scrape
      this.noise(0.11, 0.1, 0, 520 + clamped * 160, 'bandpass', 2.2);
      this.tone(160 + clamped * 50, 0.11, 'triangle', 0.11, 0, 220 + clamped * 40);
    } else if (consistency === 'runny') {
      // Splashy liquid swirl
      this.noise(0.12, 0.09, 0, 1400 + clamped * 450, 'bandpass', 1.4);
      this.tone(320 + clamped * 110, 0.1, 'sine', 0.1, 0, 520 + clamped * 120);
    } else {
      // Silky creamy fudge swoosh
      this.noise(0.12, 0.09, 0, 880 + clamped * 320, 'bandpass', 1.6);
      this.tone(240 + clamped * 90, 0.11, 'sine', 0.11, 0, 390 + clamped * 90);
    }
  }

  public playStirMilestone(stage: number) {
    const base = [440, 554.37, 659.25, 880][Math.min(3, stage)] || 659.25;
    this.tone(base, 0.14, 'triangle', 0.14, 0);
    this.tone(base * 1.25, 0.2, 'sine', 0.15, 0.07);
  }

  public playOvenStart() {
    // Cozy oven door latch click + warm hum start
    this.noise(0.05, 0.16, 0, 1600, 'bandpass', 2);
    this.tone(220, 0.14, 'triangle', 0.16, 0.02, 160);
    this.tone(330, 0.25, 'sine', 0.12, 0.08, 440);
  }

  public playOvenTick(step: number) {
    this.tone(680 + step * 55, 0.04, 'triangle', 0.08, 0);
  }

  public playOvenDing() {
    // Classic bright bakery bell DING!
    this.tone(1046.5, 0.75, 'sine', 0.22, 0);
    this.tone(2093.0, 0.55, 'sine', 0.11, 0);
    this.tone(3135.9, 0.35, 'sine', 0.06, 0);
    this.tone(1318.5, 0.5, 'triangle', 0.14, 0.14);
  }

  /** Suspenseful snare-style drumroll leading up to the cloche reveal */
  public playDrumroll() {
    for (let i = 0; i < 11; i++) {
      const delay = i * 0.072;
      const vol = 0.06 + i * 0.011;
      this.noise(0.055, vol, delay, 1800 + i * 70, 'bandpass', 1.8);
      this.tone(155 + i * 4, 0.045, 'triangle', vol * 0.6, delay);
    }
  }

  /** Big "TA-DA!!" orchestral sparkle when the silver cloche lifts off */
  public playClocheReveal() {
    // Whoosh up
    this.noise(0.22, 0.12, 0, 1900, 'bandpass', 1.2);
    // Warm major 9th chord stinger
    this.tone(392.0, 0.45, 'triangle', 0.16, 0.04);
    this.tone(523.25, 0.5, 'triangle', 0.17, 0.08);
    this.tone(659.25, 0.55, 'sine', 0.16, 0.12);
    this.tone(783.99, 0.65, 'sine', 0.17, 0.16);
    this.tone(1046.5, 0.5, 'sine', 0.12, 0.22);
  }

  /** Solid knock when tapping the disguised object before slicing */
  public playKnock() {
    this.tone(185, 0.07, 'triangle', 0.22, 0, 110);
    this.noise(0.03, 0.14, 0, 1300, 'bandpass', 2.4);
    this.tone(210, 0.07, 'triangle', 0.2, 0.11, 120);
  }

  /** Live knife cutting sound while dragging down the slice line */
  public playKnifeCutTick(progress: number, textureId: TextureId) {
    if (textureId === 'rock-brick') {
      this.tone(1400 + progress * 400, 0.05, 'square', 0.07, 0);
    } else if (textureId === 'lava-soup') {
      this.tone(240 + progress * 160, 0.06, 'sine', 0.1, 0, 380);
    } else {
      this.noise(0.05, 0.09, 0, 2200 + progress * 900, 'bandpass', 2);
    }
  }

  /** Big dramatic split-open reveal sound tailored to all 11 baking textures! */
  public playSliceReveal(textureId: TextureId) {
    this.noise(0.24, 0.15, 0, 2400, 'bandpass', 1.4);
    this.tone(660, 0.2, 'sine', 0.14, 0, 250);

    switch (textureId) {
      case 'rock-brick':
        // Metallic clang + comical bonk
        this.tone(1480, 0.3, 'square', 0.12, 0.08);
        this.tone(1980, 0.22, 'triangle', 0.14, 0.12);
        this.tone(180, 0.2, 'triangle', 0.2, 0.18, 95);
        break;
      case 'lava-soup':
        // Bubbling molten chocolate glug-glug-slurp
        this.tone(200, 0.16, 'sine', 0.19, 0.06, 460);
        this.tone(270, 0.16, 'sine', 0.18, 0.18, 560);
        this.tone(320, 0.2, 'sine', 0.16, 0.3, 680);
        break;
      case 'eggy-omelette':
        // Cartoon rubber trampoline BOING!
        this.tone(160, 0.36, 'sine', 0.22, 0.08, 640);
        this.tone(620, 0.2, 'sine', 0.14, 0.28, 340);
        break;
      case 'butter-slide':
        // Slippery slide-whistle whoosh!
        this.tone(720, 0.28, 'sine', 0.18, 0.08, 220);
        this.tone(260, 0.24, 'sine', 0.16, 0.28, 690);
        break;
      case 'bitter-zing':
        // Sharp sour electric zing!
        this.tone(920, 0.12, 'sawtooth', 0.09, 0.08, 1280);
        this.tone(640, 0.22, 'sawtooth', 0.09, 0.18, 380);
        break;
      case 'sugar-bomb':
        // Glittery hyper-sparkle arpeggio
        [784, 987, 1174, 1568, 1975].forEach((f, idx) => {
          this.tone(f, 0.2, 'sine', 0.12, 0.06 + idx * 0.05);
        });
        break;
      case 'tiny-crumbly':
        // Dry airy puff + tiny sad-cute pop
        this.noise(0.28, 0.14, 0.05, 1100, 'highpass', 1);
        this.tone(360, 0.14, 'triangle', 0.14, 0.14, 210);
        break;
      default:
        // Rich, warm, triumphant brownie reveal flourish
        this.tone(523.25, 0.2, 'triangle', 0.17, 0.08);
        this.tone(659.25, 0.2, 'triangle', 0.17, 0.16);
        this.tone(783.99, 0.28, 'triangle', 0.18, 0.24);
        this.tone(1046.5, 0.4, 'sine', 0.18, 0.33);
        break;
    }
  }

  /** Punchy stamp sound as each gold star stamps onto the Tasting Card */
  public playStarStamp(starIndex: number) {
    const freqs = [523.25, 659.25, 783.99];
    const f = freqs[starIndex] || 783.99;
    this.tone(140, 0.08, 'triangle', 0.18, 0, 80);
    this.tone(f, 0.28, 'triangle', 0.18, 0.02);
    this.tone(f * 2, 0.22, 'sine', 0.1, 0.04);
  }

  public playVerdictStinger(stars: 1 | 2 | 3) {
    if (stars === 3) {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) =>
        this.tone(n, 0.34, 'triangle', 0.17, i * 0.085)
      );
    } else if (stars === 2) {
      [440, 554.37, 659.25, 880].forEach((n, i) =>
        this.tone(n, 0.26, 'triangle', 0.15, i * 0.09)
      );
    } else {
      // Playful comedic cartoon trombone-chuckle
      this.tone(392.0, 0.17, 'triangle', 0.16, 0, 370);
      this.tone(349.23, 0.17, 'triangle', 0.16, 0.18, 329.63);
      this.tone(293.66, 0.34, 'triangle', 0.17, 0.36, 261.63);
    }
  }

  public playChomp(textureId: TextureId) {
    if (textureId === 'rock-brick') {
      this.tone(1680, 0.14, 'square', 0.1, 0, 960);
      this.noise(0.08, 0.18, 0.01, 3400, 'highpass', 1.4);
    } else if (textureId === 'lava-soup') {
      this.tone(220, 0.24, 'sine', 0.2, 0, 720);
    } else if (textureId === 'eggy-omelette') {
      this.tone(210, 0.22, 'sine', 0.2, 0, 580);
    } else if (textureId === 'butter-slide') {
      this.tone(660, 0.18, 'sine', 0.16, 0, 240);
    } else if (textureId === 'tiny-crumbly') {
      this.noise(0.14, 0.15, 0, 2600, 'bandpass', 1.5);
    } else {
      // Crisp, juicy double-crunch bite!
      this.noise(0.075, 0.2, 0, 1500, 'bandpass', 1.3);
      this.tone(270, 0.09, 'triangle', 0.19, 0, 130);
      this.noise(0.075, 0.16, 0.09, 2000, 'bandpass', 1.5);
      this.tone(330, 0.09, 'triangle', 0.16, 0.09, 175);
    }
  }

  public playDiceRoll() {
    [392, 493.88, 587.33, 523.25, 659.25, 783.99].forEach((f, i) => {
      this.tone(f, 0.075, 'triangle', 0.14, i * 0.055);
    });
  }
}

export const soundEngine = new SoundEngine();
