// Draft one of three charms after a ladder win — build-defining choices.
export function charmPicker(choices){
  return `<main class="screen picker">
    <h1 class="screen-title">🧭 Draft a harbour charm</h1>
    <p class="tagline">The harbour pays its debts in small, strange objects. Choose one.</p>
    <div class="picker-grid">${choices.map(c=>`
      <button class="pick-card" data-action="charm" data-id="${c.id}">
        <span class="pick-icon">${c.icon}</span><strong>${c.name}</strong><span>${c.text}</span>
      </button>`).join('')}</div>
  </main>`;
}
