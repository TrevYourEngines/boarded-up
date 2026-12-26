/* ===== 5p. Four more things to do on a floor, and more to spend cash on =====
   radio: hold the ring for ten seconds while the noise draws zombies, and hear a piece of the story.
   rescue: find who is hiding and get them to the stairs alive for cash.
   fuse: carry it to the box without shooting. Then every window shocks what climbs through.
   runner: a zombie with the cash box. It never attacks, it only wants to leave with your money. */
Object.assign(JOBS,{radio:{n:1,need:10,c:'#8fd0d8',say:'STAND BY THE RADIO TO LISTEN'},rescue:{n:1,need:1.2,c:'#7dffa0',say:'BRING THE SURVIVOR OUT FOR CASH'},fuse:{n:2,need:1.5,c:'#ffd257',say:'CARRY THE FUSE TO THE FUSE BOX'},runner:{n:0,need:1,c:'#ffd257',say:'KILL THE RUNNER FOR ITS CASH BOX'}});
const STORY=['Day 1. The hotel has beds and a bar. Forty of us. It almost feels like a holiday.','Day 2. The manager locked the front doors. He says it\'s for our safety.','Day 3. The pumps stopped. Nobody wants to go down and look.','Day 4. Nine went down. Two came back, and they won\'t say what\'s in the pool.','Day 5. We left through the pipe. I carry the radio. Somebody has to.','Day 6. There\'s a sound in the fog. Hooves, I think. We lit every fire we could.','Day 7. We found a train. A man asked for our tickets. We laughed.','Day 8. Six of us now. We can see the tower. The guard kept the light on.','Day 9. It\'s me and the guard, and he doesn\'t sleep. I\'m going to leave this running.','If you found all of these, you know nobody\'s up here. Come anyway. Somebody should.'];
let heard=0;const storyAt=()=>{try{heard=Math.max(heard,+localStorage.getItem('bu_story')||0)}catch(e){}return heard};
function hearStory(){const n=storyAt();heard=n+1;try{localStorage.setItem('bu_story',heard)}catch(e){}S.own=false;S.line='('+(n%STORY.length+1)+' of '+STORY.length+') '+STORY[n%STORY.length];S.sayT=11;sfx('radio')}
const prize=()=>60+10*(S.round||1),holding=()=>!!S.job&&S.job.k==='fuse'&&S.job.hold;
/* true when the job is one of these four and has been dealt with */
function stepExtra(J,dt){
 const p=S.p,K=JOBS[J.k];if(!['radio','rescue','fuse','runner'].includes(J.k))return false;
 const s=J.spots[0],near=q=>hyp(p.x-q.x,p.y-q.y)<24;
 if(J.k==='rescue'){stepSurvivor(J,dt);if(S.phase==='exit'&&!J.who){J.over=true;return true}if(!J.who&&near(s)){s.t+=dt;if(s.t>=K.need){s.on=true;J.who={x:s.x,y:s.y+4,r:8,hp:100,face:0,anim:0,hit:0,flip:false};sfx('up');float(s.x,s.y-34,'I\'M WITH YOU','#7dffa0',1)}}return true}
 if(S.phase==='exit'){J.over=true;J.hold=false;return true}
 if(J.k==='radio'){if(near(s)&&S.phase==='fight'){s.t+=dt;sfx('tick',330);if((J.pull=(J.pull||0)+dt)>2.2){J.pull=0;S.left++;S.total++;S.spawnT=Math.min(S.spawnT,.3)}if(s.t>=K.need){s.on=true;jobDone()}}return true}
 if(J.k==='fuse'){const b=J.spots[1];J.wait2=(J.wait2||0)-dt;if(!J.hold){if(near(s)&&J.wait2<=0){J.hold=true;s.on=true;sfx('hum');float(p.x,p.y-34,'HANDS FULL: NO SHOOTING','#ffd257',1)}}else{s.x=p.x;s.y=p.y;if(near(b)){b.t+=dt;if(b.t>=K.need){b.on=true;J.hold=false;J.live=true;jobDone();S.shake=8;sfx('boom');for(const z of S.z)if(!z.dead&&z.k!=='boss'){burst(z.x,z.y,14,6,['#9fe8ff','#fff'],70);z.stun=1.5;hurtZ(z,z.max*.5,{arc:9})}}}}return true}
 /* the runner turns up a few seconds into the fight */
 if(S.phase!=='fight')return true;J.t=(J.t||0)+dt;
 if(!J.z){if(J.t>5&&S.left>0){const c=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>=7)c.push(i);if(!c.length)for(let i=0;i<FLOW.length;i++)if(FLOW[i]>=4)c.push(i);const i=c[ri(c.length)];callZ(i%COLS*TS+12,(i/COLS|0)*TS+12);const z=J.z=S.z[S.z.length-1];z.loot=true;z.spit=false;z.hp=z.max=z.max*2.5;S.total++;J.left=22;sfx('bell');float(p.x,p.y-34,'KILL THE RUNNER FOR CASH','#ffd257',1)}return true}
 if(J.z.dead){if(!J.gone){S.points+=prize();S.earned+=prize();float(J.z.x,J.z.y-40,'+$'+prize(),'#ffd257',1);jobDone()}else J.over=true;return true}
 if((J.left-=dt)<=0){J.gone=true;J.z.dead=true;J.over=true;S.total--;burst(J.z.x,J.z.y,6,14,['#8a8577','#5a5048'],70);float(J.z.x,J.z.y-34,'GOT AWAY','#ff8a7a',1)}
 return true;
}
/* a way across the floor to one tile, for the runner */
function wayTo(t){const F=new Int16Array(WALK.length).fill(-1),q=[t];F[t]=0;for(let h=0;h<q.length;h++)for(const d of[1,-1,COLS,-COLS]){const n=q[h]+d;if(F[n]<0&&!WALK[n]){F[n]=F[q[h]]+1;q.push(n)}}return F}
/* one step toward the lowest number nearby */
function follow(e,F,v){const i=tile(e.x,e.y);let b=F[i]<0?999:F[i],n=i;for(const d of[1,-1,COLS,-COLS])if(F[i+d]>=0&&F[i+d]<b){b=F[i+d];n=i+d}
 const x=n%COLS*TS+12-e.x,y=(n/COLS|0)*TS+12-e.y,m=hyp(x,y);if(m<1)return false;e.x+=x/m*Math.min(v,m);e.y+=y/m*Math.min(v,m);face(e,x,y);e.anim+=v*.09;return true}
function runAway(z,dt){
 z.kx*=.8;z.ky*=.8;if(z.stun>0){z.stun-=dt;return}const p=S.p,d=hyp(p.x-z.x,p.y-z.y);z.think=(z.think||0)-dt;
 if(z.think<=0||!z.F||z.F[tile(z.x,z.y)]<=0){z.think=2.2;let best=null,bs=-1e9;for(let k=0;k<14;k++){const i=ri(WALK.length);if(WALK[i]||FLOW[i]<0)continue;const x=i%COLS*TS+12,y=(i/COLS|0)*TS+12,a=Math.atan2(y-z.y,x-z.x)-Math.atan2(p.y-z.y,p.x-z.x),s=Math.min(FLOW[i],14)*10-Math.cos(a)*(d<120?80:20);if(s>bs){bs=s;best=i}}if(best!==null)z.F=wayTo(best)}
 if(z.F){follow(z,z.F,(d<110?4.1:3.1)*TS*dt);resolve(z)}
}
/* someone alive. Follows you, can be clawed, never fights */
function stepSurvivor(J,dt){
 const w=J.who,p=S.p;if(!w||w.hp<=0)return;w.hit-=dt;const d=hyp(p.x-w.x,p.y-w.y);
 w.moving=d>34&&follow(w,FLOW,(d>90?4:3.3)*TS*dt*(isWet(w)?.8:1));if(w.moving)resolve(w);
 for(const z of S.z)if(!z.dead&&z.st==='hunt'&&z.k!=='boss'&&hyp(z.x-w.x,z.y-w.y)<20){z.bite=(z.bite===undefined?.5:z.bite)-dt;if(z.bite<=0){z.bite=1.4;w.hp-=12;w.hit=.2;sfx('hurt',90);burst(w.x,w.y,14,5,CFG.blood?'#a32a22':'#e8e2cf',50)}}
 if(w.hp<=0){J.over=true;float(w.x,w.y-34,'THEY DIDN\'T MAKE IT','#ff8a7a',1);stain(w.x,w.y,10);sfx('no')}
}
/* at the stairs: did they come with you? */
function settleRescue(){const J=S.job;if(!J||J.k!=='rescue'||!J.who||J.who.hp<=0||J.over||J.done)return;if(hyp(J.who.x-S.p.x,J.who.y-S.p.y)>130)return;J.done=true;S.saved=(S.saved||0)+1;S.points+=prize()*2;S.earned+=prize()*2;const q=row();if(q)q[10]='rescue+'+Math.round(q[2]);S.paid='RESCUED: +$'+prize()*2;sfx('up')}
const extraText=J=>J.k==='radio'?'RADIO '+Math.round(100*J.spots[0].t/JOBS.radio.need)+'%':J.k==='fuse'?J.hold?'TAKE IT TO THE BOX':'FIND THE FUSE':J.k==='runner'?J.z?'CASH BOX '+Math.ceil(Math.max(0,J.left))+'s':'':J.k==='rescue'?J.who?'KEEP THEM ALIVE '+Math.max(0,Math.ceil(J.who.hp)):'FIND THE SURVIVOR':null;
function dropFuse(){const J=S.job;if(!holding())return false;J.hold=false;J.wait2=1.2;J.spots[0].on=false;J.spots[0].x=S.p.x;J.spots[0].y=S.p.y;sfx('board');return true}
function drawExtra(J,s,X,Y,R,on){
 if(J.k==='radio'){R(0,3,24,18,'#0d0b10');R(1,4,22,16,'#6a4428');R(1,4,22,2,'#94683c');R(3,8,9,9,'#2a1c12');for(let i=0;i<4;i++)R(4,9+i*2,7,1,'#8a6a44');R(14,8,7,4,on||(S.t*3|0)&1?'#ffd98a':'#a8803c');R(15,14,2,3,'#d8d0bc');R(19,14,2,3,'#d8d0bc');R(18,-8,1,12,'#c8ccd0');R(17,-10,3,3,'#ff4a3a');return true}
 if(J.k==='rescue'){if(J.who)return true;R(0,-10,24,33,'#0d0b10');R(1,-9,22,31,'#5a6a72');R(1,-9,22,2,'#8a9aa2');R(11,-7,2,28,'#2f3a40');R(4,-4,5,1,'#2f3a40');R(4,-2,5,1,'#2f3a40');R(15,-4,5,1,'#2f3a40');R(15,-2,5,1,'#2f3a40');if((S.t*.7|0)%3){R(5,2,2,2,'#fff');R(8,2,2,2,'#fff')}return true}
 if(J.k==='fuse'){if(s===J.spots[0]){if(!J.done&&!J.hold){const y=20+Math.sin(S.t*4)*2|0;R(4,y,16,8,'#0d0b10');R(5,y+1,14,6,'#e8e0c8');R(5,y+1,3,6,'#d8a82e');R(16,y+1,3,6,'#d8a82e');R(9,y+3,6,1,'#a8402f')}return true}R(1,-4,22,26,'#0d0b10');R(2,-3,20,24,'#4a5a4c');R(2,-3,20,2,'#7a8e7c');R(5,1,14,14,'#1a1c20');for(let i=0;i<3;i++)R(7+i*4,3,3,10,i===1&&!J.live?'#0a090d':'#e8e0c8');R(9,17,6,2,J.live?'#5dff8a':'#ff4a3a');return true}
 return false}
/* the survivor, the fuse in your hands and the box on the runner's back */
function drawFolk(ox,oy){
 const J=S.job;if(!J)return;const w=J.who;
 if(w&&w.hp>0&&!J.done){const x=Math.round(w.x-ox),y=Math.round(w.y-oy),c=chr('friend',0,w.face,w.moving?(w.anim|0)&3:0);g.fillStyle='#0007';g.fillRect(x-8,y-2,16,4);const i=w.hit>0?c.w:c.c;if(w.face===2&&w.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(i,-15,y-37);g.restore()}else g.drawImage(i,x-15,y-37);g.fillStyle='#000';g.fillRect(x-11,y+4,22,4);g.fillStyle='#8fd0ff';g.fillRect(x-10,y+5,Math.max(0,Math.round(20*w.hp/100)),2)}
 if(J.hold){const x=S.p.x-ox|0,y=S.p.y-oy-46+Math.sin(S.t*6)*2|0;g.fillStyle='#0d0b10';g.fillRect(x-9,y,18,9);g.fillStyle='#e8e0c8';g.fillRect(x-8,y+1,16,7);g.fillStyle='#d8a82e';g.fillRect(x-8,y+1,3,7);g.fillRect(x+5,y+1,3,7)}
 if(J.z&&!J.z.dead){const x=J.z.x-ox|0,y=J.z.y-oy-46|0;g.fillStyle='#0d0b10';g.fillRect(x-9,y,18,12);g.fillStyle='#4a7a4a';g.fillRect(x-8,y+1,16,10);g.fillStyle='#ffd257';g.fillRect(x-2,y+3,4,5);if((S.t*4|0)&1){g.fillStyle='#fff';g.fillRect(x+5,y+1,2,2)}}
}
/* ----- spending: armor beside the healing, and more rerolls ----- */
const armorCost=()=>5*Math.round((50+30*floorNo())*(1+.5*(S.mach?S.mach.k||0:0))/5),rollCost=()=>S.rolls>0?0:100*((S.bought||0)+1);
/* the armor locker goes on whichever side of the machine has room */
function placeLocker(){const m=S.mach;if(!m)return;const x=m.x/TS|0,y=m.y/TS|0,E=DOORS.a.t;m.k=0;m.ax=0;if(!sells('armor'))return;for(const s of[1,-1]){const X=x+s;if(at(X,y)==='.'&&at(X,y-1)==='#'&&!E.some(e=>Math.abs(e.x-X)<1&&Math.abs(e.y-y)<3)&&!(MP.lifts||[]).some(l=>y===l[1]+1&&X>=l[0]&&X<l[0]+2)&&!WINS.some(w=>w.x===X&&w.y===y-1)&&![...S.job?S.job.spots:[],...S.vault?[S.vault]:[]].some(q=>hyp(q.x-X*TS-12,q.y-m.y)<34)){m.ax=X*TS+12+s*3;return}}}
function armorInfo(){const c=armorCost(),can=S.points>=c,full=S.armor>1;return{t:'Body armor',cost:c,sub:full?'You are wearing it':can?'Stops two hits. You have $'+S.points:'You only have $'+S.points,ok:!full&&can,go(){if(S.log){S.log.buy[3]++;S.log.buy[1]+=c}S.mach.k++;S.armor=2;sfx('board')}}}
function drawLocker(ox,oy){const m=S.mach;if(!m||!m.ax)return;const X=m.ax-11-ox|0,Y=m.y-42-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};R(-1,-1,24,35,'#0d0b10');R(0,0,22,33,'#3f5268');R(0,0,22,2,'#6a86a4');R(3,4,16,20,'#141a22');if(S.armor<2){R(5,7,12,14,'#8fc4f0');R(5,7,4,3,'#141a22');R(13,7,4,3,'#141a22');R(10,9,2,12,'#5f8ab0');R(5,15,12,1,'#5f8ab0')}R(3,26,16,4,'#d8a82e')}
/* the floor you are standing on. S.round only moves up when its fight begins */
const floorNo=()=>S.round+(S.phase==='calm'?1:0);
