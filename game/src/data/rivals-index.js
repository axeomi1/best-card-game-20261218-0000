import { RIVAL as mabel } from './rival-mabel.js';
import { RIVAL as corvin } from './rival-corvin.js';
import { RIVAL as pip } from './rival-pip.js';
import { RIVAL as ossian } from './rival-ossian.js';
import { RIVAL as sister } from './rival-sister.js';
import { RIVAL as admiral } from './rival-admiral.js';
import { RIVAL as tomas } from './rival-tomas.js';
import { RIVAL as widow } from './rival-widow.js';
import { RIVAL as ferris } from './rival-ferris.js';
// Campaign ladder order: nine named rivals, rising hull and aggression.
export const RIVALS = [mabel, corvin, pip, tomas, ossian, widow, sister, ferris, admiral];
export const RIVAL_BY_ID = Object.fromEntries(RIVALS.map(r => [r.id, r]));
