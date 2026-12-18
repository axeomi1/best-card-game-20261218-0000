// Score: damage and cleverness, multiplied by gambit stakes; par for seeded challenges.
export function duelScore(state){ return state.score + (state.won? state.hp*5 + 200*state.stakes : 0); }
export function seededPar(seed){ return 420 + (seed % 180); }
export function grade(score){ return score>=1200?'Harbour Legend':score>=800?'Tide Captain':score>=450?'Pier Regular':'Gull Bait'; }
