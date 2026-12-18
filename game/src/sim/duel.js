import { buildDeck, rivalDeck, drawCards } from './deck.js';
import { chooseIntent } from './depth-readable-intents.js';
import { chainBonus, nextChain, sequenceBonus } from './depth-combo-chain.js';
import { resolveCard } from './effects.js';
import { rivalTurn } from './ai-turn.js';
import { has, onTurnStart, strikeBonus } from './charm-hooks.js';
import { suitAdvantage } from '../data/suits.js';
import { newGrid, placeOnGrid, rivalClaim } from './depth-tide-grid.js';
// A duel: hull, guard, energy, hand, readable intent, chains, stakes, tide grid.
export function newDuel({rival,archetype,charms=[],rng,hp=32,maxHp=32,score=0,stakes=1}){
  const s={ rival, archetype, charms:[...charms], rng, turn:1, over:false, won:false,
    hp, maxHp, guard:0, energy:3, deck:buildDeck(archetype,rng), hand:[], discard:[],
    rivalHp:rival.hp, rivalMaxHp:rival.hp, rivalGuard:0, rivalDeck:rivalDeck(rival,rng),
    rivalHand:[], rivalDiscard:[], intent:null, chain:0, lastSuit:null, playedRanks:[],
    stakes, stakesRisk:0, score, log:[], banner:'', guardCharmUsed:false, energyPenalty:0, pendingDraw:0,
    grid:newGrid(), gridLines:0, aim:null };
  s.rivalSide={ get hp(){return s.rivalHp;}, set hp(v){s.rivalHp=v;},
    get guard(){return s.rivalGuard;}, set guard(v){s.rivalGuard=v;}, maxHp:rival.hp };
  if(has(s,'startguard6')) s.guard+=6;
  if(has(s,'energy1')) s.energy+=1;
  drawCards(s,'player',has(s,'hand6')?6:5);
  drawCards(s,'rival',5);
  s.intent=chooseIntent(s);
  s.log.push(`${rival.name}, ${rival.title}: "${rival.quote}"`);
  return s;
}
export function playCard(state,index){
  const card=state.hand[index];
  if(!card||state.over||card.cost>state.energy) return null;
  state.hand.splice(index,1); state.energy-=card.cost;
  state.chain=nextChain(state,card); state.lastSuit=card.suit;
  const seq=sequenceBonus(state,card); state.playedRanks.push(card.rank);
  const adv=card.kind==='strike'?suitAdvantage(card.suit,state.rival.suit):0;
  const grid=placeOnGrid(state,card);
  const bonus=chainBonus(state.chain,has(state,'chain1')?1:0)+seq+Math.max(0,adv)+grid.bonus+(card.kind==='strike'?strikeBonus(state):0);
  const power=card.power+bonus;
  const lines=[...grid.lines,...resolveCard(state,card,power,'player')];
  if(grid.lineNames.length) state.banner=`🌊 TIDE LINE — ${grid.lineNames.join(' + ')}  +${grid.bonus} power`;
  else if(state.chain>=2) state.banner=`${state.chain>=3?'CURRENT CHAIN':'CHAIN'} x${state.chain}  +${chainBonus(state.chain)} power`;
  if(seq) lines.push('Rising sequence! +3 power.');
  if(adv>0&&card.kind==='strike') lines.push(`Suit advantage: ${card.suit} beats ${state.rival.suit} (+2).`);
  if(state.chain>=3){ drawCards(state,'player',1); lines.push('Chain x3: draw a card.'); }
  if(grid.draw) drawCards(state,'player',grid.draw);
  state.score+=(power+grid.bonus*2)*2*state.stakes;
  state.discard.push(card); state.log.push(...lines);
  checkEnd(state);
  return {card,power,lines,chain:state.chain,grid};
}
export function endTurn(state){
  if(state.over) return [];
  const before=state.hp;
  const lines=rivalTurn(state);
  if(state.hp>0&&state.rivalHp>0) lines.push(...rivalClaim(state));
  state.log.push(...lines);
  if(has(state,'revenge')&&before-state.hp>=8){ drawCards(state,'player',2); state.log.push('Storm Kettle boils: draw 2.'); }
  state.turn++; state.chain=0; state.lastSuit=null; state.playedRanks=[]; state.guardCharmUsed=false;
  state.energy=Math.max(1,3-(state.energyPenalty||0)); state.energyPenalty=0;
  onTurnStart(state);
  drawCards(state,'player',2+(state.pendingDraw||0)); state.pendingDraw=0;
  checkEnd(state);
  return lines;
}
export function checkEnd(state){
  if(state.rivalHp<=0&&!state.over){ state.over=true; state.won=true;
    state.score+=200*state.stakes+state.hp*5;
    state.log.push(`${state.rival.name}: "${state.rival.defeatLine}"`); }
  if(state.hp<=0&&!state.over){ state.over=true; state.won=false;
    state.log.push(`${state.rival.name}: "${state.rival.victoryLine}"`); }
}
