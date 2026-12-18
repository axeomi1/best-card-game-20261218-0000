import { TUTORIAL, KEYS } from '../data/tutorial.js';
import { GLOSSARY } from '../data/glossary.js';
import { SUITS, BEATS } from '../data/suits.js';
import { contentCounts } from '../sim/validate.js';
// Help: rules in teaching order, suit ring, glossary, keys, live content counts.
export function helpScreen(){
  const c=contentCounts();
  return `<main class="screen help"><h1 class="screen-title">How to take the harbour</h1>
    <p class="spec-strip">${c.cards} cards · ${c.rivals} rivals · ${c.archetypes} archetypes · ${c.charms} charms · ${c.modes} modes</p>
    <div class="help-grid">
      <section>${TUTORIAL.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</section>
      <section><h3>The four currents</h3>
        ${Object.values(SUITS).map(s=>`<p><b style="color:${s.color}">${s.glyph} ${s.name}</b> — ${s.motto} <i>(${s.style})</i></p>`).join('')}
        <p>Ring: ${Object.entries(BEATS).map(([a,b])=>a+' beats '+b).join(' · ')}</p>
        <h3>Glossary</h3>${Object.entries(GLOSSARY).map(([k,v])=>`<p><b>${k}</b> — ${v}</p>`).join('')}
        <h3>Keys</h3>${KEYS.map(([k,v])=>`<p><kbd>${k}</kbd> ${v}</p>`).join('')}
      </section>
    </div>
    <button class="btn btn-big" data-action="back">Back</button></main>`;
}
