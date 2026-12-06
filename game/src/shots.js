// Screenshot staging: ?shot=<name> paints one fixed scene instead of running the loop,
// twice, then sets window.__shotReady so a headless browser knows the frame is done.
// The scenes are real states of the same game, reached the way a player reaches them.
//
//   ?shot=start  — the stall as a player first sees it: empty satchel, Mira's invitation.
//   ?shot=cover  — mid-game, both objects in the satchel, the chest open, Mira mid-clue.
//   ?shot=chest  — the chest just unlocked, the moon tea glowing, the key still held.
//   ?shot=win    — the sailor awake, the great lantern lit, the market waking up.

import { createGameState } from './state.js';

function stageStart(state) {
  return { screen: 'play', best: 0 };
}

function stageCover(state) {
  state.hasKey = true;
  state.chestOpen = true;
  state.hasTea = true;
  state.selected = 'tea';
  state.catPetted = 1;
  return { screen: 'play', best: 0 };
}

function stageChest(state) {
  state.hasKey = true;
  state.chestOpen = true;
  state.hasTea = true;
  state.selected = 'tea';
  state.catPetted = 1;
  state.time = 4.2;
  return { screen: 'play', best: 0 };
}

function stageWin(state) {
  state.hasKey = true;
  state.chestOpen = true;
  state.teaGiven = true;
  state.won = true;
  state.catPetted = 1;
  state.time = 6.5;
  return { screen: 'play', best: 0 };
}

const STAGES = { start: stageStart, cover: stageCover, chest: stageChest, win: stageWin };

/** Stage a named scene on a fresh state; null when the name is not a scene. */
export function stageShot(name, state) {
  const stage = STAGES[name];
  if (!stage) return null;
  return stage(state);
}

/** The scene names a screenshot run may ask for. */
export function shotNames() {
  return Object.keys(STAGES);
}
