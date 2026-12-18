import { CHARMS_A } from './charms-a.js';
import { CHARMS_B } from './charms-b.js';
import { CHARMS_C } from './charms-c.js';
export const ALL_CHARMS = [...CHARMS_A, ...CHARMS_B, ...CHARMS_C];
export const CHARM_BY_ID = Object.fromEntries(ALL_CHARMS.map(c => [c.id, c]));
