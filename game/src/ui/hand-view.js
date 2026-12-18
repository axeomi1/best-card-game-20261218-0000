import { cardView, cardBack } from './card-view.js';
// Player hand (face up, keyboard 1-7) and rival hand (backs + count).
export function playerHand(state){
  return `<div class="hand player-hand">${state.hand.map((c,i)=>
    cardView(c,{index:i,playable:c.cost<=state.energy&&!state.over})).join('')||'<p class="empty-hand">Hand empty — end the turn.</p>'}</div>`;
}
export function rivalHand(state){
  return `<div class="hand rival-hand">${state.rivalHand.map(()=>cardBack()).join('')}
    <span class="hand-count">${state.rivalHand.length} cards · deck ${state.rivalDeck.length}</span></div>`;
}
