// Gambit stakes: double your score multiplier, rival strikes hit +1 harder per doubling. Cap x8.
export function canDouble(state){ return state.stakes < 8 && !state.over; }
export function doubleStakes(state){
  if(!canDouble(state)) return null;
  state.stakes*=2; state.stakesRisk+=1;
  return `Stakes doubled to x${state.stakes}! Rival strikes +${state.stakesRisk}. The pier holds its breath.`;
}
export function stakesScore(base,state,charmExtra=0){
  return Math.round(base * state.stakes * (charmExtra?1.5:1));
}
