/* El Mago de la Paridad · codificación y decodificación Hamming(7,4) */
'use strict';
const H={
  enc(d){const c=[0,0,d[0],0,d[1],d[2],d[3]];c[0]=c[2]^c[4]^c[6];c[1]=c[2]^c[5]^c[6];c[3]=c[4]^c[5]^c[6];return c},
  chk(r,p){let x=0;for(let i=1;i<=7;i++)if(i&p)x^=r[i-1];return x},
  syn(r){return [1,2,4].reduce((s,p)=>s+(H.chk(r,p)?p:0),0)},
  dec(r){const w=r.slice(),s=H.syn(w);if(s)w[s-1]^=1;return {d:[w[2],w[4],w[5],w[6]],s}}
};
