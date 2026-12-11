/* El Mago de la Paridad · portada animada */
(function(){
  const c=$('#heroCanvas'),ctx=c.getContext('2d');let W=0,H=0,cs=24,cols=0,rows=0,cells=[],ev=null,next=0;
  function resize(){const r=c.getBoundingClientRect(),d=devicePixelRatio||1;c.width=r.width*d;c.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);W=r.width;H=r.height;
    cols=Math.ceil(W/cs);rows=Math.ceil(H/cs);cells=[];for(let i=0;i<cols*rows;i++)cells.push(Math.random()<.5?1:0)}
  resize();addEventListener('resize',resize);
  function draw(t){
    ctx.clearRect(0,0,W,H);ctx.font='600 13px "JetBrains Mono", monospace';ctx.textAlign='center';ctx.textBaseline='middle';
    if(!reduce&&Math.random()<.04){cells[rnd(cells.length)]^=1}
    if(!ev&&t>next){ev={i:rnd(cells.length),t};}
    let ex=-1,ey=-1,ph=0;
    if(ev){ex=ev.i%cols;ey=Math.floor(ev.i/cols);ph=t-ev.t;if(ph>2600){ev=null;next=t+900}}
    if(ev&&ph>500&&ph<1800){const a=Math.min(1,(ph-500)/300)*(ph>1500?(1800-ph)/300:1);
      ctx.fillStyle=`rgba(236,90,67,${.10*a})`;ctx.fillRect(0,ey*cs,W,cs);ctx.fillRect(ex*cs,0,cs,H);}
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const i=y*cols+x;let v=cells[i],col='rgba(157,188,175,.22)';
      if(ev&&i===ev.i){
        if(ph<1500){v^=1;col='#ec5a43'}else{col=`rgba(220,180,92,${Math.max(.22,1-(ph-1500)/1100)})`}
      }
      ctx.fillStyle=col;ctx.fillText(v,x*cs+cs/2,y*cs+cs/2);
    }
    if(ev&&ph>1500&&ph<2300){const k=(ph-1500)/800;ctx.strokeStyle=`rgba(220,180,92,${1-k})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex*cs+cs/2,ey*cs+cs/2,8+k*30,0,Math.PI*2);ctx.stroke()}
    if(!reduce)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  const hf=$('#heroFlip');if(!reduce)setInterval(()=>{hf.classList.add('err');hf.textContent='t';setTimeout(()=>{hf.classList.remove('err');hf.textContent='d'},1300)},5200);
})();
