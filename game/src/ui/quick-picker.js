import { RIVALS } from '../data/rivals-index.js';
import { rivalPortrait } from '../fx/look-card-art.js';
// Quick duel rival picker: all six, with hull/style/aggression on show.
export function quickPicker(){
  return `<main class="screen ladder"><h1 class="screen-title">⚔ Quick Duel — pick your rival</h1>
    <div class="ladder-grid">${RIVALS.map(r=>`
      <button class="rung next" data-action="quick-rival" data-id="${r.id}">
        ${rivalPortrait(r)}<h3>${r.name}</h3><p class="rival-title">${r.title}</p>
        <p>${r.suit} · hull ${r.hp} · ${r.style} · aggression ${Math.round(r.aggression*100)}%</p>
        <p class="rung-quote">“${r.quote}”</p></button>`).join('')}</div>
    <button class="btn" data-action="title">Back to title</button></main>`;
}
