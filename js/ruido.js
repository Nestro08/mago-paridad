/* El Mago de la Paridad · I · el problema (bits que se estropean) */
(function(){
  const orig=[...'HOLA'].map(c=>c.charCodeAt(0));let bytes=orig.slice(),flipped=new Set(),last=-1;
  const box=$('#zapBytes'),txt=$('#zapText'),msg=$('#zapMsg');
  const show=v=>(v<32||v>126)?'·':String.fromCharCode(v);
  function render(){
    box.innerHTML='';txt.innerHTML='';
    bytes.forEach((b,bi)=>{
      const g=document.createElement('div');g.className='byte';
      const ch=document.createElement('div');ch.className='ch'+(b!==orig[bi]?' bad':'');ch.textContent=show(b);g.appendChild(ch);
      const bs=document.createElement('div');bs.className='bits';
      for(let k=7;k>=0;k--){const idx=bi*8+(7-k);const d=document.createElement('div');const v=(b>>k)&1;
        d.className='bit'+(v?' one':'')+(flipped.has(idx)?' err':'');d.textContent=v;
        if(idx!==last&&flipped.has(idx))d.style.animation='none';bs.appendChild(d)}
      g.appendChild(bs);box.appendChild(g);
      const s=document.createElement('span');s.textContent=show(b);if(b!==orig[bi])s.className='bad';txt.appendChild(s);
    });
  }
  $('#zapBtn').onclick=()=>{const i=rnd(32);bytes[i>>3]^=1<<(7-(i&7));if(flipped.has(i))flipped.delete(i);else flipped.add(i);last=i;render();
    const bi=i>>3;msg.className='msg bad';
    msg.innerHTML=`Ha cambiado el bit ${(i&7)+1} de la letra <b>${String.fromCharCode(orig[bi])}</b>. Ahora el receptor lee «${show(bytes[bi])}» y no tiene ni idea de que el mensaje está mal.`};
  $('#zapReset').onclick=()=>{bytes=orig.slice();flipped.clear();last=-1;render();msg.className='msg';msg.textContent='Pulsa el botón: un bit al azar cambiará de valor.'};
  render();
})();
