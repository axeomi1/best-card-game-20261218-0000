// Combo / stakes banner: big harbour-poster type that slams in and fades.
export function showBanner(text,sub=''){
  const el=document.getElementById('banner'); if(!el) return;
  el.innerHTML=`<div class="banner-main">${text}</div>${sub?`<div class="banner-sub">${sub}</div>`:''}`;
  el.classList.remove('banner-on'); void el.offsetWidth; el.classList.add('banner-on');
}
