import { SUITS } from '../data/suits.js';
import { gridThreats, LINE_BONUS } from '../sim/depth-tide-grid.js';
// The Tide Grid panel: 3x3 harbour board, your suit marks vs the rival's.
// Click an empty cell to aim your next card there; pulsing cells complete a line.
export function tideGridView(state) {
  const hot = gridThreats(state);
  const cells = state.grid.map((v, i) => {
    if (!v) return `<button class="grid-cell empty ${hot.has(i) ? 'hot' : ''} ${state.aim === i ? 'aimed' : ''}"
      data-action="aim" data-cell="${i}" title="Aim your next card here${hot.has(i) ? ' — completes a tide line!' : ''}">
      <span>${hot.has(i) ? '🌊' : '⚓'}</span></button>`;
    const s = SUITS[v.suit];
    return `<div class="grid-cell ${v.owner}" style="--cell:${s.color};--cell-dark:${s.dark}"
      title="${s.name} — claimed by ${v.owner === 'you' ? 'you' : state.rival.name}">
      <span class="grid-glyph">${s.glyph}</span><small>${s.name}</small></div>`;
  }).join('');
  const yours = state.grid.filter(v => v?.owner === 'you').length;
  const theirs = state.grid.filter(v => v?.owner === 'rival').length;
  return `<section class="tide-grid" aria-label="Tide grid">
    <h3>🌊 TIDE GRID <span class="grid-sub">claim a line of one current: +${LINE_BONUS} power · draw 1</span></h3>
    <div class="grid-board">${cells}</div>
    <p class="grid-stats">Lines claimed <b>${state.gridLines || 0}</b> ·
      cells <b class="you-count">you ${yours}</b> / <b class="rival-count">${state.rival.name.split(' ')[0]} ${theirs}</b>
      ${state.aim != null ? '· <b class="aim-note">next card aimed 🎯</b>' : '· click a cell to aim'}</p>
  </section>`;
}
