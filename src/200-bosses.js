/* ===== 5d. Night shift's bosses, spitters and what they leave on the floor =====
   A boss comes up the stairs every fifth floor. It walks and swings like any zombie, and bossAct adds what is its own.
   Each one gives a warning first, and each one punishes standing still in a different way. */
const BOSS=[{n:'The Night Manager',hp:18,sp:1.7,gap:3.4},{n:'The Stoker',hp:13,sp:1.5,gap:2.5},{n:'The Bellhop',hp:14,sp:2,gap:6.5}];
const bossFloor=r=>S&&S.camp?campBoss():r%5===0,bossAt=r=>S&&S.camp&&S.camp.trip?PLACES[S.camp.trip.k].boss:[nightOf(r)&1?2:0,nightOf(r)&1?1:3,4,5,6,7][(r/5-1)%6],nightOf=r=>(r-1)/NIGHT|0,bossLap=nightOf;
const PUD={acid:{c:'#7ddc3a',d:'#2f5a1a',hit:16,tick:8,life:4},steam:{c:'#dfe9ee',d:'#6f7c84',hit:14,tick:5,life:1.5},coal:{c:'#ff8a2a',d:'#5a2210',hit:24,tick:9,life:3.6}};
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
 const G=GUNS[w.id],p=S.p,need=reloadOf(w)+.3,rng=rangeOf(G),low=w.mag/maxMag(w)<=.25,quiet=w.mag/maxMag(w)>.75?3:0,at=[[p.x,p.y]];if(S.warn.length||S.bossIn>0&&S.bossIn<need)return false;
 if(dx||dy)for(const k of[2,4]){const X=p.x+dx*k*TS,Y=p.y+dy*k*TS;if(sees(p.x,p.y,X,Y))at.push([X,Y])}
 const view=q=>at.some(o=>hyp(q.cx-o[0],q.cy-o[1])<rng&&sees(o[0],o[1],q.cx+q.nx*14,q.cy+q.ny*14));
 for(const z of S.z){if(z.dead)continue;let a,b;
  if(z.st==='tube'){a=b=z.tube.t;b+=hyp(z.x-p.x,z.y-p.y)/z.sp}
  else if(z.st==='hunt'||z.call)[a,b]=coming(z.x,z.y,z.sp,at,rng);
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
 if(z.mode==='tell'){z.tt-=dt;if(z.tt>.3)z.ca=Math.atan2(dy,dx);face(z,Math.cos(z.ca),Math.sin(z.ca));z.path=chargePath(z);if(z.tt<=0){z.mode='charge';z.tt=CHARGE.t;z.pi=0;z.hitc=false;sfx('groan')}return true}
 if(z.mode==='charge'){z.tt-=dt;const wall=chargeStep(z,z.ca);z.pi++;z.anim+=dt*16;
  if(!z.hitc&&hyp(p.x-z.x,p.y-z.y)<CHARGE.hit){z.hitc=true;hurtP(42,Math.atan2(-dy,-dx),'charge')}
  if(wall||z.tt<=0){z.mode='';z.ab=BOSS[0].gap*q;if(wall){z.stun=z.daze=1.7;S.shake=Math.max(S.shake,8);sfx('boom',200);burst(z.x,z.y,20,10,['#8a8577','#5a5048'],80)}}return true}
 if(z.mode==='cast'){z.tt-=dt;if(z.tt<=0){z.mode='';z.ab=BOSS[z.b].gap*q;
   if(z.b===1){const v=S.vel||[0,0],hot=z.hp<z.max/2;if(hot)z.ab*=.7;lob('coal',z.x,z.y-30,p.x,p.y,.85);{const x=p.x+v[0]*.95,y=p.y+v[1]*.95;if((v[0]||v[1])&&!WALK[tile(x,y)])lob('coal',z.x,z.y-30,x,y,.95)}for(let i=0;i<1+hot+z.lap;i++){const a=rnd()*TAU,r=46+rnd()*46,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!WALK[tile(x,y)])lob('coal',z.x,z.y-30,x,y,1.05+i*.12)}}
   else{const c=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>=4&&FLOW[i]<=9)c.push(i);for(let n=0;n<3+z.lap&&c.length&&S.z.length<20;n++){const i=c.splice(ri(c.length),1)[0];callZ(i%COLS*TS+12,(i/COLS|0)*TS+12)}}}return true}
 if(z.ab<=0){
  if(z.b===0&&d>56&&d<9*TS&&clearWalk(z.x,z.y,p.x,p.y)){z.mode='tell';z.tt=z.T=.8;z.path=null;sfx('no');return true}
  if(z.b===1&&d<10*TS){z.mode='cast';z.tt=.45;return true}
  if(z.b===2){z.mode='cast';z.tt=1.1;sfx('bell');return true}}
 return false;
}
/* what was in the labs' tubes comes up with you: from the second night on, some zombies wear a lab gown. Looks only */
const kindOf=()=>S.M.deep&&nightOf(S.round)>0&&rnd()<.3?'patient':MP.types[ri(MP.types.length)];
const mkZ=()=>{const sp=S.M.speed(S.round,rnd())*haste(),z={k:kindOf(),v:ri(3),hat:rnd(),hp:S.M.hp(S.round),r:8,sp:sp*TS*(.93+rnd()*.1),run:sp,face:0,anim:rnd()*4,hit:0,atk:0,cd:0};z.max=z.hp;dress(z);return z};
/* a zombie the bellhop calls comes up through the floor */
function callZ(x,y){const z=mkZ();plateUp(z);sprintUp(z);Object.assign(z,{x,y,w:{nx:0,ny:1},slot:9,st:'rise',t:.8,call:true,stuck:0,unseen:0,kx:0,ky:0});S.z.push(z);burst(x,y,0,8,['#3a3026','#4a3d30'],35)}
/* from the third floor, some zombies spit at where you stand. Standing still makes them spit sooner */
const spitters=()=>{let n=0;for(const z of S.z)if(z.spit)n++;return n};
function maybeSpit(z){if(!(z.plate>0)&&!z.fast&&S.M.deep&&S.round>2&&rnd()<Math.min(.32,.1+.025*(S.round-3))&&spitters()<Math.min(5,1+(S.round/4|0))){z.spit=true;z.sc=.8+rnd()}}
function spitAct(z,dt,on){
 const p=S.p;if(z.wind>0){z.wind-=dt;face(z,p.x-z.x,p.y-z.y);if(z.wind<=0){lob('acid',z.x,z.y-18,p.x,p.y);sfx('spit')}return true}
 z.sc-=dt*(S.still>1?2:1);if(z.sc>0||!on||z.stun>0||(z.st!=='hunt'&&z.st!=='tear'))return false;
 const d=hyp(p.x-z.x,p.y-z.y);if(d<44||d>8*TS||!sees(p.x,p.y,z.x,z.y))return false;z.sc=3.6+rnd();z.wind=.45;return true}
function stepHaz(dt){
 const p=S.p;S.still=p.moving?0:S.still+dt;S.vel=[(p.x-(S.px||p.x))/dt,(p.y-(S.py||p.y))/dt];S.px=p.x;S.py=p.y;
 /* zombies keep coming for as long as the boss stands */
 if(S.boss&&S.left<=0&&alive()<4+Math.min(5,S.round/5)-(helpers()>>1)&&(S.moreT-=dt)<=0){S.moreT=1.6;spawnZ()}
 /* below half health the stoker leaves fire where it walks */
 if(S.boss&&S.boss.b===1&&S.boss.hp<S.boss.max/2&&!(S.boss.stun>0)&&(S.trailT-=dt)<=0){S.trailT=.8;S.pud.push({k:'coal',x:S.boss.x,y:S.boss.y,t:2.6})}
S.pudT-=dt;S.bossN=Math.max(0,S.bossN-dt);
 if(S.bossIn>0&&(S.bossIn-=dt)<=0)enterBoss();
 for(const h of S.haz){h.t+=dt;if(h.t<h.T)continue;const P=PUD[h.k];S.pud.push({k:h.k,x:h.x,y:h.y,t:P.life});burst(h.x,h.y,4,9,[P.c,P.d],70);sfx(h.k==='coal'?'s3':'spit',90);if(P.land)P.land(h);if(hyp(p.x-h.x,(p.y-h.y)*1.3)<(P.r||24))hurtP(P.hit,Math.atan2(h.y-p.y,h.x-p.x)+PI,h.k)}
 keep(S.haz,h=>h.t<h.T);
 for(const q of S.pud){q.t-=dt;if(S.pudT<=0&&mode==='play'&&hyp((p.x-q.x),(p.y-q.y)*1.3)<21){S.pudT=.42;hurtP(PUD[q.k].tick,0,q.k)}if(q.t<=0)etch(q)}keep(S.pud,running);
}
function bossDown(z){
 if(z.b===7)speaker('Trials complete. Thank you, Forty.');beatBoss(); S.boss=null;S.pud.forEach(etch);S.haz.length=S.pud.length=0;if(S.carts)S.carts.length=0;S.won=true;S.p.hp=S.p.maxHp;S.shake=12;sfx('boom');sfx('up');for(let i=0;i<4;i++)S.boom.push({x:z.x+ri(50)-25,y:z.y-ri(40),t:.4+i*.12,l:.4+i*.12,r:60,c:'#ffb14a'});burst(z.x,z.y,20,40,['#ffd86b','#7a1f1c','#5a7a3a'],150,3);float(S.p.x,S.p.y-36,BOSS[z.b].n.toUpperCase()+' IS DOWN','#ffd257',1)}
/* what acid, brine and hot coal leave behind once they are gone: a small flat spot that stays for the rest of the floor. The oldest goes first. It hurts nobody, so it is dull, has no edge and never glows */
const ETCH={acid:['#241f1a','#4a4636','#6b6a4e'],brine:['#1d2422','#3c4a44','#5c6a60'],coal:['#0f0c0b','#1d1815','#352a24'],most:40};
function etch(q){const C=ETCH[q.k],L=S.etch||(S.etch=[]);const X=q.x/TS|0,Y=q.y/TS|0,free=(x,y)=>!WALK[y*COLS+x];if(!C||isWet(q)||!free(X,Y))return;
 /* on open floor only: it keeps off walls and furniture */
 const x=clamp(q.x-X*TS,free(X-1,Y)?0:11,free(X+1,Y)?TS:13)+X*TS|0,y=clamp(q.y-Y*TS,free(X,Y-1)?0:8,free(X,Y+1)?TS:16)+Y*TS|0;
 for(const m of L)if(Math.abs(m.x-x)<9&&Math.abs(m.y-y)<6)return;L.push({x,y,k:q.k});if(L.length>ETCH.most)L.shift()}
function etchPic(k,v){const n='e'+k+v;if(BLP[n])return BLP[n];const o=mkc(30,20),q=o.getContext('2d'),r=seeded(v*41+k.length*7+3),w=[r()*6,r()*6],C=ETCH[k],put=(R,c)=>{q.fillStyle=c;for(let y=0;y<20;y++)for(let x=0;x<30;x++){const u=(x-15)/R,t=(y-10)/(R*.6),a=Math.atan2(t,u);if(Math.sqrt(u*u+t*t)<1+.2*Math.sin(a*3+w[0])+.14*Math.sin(a*5+w[1]))q.fillRect(x,y,1,1)}};
 q.globalAlpha=.4;put(10.5,C[1]);q.globalAlpha=.75;put(7,C[0]);/* eaten through in places, with a pale crust */
 for(let i=0;i<9;i++){const a=r()*TAU,d=6+r()*5;q.globalAlpha=.6;q.fillStyle=C[i%3?2:1];q.fillRect(15+Math.cos(a)*d|0,10+Math.sin(a)*d*.6|0,1+(i&1),1)}q.globalAlpha=.9;q.fillStyle='#0d0b0a';for(let i=0;i<5;i++)q.fillRect(11+r()*8|0,7+r()*6|0,2,1);return BLP[n]=o}
function drawHazFloor(ox,oy){
 if(S.etch)for(const m of S.etch)g.drawImage(etchPic(m.k,(m.x*7+m.y*3)%4),m.x-15-ox|0,m.y-10-oy|0);
 for(const q of S.pud){const x=q.x-ox|0,y=q.y-oy|0,P=PUD[q.k],f=Math.min(1,q.t*1.5);g.globalAlpha=.85*f;g.fillStyle=P.d;g.fillRect(x-18,y-8,36,16);g.fillRect(x-12,y-12,24,24);g.fillStyle=P.c;g.globalAlpha=.8*f;g.fillRect(x-13,y-5,26,10);g.fillRect(x-8,y-8,16,16);
  if(q.k==='coal')for(let i=0;i<4;i++){const k=(S.t*12+i*3|0)&3;g.fillStyle=i&1?'#ffd86b':'#ff6a1a';g.fillRect(x-12+i*7,y-10-k*2,4,9+k*2)}else{g.fillStyle='#e0ffb0';const k=(S.t*5+q.x|0)%4;g.fillRect(x-6+k*3,y-3,2,2);g.fillRect(x+5-k*2,y+3,2,2)}}
 g.globalAlpha=1;
 /* where the next one lands */
 for(const h of S.haz){const x=h.x-ox,y=h.y-oy,q=h.t/h.T,r=PUD[h.k].r||24;g.strokeStyle=PUD[h.k].c;g.lineWidth=2;g.globalAlpha=.5+.5*q;g.beginPath();g.ellipse(x,y,r,r*.77,0,0,TAU);g.stroke();g.beginPath();g.ellipse(x,y,r*q,r*q*.77,0,0,TAU);g.stroke();g.globalAlpha=1}
 if(S.boss&&S.boss.b===0)chargeLine(S.boss,ox,oy);
}
function drawHazAir(ox,oy){for(const h of S.haz){const q=h.t/h.T,x=h.x0+(h.x-h.x0)*q-ox|0,y=h.y0+(h.y-h.y0)*q-Math.sin(q*PI)*46-oy|0;if(PUD[h.k].draw){PUD[h.k].draw(x,y,h);continue}g.fillStyle='#0d0b10';g.fillRect(x-5,y-5,10,10);g.fillStyle=PUD[h.k].c;g.fillRect(x-4,y-4,8,8);g.fillStyle=h.k==='coal'?'#ffe9a0':'#e0ffb0';g.fillRect(x-3,y-3,3,3)}}
function drawBossBar(){const z=S.boss;if(!z)return;const w=Math.min(300,CW-40),x=(CW-w)/2;ctx.font='700 14px ui-monospace,Menlo,Consolas,monospace';ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.fillStyle='#ffd9d0';ctx.strokeText(BOSS[z.b].n,CW/2,20);ctx.fillText(BOSS[z.b].n,CW/2,20);ctx.fillStyle='#000';ctx.fillRect(x-3,26,w+6,16);ctx.fillStyle='#3a1418';ctx.fillRect(x,29,w,10);ctx.fillStyle=z.daze>0?'#ffd257':'#e0483a';ctx.fillRect(x,29,w*clamp(z.hp/z.max,0,1),10);if(z.b===7){ctx.fillStyle='#fff';for(const q of[1,2])ctx.fillRect(x+w*q/3-1|0,27,2,14)}}
