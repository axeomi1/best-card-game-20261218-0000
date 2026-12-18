import { ARCHETYPE as a } from './archetype-undertow.js';
import { ARCHETYPE as b } from './archetype-reef-wall.js';
import { ARCHETYPE as c } from './archetype-pier-thief.js';
import { ARCHETYPE as d } from './archetype-long-dark.js';
export const ARCHETYPES = [a,b,c,d];
export const ARCHETYPE_BY_ID = Object.fromEntries(ARCHETYPES.map(x=>[x.id,x]));
