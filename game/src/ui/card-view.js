import { SUITS } from '../data/suits.js';
import { cardArt } from '../fx/look-card-art.js';
// One card, face up: cost, suit, rank, kind, power, rules text and flavour — all readable.
export function cardView(card,{playable=true,index=-1,small=false}={}){
  const s=SUITS[card.suit];
  return `<button class="card suit-${card.suit} ${playable?'playable':'dim'} ${small?'card-small':''}"
    data-action="play" data-index="${index}" ${playable?'':'disabled'}
    style="--suit:${s.color}" title="${card.name} — ${card.text}">
    <span class="card-top"><b class="cost">${card.cost}⚡</b><span class="card-name">${card.name}</span>
    <b class="rank">${s.glyph}${card.rank}</b></span>
    ${cardArt(card)}
    <span class="card-kind">${card.kind.toUpperCase()} ${card.power} · ${s.name}</span>
    <span class="card-text">${card.text}</span>
    <span class="card-flavor">${card.flavor}</span>
    ${index>=0?`<span class="card-key">${index+1}</span>`:''}
  </button>`;
}
export function cardBack(label='TIDEWRACK'){
  return `<div class="card card-back"><span class="back-glyph">≋</span><span>${label}</span></div>`;
}
