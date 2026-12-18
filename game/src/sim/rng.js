// Seeded RNG (mulberry32): seeded challenges and screenshot states are reproducible.
export function makeRng(seed){ let a = (seed>>>0) || 1; return function(){ a|=0; a=a+0x6D2B79F5|0;
  let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
export function shuffle(list,rng){ const a=[...list]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
export function pick(list,rng){ return list[Math.floor(rng()*list.length)]; }
export function hashSeed(text){ let h=2166136261; for(const ch of String(text)){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
