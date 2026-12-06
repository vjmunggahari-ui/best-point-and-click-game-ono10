// Sound, synthesized live with WebAudio — no audio files, no network. A soft pluck for
// a click, a low purr for the cat, a bright chime for a lock opening, and a little
// arpeggio when the market wakes. Silent until the player first interacts, as browsers
// require; a failed AudioContext never breaks the game.

let ctx = null;

function audio() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext ?? window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, when, dur, type, gain) {
  const ac = audio();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, ac.currentTime + when);
    g.gain.linearRampToValueAtTime(gain, ac.currentTime + when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur + 0.05);
  } catch {
    // Sound is garnish; the game plays on without it.
  }
}

/** Unlock audio on the first gesture, so later sounds are allowed to play. */
export function unlockAudio() {
  const ac = audio();
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}

/** A soft wooden pluck for any hotspot click. */
export function playClick() {
  tone(520, 0, 0.12, 'triangle', 0.12);
}

/** A low, warm purr when the cat shares her key. */
export function playPurr() {
  tone(90, 0, 0.5, 'sine', 0.16);
  tone(120, 0.12, 0.4, 'sine', 0.1);
  tone(520, 0.05, 0.15, 'triangle', 0.08);
}

/** A bright two-note chime when the chest unlocks. */
export function playChime() {
  tone(660, 0, 0.25, 'sine', 0.14);
  tone(990, 0.12, 0.35, 'sine', 0.12);
}

/** A rising arpeggio when the sailor wakes and the lantern lights. */
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.5, 'triangle', 0.14));
  tone(1319, 0.6, 0.8, 'sine', 0.1);
}

/** A dull thud for a locked door or a sleeping sailor poked too soon. */
export function playThud() {
  tone(140, 0, 0.18, 'sine', 0.16);
}
