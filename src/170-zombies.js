/* ===== 5. Zombies and rounds ===== */
function pickWindow(){
 const c=[];for(const w of WINS){if(!S.rooms[w.room]||heldWindow(w))continue;let n=0;for(const z of S.z)if(z.w===w&&z.st!=='hunt')n++;if(n>=4)continue;
  const d=FLOW[tile(w.cx+w.nx*TS,w.cy+w.ny*TS)];
  /* used: how many came this way on this floor. It outweighs distance, so waiting by one window never draws them all to it */
  c.push([S.M.deep?rnd()*9+(w.used||0)*5+n*4+Math.min(d,20)*.25:d+rnd()*14+n*3,w])}
 c.sort((a,b)=>a[0]-b[0]);return c.length?c[0][1]:null;
}
function placeAt(z,w){
 let slot=0;while(S.z.some(o=>o!==z&&o.w===w&&o.st!=='hunt'&&o.slot===slot))slot++;
 z.w=w;z.slot=slot;z.st='rise';z.t=.8;const lat=(slot%2?7:-7)+(rnd()*4-2);
 z.x=w.cx-w.nx*40-w.ny*lat;z.y=w.cy-w.ny*40+(w.nx?lat:0)+(w.nx?8:0);if(w.ny>0)z.y=w.cy-24;if(w.ny<0)z.y=w.cy+44;z.stuck=0;z.unseen=0;z.kx=z.ky=0;z.ride=hops(w);if(z.ride)return hopOn(z);burst(z.x,z.y,0,8,['#3a3026','#4a3d30'],35);
}
function spawnZ(){
 const own=pairTurn();if(!own&&S.M.deep&&S.flood&&rnd()<.45&&drainZ())return true;
 const w=own||pickWindow();if(!w)return false;w.used=(w.used||0)+1;
 const sp=S.M.speed(S.round,rnd())*haste();
 const z={k:kindOf(),v:ri(3),hat:rnd(),hp:S.M.hp(S.round),r:8,sp:sp*TS*(.93+rnd()*.1),run:sp,face:0,anim:rnd()*4,hit:0,atk:0,cd:0};z.max=z.hp;dress(z);plateUp(z);sprintUp(z);
 S.z.push(z);maybeSpit(z);placeAt(z,w);if(rnd()<.35)sfx('groan',700);return true;
}
function spawnHound(){
 const c=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>=5&&FLOW[i]<=12){const x=i%COLS*TS+12,y=(i/COLS|0)*TS+12;if(hyp(x-S.p.x,y-S.p.y)>=4*TS+12)c.push([x,y])}
 if(!c.length)return false;const [x,y]=c[ri(c.length)];S.warn.push({x,y,t:1});return true;
}
const alive=()=>S.z.length+S.warn.length+(S.flood?S.flood.n:0);
function startRound(){
 if(!S.M.deep)saveRun();S.round++;S.phase='fight';S.hounds=S.M.hounds(S.round);S.left=Math.round(S.M.count(S.round,S.hounds)*(S.M.deep?crowdOf():1)*(S.risk&&RISKS[S.risk].more||1));S.left=Math.round(S.left*(1-PAIR.held*helpers()));S.total=S.left;if(S.M.deep)sharePush();S.spawnT=.5;S.fixPay=0;S.drops=0;S.roundN=2.6;S.gren=Math.min(maxGren(),S.gren+(S.round>1?S.M.grenades:0));logFloor();if(S.M.deep&&bossFloor(S.round))S.bossIn=2.5;if(!S.camp&&S.round>bestOf(S.M)){S.record=true;try{localStorage.setItem(S.M.save+MP.sfx,S.round)}catch(e){}}reachedOne();sfx('round');hud();
}
const targetable=z=>!z.under&&(z.st==='hunt'||z.st==='climb'||z.st==='tear'||z.st==='tube');
const BLOOD1=['#7a1f1c','#5a7a3a'],BLOOD2=['#7a1f1c','#5a7a3a','#8a2a24'],EMBER=['#ff8a2a','#ffd86b'];
function hurtZ(z,d,o={}){
 if(z.dead||z.under)return;if(z.st==='tube')d*=2;d=throughPlate(z,d,o);z.hp-=S.insta>0?1e9:d;z.hit=.07;z.jerk=S.t+.14;if(o.kb&&z.st==='hunt'){z.kx+=Math.cos(o.a)*o.kb;z.ky+=Math.sin(o.a)*o.kb}
 if(d>0){burst(z.x,z.y,14,3,gore(BLOOD1),40);bleed(z,d,o)}
 if(z.hp<=0)killZ(z,o);else if(o.pay)pay(10,z.x,z.y);
}
function killZ(z,o={}){
 z.dead=true;S.kills++;countKill(o);if(S.log){const q=row();if(q){q[6]++;if(S.still>.6)q[5]++}}if(z.k==='boss')bossDown(z);if(has('drain')&&S.kills%10===0)heal(10);if(z.k==='hound')stain(z.x,z.y,5,'#2a1a12');else bleedOut(z,o);burst(z.x,z.y,12,8,z.k==='hound'?EMBER:gore(BLOOD2),60);
 const c=z.k==='boss'?null:grab(FXP.co);if(c)Object.assign(c,{x:z.x,y:z.y-(z.dip?z.hop:0),dip:z.dip,k:z.k,v:z.v,n:numOf(z),pl:z.plate>0,fast:z.fast,f:z.face,fl:z.flip,dir:o.a===undefined?(rnd()<.5?1:-1):Math.cos(o.a)<0?-1:1,sl:o.a===undefined?0:Math.min(26,(o.kb||20)*.16),a:o.a||0,t:2.4,l:2.4});
 if(o.free)return;if(S.M.deep){const c=S.camp?0:z.k==='boss'?60:z.poor?0:CASH;if(c)S.points+=c;S.earned+=c;if(c)float(z.x,z.y-26,'+$'+c)}pay((o.pay?10:0)+60,z.x,z.y);if(has('arc')&&!(o.arc>3))spark(z,o);sfx('groan',250);
 const at0=tile(z.x,z.y),inside=!WALK[at0]&&FLOW[at0]>=0;if(LINK[at0]>=0)for(const l of LINKS)if(l.f===floorAt(z.y)&&Math.abs(l.x-z.x)<48)z.y+=l.d*TS; // never drop a prize on the stairs
 if(S.M.deep)return;
 if(S.hounds&&S.left===0&&!S.warn.length&&!S.z.some(q=>!q.dead)){const px=inside?z:S.p;S.pu.push({k:'gren',x:px.x,y:px.y,t:20})}
 else if(inside&&S.drops<S.M.maxDrops&&rnd()<S.M.dropRate){S.drops++;const k=Object.keys(PUPS);S.pu.push({k:k[ri(k.length)],x:z.x,y:z.y,t:20})}
}
/* how close you stand to a window's middle to board it up. A zombie's arm reaches just as far through a gap */
const REACH=32,byWindow=(w,r)=>hyp(w.cx-S.p.x,w.cy-S.p.y)<r;
/* a zombie at a window with a board missing claws at you if you stand by it. True while it is busy, so it isn't tearing */
function clawThrough(z,dt){
 const p=S.p,w=z.w;if(z.stun>0){z.stun-=dt;z.atk=0;return true}
 if(z.atk>0){z.atk-=dt;if(z.atk<=0){z.cd=1;if(byWindow(w,REACH+4))hurtP(20,Math.atan2(w.cy-p.y,w.cx-p.x),'window');else if(has('miss'))z.stun=1.6}return true}
 if(w.boards===6||z.cd>0||!byWindow(w,REACH))return false;z.atk=.4;z.side=z.side>0?-1:1;return true;
}
function stepZ(z,dt){
 const p=S.p,w=z.w;z.hit-=dt;z.cd-=dt;if(z.st==='tube'||S.pair&&pairZ(z,dt))return;
 const on=Math.abs(z.x-S.eye.x-EW/2)<EW/2+20&&Math.abs(z.y-S.eye.y-EH/2)<EH/2+30;z.unseen=on?0:z.unseen+dt;
 if(z.k==='boss'){z.unseen=z.stuck=0;z.daze=(z.daze||0)-dt;if(z.daze<=0&&z.stun>.4)z.stun=.4;z.kx*=.4;z.ky*=.4}
 if(z.loot)z.unseen=z.stuck=0;
 if(z.unseen>20||z.stuck>20){if(z.call)z.call=false;if(z.k==='hound'){z.dead=true;S.left++;return}z.w=null;const n=pickWindow();if(n)placeAt(z,n);else z.w=w,z.unseen=0,z.stuck=0;return}
 if(z.st==='rise'){z.t-=dt;if(z.ride)hopOn(z,dt);if(z.t<=0)z.st=z.call?'hunt':'walk';return}
 if(z.spit&&spitAct(z,dt,on))return;
 if(z.st==='walk'){ // outdoors, to a slot at the window
  const back=z.slot>1&&!z.ride?26:0,lat=z.slot%2?6:-6;
  let tx=w.cx-w.nx*(13+back)+(w.nx?0:lat),ty=w.cy-w.ny*(6+back)+(w.nx?8+lat*.6:0);if(w.ny<0)ty=w.cy+22+back;if(w.ny>0)ty=w.cy-(back?14:-4);if(z.ride&&z.slot>1)ty-=22;
  const d=hyp(tx-z.x,ty-z.y);face(z,w.nx,w.ny);
  if(d<2){if(z.slot<2){z.st='tear';z.t=1}
   else for(let s=0;s<2;s++)if(!S.z.some(o=>o!==z&&o.w===w&&o.st!=='hunt'&&o.slot===s)){z.slot=s;break}
   return}
  const v=Math.max(z.sp,40)*dt;z.x+=(tx-z.x)/d*Math.min(v,d);z.y+=(ty-z.y)/d*Math.min(v,d);z.anim+=dt*7;return}
 if(z.st==='tear'){z.anim+=dt*5;
  if(w.boards<=0){z.atk=0;z.st='climb';z.t=.8;z.ox=z.x;z.oy=z.y;return}
  if(clawThrough(z,dt))return;
  z.t-=dt;if(z.t<=0){z.t=1;if(w.boards===6&&has('wire')){burst(z.x,z.y,14,8,['#9fe8ff','#ffffff'],70);hurtZ(z,z.max/2,{arc:9,pay:true})}w.boards--;w.fix=0;sfx('rip',90);if(w.boards===0&&has('nail'))windowBlast(w);burst(w.cx,w.cy,8,5,['#8f6a42','#5a4632'],50)}return}
 if(z.st==='climb'){z.t-=dt;const q=1-Math.max(0,z.t)/.8;z.anim+=dt*6;z.x=z.ox+(w.cx+w.nx*TS-z.ox)*q;z.y=z.oy+(w.cy+w.ny*TS-z.oy)*q;if(z.t<=0){z.st='hunt';z.hop=0;if(S.job&&S.job.live){burst(z.x,z.y,14,8,['#9fe8ff','#ffffff'],70);z.stun=.8;hurtZ(z,z.max/2,{arc:9,pay:true})}if(has('cut'))z.limp=6}else z.hop=Math.sin(q*PI)*7;return}
 /* hunting. Take the stairs when that is the shorter way */
 if(useStairs(z,dt))return;
 if(z.loot)return runAway(z,dt);
 const dx=p.x-z.x,dy=p.y-z.y,d=hyp(dx,dy)||1,sp=S.M.cards?z.sp*pace(z,dt):isWet(z)?z.sp*.8:z.sp;if(z.dead)return;
 if(z.k==='boss'&&z.b===3)return creature(z,dt);
 if(z.k==='boss'&&(z.b===5?conductor(z,dt):z.b===6?watchman(z,dt):z.b===7&&forty(z,dt))){z.atk=0;return}
 if(z.k==='boss'&&z.b===4){stag(z,dt);if(stagBusy(z))return}
 if(z.stun>0){z.stun-=dt;z.atk=0;z.x+=z.kx*dt;z.y+=z.ky*dt;z.kx*=.86;z.ky*=.86;resolve(z);return}
 if(z.k==='boss'&&bossAct(z,dt))return;
 if(z.atk>0){z.atk-=dt;if(z.atk<=0){z.cd=1;if(d<TS*.95+4)hurtP(z.k==='hound'?25:z.fast?SPRINT.hit:40,Math.atan2(-dy,-dx),z.k==='boss'||z.k==='hound'?z.k:'claw');else if(has('miss'))z.stun=1.6}}
 else if(d<TS*.9&&z.cd<=0){z.atk=z.k==='hound'?.25:.4;face(z,dx,dy)}
 let vx=0,vy=0;
 if(z.atk<=0&&d>15){
  let tx=p.x,ty=p.y;
  if(d>TS*1.2&&!clearWalk(z.x,z.y,p.x,p.y)){
   const i=tile(z.x,z.y),X=i%COLS,Y=i/COLS|0;let b=FLOW[i]<0?999:FLOW[i],bx=X,by=Y;
   for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){if(!a&&!c)continue;const n=(Y+c)*COLS+X+a;if(FLOW[n]<0||(a&&c&&(WALK[Y*COLS+X+a]||WALK[(Y+c)*COLS+X])))continue;const v=FLOW[n]+(a&&c?-.4:0);if(v<b){b=v;bx=X+a;by=Y+c}}
   tx=bx*TS+12;ty=by*TS+12;
   /* cut toward the tile after next when the way is open */
   let n2=-1,bb=FLOW[by*COLS+bx];for(const q of[1,-1,COLS,-COLS]){const n=by*COLS+bx+q;if(FLOW[n]>=0&&FLOW[n]<bb){bb=FLOW[n];n2=n}}
   if(n2>=0){const ax=n2%COLS*TS+12,ay=(n2/COLS|0)*TS+12;if(clearWalk(z.x,z.y,ax,ay)){tx=ax;ty=ay}}
  }
  const m=hyp(tx-z.x,ty-z.y)||1;vx=(tx-z.x)/m*sp;vy=(ty-z.y)/m*sp;face(z,vx,vy);z.anim+=dt*(z.fast?9:4+z.sp/12);
 }
 const ox=z.x,oy=z.y;
 for(const o of S.z){if(o===z||o.st!=='hunt')continue;const ax=z.x-o.x,ay=z.y-o.y,q=ax*ax+ay*ay;if(q<196){const m=Math.sqrt(q)||.1,f=(14-m)*5;vx+=(ax/m||rnd()-.5)*f;vy+=(ay/m||rnd()-.5)*f}}
 z.x+=(vx+z.kx)*dt;z.y+=(vy+z.ky)*dt;z.kx*=.86;z.ky*=.86;resolve(z);
 z.stuck=z.atk<=0&&d>40&&hyp(z.x-ox,z.y-oy)<sp*dt*.2?z.stuck+dt:Math.max(0,z.stuck-dt*2);
}
function face(e,dx,dy){if(Math.abs(dx)>Math.abs(dy)*.9){e.face=2;e.flip=dx<0}else e.face=dy<0?1:0;if(e.k==='hound'&&Math.abs(dx)>4)e.flip=dx<0}
