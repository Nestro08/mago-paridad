/* El mago binario · III · paridad simple (par o impar) */
(function(){
  let data=[1,0,1,1,0,0,1],k=1,mode='par',rx=null,errs=[];
  const tx=$('#parTx'),rxb=$('#parRx'),cnt=$('#parCount'),msg=$('#parMsg'),wire=$('#parWire');
  const xorAll=a=>a.reduce((p,q)=>p^q,0);
  const par=()=>mode==='par'?xorAll(data):1^xorAll(data);
  function renderTx(){
    tx.innerHTML='';
    data.forEach((v,i)=>{const b=document.createElement('button');b.className='bit'+(v?' one':'');b.textContent=v;b.setAttribute('aria-label',`Bit de datos ${i+1}: ${v}`);
      b.onclick=()=>{data[i]^=1;rx=null;renderTx();renderRx();msg.className='msg';msg.textContent='Mensaje cambiado. Pulsa «Transmitir».'};tx.appendChild(b)});
    const p=par(),d=document.createElement('div');d.className='bit par'+(p?' one':'');d.textContent=p;tx.appendChild(d);
    const ones=data.filter(x=>x).length;
    cnt.innerHTML=mode==='par'
      ?`${ones} unos → paridad par = ${ones} mod 2 = <span class="k">${p}</span> → total ${ones+p} (par)`
      :`${ones} unos → paridad impar = 1 ⊕ (${ones} mod 2) = <span class="k">${p}</span> → total ${ones+p} (impar)`;
  }
  function renderRx(){
    rxb.innerHTML='';(rx||Array(8).fill(null)).forEach((v,i)=>{const d=document.createElement('div');
      d.className='bit'+(v===1?' one':'')+(i===7?' par':'')+(rx&&errs.includes(i)?' err':'');d.textContent=v===null?'·':v;rxb.appendChild(d)});
  }
  document.querySelectorAll('#parErrs button').forEach(b=>b.onclick=()=>{k=+b.dataset.k;document.querySelectorAll('#parErrs button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  document.querySelectorAll('#parMode button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;document.querySelectorAll('#parMode button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    rx=null;renderTx();renderRx();msg.className='msg';msg.textContent=`Ahora con paridad ${mode}. Pulsa «Transmitir».`});
  $('#parSend').onclick=()=>{
    const word=[...data,par()];errs=[];while(errs.length<k){const i=rnd(8);if(!errs.includes(i))errs.push(i)}
    errs.forEach(i=>word[i]^=1);rx=null;renderRx();
    wire.classList.remove('go');void wire.offsetWidth;wire.classList.add('go');
    setTimeout(()=>{rx=word;renderRx();
      const s=word.reduce((a,b)=>a+b,0),ok=mode==='par'?s%2===0:s%2===1;
      const calc=`Le llegan ${s} unos: ${s} mod 2 = ${s%2}, y con paridad ${mode} debería ser ${mode==='par'?0:1}.`;
      if(!ok){msg.className='msg bad';msg.innerHTML=`${calc} <b>¡Error detectado!</b> Pero el síntoma es el mismo sea cual sea el bit estropeado: no sabe cuál de los 8 es, así que <b>no puede corregirlo</b>.`}
      else if(k===0){msg.className='msg good';msg.innerHTML=`${calc} Todo correcto ✓`}
      else{msg.className='msg bad';msg.innerHTML=`${calc} Cuadra, así que cree que todo va bien… pero han cambiado <b>${k} bits</b> (en rojo). Con un número par de errores los cambios se cancelan: <b>el error se ha colado</b>.`}
    },reduce?0:800);
  };
  renderTx();renderRx();
})();
