/* ===== 5c. Blood =====
   Drawing only, and only with Blood on in Settings. It has dice of its own (bl), so it changes nothing about a run.
   dr: drops in the air. They fall where the shot sends them, and leave a spot on the floor or a run on a wall. bl: what lies on the floor or hangs on a wall.
   Everything here is dark, flat and under everybody's feet, so it never hides a zombie or looks like a mark to step out of. */
let blN=0,blI=0,blD=1;
const bl=()=>{blD=blD*16807%2147483647;return blD/2147483647},WET='#7e1d18',DRY='#471613',
 /* how long each kind stays, in seconds */
 STAY={pool:26,streak:18,spot:12,run:16,step:10,cloud:2.4};
function mark(kind,x,y,o){const m=FXP.bl[blI++%FXP.bl.length];Object.assign(m,{on:true,kind,x:Math.round(x),y:Math.round(y),v:bl()*4|0,s:1,a:0,wait:0,t:STAY[kind],l:STAY[kind],k:1},o);return m}
function drop(x,y,z,vx,vy,vz,s=1){const o=FXP.dr[blN++%FXP.dr.length];Object.assign(o,{on:true,x,y,z,vx,vy,vz,s,t:2,l:2})}
/* n drops from a wound, away from the shot (a), or all around without one */
function spray(x,y,z,a,n,v=95){if(!CFG.blood)return;for(let i=0;i<n;i++){const b=a===undefined?bl()*TAU:a+(bl()+bl()-1)*.75,u=v*(.35+bl()*.95);drop(x,y,z+bl()*5,Math.cos(b)*u,Math.sin(b)*u*.85,15+bl()*75,bl()<.35?2:1)}}
const bleeds=z=>CFG.blood&&z.k!=='hound'&&!z.dip;
/* a hit: d is what got through. Fire, steam and electricity draw none */
function bleed(z,d,o){
 if(!bleeds(z)||o.arc)return;const q=clamp(d/z.max,0,1);spray(z.x,z.y,15,o.a,2+Math.round(q*7));
 if(o.a!==undefined&&q>.2&&!isWet(z))mark('streak',z.x+Math.cos(o.a)*12,z.y+Math.sin(o.a)*9,{a:o.a,s:q>.6?2:1,wait:.12});
}
/* a kill: a last spray, and a pool that spreads under the body once it is down */
function bleedOut(z,o){
 if(!bleeds(z))return;const e=o.a===undefined?0:Math.min(26,(o.kb||20)*.16)+7,x=z.x+Math.cos(o.a||0)*e,y=z.y+Math.sin(o.a||0)*e;
 if(isWet(z)){mark('cloud',x,y,{s:2});return}if(!o.arc)spray(z.x,z.y,16,o.a,o.kb>=200?16:9,o.kb>=200?150:115);mark('pool',x,y+1,{s:z.k==='boss'?3:1+(bl()*2|0),wait:.45});
}
const bootsIn=(x,y)=>FXP.bl.some(m=>m.on&&m.kind==='pool'&&!m.wait&&m.l-m.t<14&&Math.abs(m.x-x)<9&&Math.abs(m.y-y)<6);
function stepBlood(dt){
 for(const m of FXP.bl)if(m.on){if(m.wait>0){m.wait=Math.max(0,m.wait-dt);continue}if((m.t-=dt)<=0)m.on=false}
 for(const o of FXP.dr)if(o.on){
  if((o.t-=dt)<=0){o.on=false;continue}const y0=o.y;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.vz-=290*dt;const X=o.x/TS|0,Y=o.y/TS|0;
  if(at(X,Y)==='#'){o.on=false;/* the face of a wall is seen from the south only. A hedge or a fence keeps no blood */
   if(!MP.woods&&!MP.roof&&y0>=(Y+1)*TS&&at(X,Y+1)!=='#')mark('run',o.x,clamp((Y+1)*TS-3-o.z,Y*TS+9,(Y+1)*TS-5),{s:o.s})}
  else if(o.z<=0){o.on=false;if(!isWet(o)&&bl()<.6)mark('spot',o.x,o.y,{s:o.s})}}
 if(!CFG.blood)return;
 /* below half its health a zombie leaves a trail */
 for(const z of S.z){if(z.hp>=z.max*.5||z.st!=='hunt'||z.k==='boss'||!bleeds(z)||isWet(z))continue;const d=z.bx===undefined?99:hyp(z.x-z.bx,z.y-z.by);if(d<15)continue;z.bx=z.x;z.by=z.y;mark('spot',z.x+bl()*8-4,z.y+bl()*4-2,{s:1+(bl()*2|0)})}
 /* step in a pool, and your boots print it on for nine steps */
 const p=S.p;if(p.moving){const q=S.boots||(S.boots={n:0,x:p.x,y:p.y});if(bootsIn(p.x,p.y))q.n=9;const d=hyp(p.x-q.x,p.y-q.y);if(d>11){if(q.n>0&&d<30&&!isWet(p)){const a=Math.atan2(p.y-q.y,p.x-q.x),e=q.n&1?3:-3;mark('step',p.x-Math.sin(a)*e,p.y+Math.cos(a)*e*.7,{a,k:.45+q.n/16});q.n--}q.x=p.x;q.y=p.y}}
}
/* the shapes, drawn once each */
const BLP={};
function poolPic(s,v,i,c){const k='p'+s+v+i+c;if(BLP[k])return BLP[k];const R=(4+s*2.6)*(.35+.65*i/5),W=36,H=22,o=mkc(W,H),q=o.getContext('2d'),r=seeded(v*37+s*5+3),w=[r()*6,r()*6];q.fillStyle=c;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x-18)/R,t=(y-11)/(R*.56),a=Math.atan2(t,u);if(Math.sqrt(u*u+t*t)<1+.16*Math.sin(a*3+w[0])+.12*Math.sin(a*5+w[1]))q.fillRect(x,y,1,1)}
 q.globalCompositeOperation='source-atop';q.fillStyle='rgba(255,170,150,.22)';q.fillRect(18-R*.55|0,11-R*.3|0,R*.7|0,1);q.fillRect(18-R*.7|0,12-R*.3|0,2,1);return BLP[k]=o}
/* a spray on the floor, in one of 16 directions: thick at the start, then dots further and further apart */
function streakPic(a,s,v,c){const k='s'+a+s+v+c;if(BLP[k])return BLP[k];const o=mkc(60,44),q=o.getContext('2d'),r=seeded(v*53+s*7+a+1),A=a*TAU/16,C=Math.cos(A),D=Math.sin(A)*.75,L=9+s*7;q.fillStyle=c;
 for(let i=0;i<L*1.5;i++){const d=L*Math.pow(r(),1.4),e=(r()-.5)*(1.5+d*.42),z=d<L*.35?2+(r()*2|0):r()<.4?2:1;q.fillRect(Math.round(30+C*d-D*e),Math.round(22+D*d+C*e*.75),z,z>2?2:z>1&&r()<.6?1:z)}return BLP[k]=o}
/* on the floor and the walls. Called before anybody is drawn */
function drawBlood(ox,oy){
 for(const m of FXP.bl){if(!m.on||m.wait>0)continue;const x=m.x-ox,y=m.y-oy;if(x<-30||y<-30||x>VW+30||y>VH+30)continue;const age=m.l-m.t,c=age<3?WET:DRY;g.globalAlpha=Math.min(.78,m.t/4)*m.k;
  if(m.kind==='pool')g.drawImage(poolPic(m.s,m.v,Math.min(5,age*2.6|0),c),x-18,y-11);
  else if(m.kind==='streak')g.drawImage(streakPic(((Math.round(m.a/(TAU/16))%16)+16)%16,m.s,m.v,c),x-30,y-22);
  else{g.fillStyle=c;
   if(m.kind==='spot'){g.fillRect(x,y,m.s+(m.v&1),m.s);if(m.v>1)g.fillRect(x+2,y+1,1,1)}
   else if(m.kind==='step'){const h=Math.abs(Math.cos(m.a))>.7;h?g.fillRect(x-2,y,4,2):g.fillRect(x-1,y-1,2,4);if(h)g.fillRect(x+(Math.cos(m.a)>0?3:-4),y,1,2);else g.fillRect(x-1,y+(Math.sin(m.a)>0?4:-3),2,1)}
   else if(m.kind==='run'){const n=Math.min(1+m.s*2+m.v,age*(2+m.v)|0),b=(Math.floor(m.y/TS)+1)*TS-m.y-1;g.fillRect(x-1,y,m.s+1,2);g.fillRect(x,y+2,1,Math.max(0,Math.min(n,b-2)))}
   else{g.globalAlpha*=.5*m.t/m.l;const w=8+age*7|0;g.fillRect(x-w/2|0,y-2,w,5);g.fillRect(x-w*.35|0,y-4,w*.7|0,9)}}}
 g.globalAlpha=1;
}
/* in the air: a drop, and a paler tail while it is fast */
function drawDrops(ox,oy){for(const o of FXP.dr)if(o.on){const x=o.x-ox|0,y=o.y-oy-o.z|0;g.fillStyle='#5e1512';g.fillRect(Math.round(x-o.vx*.022),Math.round(y-(o.vy-o.vz)*.022),o.s,o.s);g.fillStyle='#a32a22';g.fillRect(x,y,o.s,o.s)}}
