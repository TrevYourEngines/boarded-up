/* the tree stands on the desk and is sorted with the characters, so you can walk behind it */
const TREE=sprite(40,62,R=>{R(17,52,6,7,'#6b4a2c');R(13,57,14,4,'#b8352f');for(const[y,w]of[[8,10],[16,18],[25,24],[35,30],[45,36]]){const n=w>>1;for(let i=0;i<9;i++){const q=Math.min(n,3+i*(n-2)/8|0);R(20-q,y+i-3,q*2,1,i>6?'#1f5a34':i&1?'#2f7a48':'#2a6f41')}R(20-n+2,y+1,4,2,'#4fa368')}
 R(18,1,4,5,'#ffd257');R(16,2,8,2,'#ffd257');R(19,2,2,2,'#fff6c8')},'#0d0b10');
const TREEB=[[14,14],[23,20],[15,26],[26,31],[11,36],[21,38],[30,43],[9,47],[18,49],[27,51]];
const box=(a,b,l)=>[0,1].map(o=>sprite(34,28,R=>{R(2,o?10:6,30,20-(o?4:0),a);R(2,o?10:6,30,2,shade(a,1.4));R(3,16,28,1,shade(a,.6));if(o){R(2,2,30,7,shade(a,1.15));R(4,9,26,4,'#ffe9a0')}
 if(l){R(15,o?10:6,4,18,b);R(2,17,30,3,b);if(!o){R(9,2,6,4,b);R(19,2,6,4,b);R(15,3,4,4,shade(b,.75))}}
 else for(const x of[5,26])R(x,o?10:6,3,18,b);
 if(!l||o){R(14,13,6,2,'#ffd257');R(18,14,2,4,'#ffd257');R(16,17,3,2,'#ffd257');R(16,21,2,2,'#ffd257')}}));
const BOX=[box('#5a3b22','#c7a24a',0),box('#b8302c','#ffd257',1)];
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
function drawWindow(g,w,ox,oy){
 const X=w.x*TS-ox,Y=w.y*TS-oy,v=w.nx!==0,far=v?w.nx<0:w.ny<0;
 const R=(a,b,l,h,q)=>{g.fillStyle=q;v?g.fillRect(X+a,Y+b,h,l):g.fillRect(X+b,Y+a,l,h)}; // a: across the planks, b: along them
 const plank=(i,len)=>{const a=(far?i:5-i)*4,c=i&1?'#94704a':'#866340';R(a,0,len,4,'#1a120c');R(a,0,len,3,c);R(a,0,len,1,shade(c,1.25));if(len>=24){R(a+1,3,1,1,'#e0dccb');R(a+1,20,1,1,'#e0dccb')}};
 /* a lane's pit is three tiles wide, so its boards are too */
 if(isPit(w)){const f=(i,len)=>{const c=i&1?'#94704a':'#866340',a=(5-i)*4;R(a,-23,len,4,'#1a120c');R(a,-23,len,3,c);R(a,-23,len,1,shade(c,1.25));if(len>69)for(const b of[-20,11,43])R(a+1,b,1,1,'#e0dccb')};for(let i=0;i<w.boards;i++)f(i,70);if(w.boards<6&&w.fix>0)f(w.boards,Math.round(70*Math.min(1,w.fix/.7)));return}
 for(let i=0;i<w.boards;i++)plank(i,24);
 if(w.boards<6&&w.fix>0)plank(w.boards,Math.round(24*Math.min(1,w.fix/.7)));
}
/* the arms of a zombie that swings at you through a gap in the boards */
function drawArms(g,z,ox,oy){
 const w=z.w,q=Math.sin(clamp(1-z.atk/.4,0,1)*PI*.75),a=Math.atan2(S.p.y-w.cy,S.p.x-w.cx),u=Math.cos(a),v=Math.sin(a);
 const n=8+q*14;for(const line of[1,0])for(const s of[-4,4])for(let i=0;i<n;i+=2){const x=Math.round(w.cx-ox+u*i-v*s),y=Math.round(w.cy-oy+v*i+u*s);g.fillStyle=line?'#17130f':i+4>n?'#c8d69a':'#7d9455';line?g.fillRect(x-2,y-2,5,5):g.fillRect(x-1,y-1,3,3)}
}
function drawDoor(g,d,ox,oy){
 for(const t of d.t){const X=t.x*TS-ox,Y=t.y*TS-oy;if(CFG.holiday){g.fillStyle='#0d0b10';g.fillRect(X,Y,TS,TS);g.fillStyle='#a82e2a';g.fillRect(X+1,Y+1,22,22);g.fillStyle='#d0534a';g.fillRect(X+1,Y+1,22,2);g.fillStyle='#f0e2b8';g.fillRect(X+10,Y+1,4,22);g.fillRect(X+1,Y+15,22,3);continue}g.fillStyle='#0d0b10';g.fillRect(X,Y,TS,TS);g.fillStyle='#6d4a2c';g.fillRect(X+1,Y+1,22,22);g.fillStyle='#8a6240';g.fillRect(X+1,Y+1,22,2);
  g.fillStyle='#4a311c';for(let i=0;i<3;i++)g.fillRect(X+7+i*6,Y+3,1,20);g.fillStyle='#8f6a42';for(let i=0;i<8;i++)g.fillRect(X+i*3,Y+4+i*2,4,4);g.fillStyle='#b9b3a2';g.fillRect(X+2,Y+6,1,1);g.fillRect(X+21,Y+20,1,1)}
 const m=d.t[0],n=d.t[1];if(d.cost)num(g,d.cost,(m.cx+n.cx)/2-ox,(m.cy+n.cy)/2-3-oy)
}

