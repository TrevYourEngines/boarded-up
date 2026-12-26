/* ===== The Tunnels' service railway: one narrow line, from the hole in one wall round to the hole in another =====
   line: corners in tiles, where the track turns in a quarter circle of radius bend. It goes through doorways and never through a wall. */
function railPath(line,bend){
 const l=line.map(([x,y])=>[x*TS,y*TS]),B=bend*TS,o=[];let[x,y]=l[0];
 const to=(X,Y)=>{const n=hyp(X-x,Y-y),a=(X-x)/n,b=(Y-y)/n;for(let i=0;i<n;i+=.5)o.push([x+a*i,y+b*i,a,b]);x=X;y=Y};
 for(let i=1;i<l.length;i++){const[X,Y]=l[i],q=l[i+1],n=hyp(X-x,Y-y),a=(X-x)/n,b=(Y-y)/n;if(!q){to(X,Y);break}
  const m=hyp(q[0]-X,q[1]-Y),c=(q[0]-X)/m,d=(q[1]-Y)/m,cx=X-a*B+c*B,cy=Y-b*B+d*B;to(X-a*B,Y-b*B);
  for(let t=0;t<PI/2;t+=.5/B)o.push([cx-c*B*Math.cos(t)+a*B*Math.sin(t),cy-d*B*Math.cos(t)+b*B*Math.sin(t),a*Math.cos(t)+c*Math.sin(t),b*Math.cos(t)+d*Math.sin(t)]);
  x=X+c*B;y=Y+d*B}
 return o;
}
/* ballast, sleepers, then two rails. Everything is set out from the middle of the line, so it bends with it */
function railway({R,r},line,bend){
 const P=railPath(line,bend),dot=([x,y,a,b],s,w,q,h=w)=>R(Math.round(x-b*s-w/2),Math.round(y+a*s-h/2),w,h,q),G=7;
 for(const[e,q]of[[14,'#1b1a18'],[12,'#35312c']])P.forEach((p,i)=>{if(i%2)for(let s=-e;s<=e;s+=2)dot(p,s,3,q)});
 for(let i=0;i<P.length;i+=3)dot(P[i],(r()-.5)*25,2+(r()*2|0),['#4c4740','#26231f','#5d574e','#3f3a34'][r()*4|0],2);
 for(let i=8;i<P.length-8;i+=24){const e=11+(r()*2|0),q=['#5a4330','#513b2a','#634b37'][r()*3|0];
  for(let k=-6;k<=6;k++)for(let s=-e-1;s<=e+1;s+=.5)if(P[i+k])dot(P[i+k],s,1,Math.abs(k)>4||Math.abs(s)>e?'#17110c':k<-2?shade(q,1.3):q);
  for(const s of[-G,G])dot(P[i],s,5,'#2b2a2c',4)}
 for(const s of[-G,G]){for(const p of P)dot(p,s,4,'#0d0b10');for(const p of P)dot(p,s,2,'#6f655b');for(const p of P)dot([p[0]-.5,p[1]-.5,p[2],p[3]],s,1,'#aaa196')}
}
/* the line going on into the dark of a hole at tile x,y. into: which way the dark is */
const railHole=({R},x,y,into)=>{const X=x*TS,Y=y*TS;for(const s of[5,19])for(let i=0;i<TS;i++){const f=into<0?i/TS:1-i/TS;R(X+i,Y+s-1,1,2,shade('#8d8478',.25+f*.75))}};
/* an open drain across a floor: stone lips, moving water, and steel gratings where people cross it. x, w: tiles, y: its middle. plates: the first tile of each grating */
function gutter({R,r},x,y,w,plates){
 const X=x*TS,Y=y*TS-11|0,W=w*TS;R(X,Y,W,22,'#17130f');
 for(let i=0;i<w;i++)for(const b of[1,17]){const q=shade('#7a726a',.86+r()*.22);R(X+i*TS,Y+b,TS-1,4,q);R(X+i*TS,Y+b,TS-1,1,shade(q,1.25))}
 R(X,Y+5,W,12,'#0e1a1d');R(X,Y+8,W,9,'#234a50');R(X,Y+8,W,1,'#3d757b');
 for(let i=0;i<w*2;i++)R(X+(r()*(W-14)|0),Y+10+(r()*6|0),5+(r()*9|0),1,i%3?'#38696f':'#6fa3a6');
 for(let i=0;i<w/3;i++)R(X+(r()*(W-9)|0),Y+4,4+(r()*5|0),2,'#4a6a3c');
 for(const p of plates){const a=p*TS;R(a-1,Y+1,2*TS+2,20,'#0d0b10');R(a,Y+2,2*TS,18,'#6a7278');R(a,Y+2,2*TS,1,'#a3abb0');for(let j=0;j<3;j++)for(let i=0;i<7;i++)R(a+3+i*6,Y+5+j*5,4,3,'#10181b');for(const[u,v]of[[1,3],[45,3],[1,17],[45,17]])R(a+u,Y+v,1,1,'#c9cfd8')}
}
/* true for a tile the railway of this floor crosses, so that no floor drain is put between its rails */
const onRails=(x,y)=>{if(!MP.line)return false;const u=(MP.flip?COLS-1-x:x)+.5,v=y+.5;return MP.line.some(([a,b],i)=>{const q=MP.line[i+1];return!!q&&hyp(u-clamp(u,Math.min(a,q[0]),Math.max(a,q[0])),v-clamp(v,Math.min(b,q[1]),Math.max(b,q[1])))<.9})};
