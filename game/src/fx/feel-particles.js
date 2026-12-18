// Burst particles for strikes, chains and victories. Canvas overlay, pooled, cheap.
const parts=[]; let raf=0;
export function burst(x,y,color,n=26){
  const cv=document.getElementById('fx'); if(!cv) return;
  for(let i=0;i<n;i++){ const a=Math.random()*6.28, v=1+Math.random()*4.5;
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.6,life:1,color,r:2+Math.random()*3.5}); }
  if(!raf) tick(cv);
}
function tick(cv){ const ctx=cv.getContext('2d'); cv.width=innerWidth; cv.height=innerHeight;
  const step=()=>{ ctx.clearRect(0,0,cv.width,cv.height);
    for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.x+=p.vx; p.y+=p.vy; p.vy+=.09; p.life-=.022;
      if(p.life<=0){ parts.splice(i,1); continue; }
      ctx.globalAlpha=p.life; ctx.fillStyle=p.color;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill(); }
    ctx.globalAlpha=1; raf=parts.length?requestAnimationFrame(step):0; };
  step(); }
