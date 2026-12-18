import { has } from './charm-hooks.js';
import { applyStrike } from './damage.js';
// The Tide Grid (v2): a 3x3 harbour board between the two captains. Every card
// you play claims a cell in its suit's colour (click a cell to aim the next
// card, or the tide aims for the best line). Completing a row, column or
// diagonal of one current surges: +6 power on that card, draw a card, and the
// tide washes the line clean. Your rival claims a cell each turn too — block
// their line or eat a harbour surge. Grid, chains and stakes all feed power.
export const GRID_LINES = [
  { cells: [0, 1, 2], name: 'North Quay' },
  { cells: [3, 4, 5], name: 'Mid Harbour' },
  { cells: [6, 7, 8], name: 'South Breakwater' },
  { cells: [0, 3, 6], name: 'West Pier' },
  { cells: [1, 4, 7], name: 'the Channel' },
  { cells: [2, 5, 8], name: 'East Pier' },
  { cells: [0, 4, 8], name: 'the Long Diagonal' },
  { cells: [2, 4, 6], name: 'the Cross Current' },
];
export const LINE_BONUS = 6;
export function newGrid() { return Array(9).fill(null); }
function lineScore(grid, cell, suit, owner) {
  let best = 0;
  for (const line of GRID_LINES) {
    if (!line.cells.includes(cell)) continue;
    let mine = 0, blocked = false;
    for (const c of line.cells) {
      const v = grid[c];
      if (!v) continue;
      if (v.owner === owner && v.suit === suit) mine++;
      else blocked = true;
    }
    if (!blocked) best = Math.max(best, mine);
  }
  return best;
}
export function aimCell(state, card) {
  if (state.aim != null && !state.grid[state.aim]) return state.aim;
  let bestCell = -1, bestScore = -1;
  for (let cell = 0; cell < 9; cell++) {
    if (state.grid[cell]) continue;
    const score = lineScore(state.grid, cell, card.suit, 'you') * 10
      + (cell === 4 ? 3 : cell % 2 === 0 ? 2 : 1);
    if (score > bestScore) { bestScore = score; bestCell = cell; }
  }
  return bestCell;
}
function completedLines(grid, owner) {
  return GRID_LINES.filter(line => line.cells.every(c => {
    const v = grid[c];
    return v && v.owner === owner && v.suit === grid[line.cells[0]].suit;
  }));
}
export function placeOnGrid(state, card) {
  const out = { bonus: 0, draw: 0, lines: [], lineNames: [], cell: -1 };
  const cell = aimCell(state, card);
  state.aim = null;
  if (cell < 0) { // board full of mixed marks: the tide resets it
    state.grid = newGrid();
    out.lines.push('The tide washes the whole grid clean.');
    return out;
  }
  out.cell = cell;
  state.grid[cell] = { suit: card.suit, owner: 'you' };
  if (cell % 2 === 0 && cell !== 4 && has(state, 'gridGuard')) {
    state.guard += 2;
    out.lines.push('Corner claimed: +2 guard (Harbour Chart).');
  }
  const done = completedLines(state.grid, 'you');
  for (const line of done) {
    const extra = has(state, 'gridBonus') ? 3 : 0;
    out.bonus += LINE_BONUS + extra;
    out.draw += 1 + (has(state, 'gridDraw') ? 1 : 0);
    out.lineNames.push(line.name);
    state.gridLines = (state.gridLines || 0) + 1;
    out.lines.push(`🌊 TIDE LINE — ${line.name} claimed in ${card.suit}! `
      + `+${LINE_BONUS + extra} power, draw ${out.draw}.`);
    for (const c of line.cells) state.grid[c] = null;
  }
  if (done.length) state.banner = `🌊 TIDE LINE x${done.length}  +${out.bonus} power`;
  return out;
}
export function rivalClaim(state) {
  const lines = [];
  const suit = state.rival.suit;
  let bestCell = -1, bestScore = -1;
  for (let cell = 0; cell < 9; cell++) {
    if (state.grid[cell]) continue;
    // Block your two-in-a-line first, then build their own line.
    let threat = 0;
    for (const line of GRID_LINES) {
      if (!line.cells.includes(cell)) continue;
      const yours = line.cells.filter(c => state.grid[c]?.owner === 'you').length;
      const sameSuit = line.cells.filter(c =>
        state.grid[c]?.owner === 'you' && state.grid[c].suit === state.grid[line.cells.find(x => state.grid[x])]?.suit).length;
      if (yours === 2 && sameSuit === 2) threat = 100;
    }
    const score = threat + lineScore(state.grid, cell, suit, 'rival') * 10
      + Math.floor(state.rng() * 4);
    if (score > bestScore) { bestScore = score; bestCell = cell; }
  }
  if (bestCell < 0) return lines;
  state.grid[bestCell] = { suit, owner: 'rival' };
  lines.push(`${state.rival.name} claims a tide cell (${suit}).`);
  const done = completedLines(state.grid, 'rival');
  for (const line of done) {
    const r = applyStrike(state, 4);
    lines.push(`🌊 ${state.rival.name} completes ${line.name}: harbour surge `
      + `hits for 4${r.blocked ? ` (${r.blocked} blocked)` : ''} — ${r.dealt} through.`);
    for (const c of line.cells) state.grid[c] = null;
  }
  return lines;
}
export function gridThreats(state) {
  const hot = new Set();
  for (const line of GRID_LINES) {
    const vals = line.cells.map(c => state.grid[c]);
    const yours = vals.filter(v => v?.owner === 'you');
    if (yours.length === 2 && yours[0].suit === yours[1].suit) {
      line.cells.forEach(c => { if (!state.grid[c]) hot.add(c); });
    }
  }
  return hot;
}
