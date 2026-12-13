/* El mago binario · VI · calculadora de redundancia */
(function(){
  const fmt=x=>(x*100).toFixed(1).replace('.',',')+' %';
  const rn=$('#rn'),rm=$('#rm');
  function calc(){
    const n=+rn.value,m=+rm.value,d=n*m,p=n+m+1;
    $('#rnO').textContent=n;$('#rmO').textContent=m;
    $('#redOut').innerHTML=`
      <div><span class="muted">Bits de datos</span><b>${n} · ${m} = ${d}</b></div>
      <div><span class="muted">Bits añadidos</span><b>${n} + ${m} + 1 = ${p}</b></div>
      <div class="big"><span class="muted">Redundancia</span><b>${p} / ${d} = ${fmt(p/d)}</b></div>
      <div class="muted" style="font-size:13px">Total enviado: ${d+p} bits, de los que el ${fmt(p/(d+p))} son de control.</div>`;
    const pv=$('#redPrev');pv.style.setProperty('--c',m+1);let h='';
    for(let r=0;r<=n;r++)for(let c=0;c<=m;c++)h+=`<i class="${r===n||c===m?'p':''}"></i>`;pv.innerHTML=h;
  }
  rn.oninput=calc;rm.oninput=calc;calc();
  const sizes=[2,3,4,5,6,7,8,10,16,32],max=5/4;
  $('#redTable').innerHTML=sizes.map(k=>{const d=k*k,p=2*k+1,r=p/d;
    return `<tr><td>${k}×${k}</td><td>${d}</td><td>${p}</td><td>${fmt(r)}</td><td class="barc"><span class="bar" style="width:${Math.max(2,r/max*100)}%"></span></td></tr>`}).join('');
})();
