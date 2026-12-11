/* El Mago de la Paridad · III · el truco de las cartas */
(function(){
  const grid=$('#trickGrid'),msg=$('#trickMsg'),steps=[...document.querySelectorAll('#trickSteps li')];
  let g=[],shown=false,phase='colocar',mode='show',flipped=null,score=0,tot=0,timers=[];
  const cards=[],rc=[],cc=[];
  for(let r=0;r<7;r++)for(let c=0;c<7;c++){
    if(r<6&&c<6){const b=document.createElement('button');b.className='card';b.innerHTML='<span class="inner"><span class="face front"></span><span class="face back"></span></span>';
      b.setAttribute('aria-label',`Carta fila ${r+1}, columna ${c+1}`);b.onclick=()=>click(r,c);b.dataset.r=r;b.dataset.c=c;grid.appendChild(b);(cards[r]=cards[r]||[])[c]=b}
    else if(r<6&&c===6){const s=document.createElement('span');s.className='cnt';grid.appendChild(s);rc[r]=s}
    else if(r===6&&c<6){const s=document.createElement('span');s.className='cnt';grid.appendChild(s);cc[c]=s}
    else grid.appendChild(document.createElement('span'));
  }
  const clearT=()=>{timers.forEach(clearTimeout);timers=[]};
  const later=(f,ms)=>timers.push(setTimeout(f,reduce?0:ms));
  function addParity(){for(let r=0;r<5;r++){g[r][5]=g[r].slice(0,5).reduce((a,b)=>a^b,0)}for(let c=0;c<6;c++){let x=0;for(let r=0;r<5;r++)x^=g[r][c];g[5][c]=x}}
  function deal(){g=Array.from({length:6},()=>Array.from({length:6},()=>Math.random()<.5?1:0))}
  function setStep(i){steps.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('done',j<i)})}
  function clearMarks(){cards.flat().forEach(b=>b.classList.remove('hl','found','wrong'))}
  function render(){
    for(let r=0;r<6;r++)for(let c=0;c<6;c++){const b=cards[r][c],w=r===5||c===5;
      b.classList.toggle('down',!g[r][c]);b.classList.toggle('wiz',w);b.classList.toggle('hidden',w&&!shown)}
    for(let r=0;r<6;r++){const n=g[r].reduce((a,b)=>a+b,0);rc[r].textContent=n;rc[r].classList.toggle('odd',n%2===1)}
    for(let c=0;c<6;c++){let n=0;for(let r=0;r<6;r++)n+=g[r][c];cc[c].textContent=n;cc[c].classList.toggle('odd',n%2===1)}
    const showCnt=shown&&(mode==='show'?phase!=='colocar':$('#cntToggle').checked||phase==='revelado');
    grid.classList.toggle('counts',showCnt);
  }
  function resetShow(){clearT();clearMarks();deal();shown=false;phase='colocar';flipped=null;setStep(0);
    $('#btnWizard').disabled=false;$('#btnGuess').disabled=true;msg.className='msg';msg.textContent='Coloca las cartas y pulsa «Añadir cartas del mago».';
    cards.flat().forEach(b=>b.style.transitionDelay='');render()}
  function click(r,c){
    if(mode==='show'){
      if(phase==='colocar'&&r<5&&c<5){g[r][c]^=1;render()}
      else if(phase==='girar'){g[r][c]^=1;flipped=[r,c];phase='adivinar';setStep(3);render();grid.classList.remove('counts');
        $('#btnGuess').disabled=false;msg.className='msg';msg.textContent='Hecho. El mago no ha visto nada… Pulsa «¡Adivina, mago!».'}
    }else if(phase==='buscar'){
      tot++;const ok=r===flipped[0]&&c===flipped[1];if(ok)score++;
      $('#scoreNum').textContent=score;$('#scoreTot').textContent=tot;phase='revelado';render();
      cards[flipped[0]][flipped[1]].classList.add('found');if(!ok)cards[r][c].classList.add('wrong');
      msg.className='msg '+(ok?'good':'bad');
      msg.innerHTML=ok?'<b>¡Correcto!</b> Ya eres mago. Fíjate: la fila y la columna con número impar (en rojo) se cruzan justo ahí.'
        :`No era esa. Era la de la fila ${flipped[0]+1}, columna ${flipped[1]+1}: la única fila y la única columna con un número impar de cartas boca arriba.`;
    }
  }
  $('#btnShuffle').onclick=resetShow;
  $('#btnWizard').onclick=()=>{if(phase!=='colocar')return;addParity();shown=true;
    cards.flat().forEach(b=>{const r=+b.dataset.r,c=+b.dataset.c;if(r===5||c===5)b.style.transitionDelay=(reduce?0:(r===5?(5+c):r)*70)+'ms'});
    render();phase='girar';setStep(2);$('#btnWizard').disabled=true;
    msg.className='msg';msg.innerHTML='El mago ha puesto sus cartas <span class="k">✦</span>: ahora todas las filas y columnas tienen un número par boca arriba (mira los recuentos). Gira <b>una</b> carta cualquiera.';
    later(()=>cards.flat().forEach(b=>b.style.transitionDelay=''),900)};
  $('#btnGuess').onclick=()=>{if(phase!=='adivinar')return;$('#btnGuess').disabled=true;phase='revelado';
    let br=-1,bc=-1;for(let r=0;r<6;r++)if(g[r].reduce((a,b)=>a+b,0)%2)br=r;for(let c=0;c<6;c++){let n=0;for(let r=0;r<6;r++)n+=g[r][c];if(n%2)bc=c}
    grid.classList.add('counts');msg.className='msg';msg.textContent='Contando filas…';
    later(()=>{cards[br].forEach(b=>b.classList.add('hl'));msg.innerHTML=`La fila ${br+1} tiene un número <b class="r">impar</b>…`},500);
    later(()=>{for(let r=0;r<6;r++)cards[r][bc].classList.add('hl');msg.innerHTML=`La fila ${br+1} y la columna ${bc+1} tienen un número <b class="r">impar</b>…`},1300);
    later(()=>{clearMarks();cards[br][bc].classList.add('found');setStep(4);msg.className='msg good';
      msg.innerHTML=`<b>¡Tu carta es la de la fila ${br+1}, columna ${bc+1}!</b> Como sabe dónde está el error, puede corregirlo: basta con volver a girarla. Pulsa «Barajar» para repetir.`},2200);
  };
  function round(){clearT();clearMarks();deal();addParity();shown=true;render();phase='mezclando';msg.className='msg';msg.textContent='Removiendo las cartas…';
    grid.classList.add('shuffling');
    later(()=>{const r=rnd(6),c=rnd(6);flipped=[r,c];const b=cards[r][c];b.classList.add('instant');g[r][c]^=1;render();setTimeout(()=>b.classList.remove('instant'),50)},450);
    later(()=>{grid.classList.remove('shuffling');phase='buscar';render();msg.textContent='El ordenador ha girado una carta. ¿Cuál? Tócala.'},1000)}
  $('#btnRound').onclick=round;
  $('#cntToggle').onchange=render;
  document.querySelectorAll('#trickMode button').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#trickMode button').forEach(x=>x.setAttribute('aria-pressed',x===b));mode=b.dataset.m;
    $('#showPanel').hidden=mode!=='show';$('#playPanel').hidden=mode!=='play';$('#trickScore').hidden=mode!=='play';
    if(mode==='show')resetShow();else round();
  });
  resetShow();
})();
