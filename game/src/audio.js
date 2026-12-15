// Tiny WebAudio chimes: no audio files, everything is synthesised.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, ac.currentTime + at);
  amp.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export const sound = {
  found(streak = 0) {
    const base = 660 + Math.min(streak, 6) * 60;
    tone(base, 0, 0.22);
    tone(base * 1.5, 0.07, 0.3);
    tone(base * 2, 0.14, 0.36, 'sine', 0.07);
  },
  miss() {
    tone(196, 0, 0.2, 'triangle', 0.1);
    tone(147, 0.09, 0.26, 'triangle', 0.09);
  },
  hint() {
    tone(880, 0, 0.16, 'sine', 0.08);
    tone(1175, 0.1, 0.22, 'sine', 0.08);
  },
  tick() {
    tone(1046, 0, 0.07, 'square', 0.03);
  },
  win() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42));
  },
  lose() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.1));
  },
  click() {
    tone(740, 0, 0.08, 'sine', 0.05);
  },
};
