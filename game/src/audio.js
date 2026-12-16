// audio.js — tiny synthesized sounds, no audio files. A soft pluck for a
// find (rising with the combo), a low thud for a wrong click, a chime
// arpeggio when a picture is cleared.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function soundFound(combo) {
  const base = 523.25 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, 0, 0.22, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.26, 'triangle', 0.16);
  tone(base * 2, 0.14, 0.3, 'sine', 0.1);
}

export function soundWrong() {
  tone(146.83, 0, 0.22, 'sine', 0.2);
  tone(110, 0.05, 0.26, 'sine', 0.16);
}

export function soundHint() {
  tone(880, 0, 0.16, 'sine', 0.1);
  tone(1174.66, 0.1, 0.2, 'sine', 0.1);
}

export function soundClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.4, 'triangle', 0.18));
}

export function soundTick() {
  tone(1046.5, 0, 0.06, 'square', 0.035);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
