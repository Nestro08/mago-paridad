/* El mago binario · VII · RAID con XOR y trama de un puerto serie */
(function(){
  /* RAID: 3 discos de datos + 1 de paridad (XOR) */
  let disks=[],broken=-1,fixed=false;
  const box=$('#raid'),bits8=v=>[7,6,5,4,3,2,1,0].map(k=>(v>>k)&1);
  function fresh(){disks=[rnd(256),rnd(256),rnd(256)];disks.push(disks[0]^disks[1]^disks[2]);broken=-1;fixed=false;render();
    $('#raidBreak').disabled=false;$('#raidFix').disabled=true}
  function render(){
    box.innerHTML=disks.map((v,i)=>{const p=i===3,dead=i===broken&&!fixed,rec=i===broken&&fixed;
      const cells=bits8(v).map(b=>`<span class="${dead?'q':b?'one':''}">${dead?'?':b}</span>`).join('');
      return `<div class="disk${p?' par':''}${dead?' dead':''}${rec?' rec':''}"><div class="dn">${p?'Paridad':'Disco '+(i+1)}</div><div class="dbits">${cells}</div>
        <div class="dv mono">${dead?'roto':p?'D1 ⊕ D2 ⊕ D3':'dato'}</div></div>`}).join('')+
      `<div class="raidmsg" id="raidMsg">${broken<0?'La paridad es el XOR, bit a bit, de los tres discos de datos: en cada columna de bits hay un número par de unos.'
        :fixed?`Reconstruido: ${[0,1,2,3].filter(i=>i!==broken).map(i=>i===3?'P':'D'+(i+1)).join(' ⊕ ')} = ${broken===3?'P':'D'+(broken+1)}. Cada columna vuelve a tener un número par de unos.`
        :`El ${broken===3?'disco de paridad':'disco '+(broken+1)} se ha roto. ¿Se ha perdido? No: haz el XOR de los otros tres.`}</div>`;
  }
  $('#raidBreak').onclick=()=>{broken=rnd(4);fixed=false;render();$('#raidBreak').disabled=true;$('#raidFix').disabled=false};
  $('#raidFix').onclick=()=>{fixed=true;render();$('#raidFix').disabled=true};
  $('#raidNew').onclick=fresh;fresh();

  /* UART: inicio (0) · 8 datos, el menos significativo primero · paridad · parada (1) */
  let um='E';const inp=$('#uartCh');
  function uart(){
    const ch=inp.value||' ',code=ch.charCodeAt(0);
    if(code>127){$('#uart').innerHTML='<p class="muted">Usa un carácter ASCII (sin tildes ni ñ): ocupan 7 bits.</p>';return}
    const data=[0,1,2,3,4,5,6,7].map(k=>(code>>k)&1),ones=data.reduce((a,b)=>a+b,0);
    const p=um==='E'?ones%2:1^(ones%2);
    const frame=[['Inicio',0,'s'],...data.map((b,i)=>['d'+i,b,'d']),['Paridad',p,'p'],['Parada',1,'s']];
    const W=36,H=34,y=v=>v?6:H-6;
    let pts=`0,${y(1)} 14,${y(1)}`;frame.forEach(([, b],i)=>{const x=14+i*W;pts+=` ${x},${y(b)} ${x+W},${y(b)}`});pts+=` ${14+frame.length*W+14},${y(1)}`;
    $('#uart').innerHTML=`<svg viewBox="0 0 ${frame.length*W+28} ${H}" class="wave" aria-hidden="true"><polyline points="${pts}"/></svg>
      <div class="frame">${frame.map(([l,b,t])=>`<div class="fb ${t}${b?' one':''}"><b>${b}</b><small>${l}</small></div>`).join('')}</div>
      <p class="muted mono" style="font-size:13px;margin-top:10px">«${ch}» = ${code} = ${code.toString(2).padStart(8,'0')} · ${ones} unos → paridad ${um==='E'?'par':'impar'} = ${p}</p>`;
  }
  inp.oninput=uart;
  document.querySelectorAll('#uartMode button').forEach(b=>b.onclick=()=>{um=b.dataset.m;document.querySelectorAll('#uartMode button').forEach(o=>o.setAttribute('aria-pressed',o===b));uart()});
  uart();
})();
