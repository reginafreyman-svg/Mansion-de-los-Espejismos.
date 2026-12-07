let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export type SoundEffect = 'click' | 'lensOn' | 'lensOff' | 'clue' | 'confirm' | 'revise' | 'room';

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.045
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  switch (effect) {
    case 'click':
      playTone(420, 0, 0.07, 'square', 0.02);
      break;
    case 'lensOn':
      playTone(523.25, 0, 0.11, 'sine', 0.04);
      playTone(659.25, 0.07, 0.15, 'sine', 0.045);
      break;
    case 'lensOff':
      playTone(587.33, 0, 0.09, 'sine', 0.035);
      playTone(440, 0.06, 0.12, 'sine', 0.03);
      break;
    case 'clue':
      playTone(587.33, 0, 0.09, 'triangle', 0.045);
      playTone(880, 0.08, 0.18, 'triangle', 0.045);
      break;
    case 'confirm':
      playTone(440, 0, 0.09, 'triangle', 0.04);
      playTone(554.37, 0.07, 0.09, 'triangle', 0.04);
      playTone(659.25, 0.14, 0.2, 'triangle', 0.045);
      break;
    case 'revise':
      playTone(392, 0, 0.12, 'triangle', 0.035);
      playTone(349.23, 0.09, 0.16, 'triangle', 0.03);
      break;
    case 'room':
      playTone(329.63, 0, 0.08, 'sine', 0.03);
      playTone(440, 0.06, 0.12, 'sine', 0.03);
      break;
  }
}
