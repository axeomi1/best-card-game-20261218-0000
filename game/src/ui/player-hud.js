import { charmNames } from '../sim/charm-hooks.js';
import { tideMeter } from '../fx/look-tide-meter.js';
// Player HUD: hull, guard, energy pips, score, stakes, chain, charms, tide/turn.
export function playerHud(state){
  const pct=Math.max(0,state.hp/state.maxHp*100);
  const pips='⚡'.repeat(state.energy)+'·'.repeat(Math.max(0,3-state.energy));
  return `<section class="player-hud">
    <div class="hud-main">
      <h3>⚓ You, Captain of the Returning Tide</h3>
      <div class="hp-bar"><div class="hp-fill player-hp" style="width:${pct}%"></div>
        <span>HULL ${state.hp} / ${state.maxHp}${state.guard?` · 🛡 GUARD ${state.guard}`:''}</span></div>
      <p class="hud-stats">Energy <b>${pips}</b> · Score <b>${state.score}</b> ·
        Stakes <b class="stakes">x${state.stakes}</b>${state.stakesRisk?` (rival +${state.stakesRisk})`:''} ·
        Chain <b>${state.chain?state.lastSuit+' x'+state.chain:'—'}</b> · Deck ${state.deck.length}</p>
      <p class="charm-tray">${charmNames(state).map(c=>`<span class="charm-chip" title="${c.text}">${c.icon} ${c.name}</span>`).join('')||'No charms yet — win ladder duels to draft them.'}</p>
    </div>
    ${tideMeter(state.turn)}
    <div class="hud-actions">
      <button class="btn btn-gambit" data-action="gambit" ${state.stakes>=8||state.over?'disabled':''}>
        🎲 DOUBLE STAKES x${state.stakes}→x${Math.min(8,state.stakes*2)}<small>rival strikes +1 · score x2</small></button>
      <button class="btn btn-end" data-action="end" ${state.over?'disabled':''}>END TURN ⏎<small>rival plays shown intent</small></button>
    </div>
  </section>`;
}
