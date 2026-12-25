/* ===== 5d. Night shift's bosses, spitters and what they leave on the floor =====
   A boss comes up the stairs every fifth floor. It walks and swings like any zombie, and bossAct adds what is its own.
   Each one gives a warning first, and each one punishes standing still in a different way. */
const BOSS=[{n:'The Night Manager',hp:18,sp:1.7,gap:3.4},{n:'The Stoker',hp:13,sp:1.5,gap:2.5},{n:'The Bellhop',hp:14,sp:2,gap:6.5}];
const bossFloor=r=>r%5===0,bossAt=r=>[nightOf(r)&1?2:0,nightOf(r)&1?1:3,4,5,6][(r/5-1)%5],nightOf=r=>(r-1)/25|0,bossLap=nightOf;
const PUD={acid:{c:'#7ddc3a',d:'#2f5a1a',hit:16,tick:8,life:4},steam:{c:'#dfe9ee',d:'#6f7c84',hit:14,tick:5,life:1.5},coal:{c:'#ff8a2a',d:'#5a2210',hit:24,tick:9,life:3.6}};
const BART=[
 (R,s)=>{/* the manager: a huge burgundy suit, gold buttons, slicked hair */
  R(15,40-s,8,10+s,'#241a20');R(26,40+s,8,10-s,'#241a20');R(13,48,11,3,'#0f0c0f');R(26,48,11,3,'#0f0c0f');
  R(9,18,31,24,'#5e1c28');R(9,18,31,3,'#8a3040');R(9,38,31,4,'#3f1019');R(20,18,9,15,'#e6e0cf');R(23,19,3,12,'#1a1418');R(15,18,5,17,'#7a2836');R(29,18,5,17,'#7a2836');
  for(let i=0;i<3;i++)R(24,33+i*3,2,2,'#ffd257');R(12,23,7,3,'#ffd257');R(4,20+s,7,20,'#5e1c28');R(38,20-s,7,20,'#5e1c28');R(3,38+s,9,8,'#7a9a5a');R(37,38-s,9,8,'#7a9a5a');R(5,43+s,1,3,'#4a6636');R(8,43+s,1,3,'#4a6636');
  R(15,4,19,15,'#86a864');R(15,14,19,5,'#6b8a4e');R(14,2,21,5,'#1b1618');R(14,5,3,5,'#1b1618');R(32,5,3,5,'#1b1618');R(18,9,5,3,'#fff2a0');R(27,9,5,3,'#fff2a0');R(20,10,2,2,'#c8302c');R(28,10,2,2,'#c8302c');R(17,7,7,1,'#1b1618');R(26,7,7,1,'#1b1618');R(20,13,10,2,'#1b1618');R(21,15,8,3,'#3a1418');for(let i=0;i<4;i++)R(21+i*2,15,1,1,'#f0ead8')},
 (R,s)=>{/* the stoker: overalls, soot and a furnace where the stomach was */
  R(14,40-s,9,10+s,'#2f3a48');R(27,40+s,9,10-s,'#2f3a48');R(12,47,12,4,'#15110f');R(26,47,12,4,'#15110f');
  R(8,17,33,25,'#4a3a34');R(12,17,4,24,'#38465a');R(33,17,4,24,'#38465a');R(12,30,25,12,'#38465a');R(12,30,25,1,'#5a6c86');R(16,22,17,13,'#1a1210');R(17,23,15,11,'#c8501c');for(let i=0;i<5;i++)R(17+i*3,26-(i+s&1)*2,2,8,'#ffb03a');for(let i=0;i<4;i++)R(18+i*4,22,1,13,'#1a1210');
  R(3,18+s,8,20,'#6f7a5a');R(38,18-s,8,20,'#6f7a5a');R(2,36+s,10,8,'#3a3430');R(37,36-s,10,8,'#3a3430');R(41,8-s,3,30,'#7a5230');R(37,2-s,11,10,'#7f868e');R(38,3-s,9,2,'#b4bac2');
  R(15,4,19,14,'#5f6a4c');R(15,4,19,4,'#2a2420');R(12,6,25,3,'#2a2420');R(17,10,15,4,'#201a18');R(18,10,6,4,'#ffb03a');R(26,10,6,4,'#ffb03a');R(19,11,2,2,'#fff2c0');R(27,11,2,2,'#fff2c0');R(20,15,10,2,'#2a1a16')},
 (R,s)=>{/* the bellhop: tall and thin, pillbox hat, a brass bell held up */
  R(17,38-s,6,12+s,'#2a2f45');R(27,38+s,6,12-s,'#2a2f45');R(17,38-s,1,11,'#d0a857');R(32,38+s,1,11,'#d0a857');R(15,48,9,3,'#100e14');R(26,48,9,3,'#100e14');
  R(14,18,22,22,'#a82a30');R(14,18,22,2,'#d0484a');R(14,37,22,3,'#6a171d');for(let i=0;i<4;i++){R(18,21+i*4,2,2,'#ffd257');R(30,21+i*4,2,2,'#ffd257');R(20,22+i*4,10,1,'#d0a857')}R(12,17,7,3,'#d0a857');R(31,17,7,3,'#d0a857');
  R(9,19+s,6,18,'#a82a30');R(8,35+s,7,7,'#9ab07a');R(35,8-s,6,14,'#a82a30');R(35,5-s,7,6,'#9ab07a');R(35,-1-s+2,9,6,'#e0b84a');R(34,5-s,11,2,'#ffe08a');R(39,0-s,2,2,'#fff6c8');
  R(17,6,16,12,'#9ab07a');R(17,14,16,4,'#7f9562');R(17,0,16,6,'#a82a30');R(17,4,16,2,'#d0a857');R(16,6,1,10,'#1a1418');R(19,9,4,3,'#15131a');R(27,9,4,3,'#15131a');R(20,10,2,1,'#ff5a4a');R(28,10,2,1,'#ff5a4a');R(18,13,14,3,'#2a1014');for(let i=0;i<7;i++)R(18+i*2,13+(i&1),1,2,'#f0ead8')}];
const BC=[];const bossArt=(b,f)=>{const i=b*2+f;return BC[i]||(BC[i]=(()=>{const c=sprite(50,54,R=>BART[b]((x,y,w,h,q)=>R(x+1,y+2,w,h,q),f));return{c:form(c),w:whiten(c)}})())};
function enterBoss(){
 const e=DOORS.a.t[1],b=bossAt(S.round),L=bossLap(S.round),hp=S.M.hp(S.round)*BOSS[b].hp;
 const z={k:'boss',b,lap:L,v:0,hp,max:hp,r:10,sp:BOSS[b].sp*TS,under:b===3||b===4,face:0,anim:0,hit:0,atk:0,cd:.6,st:'hunt',x:e.cx,y:e.cy+30,kx:0,ky:0,stuck:0,unseen:0,ab:1.6,mode:'',tt:0,ca:0};
 S.z.push(z);S.boss=z;S.boom.push({x:z.x,y:z.y,t:.5,l:.5,r:70,c:'#ff5a4a'});S.shake=9;sfx('boom');S.bossN=2.4;
}
/* follow a zombie's way to you: seconds until your gun could see it, and until it touches you */
function coming(x,y,sp,at,rng){
 let i=tile(x,y),t=0,seen=99;if(FLOW[i]<0)return[99,99];const p=S.p;
 for(;;){if(seen>98){const X=i%COLS*TS+12,Y=(i/COLS|0)*TS+12;for(const q of at)if(hyp(X-q[0],Y-q[1])<rng&&sees(q[0],q[1],X,Y)){seen=t;break}}if(FLOW[i]<2)break;let n=i;for(const d of[1,-1,COLS,-COLS])if(FLOW[i+d]>=0&&FLOW[i+d]<FLOW[n])n=i+d;const j=LINK[i];if(j>=0&&FLOW[j]>=0&&FLOW[j]<FLOW[n])n=j;if(n===i)break;i=n;t+=TS/sp}
 return[seen,t];
}
/* is there time to top up? With plenty in the magazine, only when nothing should come into view before it is done,
   from here or a few steps on the way you are walking. Nearly full, it waits for real quiet.
   Running low, it is enough that nothing can touch you in that time, with extra to spare if you are walking */
function timeToReload(w,dx,dy){
 const G=GUNS[w.id],p=S.p,need=G.rel*(S.perks.Q?.5:1)+.3,rng=rangeOf(G),low=w.mag/maxMag(w)<=.25,quiet=w.mag/maxMag(w)>.75?3:0,at=[[p.x,p.y]];if(S.warn.length||S.bossIn>0&&S.bossIn<need)return false;
 if(dx||dy)for(const k of[2,4]){const X=p.x+dx*k*TS,Y=p.y+dy*k*TS;if(sees(p.x,p.y,X,Y))at.push([X,Y])}
 const view=q=>at.some(o=>hyp(q.cx-o[0],q.cy-o[1])<rng&&sees(o[0],o[1],q.cx+q.nx*14,q.cy+q.ny*14));
 for(const z of S.z){if(z.dead)continue;let a,b;
  if(z.st==='hunt'||z.call)[a,b]=coming(z.x,z.y,z.sp,at,rng);
  else{const q=z.w,out=z.st==='rise'?z.t+.7:z.st==='walk'?.5:0,over=out+(z.st==='climb'?z.t:q.boards+.8);[a,b]=coming(q.cx+q.nx*TS,q.cy+q.ny*TS,z.sp,at,rng);a+=over;b+=over;if(view(q))a=out}
  if(b<(dx||dy?need*1.6:need+.4)||(!low&&a<need+quiet))return false}
 /* more are on the way, and they favor the nearest window */
 if(!low&&S.phase==='fight'&&S.left>0&&Math.max(0,S.spawnT)+1.5<need){let n=null,m=1e9;for(const q of WINS){const f=FLOW[tile(q.cx+q.nx*TS,q.cy+q.ny*TS)];if(f>=0&&f<m){m=f;n=q}}if(n&&view(n))return false}
 return true;
}
function lob(k,x0,y0,x,y,T=.95){S.haz.push({k,x0,y0,x,y,t:0,T});sfx(k==='brine'?'bubble':'throw',60)}
/* true while the boss is busy with its own move, so it doesn't also walk */
function bossAct(z,dt){
 const p=S.p,dx=p.x-z.x,dy=p.y-z.y,d=hyp(dx,dy)||1,q=Math.pow(.82,z.lap);z.ab-=dt;
 if(z.mode==='tell'){z.tt-=dt;if(z.tt>.3)z.ca=Math.atan2(dy,dx);face(z,dx,dy);if(z.tt<=0){z.mode='charge';z.tt=1.25;z.hitc=false;sfx('groan')}return true}
 if(z.mode==='charge'){z.tt-=dt;const v=9*TS*dt,x=z.x,y=z.y;z.x+=Math.cos(z.ca)*v;z.y+=Math.sin(z.ca)*v;z.anim+=dt*16;resolve(z);
  if(!z.hitc&&d<28){z.hitc=true;hurtP(42,Math.atan2(-dy,-dx),'charge')}
  const wall=hyp(z.x-x,z.y-y)<v*.45;if(wall||z.tt<=0){z.mode='';z.ab=BOSS[0].gap*q;if(wall){z.stun=z.daze=1.7;S.shake=Math.max(S.shake,8);sfx('boom',200);burst(z.x,z.y,20,10,['#8a8577','#5a5048'],80)}}return true}
 if(z.mode==='cast'){z.tt-=dt;if(z.tt<=0){z.mode='';z.ab=BOSS[z.b].gap*q;
   if(z.b===1){const v=S.vel||[0,0],hot=z.hp<z.max/2;if(hot)z.ab*=.7;lob('coal',z.x,z.y-30,p.x,p.y,.85);{const x=p.x+v[0]*.95,y=p.y+v[1]*.95;if((v[0]||v[1])&&!WALK[tile(x,y)])lob('coal',z.x,z.y-30,x,y,.95)}for(let i=0;i<1+hot+z.lap;i++){const a=rnd()*TAU,r=46+rnd()*46,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!WALK[tile(x,y)])lob('coal',z.x,z.y-30,x,y,1.05+i*.12)}}
   else{const c=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>=4&&FLOW[i]<=9)c.push(i);for(let n=0;n<3+z.lap&&c.length&&S.z.length<20;n++){const i=c.splice(ri(c.length),1)[0];callZ(i%COLS*TS+12,(i/COLS|0)*TS+12)}}}return true}
 if(z.ab<=0){
  if(z.b===0&&d>56&&d<9*TS&&clearWalk(z.x,z.y,p.x,p.y)){z.mode='tell';z.tt=.8;sfx('no');return true}
  if(z.b===1&&d<10*TS){z.mode='cast';z.tt=.45;return true}
  if(z.b===2){z.mode='cast';z.tt=1.1;sfx('bell');return true}}
 return false;
}
const mkZ=()=>{const sp=S.M.speed(S.round,rnd())*(has('keys')?1.12:1),z={k:MP.types[ri(MP.types.length)],v:ri(3),hat:rnd(),hp:S.M.hp(S.round),r:8,sp:sp*TS*(.93+rnd()*.1),run:sp,face:0,anim:rnd()*4,hit:0,atk:0,cd:0};z.max=z.hp;dress(z);return z};
/* a zombie the bellhop calls comes up through the floor */
function callZ(x,y){const z=mkZ();Object.assign(z,{x,y,w:{nx:0,ny:1},slot:9,st:'rise',t:.8,call:true,stuck:0,unseen:0,kx:0,ky:0});S.z.push(z);burst(x,y,0,8,['#3a3026','#4a3d30'],35)}
/* from the third floor, some zombies spit at where you stand. Standing still makes them spit sooner */
const spitters=()=>{let n=0;for(const z of S.z)if(z.spit)n++;return n};
function maybeSpit(z){if(S.M.deep&&S.round>2&&rnd()<Math.min(.32,.1+.025*(S.round-3))&&spitters()<Math.min(5,1+(S.round/4|0))){z.spit=true;z.sc=.8+rnd()}}
function spitAct(z,dt,on){
 const p=S.p;if(z.wind>0){z.wind-=dt;face(z,p.x-z.x,p.y-z.y);if(z.wind<=0){lob('acid',z.x,z.y-18,p.x,p.y);sfx('spit')}return true}
 z.sc-=dt*(S.still>1?2:1);if(z.sc>0||!on||z.stun>0||(z.st!=='hunt'&&z.st!=='tear'))return false;
 const d=hyp(p.x-z.x,p.y-z.y);if(d<44||d>8*TS||!sees(p.x,p.y,z.x,z.y))return false;z.sc=3.6+rnd();z.wind=.45;return true}
function stepHaz(dt){
 const p=S.p;S.still=p.moving?0:S.still+dt;S.vel=[(p.x-(S.px||p.x))/dt,(p.y-(S.py||p.y))/dt];S.px=p.x;S.py=p.y;
 /* zombies keep coming for as long as the boss stands */
 if(S.boss&&S.left<=0&&alive()<4+Math.min(5,S.round/5)&&(S.moreT-=dt)<=0){S.moreT=1.6;spawnZ()}
 /* below half health the stoker leaves fire where it walks */
 if(S.boss&&S.boss.b===1&&S.boss.hp<S.boss.max/2&&!(S.boss.stun>0)&&(S.trailT-=dt)<=0){S.trailT=.8;S.pud.push({k:'coal',x:S.boss.x,y:S.boss.y,t:2.6})}
S.pudT-=dt;S.bossN=Math.max(0,S.bossN-dt);
 if(S.bossIn>0&&(S.bossIn-=dt)<=0)enterBoss();
 for(const h of S.haz){h.t+=dt;if(h.t<h.T)continue;const P=PUD[h.k];S.pud.push({k:h.k,x:h.x,y:h.y,t:P.life});burst(h.x,h.y,4,9,[P.c,P.d],70);sfx(h.k==='coal'?'s3':'spit',90);if(hyp(p.x-h.x,p.y-h.y)<24)hurtP(P.hit,Math.atan2(h.y-p.y,h.x-p.x)+PI,h.k)}
 keep(S.haz,h=>h.t<h.T);
 for(const q of S.pud){q.t-=dt;if(S.pudT<=0&&mode==='play'&&hyp((p.x-q.x),(p.y-q.y)*1.3)<21){S.pudT=.42;hurtP(PUD[q.k].tick,0,q.k)}}keep(S.pud,running);
}
function bossDown(z){
 S.boss=null;S.haz.length=S.pud.length=0;if(S.carts)S.carts.length=0;S.won=true;S.p.hp=S.p.maxHp;S.shake=12;sfx('boom');sfx('up');for(let i=0;i<4;i++)S.boom.push({x:z.x+ri(50)-25,y:z.y-ri(40),t:.4+i*.12,l:.4+i*.12,r:60,c:'#ffb14a'});burst(z.x,z.y,20,40,['#ffd86b','#7a1f1c','#5a7a3a'],150,3);float(S.p.x,S.p.y-36,BOSS[z.b].n.toUpperCase()+' IS DOWN','#ffd257',1)}
function drawHazFloor(ox,oy){
 for(const q of S.pud){const x=q.x-ox|0,y=q.y-oy|0,P=PUD[q.k],f=Math.min(1,q.t*1.5);g.globalAlpha=.85*f;g.fillStyle=P.d;g.fillRect(x-18,y-8,36,16);g.fillRect(x-12,y-12,24,24);g.fillStyle=P.c;g.globalAlpha=.8*f;g.fillRect(x-13,y-5,26,10);g.fillRect(x-8,y-8,16,16);
  if(q.k==='coal')for(let i=0;i<4;i++){const k=(S.t*12+i*3|0)&3;g.fillStyle=i&1?'#ffd86b':'#ff6a1a';g.fillRect(x-12+i*7,y-10-k*2,4,9+k*2)}else{g.fillStyle='#e0ffb0';const k=(S.t*5+q.x|0)%4;g.fillRect(x-6+k*3,y-3,2,2);g.fillRect(x+5-k*2,y+3,2,2)}}
 g.globalAlpha=1;
 /* where the next one lands */
 for(const h of S.haz){const x=h.x-ox,y=h.y-oy,q=h.t/h.T;g.strokeStyle=PUD[h.k].c;g.lineWidth=2;g.globalAlpha=.5+.5*q;g.beginPath();g.ellipse(x,y,22,17,0,0,TAU);g.stroke();g.beginPath();g.ellipse(x,y,22*q,17*q,0,0,TAU);g.stroke();g.globalAlpha=1}
 const z=S.boss;if(z&&z.mode==='tell'){g.save();g.translate(z.x-ox,z.y-oy-4);g.rotate(z.ca);g.globalAlpha=(z.tt*14|0)&1?.5:.28;g.fillStyle='#ff4a3a';g.fillRect(14,-12,Math.min(ray(z.x,z.y,z.ca,11*TS),11*TS)-14,24);g.restore()}
}
function drawHazAir(ox,oy){for(const h of S.haz){const q=h.t/h.T,x=h.x0+(h.x-h.x0)*q-ox|0,y=h.y0+(h.y-h.y0)*q-Math.sin(q*PI)*46-oy|0;g.fillStyle='#0d0b10';g.fillRect(x-5,y-5,10,10);g.fillStyle=PUD[h.k].c;g.fillRect(x-4,y-4,8,8);g.fillStyle=h.k==='coal'?'#ffe9a0':'#e0ffb0';g.fillRect(x-3,y-3,3,3)}}
function drawBoss(z,ox,oy){if(z.under)return;
 const A=bossArt(z.b,z.mode==='cast'||z.mode==='blow'||z.mode==='tune'||z.wind>0?1:(z.anim|0)&1),c=z.hit>0||(z.mode==='tell'&&(z.tt*16|0)&1)?A.w:A.c,x=Math.round(z.x-ox),l=z.atk>0?3:0,y=Math.round(z.y-oy)+l-(z.mode==='cast'?Math.abs(Math.sin(S.t*22)*3)|0:0);
 if(x<-40||x>VW+40||y<-20||y>VH+60)return;g.fillStyle='#0007';g.fillRect(x-17,y-3,34,7);g.fillRect(x-12,y-5,24,11);if(z.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-25,y-50);g.restore()}else g.drawImage(c,x-25,y-50)}
function drawBossBar(){const z=S.boss;if(!z)return;const w=Math.min(300,CW-40),x=(CW-w)/2;ctx.font='700 14px ui-monospace,Menlo,Consolas,monospace';ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.fillStyle='#ffd9d0';ctx.strokeText(BOSS[z.b].n,CW/2,20);ctx.fillText(BOSS[z.b].n,CW/2,20);ctx.fillStyle='#000';ctx.fillRect(x-3,26,w+6,16);ctx.fillStyle='#3a1418';ctx.fillRect(x,29,w,10);ctx.fillStyle=z.daze>0?'#ffd257':'#e0483a';ctx.fillRect(x,29,w*clamp(z.hp/z.max,0,1),10)}
