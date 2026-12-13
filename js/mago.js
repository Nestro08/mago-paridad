/* El mago binario · IV · el juego
   Importante: para adivinar, el mago NO usa la lista de casillas volteadas (flips).
   Solo recalcula la paridad de filas y columnas con failing(g). La lista flips sirve
   únicamente para el botón «Ver qué volteé» y para puntuar el modo «Tú eres el mago». */
(function(){
  const boardEl=$('#board'),msg=$('#magoMsg'),steps=[...document.querySelectorAll('#magoSteps li')];
  let n=5,N=6,g=[],B=null,shown=false,phase='fill',mode='show',flips=[],timers=[],score=0,tot=0,explain=false;
  const btn=id=>$('#'+id);
  const later=(f,ms)=>timers.push(setTimeout(f,reduce?0:ms));
  const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
  const say=(html,cls='')=>{msg.className='msg '+cls;msg.innerHTML=html};
  function setStep(i){steps.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('done',j<i)})}
  function showBtns(list){['bRandom','bClear','bParity','bSecret','bGuess','bFix','bReveal','bAgain'].forEach(id=>btn(id).hidden=!list.includes(id))}
  function marks(cls){B.cards.flat().forEach(c=>c.classList.remove(...(cls||['hl','found','cand','truth','wrong','scan'])))}

  function newBoard(keep){
    clearT();N=n+1;
    const old=g;g=Array.from({length:N},(_,r)=>Array.from({length:N},(_,c)=>keep&&old[r]&&r<n&&c<n&&old[r][c]!==undefined?old[r][c]:0));
    B=buildBoard(boardEl,N,click);
  }
  function render(){
    for(let r=0;r<N;r++)for(let c=0;c<N;c++){const el=B.cards[r][c],w=r===n||c===n;
      el.classList.toggle('down',!g[r][c]);el.classList.toggle('wiz',w);el.classList.toggle('hidden',w&&!shown)}
    const showLbl=shown&&phase!=='secret'&&phase!=='shuffle'&&(explain||phase==='result'||phase==='revealed');
    boardEl.classList.toggle('counts',showLbl);boardEl.classList.toggle('bits',explain&&phase!=='secret'&&phase!=='shuffle');
    for(let i=0;i<N;i++){const sr=sumRow(g,i),sc=sumCol(g,i);
      B.rl[i].textContent=sr;B.rl[i].classList.toggle('odd',sr%2===1);B.cl[i].textContent=sc;B.cl[i].classList.toggle('odd',sc%2===1)}
    renderExplain();
  }
  function renderExplain(){
    const box=$('#explain');const on=explain&&shown&&phase!=='secret'&&phase!=='shuffle';box.hidden=!on;if(!on)return;
    const line=(arr,label)=>{const s=arr.reduce((a,b)=>a+b,0),x=s%2;
      return `<li class="${x?'ko':'ok'}"><span>${label}</span><code>${arr.join('⊕')}</code><em>= ${x} ${x?'✗':'✓'}</em></li>`};
    $('#exRows').innerHTML=g.map((row,r)=>line(row,r===n?'P':'F'+(r+1))).join('');
    $('#exCols').innerHTML=g.map((_,c)=>line(g.map(row=>row[c]),c===n?'P':'C'+(c+1))).join('');
  }

  /* ---------- modo «el ordenador es el mago» ---------- */
  function toFill(keep){
    newBoard(keep);shown=false;phase='fill';flips=[];setStep(0);
    showBtns(['bRandom','bClear','bParity']);$('#curtain').hidden=true;
    say('Rellena la cuadrícula tocando las casillas y pulsa «Añadir paridad».');render();
  }
  function click(r,c){
    if(mode==='show'){
      if(phase==='fill'&&r<n&&c<n){g[r][c]^=1;render()}
      else if(phase==='secret'){
        g[r][c]^=1;const k=flips.findIndex(([a,b])=>a===r&&b===c);if(k>=0)flips.splice(k,1);else flips.push([r,c]);
        render();btn('bGuess').hidden=false;
        say(`Has volteado <b>${flips.length}</b> ${flips.length===1?'casilla':'casillas'}. Cuando quieras, pulsa «¡Mago, adivina!».`);
      }
    }else if(phase==='buscar'){answer([r,c])}
  }
  btn('bRandom').onclick=()=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++)g[r][c]=Math.random()<.5?1:0;render()};
  btn('bClear').onclick=()=>{for(let r=0;r<n;r++)for(let c=0;c<n;c++)g[r][c]=0;render()};
  btn('bParity').onclick=()=>{
    addParity(g);shown=true;phase='ready';setStep(1);
    B.cards.flat().forEach((el,i)=>{const r=Math.floor(i/N),c=i%N;if(r===n||c===n)el.style.transitionDelay=(reduce?0:(r===n?n+c:r)*70)+'ms'});
    render();later(()=>B.cards.flat().forEach(el=>el.style.transitionDelay=''),1100);
    showBtns(['bSecret']);
    say(`El mago ha añadido ${n} bits a la derecha (uno por fila), ${n} abajo (uno por columna) y 1 en la esquina: <b>${2*n+1} bits de paridad</b> para ${n*n} de datos. Ahora cada fila y cada columna suma par (suma mod 2 = 0).`);
  };
  btn('bSecret').onclick=()=>{phase='secret';flips=[];setStep(2);$('#curtain').hidden=false;render();
    showBtns([]);say('El mago no mira. Voltea una casilla, cualquiera, incluso una de las suyas ✦ (o dos, si quieres ponerle a prueba).')};
  btn('bGuess').onclick=()=>{
    phase='scan';$('#curtain').hidden=true;showBtns([]);setStep(3);
    const {R,C}=failing(g);let t=0;
    boardEl.classList.add('counts');
    say('Recalculando la suma módulo 2 de cada fila…');
    for(let r=0;r<N;r++){later(()=>{B.cards[r].forEach(el=>el.classList.add('scan'));if(R.includes(r))B.cards[r].forEach(el=>el.classList.add('hl'))},t);later(()=>B.cards[r].forEach(el=>el.classList.remove('scan')),t+150);t+=160}
    later(()=>say('…y de cada columna…'),t);
    for(let c=0;c<N;c++){later(()=>{for(let r=0;r<N;r++){B.cards[r][c].classList.add('scan');if(C.includes(c))B.cards[r][c].classList.add('hl')}},t);later(()=>{for(let r=0;r<N;r++)B.cards[r][c].classList.remove('scan')},t+150);t+=160}
    later(()=>{phase='result';render();verdict(R,C)},t+250);
  };
  function verdict(R,C){
    const nums=a=>{const t=a.map(i=>i===n?'P':String(i+1));return t.length>1?t.slice(0,-1).join(', ')+' y '+t.at(-1):t[0]};
    const lines=(a,s,p)=>a.length===1?(a[0]===n?`la ${s} de paridad`:`la ${s} ${a[0]+1}`):`las ${p} ${nums(a)}`;
    const fl=[lines(R,'fila','filas')],fc=[lines(C,'columna','columnas')];
    const list=a=>a[0];
    if(R.length===1&&C.length===1){
      marks(['hl']);const [r,c]=[R[0],C[0]];B.cards[r][c].classList.add('found');
      const wiz=r===n||c===n;/* P = fila o columna de paridad */
      say(`Solo falla ${fl[0]} y ${fc[0]}: <b>has volteado la casilla ${pos(r,c)}</b>${wiz?', ¡una de mis cartas de paridad!':'.'} Como sé dónde está el error, puedo corregirlo: basta con volver a voltearla.`,'good');
      showBtns(['bFix','bReveal','bAgain']);
    }else if(!R.length&&!C.length){
      say(flips.length?`Todas las filas y columnas cuadran. O no has volteado nada, o has volteado un número de casillas cuyos cambios se cancelan, como 4 casillas en las esquinas de un rectángulo. <b>En ese caso me has engañado.</b>`:'Todas las filas y columnas cuadran: no has volteado ninguna casilla.','');
      showBtns(['bReveal','bAgain']);
    }else if(R.length===2&&C.length===2){
      marks(['hl']);R.forEach(r=>C.forEach(c=>B.cards[r][c].classList.add('cand')));
      say(`Fallan ${list(fl)} y ${list(fc)}. <b>Hay errores, pero no puedo corregirlos.</b> Hay 4 casillas candidatas (con borde rojo) y dos parejas distintas dan los mismos síntomas: ${pos(R[0],C[0])} con ${pos(R[1],C[1])}, o ${pos(R[0],C[1])} con ${pos(R[1],C[0])}. Si eligiera la pareja equivocada, crearía cuatro errores en vez de arreglar dos.`,'bad');
      showBtns(['bReveal','bAgain']);
    }else if(!R.length&&C.length===2){
      say(`Ninguna fila falla, pero fallan ${list(fc)}: dos casillas en una misma fila (sus cambios se cancelan en esa fila). <b>Detecto el error, pero no sé en qué fila está</b>, así que no puedo corregirlo.`,'bad');showBtns(['bReveal','bAgain']);
    }else if(R.length===2&&!C.length){
      say(`Ninguna columna falla, pero fallan ${list(fl)}: dos casillas en una misma columna. <b>Detecto el error, pero no sé en qué columna está</b>, así que no puedo corregirlo.`,'bad');showBtns(['bReveal','bAgain']);
    }else{
      say(`Fallan ${R.length} ${R.length===1?'fila':'filas'} y ${C.length} ${C.length===1?'columna':'columnas'}: hay varios errores. Puedo asegurar que algo va mal, pero no corregirlo.`,'bad');showBtns(['bReveal','bAgain']);
    }
  }
  btn('bFix').onclick=()=>{const {R,C}=failing(g);if(R.length!==1||C.length!==1)return;
    g[R[0]][C[0]]^=1;flips=flips.filter(([a,b])=>!(a===R[0]&&b===C[0]));render();
    const ok=!failing(g).R.length&&!failing(g).C.length;
    say(ok?'Corregido: todas las filas y columnas vuelven a sumar par ✓':'He volteado la casilla, pero sigue habiendo filas que no cuadran: había más de un error.',ok?'good':'bad');btn('bFix').hidden=true};
  btn('bReveal').onclick=()=>{marks(['truth']);flips.forEach(([r,c])=>B.cards[r][c].classList.add('truth'));
    const t=flips.length;msg.innerHTML+=`<br><span class="muted">En realidad volteaste ${t} ${t===1?'casilla':'casillas'}${t?': '+flips.map(([r,c])=>pos(r,c)).join(', '):''} (marcadas con borde blanco).</span>`;btn('bReveal').hidden=true};
  btn('bAgain').onclick=()=>{marks();toFill(true)};

  /* ---------- modo «tú eres el mago» ---------- */
  function round(){
    clearT();newBoard(false);
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)g[r][c]=Math.random()<.5?1:0;addParity(g);shown=true;phase='shuffle';render();
    say('Removiendo las cartas…');boardEl.classList.add('shuffling');btn('bTwo').disabled=true;
    later(()=>{const two=$('#twoToggle').checked&&Math.random()<.35;flips=[];
      while(flips.length<(two?2:1)){const r=rnd(N),c=rnd(N);if(!flips.some(([a,b])=>a===r&&b===c))flips.push([r,c])}
      flips.forEach(([r,c])=>{B.cards[r][c].classList.add('instant');g[r][c]^=1});render();
      setTimeout(()=>B.cards.flat().forEach(el=>el.classList.remove('instant')),60)},450);
    later(()=>{boardEl.classList.remove('shuffling');phase='buscar';render();btn('bTwo').disabled=false;
      say('Ya está. ¿Qué casilla ha cambiado? Tócala, o pulsa «Hay dos errores».')},1000);
  }
  function answer(a){
    tot++;phase='revealed';btn('bTwo').disabled=true;
    const {R,C}=failing(g);let ok;
    if(a==='two')ok=flips.length===2;else ok=flips.length===1&&flips[0][0]===a[0]&&flips[0][1]===a[1];
    if(ok)score++;$('#scoreNum').textContent=score;$('#scoreTot').textContent=tot;render();
    flips.forEach(([r,c])=>B.cards[r][c].classList.add(flips.length===1?'found':'truth'));
    if(a!=='two'&&!ok)B.cards[a[0]][a[1]].classList.add('wrong');
    R.forEach(r=>B.cards[r].forEach(el=>el.classList.add('hl')));C.forEach(c=>{for(let r=0;r<N;r++)B.cards[r][c].classList.add('hl')});
    if(flips.length===1)say(ok?`<b>¡Correcto!</b> Fallaban la fila ${R[0]+1} y la columna ${C[0]+1}, y la casilla está en su cruce.`:`No era esa. Era ${pos(...flips[0])}: la única fila y la única columna con suma impar se cruzan ahí.`,ok?'good':'bad');
    else say(ok?`<b>¡Correcto!</b> Había dos errores, en ${flips.map(f=>pos(...f)).join(' y ')}. Con dos errores el mago puede detectarlo, pero no corregirlo.`:`Había <b>dos errores</b>, en ${flips.map(f=>pos(...f)).join(' y ')} (borde blanco). Pista: cuando fallan dos filas o dos columnas, no puede ser un solo error.`,ok?'good':'bad');
  }
  btn('bTwo').onclick=()=>{if(phase==='buscar')answer('two')};
  btn('bRound').onclick=round;

  /* ---------- controles generales ---------- */
  $('#explainToggle').onchange=e=>{explain=e.target.checked;render()};
  $('#twoToggle').onchange=()=>{};
  document.querySelectorAll('#sizeSel button').forEach(b=>b.onclick=()=>{n=+b.dataset.n;
    document.querySelectorAll('#sizeSel button').forEach(o=>o.setAttribute('aria-pressed',o===b));toFill(false);btn('bRandom').click()});
  document.querySelectorAll('#magoMode button').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#magoMode button').forEach(o=>o.setAttribute('aria-pressed',o===b));mode=b.dataset.m;
    $('#showPanel').hidden=mode!=='show';$('#playPanel').hidden=mode!=='play';$('#curtain').hidden=true;
    if(mode==='show'){toFill(false);btn('bRandom').click()}else round();
  });
  /* Carga un ejemplo concreto (lo usa la sección «¿Cómo funciona?») */
  window.magoLoad=d=>{
    if(mode!=='show')document.querySelector('#magoMode button[data-m="show"]').click();
    n=d.length;document.querySelectorAll('#sizeSel button').forEach(o=>o.setAttribute('aria-pressed',+o.dataset.n===n));
    toFill(false);d.forEach((row,r)=>row.forEach((v,c)=>g[r][c]=v));render();
    say('Cargado el ejemplo de «¿Cómo funciona?». Pulsa «Añadir paridad» y luego voltea la casilla (2, 3).');
  };
  toFill(false);btn('bRandom').click();
})();
