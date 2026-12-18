import { grade } from '../sim/scoring.js';
import { charmNames } from '../sim/charm-hooks.js';
// Win/loss settlement: score, grade, stakes cashed, charms held, next step.
export function resultScreen({won,state,heading,story,nextLabel}){
  return `<main class="screen result ${won?'result-win':'result-lose'}">
    <p class="kicker">${won?'THE TIDE IS YOURS':'THE TIDE TAKES YOU'}</p>
    <h1 class="screen-title">${heading}</h1>
    <p class="result-story">${story}</p>
    <div class="result-stats">
      <div><b>${state.score}</b><span>final score (stakes x${state.stakes})</span></div>
      <div><b>${grade(state.score)}</b><span>harbour grade</span></div>
      <div><b>${state.turn}</b><span>turns / tide</span></div>
      <div><b>${state.gridLines||0}</b><span>🌊 tide lines claimed</span></div>
      <div><b>${Math.max(0,state.hp)}/${state.maxHp}</b><span>hull remaining</span></div>
    </div>
    <p class="charm-tray">${charmNames(state).map(c=>`<span class="charm-chip">${c.icon} ${c.name}</span>`).join('')}</p>
    <p class="result-log">${state.log.slice(-3).join('<br>')}</p>
    <button class="btn btn-big" data-action="next">${nextLabel}</button>
    <button class="btn" data-action="title">Back to title</button>
  </main>`;
}
