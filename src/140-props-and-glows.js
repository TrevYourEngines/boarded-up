/* the tree stands on the desk and is sorted with the characters, so you can walk behind it */
const TREE=sprite(40,62,R=>{R(17,52,6,7,'#6b4a2c');R(13,57,14,4,'#b8352f');for(const[y,w]of[[8,10],[16,18],[25,24],[35,30],[45,36]]){const n=w>>1;for(let i=0;i<9;i++){const q=Math.min(n,3+i*(n-2)/8|0);R(20-q,y+i-3,q*2,1,i>6?'#1f5a34':i&1?'#2f7a48':'#2a6f41')}R(20-n+2,y+1,4,2,'#4fa368')}
 R(18,1,4,5,'#ffd257');R(16,2,8,2,'#ffd257');R(19,2,2,2,'#fff6c8')},'#0d0b10');
const TREEB=[[14,14],[23,20],[15,26],[26,31],[11,36],[21,38],[30,43],[9,47],[18,49],[27,51]];
const PUS={
 atom:R=>{R(6,2,6,9,'#e8c93a');R(7,1,4,1,'#f8e88a');R(7,11,4,3,'#a88a1c');R(4,13,10,2,'#a88a1c');R(7,5,4,3,'#1a1a20')},
 insta:R=>{R(4,2,10,8,'#f0ead8');R(6,10,6,3,'#f0ead8');R(6,5,2,3,'#1a1a20');R(10,5,2,3,'#1a1a20');R(8,8,2,1,'#1a1a20');R(8,11,1,2,'#1a1a20')},
 dbl:R=>{const c='#ffd257';for(let i=0;i<5;i++){R(2+i,5+i,1,1,c);R(6-i,5+i,1,1,c)}R(9,3,5,2,c);R(13,4,2,3,c);R(11,7,3,2,c);R(9,9,3,2,c);R(9,11,6,2,c)},
 carp:R=>{R(3,2,10,4,'#aab2bd');R(3,2,10,1,'#e3e8ee');R(12,3,3,2,'#aab2bd');R(7,6,3,9,'#8a5a30')},
 med:R=>{R(2,3,14,11,'#eef2ec');R(2,12,14,2,'#b9c2bc');R(8,5,2,7,'#2f9e58');R(5,7,8,3,'#2f9e58')},
 gren:R=>{R(5,5,8,9,'#5f7a3a');R(5,5,2,8,'#8aa85a');R(7,2,4,3,'#9aa3b2');R(11,2,3,6,'#c9cfd8');R(5,9,8,1,'#41552a')}};
const PUI={};for(const k in PUS)PUI[k]=sprite(18,17,PUS[k]);
const glow=(()=>{const c=mkc(64,64),g=c.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.45,'#fffb');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64);return c})();
/* cached low-resolution light masks (1/4 scale), one per power state */
const light=p=>LIGHTS[p]||(LIGHTS[p]=(()=>{const c=mkc(MW/4,MH/4),g=c.getContext('2d');const L=(x,y,r,a,q=LAMPC())=>{g.globalAlpha=a;if(CFG.fx)g.drawImage(lampArt(x,y,r,q),(x-r)/4,(y-r)/4);else g.drawImage(tint(q),(x-r)/4,(y-r)/4,r/2,r/2)};g.globalCompositeOperation='lighter';if(CFG.fx)for(const[q,x,y,r,a]of MP.glows)L(x*TS,y*TS,r*1.7,Math.min(.8,a*2),q);
 for(const w of WINS)L(w.cx+w.nx*20,w.cy+w.ny*20,70,MP.under?.25:.55,'#a9c8f4');
 if(MP.fires)for(const[x,y,r,a,q]of MP.fires)L(x*TS,y*TS,r,a,q);
 for(const [x,y,bad] of LAMPS)if(!bad)L(x*TS,y*TS,150,p?.52:MP.lit.includes(roomOf(x|0,y|0))?.3:.12);
 for(const it of ITEMS)if(p||it.c==='R'||WALLGUN[it.c]||it.c==='G'||it.c==='A')L(it.cx,it.cy,WALLGUN[it.c]?30:46,.6,PERK[it.c]?pale(PERK[it.c].c):undefined);return c})());
/* colored glows, tinted once per color */
const TINT={};const tint=q=>TINT[q]||(TINT[q]=(()=>{const c=mkc(64,64),g=c.getContext('2d');g.drawImage(glow,0,0);g.globalCompositeOperation='source-in';g.fillStyle=q;g.fillRect(0,0,64,64);return c})());
/* the hurt frame, drawn once and faded in as health drops */
const HURT=(()=>{const c=mkc(96,160),g=c.getContext('2d');g.scale(1,160/96);const q=g.createRadialGradient(48,48,30,48,48,66);q.addColorStop(0,'rgba(150,10,10,0)');q.addColorStop(1,'rgb(150,10,10)');g.fillStyle=q;g.fillRect(0,0,96,96);return c})();
const VIG=(()=>{const c=mkc(96,160),g=c.getContext('2d');g.scale(1,160/96);const q=g.createRadialGradient(48,48,34,48,48,72);q.addColorStop(0,'rgba(4,3,12,0)');q.addColorStop(1,'rgba(4,3,12,.6)');g.fillStyle=q;g.fillRect(0,0,96,96);return c})();
/* one: only the board that goes last, to put it back over an arm that comes out from under it */
function drawWindow(g,w,ox,oy,one){
 const X=w.x*TS-ox,Y=w.y*TS-oy,v=w.nx!==0,far=v?w.nx<0:w.ny<0;
 const R=(a,b,l,h,q)=>{g.fillStyle=q;v?g.fillRect(X+a,Y+b,h,l):g.fillRect(X+b,Y+a,l,h)}; // a: across the planks, b: along them
 const plank=(i,len)=>{const a=(far?i:5-i)*4,c=i&1?'#94704a':'#866340';R(a,0,len,4,'#1a120c');R(a,0,len,3,c);R(a,0,len,1,shade(c,1.25));if(len>=24){R(a+1,3,1,1,'#e0dccb');R(a+1,20,1,1,'#e0dccb')}};
 /* a lane's pit is three tiles wide, so its boards are too */
 if(isPit(w)){const f=(i,len)=>{const c=i&1?'#94704a':'#866340',a=(5-i)*4;R(a,-23,len,4,'#1a120c');R(a,-23,len,3,c);R(a,-23,len,1,shade(c,1.25));if(len>69)for(const b of[-20,11,43])R(a+1,b,1,1,'#e0dccb')};if(one)return f(0,70);for(let i=0;i<w.boards;i++)f(i,70);if(w.boards<6&&w.fix>0)f(w.boards,Math.round(70*Math.min(1,w.fix/.7)));return}
 if(one)return plank(0,24);for(let i=0;i<w.boards;i++)plank(i,24);
 if(w.boards<6&&w.fix>0)plank(w.boards,Math.round(24*Math.min(1,w.fix/.7)));
}
/* a boarded-up door, two tiles wide. In a wall across the screen it stands as tall as the wall and you see its front. In a wall that runs up the screen you look down on a barricade */
function drawDoor(g,d,ox,oy,shut=1){
 const m=d.t[0],n=d.t[1],x0=Math.min(m.x,n.x)*TS-ox,y0=Math.min(m.y,n.y)*TS-oy,wide=m.y===n.y,W=(Math.abs(m.x-n.x)+1)*TS,H=(Math.abs(m.y-n.y)+1)*TS,xmas=CFG.holiday,c=xmas?'#a82e2a':'#74502f';
 g.save();g.translate(x0,y0);if(shut<1){/* it swings away on the left side, and what it loses in width it seems to gain in height */g.globalAlpha=Math.min(1,shut*3);wide?g.transform(Math.max(.08,shut),(1-shut)*.25,0,1,0,0):g.transform(1,0,0,Math.max(.08,shut),0,0)}
 const I='#0d0b10',R=(a,b,w,h,q)=>{g.fillStyle=q;g.fillRect(a,b,w,h)},nail=(a,b)=>{R(a,b,1,1,'#d8d2c0');R(a+1,b+1,1,1,'#0008')};
 if(wide){const T=-12,h=H-T;R(3,H,W-2,3,'#0006');R(0,T,W,h,I);R(1,T+1,W-2,4,shade(c,1.6));R(1,T+1,W-2,1,shade(c,1.25));R(1,T+5,W-2,1,shade(c,1.9));
  for(let i=0;i<W/6;i++){const q=shade(c,[1,.88,1.08,.94][i%4]);R(1+i*6,T+6,Math.min(6,W-2-i*6),h-7,q);R(1+i*6,T+6,1,h-7,shade(q,1.3));R(6+i*6,T+6,1,h-7,shade(q,.5))}R(1,T+6,W-2,2,'#0005');
  if(xmas){R(W/2-3,T+6,6,h-7,'#f0e2b8');R(W/2+2,T+6,1,h-7,'#b8a878');R(1,T+17,W-2,5,'#f0e2b8');R(1,T+21,W-2,1,'#b8a878')}
  else{R(W/2-1,T+6,2,h-7,I);for(const[y,s]of[[T+9,1],[H-13,-1]]){for(const k of[1,0])for(let a=2;a<W-2;a+=2){const b=y+(s>0?a:W-a)*.14|0;if(k)R(a+1,b+2,2,7,'#0006');else{R(a,b-1,2,8,I);R(a,b,2,6,'#a87c4c');R(a,b,2,1,'#d8ac78');R(a,b+5,2,1,'#7a5430')}}for(const a of[4,W-7])for(const b of[1,4])nail(a,y+b+((s>0?a:W-a)*.14|0))}}
  R(1,H-2,W-2,1,shade(c,.5))}
 else{R(TS,3,4,H-1,'#0005');R(0,0,TS,H,I);for(let j=0;j<H/6;j++){const q=shade(c,[1.15,.95,1.25,1.02][j%4]);R(1,j*6+(j?0:1),TS-2,j?5:4,q);R(1,j*6+(j?0:1),TS-2,1,shade(q,1.35));R(1,j*6+5,TS-2,1,shade(q,.42))}
  if(xmas){R(9,1,6,H-2,'#f0e2b8');R(14,1,1,H-2,'#b8a878');R(1,H/2-3,TS-2,5,'#f0e2b8')}
  else for(const y of[4,H-19]){for(const k of[1,0])for(let a=1;a<TS-1;a+=2){const b=y+a*.4|0;if(k)R(a+1,b+2,2,7,'#0006');else{R(a,b-1,2,8,I);R(a,b,2,6,'#a87c4c');R(a,b,2,1,'#d8ac78');R(a,b+5,2,1,'#7a5430')}}nail(3,y+3);nail(19,y+9)}}
 g.restore();if(d.cost&&shut===1)num(g,d.cost,(m.cx+n.cx)/2-ox,(m.cy+n.cy)/2-3-oy)
}
/* every shut door, and for a moment the one that has just been opened. Only a door this run has seen shut can swing */
const SWINGS=new WeakMap();
function drawDoors(l,ox,oy){
 let q=SWINGS.get(S);if(!q||q.map!==MP)SWINGS.set(S,q={map:MP});
 for(const k of l){const d=DOORS[k];if(!d)continue;if(!S.open[k]){q[k]=-1;drawDoor(g,d,ox,oy)}else if(q[k]!==undefined){if(q[k]<0)q[k]=S.t;const u=1-(S.t-q[k])/.35;if(u>0&&u<=1)drawDoor(g,d,ox,oy,Math.min(.99,u))}}
}

