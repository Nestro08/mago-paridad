/* El Mago de la Paridad · II · bit de paridad */
(function(){
  let data=[1,0,1,1,0,0,1],k=1,rx=null,errs=[];
  const tx=$('#parTx'),rxb=$('#parRx'),cnt=$('#parCount'),msg=$('#parMsg'),wire=$('#parWire');
  const par=()=>data.reduce((a,b)=>a^b,0);
  function renderTx(){
    tx.innerHTML='';data.forEach((v,i)=>{const b=document.createElement('button');b.className='bit'+(v?' one':'');b.textContent=v;b.setAttribute('aria-label',`Bit de datos ${i+1}: ${v}`);
      b.onclick=()=>{data[i]^=1;rx=null;renderTx();renderRx();msg.className='msg';msg.textContent='Mensaje cambiado. Pulsa «Transmitir».'};tx.appendChild(b)});
    const p=par();const d=document.createElement('div');d.className='bit par'+(p?' one':'');d.textContent=p;tx.appendChild(d);
    const ones=data.filter(x=>x).length;
    cnt.innerHTML=`${ones} unos en los datos → paridad = <span class="k">${p}</span> → total ${ones+p} (par)`;
  }
  function renderRx(){
    rxb.innerHTML='';const w=rx||Array(8).fill(null);
    w.forEach((v,i)=>{const d=document.createElement('div');d.className='bit'+(v===1?' one':'')+(i===7?' par':'')+(rx&&errs.includes(i)?' err':'');d.textContent=v===null?'·':v;rxb.appendChild(d)});
  }
  document.querySelectorAll('#parErrs button').forEach(b=>b.onclick=()=>{k=+b.dataset.k;document.querySelectorAll('#parErrs button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('#parSend').onclick=()=>{
    const word=[...data,par()];errs=[];while(errs.length<k){const i=rnd(8);if(!errs.includes(i))errs.push(i)}
    errs.forEach(i=>word[i]^=1);rx=null;renderRx();
    wire.classList.remove('go');void wire.offsetWidth;wire.classList.add('go');
    setTimeout(()=>{rx=word;renderRx();const ones=word.filter(x=>x).length;
      if(ones%2){msg.className='msg bad';msg.innerHTML=`Han llegado <b>${ones}</b> unos, un número impar: <b>¡error detectado!</b> El receptor sabe que algo falla, pero no cuál de los 8 bits es. Tendría que pedir que se lo reenvíen.`}
      else if(k===0){msg.className='msg good';msg.innerHTML=`Han llegado ${ones} unos, un número par. Todo correcto ✓`}
      else{msg.className='msg bad';msg.innerHTML=`Han llegado ${ones} unos, un número par, así que el receptor cree que todo va bien… pero han cambiado <b>2 bits</b> (en rojo). <b>El error se ha colado.</b>`}
    },reduce?0:800);
  };
  renderTx();renderRx();
})();
