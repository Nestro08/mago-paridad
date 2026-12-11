/* El Mago de la Paridad · IV · laboratorio Hamming */
(function(){
  let data=[1,0,1,1],tx=H.enc(data),rx=tx.slice(),lastFlip=-1,lastFix=-1;
  const type=['p1','p2','d','p4','d','d','d'],tcls=['t-p1','t-p2','','t-p4','','',''];
  const vpos=[[72,84],[228,84],[150,72],[150,232],[106,162],[194,162],[150,134]];
  const vb=$('#vennBits');
  vpos.forEach(([x,y],i)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','vb');g.setAttribute('tabindex','0');g.setAttribute('role','button');
    g.setAttribute('aria-label','Bit en posición '+(i+1));
    g.innerHTML=`<rect x="${x-16}" y="${y-16}" width="32" height="32" rx="7"/><text x="${x}" y="${y-1}"></text><text class="pl" x="${x}" y="${y+24}">${i+1}${type[i]==='d'?'':' · '+type[i]}</text>`;
    g.onclick=()=>flip(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(i)}};vb.appendChild(g)});
  function flip(i){rx[i]^=1;lastFlip=i;lastFix=-1;render()}
  function row(el,arr,clickable,diff){
    el.innerHTML='';arr.forEach((v,i)=>{const b=document.createElement(clickable?'button':'div');
      b.className='bit '+tcls[i]+(v?' one':'')+(diff&&diff[i]?' err':'')+(i===lastFix&&clickable?' fixed':'');
      if(diff&&diff[i]&&i!==lastFlip)b.style.animation='none';
      b.innerHTML=v+`<span class="pos">${i+1}${type[i]==='d'?'':' '+type[i]}</span>`;
      if(clickable){b.onclick=()=>flip(i);b.setAttribute('aria-label',`Posición ${i+1}: ${v}. Pulsar para invertir`)}
      el.appendChild(b)})}
  function render(){
    const dEl=$('#hamData');dEl.innerHTML='';
    data.forEach((v,i)=>{const b=document.createElement('button');b.className='bit'+(v?' one':'');b.innerHTML=v+`<span class="pos">d${i+1}</span>`;
      b.onclick=()=>{data[i]^=1;tx=H.enc(data);rx=tx.slice();lastFlip=-1;lastFix=-1;render()};dEl.appendChild(b)});
    row($('#hamTx'),tx,false);
    const diff=rx.map((v,i)=>v!==tx[i]);row($('#hamRx'),rx,true,diff);
    [...vb.children].forEach((g,i)=>{g.setAttribute('class','vb'+(rx[i]?' one':'')+(diff[i]?' err':''));g.querySelector('text').textContent=rx[i]});
    const ck=[1,2,4].map(p=>H.chk(rx,p));
    $('#cA').classList.toggle('fail',!!ck[0]);$('#cB').classList.toggle('fail',!!ck[1]);$('#cC').classList.toggle('fail',!!ck[2]);
    const names={1:'1, 3, 5, 7',2:'2, 3, 6, 7',4:'4, 5, 6, 7'};
    $('#hamChecks').innerHTML=[1,2,4].map((p,j)=>{const ones=[...Array(7).keys()].filter(i=>((i+1)&p)&&rx[i]).length;
      return `<div class="${ck[j]?'ko':'ok'}">p${p} · posiciones ${names[p]} → ${ones} unos → ${ck[j]?'IMPAR ✗ (suma '+p+')':'par ✓'}</div>`}).join('');
    const s=H.syn(rx),nd=diff.filter(Boolean).length;
    let t=`Síndrome = c4 c2 c1 = <b>${ck[2]}${ck[1]}${ck[0]}</b>₂ = <b>${s}</b>`;
    if(s===0&&nd===0)t+=' → no hay errores ✓';
    else if(s===0)t+=` → parece correcta, pero hay ${nd} errores que se anulan entre sí`;
    else if(nd===1)t+=` → <span class="r">el bit ${s} está mal</span>`;
    else t+=` → señala el bit ${s}, pero hay <span class="r">${nd} errores</span>: Hamming(7,4) solo puede corregir uno y aquí se equivoca`;
    $('#hamSyn').innerHTML=t;$('#hamFix').disabled=s===0;
  }
  $('#hamFix').onclick=()=>{const s=H.syn(rx);if(!s)return;rx[s-1]^=1;lastFix=s-1;lastFlip=-1;render()};
  $('#hamRand').onclick=()=>{rx=tx.slice();flip(rnd(7))};
  render();
})();
