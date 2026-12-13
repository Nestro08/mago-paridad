/* El mago binario · II · aritmética módulo 2 y XOR */
(function(){
  let a=1,b=0;
  const xa=$('#xa'),xb=$('#xb'),xr=$('#xr'),tb=$('#xtable tbody');
  tb.innerHTML=[[0,0],[0,1],[1,0],[1,1]].map(([p,q])=>`<tr data-k="${p}${q}"><td>${p}</td><td>${q}</td><td>${p+q}</td><td>${(p+q)%2}</td><td><b>${p^q}</b></td></tr>`).join('');
  function renderX(){
    [[xa,a],[xb,b]].forEach(([el,v])=>{el.textContent=v;el.classList.toggle('one',!!v);el.setAttribute('aria-label',`Bit ${el===xa?'a':'b'}: ${v}. Pulsar para cambiar`)});
    xr.textContent=a^b;xr.classList.toggle('one',!!(a^b));
    $('#xsum').textContent=`${a} + ${b} = ${a+b}  →  ${a+b} mod 2 = ${(a+b)%2}`;
    tb.querySelectorAll('tr').forEach(tr=>tr.classList.toggle('on',tr.dataset.k===`${a}${b}`));
  }
  xa.onclick=()=>{a^=1;renderX()};xb.onclick=()=>{b^=1;renderX()};
  tb.querySelectorAll('tr').forEach(tr=>tr.onclick=()=>{a=+tr.dataset.k[0];b=+tr.dataset.k[1];renderX()});
  renderX();

  let bits=[1,0,1,1,0,1,0,0],mode='par';
  const box=$('#calcBits');
  function renderC(){
    box.innerHTML='';
    bits.forEach((v,i)=>{const el=document.createElement('button');el.className='bit'+(v?' one':'');el.textContent=v;
      el.setAttribute('aria-label',`Bit ${i+1}: ${v}`);el.onclick=()=>{bits[i]^=1;renderC()};box.appendChild(el)});
    const s=bits.reduce((x,y)=>x+y,0),x=bits.reduce((p,q)=>p^q,0);
    let acc=0;const chain=bits.map(v=>(acc^=v));
    $('#calcOut').innerHTML=
      `<div><span class="muted">Suma:</span> ${bits.join(' + ')} = ${s} → ${s} mod 2 = <b>${s%2}</b></div>`+
      `<div><span class="muted">XOR:</span> ${bits.join(' ⊕ ')} = <b>${x}</b></div>`+
      `<div class="muted" style="font-size:13px">XOR acumulado bit a bit: ${chain.join(' → ')}</div>`;
    const p=mode==='par'?x:1^x;
    $('#calcPar').innerHTML=mode==='par'
      ?`<div>Bit de paridad par = suma mod 2 = <b class="k">${p}</b> → total de unos ${s+p} (par)</div>`
      :`<div>Bit de paridad impar = 1 ⊕ ${x} = <b class="k">${p}</b> → total de unos ${s+p} (impar)</div>`;
  }
  document.querySelectorAll('#calcMode button').forEach(btn=>btn.onclick=()=>{mode=btn.dataset.m;
    document.querySelectorAll('#calcMode button').forEach(o=>o.setAttribute('aria-pressed',o===btn));renderC()});
  renderC();
})();
