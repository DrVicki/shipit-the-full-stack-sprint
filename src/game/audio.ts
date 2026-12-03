type OscillatorType = 'square' | 'sine' | 'sawtooth' | 'triangle';

let context: AudioContext | null = null;
let enabled = true;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioContextClass =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!context) {
    context = new AudioContextClass();
  }

  if (context.state === 'suspended') {
    void context.resume();
  }

  return context;
}

function tone(
  frequency: number,
  duration = 0.08,
  type: OscillatorType = 'square',
  volume = 0.03,
  delay = 0,
): void {
  if (!enabled) return;

  try {
    const ctx = ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch {
    // Audio is decorative; never let it break the game.
  }
}

export const sfx = {
  setEnabled(value: boolean): void {
    enabled = value;
    if (value) ensureContext();
  },

  click(): void {
    tone(620, 0.035, 'square', 0.018);
  },

  select(): void {
    tone(480, 0.05, 'square', 0.022);
    tone(720, 0.05, 'square', 0.014, 0.04);
  },

  success(): void {
    tone(520, 0.08);
    tone(660, 0.08, 'square', 0.03, 0.09);
    tone(880, 0.15, 'square', 0.03, 0.18);
  },

  error(): void {
    tone(200, 0.2, 'sawtooth', 0.025);
  },

  start(): void {
    tone(330, 0.08, 'square', 0.025);
    tone(495, 0.08, 'square', 0.025, 0.08);
    tone(660, 0.14, 'square', 0.028, 0.16);
  },

  complete(): void {
    tone(523, 0.1, 'square', 0.025);
    tone(659, 0.1, 'square', 0.025, 0.1);
    tone(784, 0.18, 'square', 0.028, 0.2);
  },

  fanfare(): void {
    const notes = [523, 659, 784, 1047, 784, 1047];
    notes.forEach((note, index) => {
      tone(note, 0.16, 'square', 0.026, index * 0.12);
    });
  },
};
