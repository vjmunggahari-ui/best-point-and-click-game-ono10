// Hotspots: the three things in the scene that answer back. Each has a spot on the
// canvas, a label the player sees on hover, and a glow that pulses so the affordance is
// obvious at a glance — no dead clicks, no hidden pixels.

export const HOTSPOTS = [
  {
    id: 'cat',
    label: 'Ginger cat — asleep on the crate',
    x: 150, y: 400, w: 190, h: 110,
    cx: 245, cy: 452, r: 78,
  },
  {
    id: 'chest',
    label: 'Locked tea chest',
    x: 590, y: 418, w: 150, h: 96,
    cx: 665, cy: 466, r: 82,
  },
  {
    id: 'sailor',
    label: 'Sleeping sailor',
    x: 940, y: 300, w: 210, h: 220,
    cx: 1045, cy: 405, r: 105,
  },
];

/** The hotspot under a canvas point, or null. The sailor is a person, so his whole seated shape counts. */
export function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    if (px >= spot.x && px <= spot.x + spot.w && py >= spot.y && py <= spot.y + spot.h) return spot;
  }
  return null;
}

/** Whether a hotspot is already solved, so its glow can rest. */
export function hotspotSolved(spot, state) {
  if (spot.id === 'cat') return state.hasKey;
  if (spot.id === 'chest') return state.chestOpen;
  return state.won;
}

/** The label to show while hovering a hotspot. */
export function hoverLabel(spot, state) {
  if (spot.id === 'cat') return state.hasKey ? 'Ginger cat — purring, key already yours' : 'Ginger cat — asleep on something shiny';
  if (spot.id === 'chest') return state.chestOpen ? 'Tea chest — open, moon tea gone to a good home' : state.hasKey ? 'Tea chest — the brass key fits!' : 'Tea chest — locked';
  return state.won ? 'Sailor — awake at last, laughing' : state.hasTea ? 'Sleeping sailor — give him the moon tea' : 'Sleeping sailor — out cold since Tuesday';
}
