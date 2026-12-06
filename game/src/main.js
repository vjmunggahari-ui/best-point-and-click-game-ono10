// Boot and the one loop: the scene is painted every frame, the mouse is tracked for
// hover and clicks, the dialogue bar and the satchel are the page's own DOM, and the win
// overlay appears when the sailor wakes. ?shot=<name> stages one fixed scene for a
// screenshot instead of running the loop.
//
// Clicks: a hotspot click runs the puzzle chain (state.js); a click elsewhere just
// answers with a soft pluck. Inventory slots hold an object up; a hotspot answers to
// the object it needs whether or not it is the selected one — the satchel is a helper,
// never a gate.

import { createGameState, clickHotspot, restartGame } from './state.js';
import { lineFor, speakerFor } from './dialogue.js';
import { HOTSPOTS, hotspotAt, hoverLabel } from './hotspots.js';
import { renderInventory, slotItem } from './inventory.js';
import { drawScene } from './scene.js';
import { stageShot } from './shots.js';
import { unlockAudio, playClick, playPurr, playChime, playWin, playThud } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const lineEl = document.getElementById('line');
const dialogueEl = document.getElementById('dialogue');
const statusEl = document.getElementById('status');
const slots = [document.getElementById('slot0'), document.getElementById('slot1')];
const restartBtn = document.getElementById('restart');
const winEl = document.getElementById('win');

let state = createGameState();
let hoverId = null;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

/** Show a line in the dialogue bar, with its speaker, and announce it for screen readers. */
function say(result) {
  const text = lineFor(result, state);
  dialogueEl.innerHTML = `<b>${speakerFor(result)}:</b> <span id="line">${text}</span>`;
  statusEl.textContent = text;
  const line = document.getElementById('line');
  if (line) line.textContent = text;
}

/** The sound for a hotspot result. */
function soundFor(result) {
  if (result === 'purr') playPurr();
  else if (result === 'chestUnlocked') playChime();
  else if (result === 'win') playWin();
  else if (result === 'chestLocked' || result === 'sailorAsleep') playThud();
  else playClick();
}

/** A hotspot was clicked: run the chain, speak, show the satchel, celebrate a win. */
function onHotspot(spot) {
  const result = clickHotspot(state, spot.id);
  soundFor(result);
  say(result);
  renderInventory(state, slots);
  if (state.won) {
    winEl.style.display = 'flex';
    restartBtn.style.display = 'inline-block';
  }
}

/** Canvas point for a pointer event, in the canvas's own 1280x720 space. */
function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = canvasPoint(event);
  const spot = hotspotAt(p.x, p.y);
  const next = spot ? spot.id : null;
  if (next !== hoverId) {
    hoverId = next;
    canvas.classList.toggle('hover', hoverId !== null);
    if (spot) spot._label = hoverLabel(spot, state);
  }
});

canvas.addEventListener('pointerdown', (event) => {
  unlockAudio();
  const p = canvasPoint(event);
  const spot = hotspotAt(p.x, p.y);
  if (spot) onHotspot(spot);
  else playClick();
});

slots.forEach((slot, i) => {
  slot.addEventListener('click', () => {
    unlockAudio();
    const item = slotItem(state, i);
    if (!item) return;
    state.selected = state.selected === item ? null : item;
    renderInventory(state, slots);
    playClick();
  });
});

restartBtn.addEventListener('click', () => {
  unlockAudio();
  state = restartGame(state);
  winEl.style.display = 'none';
  restartBtn.style.display = 'none';
  renderInventory(state, slots);
  say('intro');
  playClick();
});

// Keyboard: 1 and 2 hold up a satchel object, R restarts after a win.
document.addEventListener('keydown', (event) => {
  if (event.key === '1' || event.key === '2') {
    const item = slotItem(state, Number(event.key) - 1);
    if (item) {
      state.selected = state.selected === item ? null : item;
      renderInventory(state, slots);
    }
  } else if ((event.key === 'r' || event.key === 'R') && state.won) {
    restartBtn.click();
  }
});

function runShot(name) {
  const staged = stageShot(name, state);
  if (!staged) {
    document.title = `Mira's Last Lantern — unknown shot ${name}`;
    return;
  }
  // The dialogue bar and satchel are part of the shot: stage them like a player state.
  if (name === 'cover' || name === 'chest') say(name === 'cover' ? 'chestUnlocked' : 'chestUnlocked');
  if (name === 'win') {
    say('win');
    winEl.style.display = 'flex';
    restartBtn.style.display = 'inline-block';
  }
  renderInventory(state, slots);
  let painted = 0;
  function paint() {
    drawScene(ctx, state, null);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  renderInventory(state, slots);
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    state.time += dt;
    drawScene(ctx, state, hoverId);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
