import { applyStrike, heal } from './damage.js';
import { drawCards } from './deck.js';
import { has } from './charm-hooks.js';
// Resolve one played card. power already includes chain/sequence/suit bonuses.
export function resolveCard(state,card,power,who){
  const me=who==='player'?state:state.rivalSide, foe=who==='player'?state.rivalSide:state;
  const log=[];
  if(card.kind==='strike'){ const r=applyStrike(foe,power);
    log.push(`${card.name} strikes for ${power}${r.blocked?` (${r.blocked} blocked)`:''} — ${r.dealt} through.`); }
  else if(card.kind==='guard'){ let g=power; if(who==='player'&&has(state,'guard3')&&!state.guardCharmUsed){g+=3;state.guardCharmUsed=true;}
    me.guard+=g; log.push(`${card.name}: +${g} guard.`); }
  else if(card.kind==='mend'){ let m=power+(who==='player'&&has(state,'mend2')?2:0);
    const got=heal(me,m,me.maxHp); log.push(`${card.name}: mend ${got} hull.`); }
  else if(card.kind==='draw'){ drawCards(state,who,power); log.push(`${card.name}: draw ${power}.`); }
  else if(card.kind==='hex'){ if(who==='player'&&state.intent){ const cut=power+(has(state,'hex1')?1:0);
      state.intent.shownPower=Math.max(0,state.intent.shownPower-cut);
      log.push(`${card.name}: intent weakened by ${cut} to ${state.intent.shownPower}.`); }
    else { state.energyPenalty=(state.energyPenalty||0)+1; log.push(`${card.name}: your next turn loses 1 energy.`); } }
  return log;
}
