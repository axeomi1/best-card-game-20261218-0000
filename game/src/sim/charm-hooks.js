import { CHARM_BY_ID } from '../data/charms-index.js';
// Charm hooks: each drafted charm bends one rule. has() is the single query point.
export function has(state,hook){ return state.charms.some(id=>CHARM_BY_ID[id]?.hook===hook); }
export function charmNames(state){ return state.charms.map(id=>CHARM_BY_ID[id]).filter(Boolean); }
export function onTurnStart(state){
  if(has(state,'turnGuard2')) state.guard+=2;
  if(has(state,'draw3') && state.turn%3===0) state.pendingDraw=(state.pendingDraw||0)+1;
}
export function strikeBonus(state){ return has(state,'desperate1') && state.hp<state.maxHp/2 ? 1 : 0; }
