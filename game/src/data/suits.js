// The four currents of Tidewrack. Every card, rival, archetype and charm keys off these ids.
export const SUITS = {
 "brine": {
  "name": "Brine",
  "glyph": "≋",
  "color": "#2ec4b6",
  "dark": "#0b3b4a",
  "motto": "The tide always collects.",
  "style": "draw, tempo, cheap chains"
 },
 "coral": {
  "name": "Coral",
  "glyph": "✦",
  "color": "#ff6b6b",
  "dark": "#4a1420",
  "motto": "Grow sharp, or be scraped away.",
  "style": "heavy strikes, growing power"
 },
 "gull": {
  "name": "Gull",
  "glyph": "⌒",
  "color": "#ffd166",
  "dark": "#4a3410",
  "motto": "Steal the wind, mock the storm.",
  "style": "evasion, guard, trickery"
 },
 "deep": {
  "name": "Deep",
  "glyph": "◉",
  "color": "#9b7bff",
  "dark": "#241447",
  "motto": "What sinks, remembers.",
  "style": "hexes, mend, late-game dread"
 }
};
export const SUIT_IDS = Object.keys(SUITS);
// Rock-paper-scissors ring: brine douses coral, coral snags gull, gull mocks deep, deep swallows brine.
export const BEATS = { brine:'coral', coral:'gull', gull:'deep', deep:'brine' };
export function suitAdvantage(a,b){ return BEATS[a]===b ? 2 : BEATS[b]===a ? -1 : 0; }
