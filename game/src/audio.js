// audio.js — procedural WebAudio feedback. No audio files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const t0 = ctx.currentTime + start;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(gain, t0);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur);
  } catch {
    // Audio is decoration; a blocked context must never break the hunt.
  }
}

export function soundFound(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.12);
}

export function soundWrong() {
  tone(180, 0, 0.22, 'triangle', 0.14);
  tone(140, 0.08, 0.26, 'triangle', 0.12);
}

export function soundHint() {
  tone(880, 0, 0.3, 'sine', 0.07);
  tone(1174, 0.12, 0.34, 'sine', 0.06);
}

export function soundWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.4, 'sine', 0.13));
}

export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.42, 'triangle', 0.12));
}

export function soundTick() {
  tone(1200, 0, 0.05, 'square', 0.035);
}
