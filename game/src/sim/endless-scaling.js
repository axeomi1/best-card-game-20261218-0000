import { RIVALS } from '../data/rivals-index.js';
// Endless Tide: rivals return with +18% hull and sharper aggression each full cycle.
export function endlessRival(wave){
  const base=RIVALS[wave%RIVALS.length], cycle=Math.floor(wave/RIVALS.length);
  return {...base, hp:Math.round(base.hp*(1+0.18*cycle))+cycle*2,
    aggression:Math.min(0.95,base.aggression+0.05*cycle),
    name: cycle? `${base.name} (Tide ${cycle+1})` : base.name};
}
export function endlessReward(wave){ return 100+wave*25; }
