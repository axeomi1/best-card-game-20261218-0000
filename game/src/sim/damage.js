// Damage resolution: guard absorbs first, hull takes the rest. Returns a readable report.
export function applyStrike(target, amount){
  const blocked=Math.min(target.guard||0, amount);
  target.guard=(target.guard||0)-blocked;
  const dealt=amount-blocked;
  target.hp=Math.max(0,target.hp-dealt);
  return {blocked,dealt,sunk:target.hp<=0};
}
export function heal(target,amount,max){ const before=target.hp; target.hp=Math.min(max,target.hp+amount); return target.hp-before; }
