/* ===== 5g. Floor activities. About half of Night shift's floors have one, never with a boss. =====
   S.job holds the one on this floor. Each spot fills up while you stand on it and keeps what it has when you leave.
   power: the lights are off and the stairs stay shut until the breaker is back on.
   valve: turn all three in time and the steam hits the zombies. Too late and it comes for you instead.
   safe: optional. Halfway through, an alarm brings four more zombies. Open it before the last zombie falls and you take a second card. */
const JOBS={power:{n:1,need:4,c:'#ffd257',say:'THE POWER IS OUT'},valve:{n:3,need:1.2,c:'#ff8a5a',say:'TURN 3 VALVES BEFORE IT BLOWS',time:26},fires:{n:3,need:1.4,c:'#ff9a3a',say:'LIGHT 3 FIRES TO CLEAR THE FOG'},safe:{n:1,need:6,c:'#8fd4ff',say:'CRACK THE SAFE FOR AN EXTRA CARD'}};
/* places along a wall that you can walk to, away from windows, stairs, doorways and where you start.
   far keeps only the ones that take a real walk */
function wallSpots(n,far){
 const a=[],E=DOORS.a.t[1];for(let i=COLS;i<FLOW.length;i++){const x=i%COLS,y=i/COLS|0;if(FLOW[i]<5||WALK[i]||at(x,y)!=='.'||at(x,y-1)!=='#'||onTail(x,y)||Math.abs(x-E.x)<4&&Math.abs(y-E.y)<4)continue;
  if((MP.lifts||[]).some(l=>y===l[1]+1&&x>l[0]-2&&x<l[0]+3)||byTube(x,y)||WINS.some(w=>hyp(w.x-x,w.y-y)<2.5)||at(x-1,y)===':'||at(x+1,y)===':')continue;a.push([x,y])}
 if(far&&a.length>6){a.sort((p,q)=>FLOW[q[1]*COLS+q[0]]-FLOW[p[1]*COLS+p[0]]);a.length=Math.max(4,a.length*.35|0)}
 for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}
 for(let gap=9;gap>1;gap--){const o=[];for(const q of a)if(o.every(p=>hyp(p[0]-q[0],p[1]-q[1])>=gap)){o.push(q);if(o.length===n)return o}}return[]}
function planJob(k){
 S.job=null;if(S.camp)return;const r=S.round+1;if(!k){if(r<2||bossFloor(r))return;if(!S.idleFloors&&rnd()>.8){S.idleFloors=1;return}S.idleFloors=0;
  if(MP.rail)return;if(MP.woods)k=rnd()<.6?'fires':['safe','radio','pair','fuse','runner'][ri(5)];else{if(!S.jobs.length){S.jobs=['power','valve','safe','radio','pair','fuse','runner'];for(let i=6;i>0;i--){const j=ri(i+1);[S.jobs[i],S.jobs[j]]=[S.jobs[j],S.jobs[i]]}}k=S.jobs.pop();/* a run saved before 1.27.0 can still have the locker's survivor in its bag */if(!JOBS[k])k='pair'}
  /* two people are too much to look after on floor 2, and the floor under the roof has a voice of its own */
  if(k==='pair'&&(r<3||r%NIGHT===24))k='safe'}
 if(k==='pair'){S.job=planPair();return}
 const J=JOBS[k],at=wallSpots(J.n,J.n<2);if(J.n&&!at.length)return;
 S.job={k,done:false,over:false,wait:false,left:J.time||0,jet:0,spots:at.map(([x,y])=>({x:x*TS+12,y:y*TS+12,t:0,on:false}))};if(k==='power'){S.power=false;bg(0);light(0)}
}
function jobDone(){
 const J=S.job;J.done=true;const q=row();if(q&&S.phase!=='calm')q[10]=J.k+'+'+Math.round(q[2]);sfx('up');
 if(J.k==='power'){S.power=true;S.powT=1.2;S.shake=4;sfx('hum');float(S.p.x,S.p.y-34,'POWER IS ON','#ffd257',1);if(J.wait)openExit()}
 else if(J.k==='fires')float(S.p.x,S.p.y-34,'THE FOG LIFTS','#ff9a3a',1);
 else if(J.k==='radio')hearStory();
 else if(J.k==='fuse')float(S.p.x,S.p.y-34,'WINDOWS SHOCK ZOMBIES','#9fe8ff',1);
 else if(J.k==='runner')0;
 else if(J.k==='safe'){S.extra=1;float(S.p.x,S.p.y-34,'EXTRA CARD','#8fd4ff',1)}
 else if(S.flood&&(S.flood.max=.12,J.left>0)){S.flood.rate=1/5;S.shake=8;float(S.p.x,S.p.y-34,'THE WATER DRAINS','#8fd0d8',1);sfx('bubble')}
 else if(J.left<=0){S.haz.length=0;float(S.p.x,S.p.y-34,'STEAM IS OFF','#dfe9ee',1)}
 else{S.shake=8;sfx('boom');float(S.p.x,S.p.y-34,'STEAM HITS THE ZOMBIES','#dfe9ee',1);for(const z of S.z)if(!z.dead){S.boom.push({x:z.x,y:z.y,t:.5,l:.5,r:34,c:'#dfe9ee'});push(z,S.p.x,S.p.y,60,1.5);hurtZ(z,z.max*.5,{arc:9})}}
}
function stepJob(dt){
 const J=S.job,p=S.p;if(!J||J.done||J.over||S.phase==='calm')return;const K=JOBS[J.k];
 if(stepExtra(J,dt))return;
 if(S.phase==='exit'&&J.k!=='power'){J.over=true;return}
 let all=true;for(const s of J.spots){if(s.on)continue;if(hyp(p.x-s.x,p.y-s.y)<24){s.t+=dt;sfx(J.k==='safe'?'tick':'step',J.k==='safe'?170:260);if(J.k==='safe'&&!J.loud&&s.t>K.need/2){J.loud=true;S.left+=4;S.total+=4;S.spawnT=0;S.shake=5;sfx('bell');float(p.x,p.y-34,'ALARM: 4 MORE ZOMBIES','#ff8a5a',1)}if(s.t>=K.need){s.on=true;sfx('board')}}if(!s.on)all=false}
 if(all)return jobDone();
 if(J.k==='valve'&&S.phase==='fight'){if(J.left>0){if((J.left-=dt)<=0){S.shake=10;sfx('boom');float(p.x,p.y-34,'TOO LATE: SHUT THE VALVES','#ff8a5a',1)}}
  else if((J.jet-=dt)<=0){J.jet=2;const s=J.spots.find(q=>!q.on);lob('steam',s.x,s.y-18,p.x,p.y,.9);const a=rnd()*TAU,x=p.x+Math.cos(a)*62,y=p.y+Math.sin(a)*62;if(!WALK[tile(x,y)])lob('steam',s.x,s.y-18,x,y,1.05)}}
}
/* the line at the top of the screen while there is something to do */
function jobText(){if(S.pair&&!S.pair.safe)return pairText();if(MP.push&&S.phase==='fight')return pushText();if(S.risk&&S.phase!=='exit')return RISKS[S.risk].n.toUpperCase();const J=S.job;if(!J||J.done||J.over)return'';if(J.k==='power')return'POWER OUT';{const t=extraText(J);if(t!==null)return t}if(J.k==='safe')return'SAFE '+Math.round(100*J.spots[0].t/JOBS.safe.need)+'%';
 if(J.k==='fires')return'FIRES '+J.spots.filter(q=>q.on).length+'/3';
 return'VALVES '+J.spots.filter(q=>q.on).length+'/3 '+(J.left>0?Math.ceil(J.left)+'s':'STEAM')}
function drawJob(ox,oy){
 const J=S.job;if(!J)return;const c=JOBS[J.k].c,live=!J.done&&!J.over;
 for(const s of J.spots){const X=s.x-12-ox|0,Y=s.y-36-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)},on=s.on||J.done;if(X<-30||X>VW+30||Y<-30||Y>VH+40)continue;
  if(drawExtra(J,s,X,Y,R,on));else if(drawJobGear(J,s,s.x-ox,s.y-oy,on));
  else if(J.k==='fires'){R(-1,17,26,8,'#0d0b10');for(let i=0;i<5;i++)R(i*5,18+i%2,5,5,i&1?'#6a6e76':'#80868e');R(3,14,18,4,'#5f3c26');R(6,11,14,3,'#4a2f1e');if(s.on||s.t>0)blaze(X+12,Y+18,17,22,S.t,s.x)}
  if(live&&!s.on&&!(J.k==='fuse'&&s===J.spots[1]&&!J.hold)){const x=s.x-ox,y=s.y-oy,q=s.t/JOBS[J.k].need;g.strokeStyle='#0009';g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,0,TAU);g.stroke();g.strokeStyle=c;g.lineWidth=2;g.globalAlpha=.55+.35*Math.sin(S.t*5);g.beginPath();g.ellipse(x,y,17,12,0,0,TAU);g.stroke();g.globalAlpha=1;if(q>0){g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,-PI/2,-PI/2+TAU*q);g.stroke()}}}
}
