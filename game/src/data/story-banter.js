// Mid-duel banter keyed by what just happened; rivals remember your habits.
export const BANTER = {
 combo:['A chain? The harbour applauds.','Currents, braided. Show-off.','That is going in the logbook.'],
 gambit:['Double stakes? The pier holds its breath.','Bold. The gulls approve.','You wager like you swim: loudly.'],
 hurt:['That one stung.','Hull breach!','The tide notices you now.'],
 guard:['Hiding behind weather, are we?','A wall. How original.','Guard up, courage down.'],
 hex:['My next move... feels heavier.','Cursed, politely.','The deep leans on me.'],
};
export function banterFor(kind, rng){ const list = BANTER[kind] || BANTER.combo; return list[Math.floor(rng()*list.length)]; }
