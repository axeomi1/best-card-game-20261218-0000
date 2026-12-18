import { RIVAL as mabel } from './rival-mabel.js';
import { RIVAL as corvin } from './rival-corvin.js';
import { RIVAL as pip } from './rival-pip.js';
import { RIVAL as ossian } from './rival-ossian.js';
import { RIVAL as sister } from './rival-sister.js';
import { RIVAL as admiral } from './rival-admiral.js';
// Campaign ladder order: six named rivals, rising hull and aggression.
export const RIVALS = [mabel, corvin, pip, ossian, sister, admiral];
export const RIVAL_BY_ID = Object.fromEntries(RIVALS.map(r => [r.id, r]));
