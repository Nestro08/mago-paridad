/* El mago binario · V · ¿Cómo funciona? Ejemplo resuelto paso a paso (el mismo de la ficha técnica) */
(function(){
  const D=[[1,0,1,1],[0,1,1,0],[1,1,0,1],[0,0,1,1]];   // datos del ejemplo
  const FLIP=[1,2];                                      // se voltea la casilla (2, 3)
  const n=4,N=5,el=$('#board3');
  const full=addParity(D.map(r=>[...r,0]).concat([Array(N).fill(0)]));
  const flipped=full.map(r=>r.slice());flipped[FLIP[0]][FLIP[1]]^=1;
  const B=buildBoard(el,N,()=>{});el.classList.add('bits');
  const x=s=>`<span class="x">${s}</span>`;
  const line=(arr,label,full)=>{const s=arr.reduce((a,b)=>a+b,0),m=s%2;
    return `<li class="${full?(m?'ko':'ok'):''}"><b>${label}</b> ${arr.join(' + ')} = ${s} → ${s} mod 2 = <b>${m}</b>${full?(m?' ✗':' ✓'):''}</li>`};
  const col=(g,c,rows)=>g.slice(0,rows).map(r=>r[c]);
  const steps=[
    {t:'Los datos',g:full,par:false,txt:()=>`<p>Partimos de una cuadrícula de datos de 4×4 = <b>16 bits</b>. Una carta boca arriba es un 1 y una boca abajo, un 0.</p>
      <ol class="sums">${D.map((r,i)=>`<li><b>F${i+1}</b> ${r.join(' ')}</li>`).join('')}</ol>`},
    {t:'Paridad de cada fila',g:full,par:'rows',txt:()=>`<p>Para cada fila, el mago suma sus 4 bits y se queda con el resto de dividir entre 2. Ese resto es el bit de paridad par (y coincide con el XOR: por ejemplo, ${x('1 ⊕ 0 ⊕ 1 ⊕ 1 = 1')}).</p>
      <ol class="sums">${D.map((r,i)=>line(r,'F'+(i+1))).join('')}</ol>`},
    {t:'Paridad de cada columna',g:full,par:true,txt:()=>`<p>Lo mismo con las columnas. La 5.ª columna (la de paridad de filas) también recibe su bit: es la esquina.</p>
      <ol class="sums">${[0,1,2,3,4].map(c=>line(col(full,c,4),c===4?'P':'C'+(c+1))).join('')}</ol>
      <p class="muted" style="font-size:14px">Comprobación de la esquina por la fila de paridad: ${full[4].slice(0,4).join(' + ')} = ${full[4].slice(0,4).reduce((a,b)=>a+b,0)} → ${full[4][4]} ✓. Siempre coincide.</p>`},
    {t:'El tablero del mago',g:full,par:true,cnt:true,txt:()=>`<p>Ahora todas las filas y columnas tienen un número par de unos (los recuentos de los bordes son pares).</p>
      <p>Bits añadidos: 4 + 4 + 1 = <b>9</b>. Redundancia = 9 / 16 = <b>56,25 %</b>.</p>`},
    {t:'Alguien voltea una carta',g:flipped,par:true,truth:true,txt:()=>`<p>Con el mago de espaldas, alguien voltea la carta de la fila ${FLIP[0]+1}, columna ${FLIP[1]+1}: pasa de <b>1</b> a <b>0</b> (borde blanco). El mago no sabe cuál ha sido: solo puede recalcular.</p>`},
    {t:'Recalcular las filas',g:flipped,par:true,cnt:true,hr:true,txt:()=>`<p>El mago suma cada fila completa (5 bits) módulo 2. Con paridad par, todas deberían dar 0.</p>
      <ol class="sums">${flipped.map((r,i)=>line(r,i===4?'P':'F'+(i+1),true)).join('')}</ol>`},
    {t:'Recalcular las columnas',g:flipped,par:true,cnt:true,hr:true,hc:true,txt:()=>`<p>Y lo mismo con cada columna.</p>
      <ol class="sums">${[0,1,2,3,4].map(c=>line(col(flipped,c,5),c===4?'P':'C'+(c+1),true)).join('')}</ol>`},
    {t:'El cruce delata la carta',g:flipped,par:true,cnt:true,found:true,txt:()=>`<p>Solo falla la <b>fila ${FLIP[0]+1}</b> y solo falla la <b>columna ${FLIP[1]+1}</b>. Un único error cambia la paridad de su fila y de su columna, así que está en el cruce: <b>(${FLIP[0]+1}, ${FLIP[1]+1})</b>.</p>
      <p>Para corregirlo, el mago la vuelve a voltear (le suma 1 módulo 2: ${x('0 ⊕ 1 = 1')}) y todas las líneas vuelven a sumar par.</p>`}
  ];
  let i=0;
  function render(){
    const s=steps[i],g=s.g;
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){const e=B.cards[r][c],w=r===n||c===n;
      e.classList.toggle('down',!g[r][c]);e.classList.toggle('wiz',w);
      e.classList.toggle('hidden',w&&(!s.par||(s.par==='rows'&&r===n)));
      e.classList.remove('hl','found','truth')}
    el.classList.toggle('counts',!!s.cnt);
    for(let k=0;k<N;k++){const sr=sumRow(g,k),sc=sumCol(g,k);B.rl[k].textContent=sr;B.rl[k].classList.toggle('odd',sr%2===1);B.cl[k].textContent=sc;B.cl[k].classList.toggle('odd',sc%2===1)}
    const {R,C}=failing(g);
    if(s.hr)R.forEach(r=>B.cards[r].forEach(e=>e.classList.add('hl')));
    if(s.hc)C.forEach(c=>{for(let r=0;r<N;r++)B.cards[r][c].classList.add('hl')});
    if(s.truth)B.cards[FLIP[0]][FLIP[1]].classList.add('truth');
    if(s.found)B.cards[FLIP[0]][FLIP[1]].classList.add('found');
    $('#comoStep').textContent=`Paso ${i+1} de ${steps.length}`;$('#comoTitle').textContent=s.t;$('#comoText').innerHTML=s.txt();
    $('#comoPrev').disabled=i===0;$('#comoNext').disabled=i===steps.length-1;
    $('#comoDots').innerHTML=steps.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');
  }
  $('#comoPrev').onclick=()=>{if(i>0){i--;render()}};
  $('#comoNext').onclick=()=>{if(i<steps.length-1){i++;render()}};
  $('#comoLoad').onclick=()=>{if(window.magoLoad){window.magoLoad(D);document.getElementById('mago').scrollIntoView({behavior:reduce?'auto':'smooth'})}};
  render();
})();
