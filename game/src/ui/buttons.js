// Shared button fragments so every screen speaks the same harbour-poster language.
export function bigButton(action,label,sub=''){
  return `<button class="btn btn-big" data-action="${action}">${label}${sub?`<small>${sub}</small>`:''}</button>`;
}
export function backButton(){ return `<button class="btn" data-action="title">Back to title</button>`; }
