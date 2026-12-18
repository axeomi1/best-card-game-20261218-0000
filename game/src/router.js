import { G } from './state.js';
import { titleScreen } from './ui/title-screen.js';
import { duelScreen } from './ui/duel-screen.js';
import { ladderScreen } from './ui/ladder-screen.js';
import { resultScreen } from './ui/result-screen.js';
import { charmPicker } from './ui/charm-picker.js';
import { eventScreen } from './ui/event-screen.js';
import { quickPicker } from './ui/quick-picker.js';
import { seededScreen } from './ui/seeded-screen.js';
import { helpScreen } from './ui/help-screen.js';
import { deckPreview } from './ui/deck-preview.js';
// Screen router: one render function per screen, deck build view appended to results.
export function render(){
  const app=document.getElementById('app');
  let html='';
  if(G.screen==='title') html=titleScreen(G);
  else if(G.screen==='duel') html=duelScreen(G.duel,G.modeLabel);
  else if(G.screen==='ladder') html=ladderScreen(G.campaign);
  else if(G.screen==='result') html=resultScreen(G.result)+deckPreview(G.duel.hand,'Your remaining hand — the build you brought');
  else if(G.screen==='charm') html=charmPicker(G.charmChoices);
  else if(G.screen==='event') html=eventScreen(G.event);
  else if(G.screen==='quick') html=quickPicker();
  else if(G.screen==='seeded') html=seededScreen(G.seedSetup,G.seedText);
  else if(G.screen==='help') html=helpScreen();
  app.innerHTML=html;
  const status=document.getElementById('status');
  if(status&&G.duel) status.textContent=G.duel.log[G.duel.log.length-1]||'';
}
