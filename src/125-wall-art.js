/* ===== Walls as tall as a person, and the things that hang on them ===== */
/* how far a wall face goes up past its own tile's face, in pixels. A walkable tile behind it loses only the strip
   that nobody's feet can reach. x counts tiles as drawn, so mirrored floors turn it first */
const walk=c=>isFloor(c)||c==='o'||c==='O';
const riseAt=(x,y)=>walk(at(x,y-1))?12:16;
/* the same thing twice on a wall looks copied, so each spot picks its own version */
const pickAt=(x,y,n)=>((x*7+y*13+(x*y>>2))%n+n)%n;
const SCENES=[
 (R,x,y,w)=>{R(x,y,w,10,'#7a94a8');R(x,y+6,w,4,'#4a6a3a');R(x+(w>>1),y+2,4,4,'#e8d8a0')},
 (R,x,y,w)=>{R(x,y,w,10,'#c9a878');R(x,y+5,w,5,'#5f7a4a');for(let i=2;i<w-3;i+=6){R(x+i,y+2,4,5,'#3f5a34');R(x+i+1,y+7,1,2,'#4a3020')}},
 (R,x,y,w)=>{R(x,y,w,10,'#8fb0c4');R(x,y+6,w,4,'#35586a');const a=x+(w>>1)-4;R(a,y+5,9,2,'#4a2c18');R(a+4,y,1,5,'#33261c');R(a+1,y+1,3,3,'#f0ece0');R(a+5,y+1,3,4,'#f0ece0')},
 (R,x,y,w)=>{R(x,y,w,10,'#d8c08a');for(let i=0;i<w;i++){const h=7-Math.abs((i+3)%18-9)*.6|0;R(x+i,y+10-h,1,h,'#7a5a5a');R(x+i,y+10-h,1,1,'#a88a80')}R(x+2,y+1,3,3,'#f6ecd0')},
 (R,x,y,w)=>{R(x,y,w,10,'#2a3448');R(x+w-6,y+1,3,3,'#e8e2cf');for(let i=0;i<w-3;i+=4){const h=3+(i*5)%5;R(x+i,y+10-h,3,h,'#141a28');R(x+i+1,y+11-h,1,1,'#ffd98a')}}];
const scene=(R,x,y,w,k)=>SCENES[k%SCENES.length](R,x,y,w);
const FACES=[['#d8b48a','#1d1510','#5a2a30'],['#8a5a3c','#17110e','#3a4a5a'],['#e6c4a0','#a8a49a','#3f4a38'],['#b88a62','#5a3018','#5a4a2a'],['#e0b890','#8a4a24','#33456a']];
const portrait=(R,x,y,k)=>{const[s,h,t]=FACES[k%5];R(x,y,11,12,k&1?'#2a3338':'#33261f');R(x+3,y+3,5,5,s);R(x+3,y+1,5,2,h);if(k%5===2||k%5===4)R(x+2,y+2,1,6,h),R(x+8,y+2,1,6,h);R(x+1,y+8,9,4,t);R(x+5,y+8,1,3,'#e8e2cf')};
/* everything on the walls is drawn on a sheet of its own first, so that its outline can throw a soft shadow down and to the right, as deep as it stands out */
function hung(w,h,draw,to){
 const l=mkc(w,h),q=l.getContext('2d');draw(q);const s=mkc(w,h),p=s.getContext('2d');p.drawImage(l,0,0);p.globalCompositeOperation='source-in';p.fillStyle='#07060b';p.fillRect(0,0,w,h);
 to.save();for(const[d,a]of[[3,.2],[2,.3],[1,.25]]){to.globalAlpha=a;to.drawImage(s,d,d)}to.restore();to.drawImage(l,0,0);
}
/* a picture in a frame: four strips that meet in the corners, a dark inner lip whose shadow falls on the canvas, and light on the glass. paint(R,x,y) fills w-6 by h-6. */
function framed(K,x,y,w,h,c,paint){
 const q=mkc(w,h),p=q.getContext('2d'),R=(a,b,l,t,f)=>{p.fillStyle=f;p.fillRect(a,b,l,t)};
 R(0,0,w,h,'#0d0b10');R(1,1,w-2,h-2,shade(c,.62));R(1,1,w-3,1,shade(c,1.5));R(1,1,1,h-3,shade(c,1.3));R(2,2,w-4,h-4,c);R(2,h-3,w-3,1,shade(c,.72));R(w-3,2,1,h-4,shade(c,.78));for(const[a,b]of[[1,1],[w-3,1],[1,h-3],[w-3,h-3]])R(a,b,2,2,shade(c,b>1?.9:1.7));
 R(3,3,w-6,h-6,'#1a1216');p.save();p.beginPath();p.rect(3,3,w-6,h-6);p.clip();paint(R,3,3,w-6,h-6);R(3,3,w-6,1,'#0008');R(3,4,w-6,1,'#0003');R(3,3,1,h-6,'#0007');for(let i=0;i<h-6;i++)R(w-6-(i>>1),3+i,2,1,'#ffffff2c');p.restore();
 K.g.drawImage(q,x,y);
}
/* what lies on the floor, by place */
const LITTER={
 paper(R,x,y){R(x,y,7,5,'#c9c2ae');R(x+1,y+1,4,1,'#8a8577');R(x+1,y+3,5,1,'#8a8577')},
 news(R,x,y){R(x,y,9,7,'#b8b4a4');R(x+1,y+1,7,1,'#4a4844');R(x+1,y+3,3,3,'#77736a');R(x+5,y+3,3,1,'#8a8577');R(x+5,y+5,3,1,'#8a8577')},
 ball(R,x,y){R(x,y+1,4,2,'#d8d0b8');R(x+1,y,2,4,'#d8d0b8');R(x+2,y+2,2,2,'#9a9482')},
 can(R,x,y){R(x,y+1,5,3,'#a83a34');R(x,y+1,1,3,'#c9cfd8');R(x+4,y+1,1,3,'#8a9298');R(x+1,y+1,3,1,'#d86a5a')},
 glass(R,x,y){for(const[a,b]of[[0,2],[3,0],[5,3],[2,4]])R(x+a,y+b,2,1,'#b8d0d8')},
 chips(R,x,y){R(x,y,3,2,'#8a8577');R(x+4,y+2,2,2,'#5f5b54');R(x+1,y+4,2,1,'#a39d8c')},
 brick(R,x,y){R(x,y,6,3,'#6a3f34');R(x,y,6,1,'#8a5646');R(x+7,y+3,2,1,'#5a342a')},
 bolt(R,x,y){R(x,y,2,2,'#8a9298');R(x+4,y+1,3,1,'#6a727a')},
 cloth(R,x,y){R(x,y+1,8,4,'#5f5a66');R(x+2,y,5,2,'#77727e');R(x+1,y+4,5,1,'#3f3b46')}};
const litterOf=()=>MP.lab?['paper','glass','glass','paper','cloth','bolt']:MP.under?['chips','brick','brick','bolt','can','glass']:MP.tower?['paper','ball','news','glass','can','chips']:MP.rail?['paper','can','cloth','glass','ball']:MP.deep?['chips','brick','can','glass','cloth','bolt','paper']:['paper','news','ball','glass','chips','can','cloth'];
/* a window in the far wall stands up like the wall, one in a near or side wall is seen from above */
function windowArt({R,r,X_},w){
 const X=w.x*TS,Y=w.y*TS,sky=X_?['#24344c','#2c3f5a','#38506c']:['#0e1828','#15233a','#1f3350'];
 if(w.ny>0){const up=riseAt(w.x,w.y)-6,T=Y-up,H=22+up;
  R(X-1,T-1,26,H+3,'#0d0b10');R(X,T,24,H+1,'#5a4632');R(X,T,24,2,'#a5845e');R(X,T,2,H,'#7a6044');
  R(X+3,T+3,18,H-5,'#0a0f18');for(let i=0;i<3;i++)R(X+4,T+4+i*((H-7)/3|0),16,(H-7)/3+1|0,sky[i]);
  /* what is outside: a moon in some, rooftops or treetops in the rest */
  if(pickAt(w.x,w.y,3)===0){R(X+14,T+5,4,4,'#c8d4e0');R(X+13,T+6,1,2,'#8fa4b8')}for(let i=0;i<16;i+=2){const h=3+(i*7+w.x*5)%6;R(X+4+i,Y+18-h,2,h+1,'#070b12')}
  /* sash bars with what is left of the glass */
  R(X+11,T+3,2,H-5,'#6b5439');R(X+3,T+(H>>1)-1,18,2,'#6b5439');R(X+3,T+(H>>1)-1,18,1,'#8a6d4e');
  for(const[a,b,s]of[[4,4,5],[13,4,4],[4,(H>>1)+1,3]])for(let i=0;i<s;i++)R(X+a,T+b+i,s-i,1,'#8fb4cc55');
  R(X-2,Y+19,28,4,'#0d0b10');R(X-1,Y+19,26,2,X_?'#e8f0f6':'#a5845e');R(X-1,Y+21,26,1,'#5a4632');return}
 R(X,Y,TS,TS,'#5a4632');R(X,Y,TS,1,'#8a6d4e');const v=w.nx!==0;
 v?(R(X+2,Y+1,20,22,'#0e1622'),R(X+7,Y+1,10,22,sky[1]),R(X+11,Y+1,2,22,'#6b5439'),R(X+2,Y+11,20,2,'#6b5439'),R(X+(w.nx>0?20:1),Y,3,TS,'#a5845e'))
  :(R(X+1,Y+2,22,20,'#0e1622'),R(X+1,Y+7,22,9,sky[1]),R(X+1,Y+11,22,2,'#6b5439'),R(X+11,Y+2,2,20,'#6b5439'),R(X,Y+(w.ny<0?1:21),TS,2,X_?'#e8f0f6':'#a5845e'));
 for(const[a,b]of[[4,5],[15,16],[17,4]])R(X+a,Y+b,3,1,'#8fb4cc88');
}
/* zombies come in five builds, from a head shorter to a little taller and broader. Looks only: every one is as easy to hit */
const BUILDS=[[-3,-1],[-2,1],[0,0],[1,2],[2,-1]],GROWN=new Map();
const buildOf=z=>z.hat===undefined?2:(z.hat*997|0)%5;
/* rows are taken out or doubled at the shins and the belly, a column beside the spine, so the pixels stay whole */
function grow(c,b){
 if(b===2)return c;let a=GROWN.get(c);if(!a)GROWN.set(c,a=[]);if(a[b])return a[b];
 const[dh,dw]=BUILDS[b],o=mkc(c.width,c.height),q=o.getContext('2d'),t=mkc(c.width,c.height),u=t.getContext('2d');q.imageSmoothingEnabled=u.imageSmoothingEnabled=false;
 const leg=33,belly=24,n=Math.abs(dh),k=n>>1,m=n-k; // k rows at the belly, m at the shins; the feet stay put
 const W=c.width,H=c.height,put=(sy,h,dy,dh_=h)=>u.drawImage(c,0,sy,W,h,0,dy,W,dh_);
 if(dh<0){put(leg,H-leg,leg);put(belly,leg-m-belly,belly+m);put(0,belly-k,n)}
 else{put(leg,H-leg,leg);put(leg-m,m,leg-m);put(belly,leg-belly,belly-m);put(belly-k,k,belly-m-k);put(0,belly,-n)}
 if(!dw)q.drawImage(t,0,0);else if(dw<0){q.drawImage(t,0,0,14,H,1,0,14,H);q.drawImage(t,15,0,W-15,H,15,0,W-15,H)}
 else{const e=dw>1?1:0;q.drawImage(t,1,0,13,H,0,0,13,H);q.drawImage(t,13,0,2,H,12,0,3,H);q.drawImage(t,15,0,W-15-e,H,15+e,0,W-15-e,H);if(e)q.drawImage(t,15,0,1,H,15,0,1,H)}
 return a[b]=o}
/* the crown of an oak hangs over whoever walks under it, and thins out so they stay in view */
let CROWNS=null,CROWNX;
function crowns(){if(CROWNS&&CROWNX===CFG.holiday)return CROWNS;CROWNX=CFG.holiday;const r=seeded(31);
 return CROWNS=[0,1].map(()=>{const c=mkc(118,80),g=c.getContext('2d');for(let i=0;i<120;i++){const u=r()*TAU,d=Math.sqrt(r()),a=59+Math.cos(u)*d*46|0,b=40+Math.sin(u)*d*(i<40?28:25)-(i>80?5:0)|0;g.fillStyle=i<40?'#0f1a12':i<80?'#1f3524':CROWNX&&i>104?'#b4c5d4':i>108?'#3a5e3c':'#2c4a30';g.fillRect(a-8,b-6,16,12)}return c})}
function drawCrowns(ox,oy){if(MP.woods)MP.f.forEach(([k,x,y,w],i)=>{if(k!=='oak')return;const X=(x+w/2)*TS,Y=y*TS-22,sx=X-ox-59|0,sy=Y-oy-40|0;if(sx>VW||sy>VH||sx<-118||sy<-80)return;
 const near=e=>Math.abs(e.x-X)<62&&e.y>Y-38&&e.y<Y+58;g.globalAlpha=near(S.p)||S.z.some(near)||S.pu.some(near)||S.nades.some(near)?.4:1;g.drawImage(crowns()[i&1],sx,sy);g.globalAlpha=1})}
