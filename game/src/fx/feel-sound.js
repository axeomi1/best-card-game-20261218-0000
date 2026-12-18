// WebAudio-synthesised harbour sounds: card slap, chain chime, gull cry, splash. No audio files.
let ctx=null;
function ac(){ if(!ctx) ctx=new (window.AudioContext||window.webkitAudioContext)(); return ctx; }
function tone(freq,dur,type='sine',gain=.12,slide=0){ try{ const a=ac(),o=a.createOscillator(),g=a.createGain();
  o.type=type; o.frequency.value=freq;
  if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),a.currentTime+dur);
  g.gain.setValueAtTime(gain,a.currentTime); g.gain.exponentialRampToValueAtTime(.001,a.currentTime+dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime+dur); }catch(e){} }
export const sfx={
  card(){ tone(320,.09,'triangle',.10,-140); },
  chain(n){ [523,659,784,1046].slice(0,Math.min(4,n+1)).forEach((f,i)=>setTimeout(()=>tone(f,.22,'sine',.12),i*70)); },
  hurt(){ tone(140,.25,'sawtooth',.10,-70); },
  gambit(){ tone(440,.3,'square',.06,440); },
  win(){ [392,523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.4,'triangle',.13),i*130)); },
  lose(){ [330,262,196].forEach((f,i)=>setTimeout(()=>tone(f,.45,'sine',.12),i*180)); },
  gull(){ tone(1150,.18,'sawtooth',.035,-500); },
};
