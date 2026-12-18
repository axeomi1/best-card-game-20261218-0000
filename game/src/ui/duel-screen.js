import { rivalPanel } from './rival-panel.js';
import { playerHud } from './player-hud.js';
import { playerHand, rivalHand } from './hand-view.js';
import { logView } from './log-view.js';
// The duel table: rival + intent on top, log at the side, your hand and HUD below.
export function duelScreen(state,modeLabel){
  return `<main class="screen duel">
    <header class="duel-head"><span class="mode-chip">${modeLabel}</span>
      <span class="duel-title">TIDEWRACK — duel of four currents</span>
      <button class="btn btn-small" data-action="help">? Help (H)</button>
      <button class="btn btn-small" data-action="title">Title (Esc)</button></header>
    ${rivalPanel(state)}
    <div class="table-mid">${rivalHand(state)}${logView(state)}</div>
    ${playerHand(state)}
    ${playerHud(state)}
  </main>`;
}
