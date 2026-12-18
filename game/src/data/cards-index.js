import { BRINE_CARDS } from './cards-brine.js';
import { CORAL_CARDS } from './cards-coral.js';
import { GULL_CARDS } from './cards-gull.js';
import { DEEP_CARDS } from './cards-deep.js';
import { TIDEWRACK_CARDS } from './cards-tidewrack.js';
export const ALL_CARDS = [...BRINE_CARDS, ...CORAL_CARDS, ...GULL_CARDS, ...DEEP_CARDS, ...TIDEWRACK_CARDS];
export const CARD_BY_ID = Object.fromEntries(ALL_CARDS.map(c => [c.id, c]));
export function cardsOfSuit(suit){ return ALL_CARDS.filter(c => c.suit === suit); }
export function cardCounts(){ return { total: ALL_CARDS.length,
  bySuit: Object.fromEntries(['brine','coral','gull','deep'].map(s=>[s,cardsOfSuit(s).length])) }; }
