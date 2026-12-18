// Harbour event between rungs: a story choice with mechanical consequences.
export function eventScreen(event){
  return `<main class="screen picker">
    <p class="kicker">HARBOUR EVENT</p>
    <h1 class="screen-title">${event.title}</h1>
    <p class="result-story">${event.text}</p>
    <div class="picker-grid">${event.choices.map((c,i)=>`
      <button class="pick-card" data-action="event" data-index="${i}"><strong>${c.label}</strong></button>`).join('')}
    </div></main>`;
}
