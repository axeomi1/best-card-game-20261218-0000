// App-level state: current screen, selections, active duel, campaign/endless runs.
export const G = {
  screen:'title', archetypeId:'undertow', mode:null, duel:null, modeLabel:'',
  campaign:null, wave:0, seedText:'', seedSetup:null, charmChoices:[], event:null,
  result:null, prevScreen:'title', shot:null,
};
export function go(screen){ G.prevScreen=G.screen; G.screen=screen; }
