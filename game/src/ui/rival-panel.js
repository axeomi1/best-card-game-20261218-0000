import { rivalPortrait } from '../fx/look-card-art.js';
import { intentText, intentThreat } from '../sim/depth-readable-intents.js';
// Rival panel: portrait, hull bar, guard, and the readable intent in a warning banner.
export function rivalPanel(state){
  const r=state.rival, pct=Math.max(0,state.rivalHp/state.rivalMaxHp*100);
  const threat=intentThreat(state.intent);
  return `<section class="rival-panel">
    ${rivalPortrait(r)}
    <div class="rival-info">
      <h2>${r.name}</h2><p class="rival-title">${r.title} · ${r.suit} current · ${r.style}</p>
      <div class="hp-bar"><div class="hp-fill rival-hp" style="width:${pct}%"></div>
        <span>HULL ${state.rivalHp} / ${state.rivalMaxHp}${state.rivalGuard?` · 🛡 ${state.rivalGuard}`:''}</span></div>
      <p class="rival-quote">“${state.taunt||r.quote}”</p>
    </div>
    <div class="intent ${threat>=8?'intent-danger':''}">
      <span class="intent-label">⚠ READABLE INTENT — plays when you end turn</span>
      <strong>${intentText(state.intent)}</strong>
      <span class="intent-hint">${threat?`Guard ${threat}+ or hex it down.`:'Safe to race: no strike coming.'}</span>
    </div>
  </section>`;
}
