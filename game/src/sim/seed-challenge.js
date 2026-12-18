import { RIVALS } from '../data/rivals-index.js';
import { ARCHETYPES } from '../data/archetypes-index.js';
import { hashSeed } from './rng.js';
import { seededPar } from './scoring.js';
// A seed string deterministically picks rival, archetype and deck order for everyone.
export function seededSetup(seedText){
  const seed=hashSeed(seedText||'harbour');
  return { seed, rival:RIVALS[seed%RIVALS.length],
    archetype:ARCHETYPES[Math.floor(seed/7)%ARCHETYPES.length], par:seededPar(seed) };
}
export function todaySeed(){ const d=new Date(); return `tide-${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`; }
