// Moteur audio Web Audio ultra doux : uniquement des ondes sinusoïdales pures,
// zéro bruit blanc ni grésillement, évoquant un piano et une harpe nocturnes.

const NOCTURNE_FREQS = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
];

const MELODY_PATTERN = [0, 2, 3, 5, 4, 3, 2, 1, 0, 3, 4, 6, 5, 3, 2, 0];

class NocturneAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled = false;
  private unlocked = false;
  private timerId: number | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    this.unlocked = true;
    if (!this.enabled) {
      this.enabled = true;
      this.fadeMaster(0.22, 1.2);
      this.startLoop();
    }
  }

  public toggle(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    this.unlocked = true;
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.fadeMaster(0.22, 0.8);
      this.startLoop();
    } else {
      this.fadeMaster(0.0001, 0.45);
      this.stopLoop();
    }
    return this.enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private fadeMaster(target: number, seconds: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), now + seconds);
  }

  private playPureTone(freq: number, startDelay: number, duration: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime + startDelay;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm harmonic sine octave at very low amplitude for velvet piano body
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq * 0.5, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.06);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.35, now + duration * 0.32);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const subEnv = this.ctx.createGain();
    subEnv.gain.setValueAtTime(0.0001, now);
    subEnv.gain.linearRampToValueAtTime(peakGain * 0.24, now + 0.08);
    subEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.85);

    osc.connect(env);
    sub.connect(subEnv);
    env.connect(this.masterGain);
    subEnv.connect(this.masterGain);

    osc.start(now);
    sub.start(now);
    osc.stop(now + duration + 0.05);
    sub.stop(now + duration + 0.05);
  }

  private startLoop(): void {
    if (this.timerId !== null) return;
    const scheduleNote = () => {
      if (!this.enabled || document.hidden) return;
      const idx = MELODY_PATTERN[this.step % MELODY_PATTERN.length];
      const freq = NOCTURNE_FREQS[idx];
      this.playPureTone(freq, 0, 3.6, 0.24);
      if (this.step % 4 === 0) {
        this.playPureTone(freq * 0.5, 0.05, 4.8, 0.14);
      }
      if (this.step % 8 === 4) {
        this.playPureTone(NOCTURNE_FREQS[7], 0.45, 3.2, 0.1);
      }
      this.step += 1;
    };

    scheduleNote();
    this.timerId = window.setInterval(scheduleNote, 1550);
  }

  private stopLoop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public playArpeggio(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.enabled = true;
      this.fadeMaster(0.22, 0.5);
      this.startLoop();
    }
    if (!this.enabled) return;

    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    chord.forEach((f, i) => {
      this.playPureTone(f, i * 0.11, 3.4, 0.22 - i * 0.018);
    });
  }

  public playLanternChime(): void {
    if (!this.enabled || !this.ctx) return;
    this.playPureTone(523.25, 0, 2.8, 0.2);
    this.playPureTone(659.25, 0.16, 3.0, 0.18);
    this.playPureTone(783.99, 0.34, 3.2, 0.16);
  }

  public dispose(): void {
    this.stopLoop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const nocturneAudio = new NocturneAudioEngine();
