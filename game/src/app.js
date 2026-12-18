import { G, go } from './state.js';
import { render } from './router.js';
import { ARCHETYPE_BY_ID } from './data/archetypes-index.js';
import { RIVAL_BY_ID } from './data/rivals-index.js';
import { ALL_CHARMS } from './data/charms-index.js';
import { EVENTS } from './data/harbour-events.js';
import { ENDINGS } from './data/story-endings.js';
import { banterFor } from './data/story-banter.js';
import { makeRng, shuffle } from './sim/rng.js';
import { newDuel, playCard, endTurn } from './sim/duel.js';
import { doubleStakes } from './sim/depth-gambit-stakes.js';
import { newCampaign, currentRival, saveCampaign } from './sim/campaign-progress.js';
import { endlessRival, endlessReward } from './sim/endless-scaling.js';
import { seededSetup, todaySeed } from './sim/seed-challenge.js';
import { paintBackdrop } from './fx/look-harbour-backdrop.js';
import { burst } from './fx/feel-particles.js';
import { sfx } from './fx/feel-sound.js';
import { floater } from './fx/feel-floaters.js';
import { shake } from './fx/feel-shake.js';
import { showBanner } from './fx/feel-banner.js';
// Controller: wires screens, modes, duel actions, keyboard, and deterministic shot states.
const rng=makeRng((Date.now()%100000)+7);
// Fall back to the first archetype if a stale save names one that no longer exists.
function archetype(){ return ARCHETYPE_BY_ID[G.archetypeId] ?? Object.values(ARCHETYPE_BY_ID)[0]; }
function startDuel(rival,{hp=32,maxHp=32,charms=null,score=0,stakes=1,seed=null,label=''}={}){
  G.duel=newDuel({rival,archetype:archetype(),charms:charms??[archetype().startingCharm],
    rng:seed!=null?makeRng(seed):rng,hp,maxHp,score,stakes});
  G.modeLabel=label; go('duel'); render();
}
function finishDuel(){
  const s=G.duel;
  if(s.won) sfx.win(); else sfx.lose();
  if(G.mode==='campaign'){
    if(s.won){ G.campaign.wins++; G.campaign.score=s.score; G.campaign.hp=Math.max(8,s.hp);
      G.campaign.rung++; saveCampaign(G.campaign);
      if(G.campaign.rung>=9){ G.result={won:true,state:s,heading:'⚓ HARBOUR TAKEN',
        story:ENDINGS.campaignWin,nextLabel:'Play again'}; G.mode='done'; }
      else { const owned=new Set(G.campaign.charms);
        G.charmChoices=shuffle(ALL_CHARMS.filter(c=>!owned.has(c.id)),rng).slice(0,3);
        go('charm'); render(); return; }
    } else G.result={won:false,state:s,heading:'🌊 SUNK ON THE LADDER',
      story:ENDINGS.campaignLose,nextLabel:'Retry the ladder'};
  } else if(G.mode==='endless'){
    if(s.won){ G.wave++; G.campaign.hp=Math.min(G.campaign.maxHp,s.hp+6);
      G.campaign.score=s.score+endlessReward(G.wave);
      const owned=new Set(G.campaign.charms);
      G.charmChoices=shuffle(ALL_CHARMS.filter(c=>!owned.has(c.id)),rng).slice(0,3);
      go('charm'); render(); return; }
    G.result={won:false,state:s,heading:`♾ THE TIDE TOOK YOU — WAVE ${G.wave+1}`,
      story:ENDINGS.endless(G.wave+1),nextLabel:'Ride the tide again'};
  } else if(G.mode==='seeded'){
    G.result={won:s.won,state:s,heading:s.won?'🎲 SEEDED DUEL WON':'🎲 SEEDED DUEL LOST',
      story:ENDINGS.seeded(s.score,G.seedSetup.par),nextLabel:'Another seed'};
  } else {
    G.result={won:s.won,state:s,heading:s.won?'⚔ DUEL WON':'⚔ DUEL LOST',
      story:s.won?ENDINGS.quickWin:ENDINGS.quickLose,nextLabel:'Duel again'};
  }
  go('result'); render();
}
function afterAction(played){
  const s=G.duel;
  if(played){ sfx.card();
    if(played.grid?.lineNames.length){ sfx.chain(4);
      showBanner(`🌊 TIDE LINE — ${played.grid.lineNames.join(' + ')}`,
        `+${played.grid.bonus} power · draw ${played.grid.draw} · ${played.card.name}`);
      burst(innerWidth/2,300,'#2ec4b6',44); }
    else if(played.chain>=2){ sfx.chain(played.chain);
      showBanner(s.banner||`CHAIN x${played.chain}`,`${played.card.name} · power ${played.power}`);
      burst(innerWidth/2,300,'#ffd166',34); }
    floater(`${played.card.kind==='strike'?'-':'+'}${played.power}`,innerWidth/2-40,250,
      played.card.kind==='strike'?'#ff8a7a':'#aef0e4');
    if(played.chain>=2) s.taunt=banterFor('combo',rng);
  }
  render();
  if(s.over) setTimeout(finishDuel,900);
}
const actions={
  title(){ go('title'); render(); },
  help(){ go('help'); render(); },
  back(){ go(G.prevScreen==='help'?'title':G.prevScreen); render(); },
  archetype(el){ G.archetypeId=el.dataset.id; render(); },
  mode(el){ const m=el.dataset.mode; G.mode=m;
    if(m==='campaign'){ G.campaign=newCampaign(archetype()); go('ladder'); }
    else if(m==='quick') go('quick');
    else if(m==='seeded'){ G.seedText=todaySeed(); G.seedSetup=seededSetup(G.seedText); go('seeded'); }
    else if(m==='endless'){ G.wave=0; G.campaign=newCampaign(archetype());
      startDuel(endlessRival(0),{charms:G.campaign.charms,label:'♾ Endless Tide — wave 1'}); return; }
    render(); },
  fight(){ const r=currentRival(G.campaign);
    startDuel(r,{hp:G.campaign.hp,maxHp:G.campaign.maxHp,charms:G.campaign.charms,
      score:G.campaign.score,label:`🪜 Campaign rung ${G.campaign.rung+1}/9`}); },
  'quick-rival'(el){ startDuel(RIVAL_BY_ID[el.dataset.id],{label:'⚔ Quick Duel'}); },
  'seeded-today'(){ G.seedText=todaySeed(); G.seedSetup=seededSetup(G.seedText); render(); },
  'seeded-start'(){ const input=document.getElementById('seed-input');
    G.seedText=(input?input.value:G.seedText)||'harbour'; G.seedSetup=seededSetup(G.seedText);
    G.archetypeId=G.seedSetup.archetype.id;
    startDuel(G.seedSetup.rival,{seed:G.seedSetup.seed,label:`🎲 Seeded "${G.seedText}" · par ${G.seedSetup.par}`}); },
  play(el){ const r=playCard(G.duel,Number(el.dataset.index)); if(r) afterAction(r); },
  aim(el){ const cell=Number(el.dataset.cell);
    G.duel.aim=G.duel.aim===cell?null:cell; sfx.card(); render(); },
  end(){ const hpBefore=G.duel.hp; endTurn(G.duel);
    const dmg=hpBefore-G.duel.hp;
    if(dmg>0){ sfx.hurt(); shake(Math.min(16,4+dmg)); floater(`-${dmg} hull`,innerWidth/2,180,'#ff8a7a'); }
    render(); if(G.duel.over) setTimeout(finishDuel,900); },
  gambit(){ const line=doubleStakes(G.duel);
    if(line){ G.duel.log.push(line); G.duel.taunt=banterFor('gambit',rng);
      sfx.gambit(); showBanner(`STAKES x${G.duel.stakes}`,'double or nothing — rival strikes +1'); }
    render(); },
  charm(el){ G.campaign.charms.push(el.dataset.id);
    if(G.mode==='endless'){ startDuel(endlessRival(G.wave),
      {hp:G.campaign.hp,charms:G.campaign.charms,score:G.campaign.score,
       label:`♾ Endless Tide — wave ${G.wave+1}`}); }
    else if(G.campaign.rung%2===0){ G.event=EVENTS[Math.floor(rng()*EVENTS.length)]; go('event'); render(); }
    else { go('ladder'); render(); } },
  event(el){ const eff=G.event.choices[Number(el.dataset.index)].effect;
    if(eff==='heal6') G.campaign.hp=Math.min(G.campaign.maxHp,G.campaign.hp+6);
    if(eff==='heal3') G.campaign.hp=Math.min(G.campaign.maxHp,G.campaign.hp+3);
    if(eff==='score50') G.campaign.score+=50;
    if(eff==='score80') G.campaign.score+=80;
    if(eff==='charmHurt') G.campaign.hp=Math.max(6,G.campaign.hp-4);
    if(eff==='charm'||eff==='charmHurt'){ const owned=new Set(G.campaign.charms);
      const pool=ALL_CHARMS.filter(c=>!owned.has(c.id));
      if(pool.length) G.campaign.charms.push(pool[Math.floor(rng()*pool.length)].id); }
    go('ladder'); render(); },
  next(){ if(G.mode==='campaign'||G.mode==='done'){ G.campaign=newCampaign(archetype()); G.mode='campaign'; go('ladder'); render(); }
    else if(G.mode==='endless'){ G.wave=0; G.campaign=newCampaign(archetype());
      startDuel(endlessRival(0),{charms:G.campaign.charms,label:'♾ Endless Tide — wave 1'}); }
    else if(G.mode==='seeded'){ go('seeded'); render(); }
    else { go('quick'); render(); } },
};
// Deterministic screenshot states (?shot=duel|combo|ladder|result&seed=7): fixed seed, rich mid-game.
function shotState(kind,seed){
  G.archetypeId='undertow'; G.mode='campaign';
  G.campaign={archetypeId:'undertow',rung:4,hp:24,maxHp:32,
    charms:['tide-clock','moon-chart','wreck-coin','tide-stone','harbour-chart'],score:640,wins:4};
  if(kind==='ladder'){ go('ladder'); render(); return; }
  const rival=RIVAL_BY_ID['ossian'];
  G.duel=newDuel({rival,archetype:archetype(),charms:G.campaign.charms,
    rng:makeRng(seed),hp:24,maxHp:32,score:640,stakes:2});
  const s=G.duel; s.turn=6; s.stakesRisk=1; s.rivalHp=19; s.guard=5; s.energy=2;
  s.grid=[{suit:'brine',owner:'you'},{suit:'brine',owner:'you'},null,
    {suit:'coral',owner:'you'},{suit:'deep',owner:'rival'},null,
    {suit:'gull',owner:'you'},null,{suit:'deep',owner:'rival'}];
  s.gridLines=1; s.aim=2;
  s.taunt='The choir is listening. Chain your currents, captain.';
  s.intent={...s.intent,name:'Leviathan Stir',kind:'strike',suit:'deep',shownPower:11};
  s.log.push('Moonpull strikes for 9 — suit advantage, brine beats deep.');
  s.log.push('Ossian Vane plays the shown intent: Pressure. You guard 5 of it.');
  if(kind==='combo'){
    s.chain=3; s.lastSuit='brine'; s.banner='🌊 TIDE LINE — North Quay  +9 power';
    s.grid=[{suit:'brine',owner:'you'},{suit:'brine',owner:'you'},{suit:'brine',owner:'you'},
      {suit:'deep',owner:'rival'},{suit:'coral',owner:'you'},null,
      null,{suit:'gull',owner:'you'},{suit:'deep',owner:'rival'}];
    s.gridLines=2; s.aim=null;
    s.score=812; s.rivalHp=11;
    s.log.push('🌊 TIDE LINE — North Quay claimed in brine! +9 power, draw 1.');
    s.log.push('Second Wave chains the current: CHAIN x3, +5 power, draw a card.');
    s.log.push('Stakes doubled to x2! Rival strikes +1. The pier holds its breath.');
    G.modeLabel='🪜 Campaign rung 5/9 · stakes x2';
    go('duel'); render();
    showBanner('🌊 TIDE LINE + CHAIN x3','North Quay claimed · +9 power · draw a card · stakes x2');
    const b=document.getElementById('banner'); if(b){ b.classList.remove('banner-on'); b.style.opacity='1'; }
    return;
  }
  if(kind==='result'){
    s.over=true; s.won=true; s.rivalHp=0; s.hp=24; s.score=1284; s.turn=9; s.gridLines=3;
    s.log.push('🌊 TIDE LINE — the Long Diagonal claimed in brine! +9 power, draw 1.');
    s.log.push('The Returning Sea strikes for 14. Ossian Vane: "The song... goes on without me."');
    G.result={won:true,state:s,heading:'⚓ RUNG 5/9 TAKEN — OSSIAN VANE SUNK',
      story:'The choir falls silent below the pier. Draft a charm, then face Cressida Marrow, the Coral Undertaker.',
      nextLabel:'Draft a harbour charm'};
    go('result'); render(); return;
  }
  s.chain=2; s.lastSuit='brine'; s.banner='CHAIN x2  +2 power · tide line one cell away';
  G.modeLabel='🪜 Campaign rung 5/9 · stakes x2';
  go('duel'); render();
  showBanner('🌊 TIDE LINE IN REACH','North Quay: play brine on the glowing cell · +9 power');
  const b=document.getElementById('banner'); if(b){ b.classList.remove('banner-on'); b.style.opacity='1'; }
}
export function boot(){
  paintBackdrop(document.getElementById('backdrop'),7);
  const q=new URLSearchParams(location.search);
  document.addEventListener('click',e=>{ const el=e.target.closest('[data-action]');
    if(el&&actions[el.dataset.action]) actions[el.dataset.action](el); });
  document.addEventListener('keydown',e=>{
    if(e.repeat||e.metaKey||e.ctrlKey||e.altKey) return; // leave browser shortcuts alone
    if(G.screen==='duel'&&G.duel){
      if(/^[1-7]$/.test(e.key)){ const r=playCard(G.duel,Number(e.key)-1); if(r) afterAction(r); }
      else if(e.key==='Enter') actions.end();
      else if(e.key.toLowerCase()==='g') actions.gambit();
    }
    if(e.key.toLowerCase()==='h'&&G.screen!=='help') actions.help();
    if(e.key==='Escape') actions.title();
  });
  if(q.get('shot')) shotState(q.get('shot'),Number(q.get('seed')||7));
  else render();
}
