import { ALL_CARDS, cardsOfSuit } from '../data/cards-index.js';
import { shuffle } from './rng.js';
// Build a 24-card deck from an archetype's suit weights: the archetype is a real composition choice.
export function buildDeck(archetype, rng){
  const pool=[];
  for(const [suit,weight] of Object.entries(archetype.weights))
    for(let i=0;i<weight;i++) pool.push(...cardsOfSuit(suit));
  return shuffle(pool,rng).slice(0,24).map(c=>({...c,uid:c.id+'-'+Math.floor(rng()*1e9)}));
}
export function rivalDeck(rival,rng){
  const fav=cardsOfSuit(rival.suit), rest=ALL_CARDS.filter(c=>c.suit!==rival.suit);
  return shuffle([...fav,...fav,...shuffle(rest,rng).slice(0,12)],rng).map(c=>({...c,uid:c.id+'-r'+Math.floor(rng()*1e9)}));
}
export function drawCards(state,who,n){
  const deck=who==='player'?state.deck:state.rivalDeck, hand=who==='player'?state.hand:state.rivalHand;
  for(let i=0;i<n;i++){ if(!deck.length){ const disc=who==='player'?state.discard:state.rivalDiscard;
      deck.push(...shuffle(disc,state.rng)); disc.length=0; }
    if(deck.length) hand.push(deck.pop()); }
}
