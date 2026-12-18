// Suit-chain combos: same current back-to-back in one turn. Chain x2 +2, x3 +5 and draw, x4 +9.
export function chainBonus(chainLength, charmBonus=0){
  if(chainLength<2) return 0;
  return [0,0,2,5,9,14][Math.min(chainLength,5)] + charmBonus*(chainLength-1);
}
export function chainLabel(n){ return n>=4?'CURRENT SURGE':n===3?'CURRENT CHAIN':n===2?'CHAIN':'';
}
export function nextChain(state,card){
  return state.lastSuit===card.suit ? state.chain+1 : 1;
}
// Rising sequence: ranks climbing by one each play (4-5-6) add +3 to the third card.
export function sequenceBonus(state,card){
  const seq=state.playedRanks;
  if(seq.length>=2 && seq[seq.length-1]===card.rank-1 && seq[seq.length-2]===card.rank-2) return 3;
  return 0;
}
