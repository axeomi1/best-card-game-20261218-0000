import { MODES } from '../data/modes-data.js';
import { ARCHETYPES } from '../data/archetypes-index.js';
import { TITLE_TAGLINE } from '../data/story-intros.js';
import { contentCounts } from '../sim/validate.js';
// Title: poster headline, spec strip with real counts, mode cards, archetype picker.
export function titleScreen(sel){
  const c=contentCounts();
  return `<main class="screen title">
    <p class="kicker">A HARBOUR DUEL OF FOUR CURRENTS</p>
    <h1 class="game-title">TIDEWRACK</h1>
    <p class="tagline">${TITLE_TAGLINE}</p>
    <p class="spec-strip">${c.cards} cards · ${c.rivals} named rivals with readable intents ·
      3x3 tide-grid line claims · suit-chain combos · double-or-nothing gambit stakes ·
      ${c.archetypes} deck archetypes · ${c.charms} harbour charms · ${c.modes} modes · v2</p>
    <section class="mode-grid">${MODES.map(m=>`
      <button class="mode-card" data-action="mode" data-mode="${m.id}">
        <span class="mode-icon">${m.icon}</span><strong>${m.name}</strong><span>${m.desc}</span>
      </button>`).join('')}</section>
    <section class="archetype-row"><h3>Choose your deck archetype</h3><div class="archetype-grid">
      ${ARCHETYPES.map(a=>`<button class="arch-card ${sel.archetypeId===a.id?'selected':''}"
        data-action="archetype" data-id="${a.id}"><strong>${a.name}</strong>
        <span>${a.desc}</span><small>${Object.entries(a.weights).map(([s,w])=>s+' x'+w).join(' · ')}</small>
      </button>`).join('')}</div></section>
    <p class="title-foot">Keyboard + mouse · 1-7 play card · Enter end turn · G double stakes · H help</p>
  </main>`;
}
