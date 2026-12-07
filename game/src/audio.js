// audio.js — small WebAudio chimes, synthesised in code. No audio files.
// Created lazily on the first click, so the page never needs a gesture first.

let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, startAt, dur, vol, type) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startAt);
  osc.stop(ctx.currentTime + startAt + dur + 0.05);
}

function playClick() { tone(660, 0, 0.08, 0.08, 'triangle'); }

function playStep() { tone(220, 0, 0.05, 0.03, 'sine'); }

function playChime() {
  tone(523, 0, 0.25, 0.1, 'sine');
  tone(659, 0.08, 0.25, 0.1, 'sine');
  tone(784, 0.16, 0.4, 0.12, 'sine');
}

function playWin() {
  const notes = [523, 659, 784, 1047, 784, 1047];
  notes.forEach((n, i) => tone(n, i * 0.14, 0.35, 0.12, 'triangle'));
}
