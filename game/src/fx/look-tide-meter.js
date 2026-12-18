// The tide meter: turn count as rising water against the pier posts.
export function tideMeter(turn){
  const pct=Math.min(100,turn*7);
  return `<div class="tide-meter" title="Turn ${turn}"><div class="tide-fill" style="height:${pct}%"></div>
    <span>TIDE ${turn}</span></div>`;
}
