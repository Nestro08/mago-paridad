/* El mago binario · V · el caso de dos errores */
(function(){
  const n=4,N=5,el=$('#board2'),msg=$('#dosMsg');
  const base=addParity([[1,0,1,1,0],[0,1,1,0,0],[1,1,0,1,0],[0,0,1,1,0],[0,0,0,0,0]]);
  let g,flips,alt=0,B=buildBoard(el,N,click);
  el.classList.add('counts');
  const say=(h,c='')=>{msg.className='msg '+c;msg.innerHTML=h};
  function reset(){g=base.map(r=>r.slice());flips=[];alt=0;render()}
  function click(r,c){
    const k=flips.findIndex(([a,b])=>a===r&&b===c);
    if(k<0&&flips.length>=2){say('Con dos ya basta para ver el problema. Toca una de las volteadas para deshacerla, o empieza de nuevo.','bad');return}
    g[r][c]^=1;if(k>=0)flips.splice(k,1);else flips.push([r,c]);alt=0;
    document.querySelectorAll('#dosSeg button').forEach(o=>o.setAttribute('aria-pressed',o.dataset.a==='0'));render();
  }
  function render(){
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){const e=B.cards[r][c];e.classList.toggle('down',!g[r][c]);e.classList.toggle('wiz',r===n||c===n);
      e.classList.remove('hl','cand','pair','truth')}
    for(let i=0;i<N;i++){const sr=sumRow(g,i),sc=sumCol(g,i);B.rl[i].textContent=sr;B.rl[i].classList.toggle('odd',sr%2===1);B.cl[i].textContent=sc;B.cl[i].classList.toggle('odd',sc%2===1)}
    const {R,C}=failing(g);
    flips.forEach(([r,c])=>B.cards[r][c].classList.add('truth'));
    $('#dosAlt').hidden=true;
    if(!flips.length)return say('Todas las filas y columnas suman par. Voltea <b>dos</b> casillas cualesquiera (quedarán con borde blanco).');
    if(flips.length===1)return say(`Con un solo error fallan la fila ${R[0]+1} y la columna ${C[0]+1}: el cruce delata la casilla. Ahora voltea otra.`);
    if(R.length===2&&C.length===2){
      R.forEach(r=>C.forEach(c=>B.cards[r][c].classList.add('cand')));
      const A=flips.map(f=>f.slice()),Bp=[[R[0],A.find(f=>f[0]===R[0])[1]===C[0]?C[1]:C[0]],[R[1],A.find(f=>f[0]===R[1])[1]===C[0]?C[1]:C[0]]];
      const pair=alt?Bp:A;pair.forEach(([r,c])=>B.cards[r][c].classList.add('pair'));
      $('#dosAlt').hidden=false;
      say(`Fallan las filas ${R[0]+1} y ${R[1]+1} y las columnas ${C[0]+1} y ${C[1]+1}. ${alt
        ?`La <b>pareja B</b>, ${pos(...Bp[0])} y ${pos(...Bp[1])}, no es la que volteaste… pero produciría <b>exactamente los mismos síntomas</b>.`
        :`La <b>pareja A</b> es la que volteaste: ${pos(...A[0])} y ${pos(...A[1])}. Pulsa «Pareja B» para ver otra explicación igual de válida.`}
        El mago solo ve los síntomas, así que no puede elegir: <b>detecta el error, pero no lo puede corregir</b>.`,'bad');
      return;
    }
    if(!R.length&&C.length===2)return say(`Las dos casillas están en la misma fila: en esa fila los cambios se cancelan (1 ⊕ 1 = 0) y ninguna fila falla. Fallan las columnas ${C[0]+1} y ${C[1]+1}, pero el error podría estar en cualquiera de las ${N} filas. <b>Detectado, pero no corregible.</b>`,'bad');
    if(R.length===2&&!C.length)return say(`Las dos casillas están en la misma columna: fallan las filas ${R[0]+1} y ${R[1]+1} y ninguna columna, así que el mago no sabe en qué columna buscar. <b>Detectado, pero no corregible.</b>`,'bad');
  }
  document.querySelectorAll('#dosSeg button').forEach(b=>b.onclick=()=>{alt=+b.dataset.a;document.querySelectorAll('#dosSeg button').forEach(o=>o.setAttribute('aria-pressed',o===b));render()});
  $('#dosReset').onclick=reset;
  $('#dosEx').onclick=()=>{reset();click(0,0);click(2,3)};
  reset();
})();
