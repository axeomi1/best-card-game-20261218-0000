import { pick } from './rng.js';
// Readable intents: the rival's next card is chosen at the START of your turn and shown face-up,
// so every decision is made against known information. Aggression biases toward strikes.
export function chooseIntent(state){
  const hand=state.rivalHand; if(!hand.length) return null;
  const strikes=hand.filter(c=>c.kind==='strike');
  const hurt=state.rivalHp < state.rivalMaxHp*0.35;
  const mends=hand.filter(c=>c.kind==='mend');
  let card;
  if(hurt && mends.length && state.rng()<0.7) card=mends.sort((a,b)=>b.power-a.power)[0];
  else if(strikes.length && state.rng()<state.rival.aggression+0.25)
    card=strikes.sort((a,b)=>b.power-a.power)[Math.floor(state.rng()*Math.min(2,strikes.length))];
  else card=pick(hand,state.rng);
  return {...card, shownPower: card.power};
}
export function intentText(intent){
  if(!intent) return 'Intent: —';
  const verb={strike:'STRIKE',guard:'GUARD',mend:'MEND',draw:'DRAW',hex:'HEX'}[intent.kind];
  return `Intent: ${verb} ${intent.shownPower} — ${intent.name}`;
}
export function intentThreat(intent){ return intent && intent.kind==='strike' ? intent.shownPower : 0; }
