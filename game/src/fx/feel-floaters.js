// Floating combat numbers over the table.
export function floater(text,x,y,color='#ffd166'){
  const el=document.createElement('div'); el.className='floater'; el.textContent=text;
  el.style.left=x+'px'; el.style.top=y+'px'; el.style.color=color;
  document.body.appendChild(el); setTimeout(()=>el.remove(),1250);
}
