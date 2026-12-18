// Painted harbour backdrop: gradient sea, moon, pier silhouettes, gull specks, foam noise.
// Deterministic (seeded) so screenshots are stable; rich texture, no external images.
export function paintBackdrop(canvas,seed=7){
  const ctx=canvas.getContext('2d'), W=canvas.width=1280, H=canvas.height=800;
  let a=seed*2654435761>>>0; const rnd=()=>{a=a*1664525+1013904223>>>0;return a/4294967296;};
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#0a1e3c'); sky.addColorStop(.45,'#11456b'); sky.addColorStop(.72,'#0d6e6e'); sky.addColorStop(1,'#083344');
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);
  // moon + halo
  const halo=ctx.createRadialGradient(1080,120,10,1080,120,220);
  halo.addColorStop(0,'rgba(255,240,200,.85)'); halo.addColorStop(.25,'rgba(255,230,170,.25)'); halo.addColorStop(1,'rgba(255,230,170,0)');
  ctx.fillStyle=halo; ctx.fillRect(820,0,460,380);
  ctx.fillStyle='#fdf3d0'; ctx.beginPath(); ctx.arc(1080,120,46,0,7); ctx.fill();
  ctx.fillStyle='rgba(210,190,150,.5)';
  for(let i=0;i<14;i++){ ctx.beginPath(); ctx.arc(1050+rnd()*60,95+rnd()*55,3+rnd()*7,0,7); ctx.fill(); }
  // stars
  for(let i=0;i<260;i++){ ctx.fillStyle=`rgba(255,255,255,${.25+rnd()*.7})`;
    ctx.fillRect(rnd()*W,rnd()*330,1.6,1.6); }
  // distant headland + lighthouse beam
  ctx.fillStyle='#0a2a44'; ctx.beginPath(); ctx.moveTo(0,430);
  for(let x=0;x<=W;x+=40) ctx.lineTo(x,430-Math.sin(x/210)*46-rnd()*14);
  ctx.lineTo(W,800); ctx.lineTo(0,800); ctx.fill();
  ctx.fillStyle='rgba(255,240,190,.16)'; ctx.beginPath();
  ctx.moveTo(150,300); ctx.lineTo(760,430); ctx.lineTo(760,500); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#e8e2d0'; ctx.fillRect(138,300,24,120);
  ctx.fillStyle='#c0392b'; ctx.fillRect(138,330,24,16); ctx.fillRect(138,366,24,16);
  ctx.fillStyle='#ffe9a8'; ctx.beginPath(); ctx.arc(150,296,11,0,7); ctx.fill();
  // sea waves: hundreds of foam strokes
  for(let i=0;i<900;i++){ const y=455+rnd()*340, x=rnd()*W, len=14+rnd()*70;
    ctx.strokeStyle=`rgba(${140+rnd()*90|0},${220+rnd()*30|0},${225+rnd()*30|0},${.08+rnd()*.30})`;
    ctx.lineWidth=1+rnd()*2.2; ctx.beginPath(); ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+len/2,y-4-rnd()*7,x+len,y); ctx.stroke(); }
  // pier planks foreground
  ctx.fillStyle='rgba(24,16,10,.88)';
  for(let x=0;x<W;x+=64) ctx.fillRect(x,742+((x/64)%2)*6,58,60);
  ctx.fillStyle='rgba(90,64,38,.9)'; ctx.fillRect(0,738,W,7);
  // gulls
  ctx.strokeStyle='rgba(240,248,255,.85)'; ctx.lineWidth=2.4;
  for(let i=0;i<26;i++){ const x=rnd()*W,y=60+rnd()*260,s=7+rnd()*11;
    ctx.beginPath(); ctx.moveTo(x-s,y); ctx.quadraticCurveTo(x-s/2,y-s*.7,x,y);
    ctx.quadraticCurveTo(x+s/2,y-s*.7,x+s,y); ctx.stroke(); }
  // foam speckle noise (texture the JPEG can hold onto)
  for(let i=0;i<5200;i++){ const y=430+rnd()*370;
    ctx.fillStyle=`rgba(255,255,255,${rnd()*.16})`; ctx.fillRect(rnd()*W,y,2,1.4); }
}
