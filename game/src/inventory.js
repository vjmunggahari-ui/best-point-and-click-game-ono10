// The satchel: two slots, shown in the page's inventory strip. An object is a small
// drawn glyph (key, tea tin) with a name; clicking a slot holds that object up, and the
// strip shows which one is selected. No object is ever lost except the tea, given away
// at the win.

import { ITEM_KEY, ITEM_TEA, inventoryItems } from './state.js';

const GLYPHS = {
  [ITEM_KEY]: { glyph: '\u{1F511}', name: 'Brass Key', title: 'Brass Key — warm from the cat' },
  [ITEM_TEA]: { glyph: '\u{2615}', name: 'Moon Tea', title: 'Moon Tea — smells like midnight and honey' },
};

/** Render the two slots for the current state. `selected` is the held-up object, if any. */
export function renderInventory(state, slots) {
  const items = inventoryItems(state);
  slots.forEach((slot, i) => {
    const item = items[i];
    if (!item) {
      slot.className = 'slot';
      slot.innerHTML = '';
      slot.title = 'empty';
      return;
    }
    const info = GLYPHS[item];
    slot.className = `slot full${state.selected === item ? ' selected' : ''}`;
    slot.innerHTML = `<span class="glyph">${info.glyph}</span><span>${info.name}</span>`;
    slot.title = info.title;
  });
}

/** The item in a slot, or null. */
export function slotItem(state, index) {
  return inventoryItems(state)[index] ?? null;
}
