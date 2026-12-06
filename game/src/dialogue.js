// Dialogue: Mira's voice, and what she remembers. Every line either moves the story
// forward or gives the next clue, and she comments on what the player has already done —
// the cat, the chest and the sailor are never strangers twice.

const LINES = {
  intro:
    "Welcome to the last stall still lit. He's been asleep since Tuesday — only moon tea wakes him, and the chest it sleeps in is locked. The key? The cat sits on it. Don't ask.",
  purr:
    "There it is — the brass key, warm from the cat. She only shares her treasures with people who scratch behind her ear. Now: the tea chest.",
  catFed:
    "She purrs like a kettle. The key's already yours, love — the chest is the next thing that needs opening.",
  catAgain:
    "Three pets and she still hasn't scratched you. You're officially one of us now. The chest, though — the chest is waiting.",
  chestLocked:
    "Locked tight, and I lost the key years ago. Well — the cat has it. She collects shiny things and naps on them. Go on, pet her.",
  chestUnlocked:
    "Moon tea! One tin left in the whole market — it smells like midnight and honey. Take it to him before it goes cold.",
  chestOpen:
    "The chest is empty now, but it did its job. That tea is the only thing that ever wakes him.",
  sailorAsleep:
    "He won't hear you. He once slept through a thunderstorm and a wedding. Moon tea, love — the tin in the chest. The cat has the key.",
  sailorAwake:
    "Look at him — laughing like the market never closed. You did that. One cup of tea and the whole night came back.",
  win:
    "See? One cup of moon tea and the whole night comes back. The great lantern's lit — the lane will follow.",
};

/** The line for a hotspot result, with Mira's memory folded in. */
export function lineFor(result, state) {
  if (result === 'chestLocked' && state.chestKnocks > 1) {
    return "Still locked, still the cat. She is sitting on the key this very second, pretending to be asleep. Go on.";
  }
  if (result === 'sailorAsleep' && state.sailorNudges > 1) {
    return "Poking him only makes him snore louder. Moon tea — the chest, the key, the cat. You know the shape of it now.";
  }
  return LINES[result] ?? LINES.intro;
}

/** Who is speaking the line: Mira for most, the scene itself for the win. */
export function speakerFor(result) {
  return result === 'win' ? 'The night market' : 'Mira';
}
