/* El Mago de la Paridad · utilidades compartidas */
'use strict';
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop=v=>{let c=0;while(v){c+=v&1;v>>=1}return c};
const rnd=n=>Math.floor(Math.random()*n);

/* Navegación: los botones con data-go hacen scroll a su sección */
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
  document.getElementById(b.dataset.go).scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}));
