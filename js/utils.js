/* El mago binario · utilidades compartidas */
'use strict';
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pop=v=>{let c=0;while(v){c+=v&1;v>>=1}return c};
const rnd=n=>Math.floor(Math.random()*n);

/* Navegación: los botones con data-go hacen scroll a su sección */
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
  document.getElementById(b.dataset.go).scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
}));

/* Tablero de cartas compartido (secciones IV y V).
   N = lado total (datos + 1 fila/columna de paridad). Añade etiquetas de recuento a la derecha y abajo. */
function buildBoard(el,N,onClick){
  el.innerHTML='';el.style.setProperty('--n',N);
  const cards=[],rl=[],cl=[];
  for(let r=0;r<=N;r++)for(let c=0;c<=N;c++){
    if(r<N&&c<N){
      const b=document.createElement('button');b.className='card';
      b.innerHTML='<span class="inner"><span class="face front"><i>1</i></span><span class="face back"><i>0</i></span></span>';
      b.setAttribute('aria-label',`Fila ${r+1}, columna ${c+1}`);b.onclick=()=>onClick(r,c);
      el.appendChild(b);(cards[r]=cards[r]||[])[c]=b;
    }else if(r<N){const s=document.createElement('span');s.className='lbl';el.appendChild(s);rl[r]=s}
    else if(c<N){const s=document.createElement('span');s.className='lbl';el.appendChild(s);cl[c]=s}
    else el.appendChild(document.createElement('span'));
  }
  return {cards,rl,cl};
}
/* Suma módulo 2 (XOR) de una fila o columna */
const xorRow=(g,r)=>g[r].reduce((a,b)=>a^b,0);
const xorCol=(g,c)=>g.reduce((a,row)=>a^row[c],0);
const sumRow=(g,r)=>g[r].reduce((a,b)=>a+b,0);
const sumCol=(g,c)=>g.reduce((a,row)=>a+row[c],0);
/* Filas y columnas cuya paridad no cuadra (suma mod 2 = 1). El mago solo usa esto. */
function failing(g){const R=[],C=[];for(let i=0;i<g.length;i++){if(xorRow(g,i))R.push(i);if(xorCol(g,i))C.push(i)}return {R,C}}
/* Añade la paridad par: última columna = XOR de la fila, última fila = XOR de la columna (incluida la esquina) */
function addParity(g){const n=g.length-1;for(let r=0;r<n;r++){let x=0;for(let c=0;c<n;c++)x^=g[r][c];g[r][n]=x}for(let c=0;c<=n;c++){let x=0;for(let r=0;r<n;r++)x^=g[r][c];g[n][c]=x}return g}
const pos=(r,c)=>`(${r+1}, ${c+1})`;
