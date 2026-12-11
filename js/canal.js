/* El Mago de la Paridad · V · canal con ruido */
(function(){
  const inp=$('#chanText'),sl=$('#chanNoise'),out=$('#chanNoiseOut');
  const show=v=>(v<32||(v>126&&v<161))?'·':String.fromCharCode(v);
  const flipBits=(v,n,p)=>{for(let i=0;i<n;i++)if(Math.random()<p)v^=1<<i;return v};
  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/ /g,'&nbsp;')}
  function nib(n){return [3,2,1,0].map(k=>(n>>k)&1)}
  function hamBlock(n,p){const c=H.enc(nib(n));const r=c.map(b=>Math.random()<p?b^1:b);const changed=r.some((b,i)=>b!==c[i]);const {d,s}=H.dec(r);
    return {v:(d[0]<<3)|(d[1]<<2)|(d[2]<<1)|d[3],touched:changed,s}}
  function run(){
    const p=+sl.value/100;out.textContent=sl.value.replace('.',',')+' %';
    const codes=[...inp.value].map(ch=>{const c=ch.charCodeAt(0);return c<256?c:63});const n=codes.length||1;
    let raw='',par='',ham='',eR=0,eP=0,dP=0,eH=0,fH=0;
    codes.forEach(c=>{
      const r=flipBits(c,8,p);if(r!==c){eR++;raw+=`<span class="bad">${esc(show(r))}</span>`}else raw+=esc(show(c));
      const w=flipBits((c<<1)|(pop(c)&1),9,p),d=w>>1,detected=pop(w)%2===1;
      if(detected){dP++;par+=`<span class="det">${esc(show(d))}</span>`}else if(d!==c){eP++;par+=`<span class="bad">${esc(show(d))}</span>`}else par+=esc(show(c));
      const hi=hamBlock(c>>4,p),lo=hamBlock(c&15,p),v=(hi.v<<4)|lo.v;
      if(v!==c){eH++;ham+=`<span class="bad">${esc(show(v))}</span>`}else if(hi.touched||lo.touched){fH++;ham+=`<span class="fix">${esc(show(v))}</span>`}else ham+=esc(show(v));
    });
    $('#outRaw').innerHTML=raw;$('#outPar').innerHTML=par;$('#outHam').innerHTML=ham;
    const L=codes.length;
    $('#tagRaw').textContent=`${L*8} bits enviados`;$('#tagPar').textContent=`${L*9} bits enviados (+12,5 %)`;$('#tagHam').textContent=`${L*14} bits enviados (+75 %)`;
    $('#mRaw').style.width=((L-eR)/n*100)+'%';$('#mPar').style.width=((L-eP-dP)/n*100)+'%';$('#mHam').style.width=((L-eH)/n*100)+'%';
    $('#sRaw').textContent=`${L-eR} de ${L} caracteres bien · ${eR} errores sin detectar`;
    $('#sPar').textContent=`${L-eP-dP} bien · ${dP} detectados · ${eP} colados`;
    $('#sHam').textContent=`${L-eH} bien (${fH} corregidos) · ${eH} sin arreglar`;
  }
  inp.oninput=run;sl.oninput=run;$('#chanSend').onclick=run;run();
})();
