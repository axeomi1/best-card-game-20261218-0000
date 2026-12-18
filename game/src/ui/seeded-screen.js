// Seeded challenge setup: type a seed or take today's; par shown before you commit.
export function seededScreen(setup,seedText){
  return `<main class="screen picker"><h1 class="screen-title">🎲 Seeded Challenge</h1>
    <p class="result-story">Seed <b>${seedText}</b> deals <b>${setup.rival.name}</b> against your
      <b>${setup.archetype.name}</b> deck. Harbour par: <b>${setup.par}</b> points.
      Everyone with this seed gets the identical duel.</p>
    <label class="seed-label">Seed <input id="seed-input" value="${seedText}" maxlength="24"></label>
    <button class="btn btn-big" data-action="seeded-start">⚔ Start seeded duel</button>
    <button class="btn" data-action="seeded-today">Use today's seed</button>
    <button class="btn" data-action="title">Back to title</button></main>`;
}
