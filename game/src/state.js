// Game state and the puzzle chain: what the player has, what Mira remembers, and what
// each hotspot does. One tiny complete chain, solvable in about two minutes:
//   cat (hotspot 1)  -> Brass Key        (object A)
//   tea chest (2)    -> needs Brass Key -> Moon Tea (object B)
//   sailor (3)       -> needs Moon Tea  -> he wakes, the lantern lights, you win.

export const ITEM_KEY = 'key';
export const ITEM_TEA = 'tea';

/** A fresh game: nothing found, Mira mid-story, the sailor sound asleep. */
export function createGameState() {
  return {
    hasKey: false,
    chestOpen: false,
    hasTea: false,
    teaGiven: false,
    won: false,
    selected: null, // ITEM_KEY | ITEM_TEA | null — the object the player is holding up
    catPetted: 0, // how many times the cat has been petted; Mira remembers
    chestKnocks: 0, // knocks on the locked chest; Mira remembers those too
    sailorNudges: 0, // pokes at the sleeping sailor before the tea
    time: 0, // seconds since the scene opened; drives glow, fireflies, the cat's tail
    flash: null, // { id, until } — the hotspot that just answered a click
  };
}

/**
 * What happens when the player clicks a hotspot. Returns the dialogue line Mira (or the
 * scene) says in reply, so the caller can show it. The chain only moves forward: a hotspot
 * with its requirement already met tells the player so instead of repeating the reward.
 */
export function clickHotspot(state, id) {
  state.flash = { id, until: state.time + 0.45 };
  if (id === 'cat') {
    if (!state.hasKey) {
      state.hasKey = true;
      state.catPetted += 1;
      state.selected = ITEM_KEY;
      return 'purr';
    }
    state.catPetted += 1;
    return state.catPetted > 2 ? 'catAgain' : 'catFed';
  }
  if (id === 'chest') {
    if (state.chestOpen) return 'chestOpen';
    if (!state.hasKey) {
      state.chestKnocks += 1;
      return 'chestLocked';
    }
    state.chestOpen = true;
    state.hasTea = true;
    state.selected = ITEM_TEA;
    return 'chestUnlocked';
  }
  // sailor
  if (state.won) return 'sailorAwake';
  if (!state.hasTea) {
    state.sailorNudges += 1;
    return 'sailorAsleep';
  }
  state.teaGiven = true;
  state.won = true;
  state.hasTea = false;
  state.selected = null;
  return 'win';
}

/** The objects currently in the satchel, in slot order. */
export function inventoryItems(state) {
  const items = [];
  if (state.hasKey) items.push(ITEM_KEY);
  if (state.hasTea) items.push(ITEM_TEA);
  return items;
}

/** Restart: a fresh night, same stall, same cat. */
export function restartGame(state) {
  const fresh = createGameState();
  fresh.time = state.time;
  return fresh;
}
