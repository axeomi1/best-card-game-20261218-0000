import { CHARMS_A } from './charms-a.js';
import { CHARMS_B } from './charms-b.js';
export const ALL_CHARMS = [...CHARMS_A, ...CHARMS_B];
export const CHARM_BY_ID = Object.fromEntries(ALL_CHARMS.map(c => [c.id, c]));
