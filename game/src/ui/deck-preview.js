import { cardView } from './card-view.js';
// Archetype deck preview strip used on result/settlement screens (build view).
export function deckPreview(cards,title='Your build'){
  return `<section class="deck-preview"><h3>${title} — ${cards.length} cards shown</h3>
    <div class="hand">${cards.slice(0,6).map(c=>cardView(c,{small:true,playable:false})).join('')}</div></section>`;
}
