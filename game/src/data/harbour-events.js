// Between-rung harbour events: small choices with real mechanical teeth.
export const EVENTS = [
 {id:'fishmarket',title:'The Fishmarket',text:'A fishmonger offers yesterday\'s catch, still twitching with possibility.',choices:[{label:'Eat it (+6 hull)',effect:'heal6'},{label:'Sell it (+score)',effect:'score50'}]},
 {id:'gull-parliament',title:'Gull Parliament',text:'Forty gulls debate your fate. The vote is close.',choices:[{label:'Bribe with chips (draw charm)',effect:'charm'},{label:'Address the parliament (+score)',effect:'score80'}]},
 {id:'sunken-chest',title:'Sunken Chest',text:'Something glitters below the pier, guarded by an optimistic crab.',choices:[{label:'Dive for it (charm, -4 hull)',effect:'charmHurt'},{label:'Leave it to the deep',effect:'heal3'}]},
 {id:'storm-glass',title:'The Storm Glass',text:'The glass clouds over. Weather is coming, and it has opinions.',choices:[{label:'Sail into it (stakes x2 next duel)',effect:'stakes'},{label:'Wait it out (+6 hull)',effect:'heal6'}]},
];
