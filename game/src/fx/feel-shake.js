// Screen shake scaled by damage taken; respects prefers-reduced-motion.
export function shake(amount){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const app=document.getElementById('app'); if(!app) return;
  app.style.transform=`translate(${(Math.random()-.5)*amount}px,${(Math.random()-.5)*amount}px)`;
  setTimeout(()=>app.style.transform='',90);
  setTimeout(()=>{ app.style.transform=`translate(${(Math.random()-.5)*amount/2}px,0)`; },95);
  setTimeout(()=>app.style.transform='',180);
}
