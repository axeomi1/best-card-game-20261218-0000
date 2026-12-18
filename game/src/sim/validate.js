import { ALL_CARDS } from '../data/cards-index.js';
import { RIVALS } from '../data/rivals-index.js';
import { ALL_CHARMS } from '../data/charms-index.js';
import { ARCHETYPES } from '../data/archetypes-index.js';
// Self-check the content counts the title advertises; shown on the help screen.
export function contentCounts(){ return {cards:ALL_CARDS.length,rivals:RIVALS.length,
  charms:ALL_CHARMS.length,archetypes:ARCHETYPES.length,modes:4}; }
export function validateContent(){ const c=contentCounts();
  return c.cards>=54&&c.rivals>=9&&c.charms>=15&&c.archetypes>=3; }
