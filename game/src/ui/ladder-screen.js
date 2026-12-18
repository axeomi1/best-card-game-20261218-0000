import { RIVALS } from '../data/rivals-index.js';
import { INTROS } from '../data/story-intros.js';
import { rivalPortrait } from '../fx/look-card-art.js';
// Campaign ladder: nine rungs, beaten rivals struck through, next rival introduced.
export function ladderScreen(campaign){
  return `<main class="screen ladder">
    <h1 class="screen-title">🪜 Campaign Ladder — rung ${Math.min(campaign.rung+1,9)} of 9</h1>
    <p class="ladder-stats">Hull ${campaign.hp}/${campaign.maxHp} · Score ${campaign.score} ·
      Charms ${campaign.charms.length} · Wins ${campaign.wins}</p>
    <div class="ladder-grid">${RIVALS.map((r,i)=>`
      <article class="rung ${i<campaign.rung?'beaten':i===campaign.rung?'next':'locked'}">
        ${rivalPortrait(r)}
        <h3>${i+1}. ${r.name}</h3><p class="rival-title">${r.title}</p>
        <p>${r.suit} current · hull ${r.hp} · ${r.style}</p>
        <p class="rung-quote">“${r.quote}”</p>
        <span class="rung-badge">${i<campaign.rung?'✓ BEATEN':i===campaign.rung?'⚔ NEXT DUEL':'🔒 LOCKED'}</span>
      </article>`).join('')}</div>
    ${campaign.rung<9?`<p class="intro-vignette">${INTROS[RIVALS[campaign.rung].id]}</p>
    <button class="btn btn-big" data-action="fight">⚔ Fight ${RIVALS[campaign.rung].name}</button>`:''}
    <button class="btn" data-action="title">Back to title</button>
  </main>`;
}
