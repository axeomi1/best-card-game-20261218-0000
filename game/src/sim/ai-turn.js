import { resolveCard } from './effects.js';
import { chooseIntent } from './depth-readable-intents.js';
import { drawCards } from './deck.js';
// The rival plays exactly the intent you were shown — no hidden information, ever.
export function rivalTurn(state){
  const log=[]; const intent=state.intent;
  if(intent){
    const idx=state.rivalHand.findIndex(c=>c.uid===intent.uid);
    if(idx>=0) state.rivalHand.splice(idx,1);
    let power=intent.shownPower;
    if(intent.kind==='strike') power+=state.stakesRisk;
    log.push(`${state.rival.name} plays the shown intent: ${intent.name}.`);
    log.push(...resolveCard(state,intent,power,'rival'));
    state.rivalDiscard.push(intent);
  }
  drawCards(state,'rival',2);
  state.intent=chooseIntent(state);
  return log;
}
