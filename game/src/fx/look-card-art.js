import { SUITS } from '../data/suits.js';
// Procedural card art: each suit gets a drawn motif (waves, coral branches, gull, abyss eye)
// as inline SVG with rank-seeded variation. No external images, every card distinct.
export function cardArt(card){
  const s=SUITS[card.suit], r=card.rank;
  let motif='';
  if(card.suit==='brine'){ for(let i=0;i<4;i++) motif+=`<path d="M4 ${18+i*13} Q 26 ${8+i*13} 48 ${18+i*13} T 92 ${18+i*13}" fill="none" stroke="${s.color}" stroke-width="3" opacity="${.95-i*.18}"/>`;
    motif+=`<circle cx="${20+r*5}" cy="16" r="7" fill="#fdf3d0"/>`; }
  else if(card.suit==='coral'){ for(let i=0;i<5;i++){ const x=14+i*17;
      motif+=`<path d="M${x} 66 Q ${x+((r+i)%5)-2} 40 ${x+((i*7+r)%13)-6} ${14+(i%3)*8}" stroke="${s.color}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="${x+((i*7+r)%13)-6}" cy="${14+(i%3)*8}" r="4" fill="#ffb3ab"/>`; } }
  else if(card.suit==='gull'){ for(let i=0;i<3;i++){ const y=18+i*18,x=16+((r*3+i*19)%34);
      motif+=`<path d="M${x} ${y} Q ${x+13} ${y-11} ${x+26} ${y} Q ${x+39} ${y-11} ${x+52} ${y}" fill="none" stroke="${s.color}" stroke-width="3.4" stroke-linecap="round"/>`; }
    motif+=`<circle cx="78" cy="14" r="8" fill="#ffd166"/>`; }
  else { motif=`<ellipse cx="48" cy="38" rx="34" ry="19" fill="none" stroke="${s.color}" stroke-width="3"/>
    <circle cx="48" cy="38" r="${7+r/2}" fill="${s.color}"/><circle cx="48" cy="38" r="3" fill="#0b0620"/>
    <path d="M10 66 Q 30 ${58+r%6} 48 66 T 86 66" stroke="${s.color}" fill="none" stroke-width="2.4" opacity=".7"/>`; }
  return `<svg viewBox="0 0 96 76" class="card-art" aria-hidden="true">
    <rect width="96" height="76" fill="${s.dark}"/>${motif}
    <text x="90" y="72" text-anchor="end" font-size="15" fill="${s.color}" font-weight="bold">${s.glyph}${r}</text></svg>`;
}
export function rivalPortrait(rival){
  return `<svg viewBox="0 0 120 120" class="portrait" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="#0d2c46" stroke="${rival.color}" stroke-width="3"/>
    <circle cx="60" cy="48" r="24" fill="${rival.color}" opacity=".85"/>
    <path d="M18 108 Q 60 66 102 108 L102 120 L18 120 Z" fill="${rival.color}" opacity=".55"/>
    <text x="60" y="60" text-anchor="middle" font-size="30" fill="#081726" font-weight="bold">${rival.glyph}</text>
    <path d="M8 96 Q 34 86 60 96 T 112 96" stroke="#7be0ff" fill="none" stroke-width="2.6" opacity=".8"/></svg>`;
}
