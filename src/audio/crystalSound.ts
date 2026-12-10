// Procedural Web Audio synthesizer for delicate Baccarat crystal acoustics
// Zero external audio files needed — works 100% offline.

class CrystalSoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public select() {
    this.playTone(1960, 0.09, 0.032, 'sine');
    this.playTone(3920, 0.06, 0.014, 'triangle');
  }

  public move() {
    // Tactile frosted crystal placement sound: warm glass body + subtle chime overtone
    this.playTone(620, 0.11, 0.045, 'triangle');
    this.playTone(1680, 0.18, 0.036, 'sine', 0.005);
    this.playTone(3120, 0.14, 0.015, 'sine', 0.008);
  }

  public capture() {
    // Crisp dual crystal clink
    this.playTone(880, 0.14, 0.055, 'triangle');
    this.playTone(2217, 0.28, 0.045, 'sine', 0.01);
    this.playTone(2793, 0.24, 0.032, 'sine', 0.035);
  }

  public check() {
    // Alert glass double bell
    this.playTone(1318.5, 0.22, 0.045, 'sine', 0);
    this.playTone(1760, 0.28, 0.045, 'sine', 0.09);
  }

  public invalid() {
    this.playTone(260, 0.14, 0.035, 'triangle');
    this.playTone(215, 0.16, 0.028, 'sine', 0.05);
  }

  public success() {
    // Warm luxury champagne crystal chord
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.55, 0.038, 'sine', idx * 0.075);
      this.playTone(n * 2, 0.35, 0.014, 'triangle', idx * 0.075 + 0.01);
    });
  }
}

export const crystalSound = new CrystalSoundEngine();
