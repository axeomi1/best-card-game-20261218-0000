// Duel log: concrete harbour sentences, newest last, auto-scrolled by the app.
export function logView(state){
  return `<aside class="duel-log"><h4>📜 Harbour Log</h4>
    ${state.log.slice(-9).map(l=>`<p>${l}</p>`).join('')}</aside>`;
}
