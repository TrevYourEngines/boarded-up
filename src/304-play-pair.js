/* ===== 5n3. Two people on the floor before you, on trial. =====
   One boards up a window and guards a wounded friend in the corner. Neither follows you. Zombies from their window go for them, the rest for you.
   S.pair holds it: w is their window, folk the guard and then the friend. Acid is only ever aimed at you, so spitters can't hurt them.
   share: how much of the floor comes through their window. hp: the guard's and the friend's on floor 8. It follows the floor number, as the crowds do. bite: what one claw takes. fire: part of a zombie's health one shot takes. turn: how near you
   have to be before a zombie leaves them for you. pass: how near them a zombie that hunts you gets before it turns on them instead.
   any: the other rule on trial. Every zombie on the floor goes for whoever is nearest, you or them. */
const PAIR={share:.33,hp:[120,80],bite:12,every:1.2,fire:[.16,.12],wait:[1,1.7],range:7,fix:1.5,turn:44,pass:34,near:4.5};
/* the three floors to try it on: where the guard stands, the friend's corner, and what you carry there */
const PAIRS_=[
 {k:'d3s',r:4,g:[8,17],f:[3,17],who:['Marta','Owen'],v:[1,2],say:'Owen can\'t walk. I have this window. Can you take the rest?',
  light:['SMG',[['smg',{}]],{sharp:1,hearty:1}],typical:['Assault Rifle',[['ar',{}]],{sharp:1,hearty:1,quick:1}],strong:['Assault Rifle with a sight, Pump Shotgun',[['ar',{sight:1}],['pump',{}]],{sharp:2,hearty:1,quick:1}]},
 {k:'d6s',r:8,g:[4,17],f:[9,17],who:['Priya','Theo'],v:[3,4],say:'Theo is hurt, and I can\'t hold more than one window. Help us?',
  light:['Assault Rifle',[['ar',{}]],{sharp:2,hearty:1,pad:1}],typical:['Assault Rifle with two attachments',[['ar',{sight:1,ext:1}],['pump',{}]],{sharp:3,hearty:2,quick:1,pad:1}],strong:['Machine Gun with two attachments',[['lmg',{sight:1,ext:1}],['pump',{}]],{sharp:3,hearty:2,quick:1,pad:1,drain:1},['F']]},
 {k:'w3',r:13,g:[15,19],f:[16,16],who:['Nell','Arlo'],v:[5,6],say:'Arlo lost a lot of blood. I am not leaving. Watch the other side?',
  light:['Assault Rifle, upgraded',[['ar',{ext:1},1]],{sharp:3,hearty:2,pad:2,quick:1}],typical:['Machine Gun, upgraded',[['lmg',{sight:1,ext:1},1],['pump',{}]],{sharp:3,hearty:2,pad:2,quick:1,drain:1},['F']],strong:['Machine Gun, upgraded, with three attachments',[['lmg',{sight:1,ext:1,crit:1},1],['auto',{ext:1},1]],{sharp:4,mark:1,hearty:2,pad:2,quick:1,drain:1},['F','H']]}];
MODES.test={...MODES.night,name:'Test floor',save:'bu_none',test:true,roundEnd(S){S.phase='exit';endPair();openExit()}};
function startPair(n,build,any){
 const K=PAIRS_[n],B=K[build],p=S.p;S.round=K.r-1;S.at=K.k;layFloor();S.mach=S.smith=S.bench=S.vault=S.lost=S.hook=null;S.key=false;
 S.guns=B[1].map(([id,m,up])=>{const w=mkGun(id);w.m={...m};w.up=!!up;w.mag=maxMag(w);return w});S.c={...B[2]};for(const k of B[3]||[])S.perks[k]=true;p.maxHp=full();p.hp=p.maxHp;
 putPair(K);S.pair.n=n;S.pair.build=build;S.pair.any=any;S.pair.near=S.pair.fight=0;
}
function putPair(K){
 const at=([x,y])=>[x*TS+12,y*TS+12],[gx,gy]=at(K.g),[fx,fy]=at(K.f),w=WINS.reduce((a,b)=>hyp(a.cx-gx,a.cy-gy)<hyp(b.cx-gx,b.cy-gy)?a:b);w.boards=3;
 S.pair={w,sent:0,came:0,theirs:0,over:false,folk:[[gx,gy],[fx,fy]].map(([x,y],i)=>({who:true,i,n:K.who[i],v:K.v[i],x,y,r:7,hp:PAIR.hp[i]*K.r/8,max:PAIR.hp[i]*K.r/8,face:i?0:w.ny>0?1:w.ny<0?0:2,flip:!i&&w.nx>0||!!i&&fx>gx,anim:0,cd:rnd(),ang:Math.atan2(-w.ny,-w.nx),muz:0,hurt:0,fix:0,dead:false,F:wayTo(tile(x,y))}))};
 tell(K.who[0],K.say,7);
}
const tell=(who,t,s=5)=>{S.who=who;S.line=t;S.sayT=s;S.pa=S.own=S.crackle=false;sfx('radio')};
const livePair=()=>S.pair?S.pair.folk.filter(q=>!q.dead):[];
/* their window gets a steady share for as long as one of them lives, so a floor with more windows is no safer for them */
function pairTurn(){
 const P=S.pair;if(!P||!livePair().length)return null;P.came++;if(P.sent>=PAIR.share*P.came||S.z.filter(z=>z.w===P.w&&z.st!=='hunt').length>3)return null;P.sent++;return P.w}
/* zombies. True when this has moved the zombie, false when it hunts you like any other */
function pairZ(z,dt){
 if(z.st!=='hunt'||z.k==='boss'||z.loot)return false;const l=livePair(),d=hyp(S.p.x-z.x,S.p.y-z.y);if(!l.length)z.prey=null;if(!l.length||d<PAIR.turn)return false;
 if(S.pair.any){
  /* every zombie goes for whoever is the shortest walk away, and sticks with that until someone else is 3 steps nearer */
  if((z.look=(z.look||0)-dt)<=0||z.prey&&z.prey.dead){z.look=.5+rnd()*.3;const i=tile(z.x,z.y),far=(F,own)=>F[i]<0?999:F[i]-(own?3:0);let b=null,bs=far(FLOW,!z.prey);for(const q of l){const v=far(q.F,z.prey===q);if(v<bs){bs=v;b=q}}z.prey=b}
  if(!z.prey)return false
 }else if(!z.prey||z.prey.dead){z.prey=z.w===S.pair.w&&!z.call?l[0]:l.find(q=>hyp(q.x-z.x,q.y-z.y)<PAIR.pass&&d>90)||null;if(!z.prey)return false}
 const q=z.prey;z.unseen=z.stuck=0;z.atk=0;const m=hyp(q.x-z.x,q.y-z.y);if(m>19||z.stun>0){steer(z,q.F,q.x,q.y,dt);return true}
 face(z,q.x-z.x,q.y-z.y);steer(z,null,z.x,z.y,dt);z.bite=(z.bite===undefined?.5:z.bite)-dt;
 if(z.bite<=0){z.bite=PAIR.every;q.hp-=PAIR.bite;q.hurt=.25;sfx('hurt',90);burst(q.x,q.y,14,5,CFG.blood?'#a32a22':'#e8e2cf',50);if(q.hp<=0)fallen(q)}
 return true;
}
function steer(z,F,tx,ty,dt){
 let vx=0,vy=0;if(z.stun>0)z.stun-=dt;else{
  let x=tx,y=ty;if(F&&!clearWalk(z.x,z.y,tx,ty)){const i=tile(z.x,z.y);let b=F[i]<0?999:F[i],n=i;for(const d of[1,-1,COLS,-COLS])if(F[i+d]>=0&&F[i+d]<b){b=F[i+d];n=i+d}x=n%COLS*TS+12;y=(n/COLS|0)*TS+12}
  const m=hyp(x-z.x,y-z.y);if(m>1){const v=Math.min(z.sp*pace(z,dt),m/dt);vx=(x-z.x)/m*v;vy=(y-z.y)/m*v;face(z,vx,vy);z.anim+=dt*(3+v/12)}}
 for(const o of S.z){if(o===z||o.dead||o.st!=='hunt')continue;const ax=z.x-o.x,ay=z.y-o.y,q=ax*ax+ay*ay;if(q<196){const m=Math.sqrt(q)||.1,f=(14-m)*5;vx+=(ax/m||rnd()-.5)*f;vy+=(ay/m||rnd()-.5)*f}}
 z.x+=(vx+z.kx)*dt;z.y+=(vy+z.ky)*dt;z.kx*=.86;z.ky*=.86;resolve(z);
}
function fallen(q){
 const P=S.pair;q.dead=true;q.hp=0;q.at=Math.round(P.fight||0);stain(q.x,q.y,10);sfx('no');S.shake=Math.max(S.shake,4);float(q.x,q.y-34,q.n.toUpperCase()+' IS DEAD','#ff5a4a',1);
 const o=livePair()[0];if(o)tell(o.n,o.i?q.n+'! No! Get them off me!':q.n+' is gone. I should have stood closer.',5);
}
function endPair(){
 const P=S.pair;if(!P||P.over)return;P.over=true;const l=livePair();
 if(l.length>1)tell(l[0].n,'That was all of them. We can rest here. Take this, you need it more than we do.',7);else if(l.length)tell(l[0].n,'Go on without me. I will stay with '+P.folk.find(q=>q.dead).n+' a while.',7);
}
/* the two of them, once a step: shoot what comes, and the guard boards up when nothing does */
function stepPair(dt){
 const P=S.pair,p=S.p;if(S.phase==='fight'){P.fight+=dt;if(livePair().some(q=>hyp(q.x-p.x,q.y-p.y)<PAIR.near*TS))P.near+=dt}
 for(const q of P.folk){if(q.dead)continue;q.muz-=dt;q.hurt-=dt;q.cd-=dt;let b=null,bs=1e9;
  for(const z of S.z){if(z.dead||!targetable(z))continue;const d=hyp(z.x-q.x,z.y-q.y),v=d*(z.prey?.5:1);if(d>PAIR.range*TS||v>=bs||!sees(q.x,q.y,z.x,z.y))continue;bs=v;b=z}
  if(!b){if(!q.i&&P.w.boards<6&&S.phase!=='exit'&&(q.fix+=dt)>=PAIR.fix){q.fix=0;P.w.boards++;sfx('board',120);burst(P.w.cx,P.w.cy,8,3,'#c9a06a',30)}
   if(!q.i){q.busy=P.w.boards<6&&S.phase!=='exit';q.ang=Math.atan2(-P.w.ny,-P.w.nx);face(q,-P.w.nx,-P.w.ny)}continue}
  q.busy=false;q.ang=Math.atan2(b.y-q.y,b.x-q.x);face(q,b.x-q.x,b.y-q.y);if(q.cd>0)continue;q.cd=PAIR.wait[q.i]*(.85+rnd()*.3);q.muz=.06;sfx('s0',140);
  const t=grab(FXP.tr);if(t)Object.assign(t,{x:q.x+Math.cos(q.ang)*14,y:q.y-12+Math.sin(q.ang)*14,x2:b.x,y2:b.y-12,t:.07,c:'#bfe0ff',w:1});const k=S.kills;hurtZ(b,S.M.hp(S.round)*PAIR.fire[q.i],{ally:true,a:q.ang,kb:8});P.theirs+=S.kills-k;
 }
}
const pairText=()=>{const P=S.pair,l=livePair();return l.length>1?P.folk.map(q=>q.n.toUpperCase()).join(' AND ')+' ALIVE':l.length?'ONLY '+l[0].n.toUpperCase()+' IS LEFT':'THEY ARE GONE'};
/* the edge arrow while one of them is being hurt */
const pairArrows=()=>livePair().filter(q=>q.hurt>-1.5&&q.hp<q.max).map(q=>[...via(q.x,q.y),'#8fd0ff']);
function drawPerson(q,ox,oy){
 const x=Math.round(q.x-ox),y=Math.round(q.y-oy);if(x<-40||x>VW+40||y<-20||y>VH+50)return;const a=((Math.round(q.ang/(TAU/16))%16)+16)%16,up=a>8,c=chr('friend',q.v,q.i?q.face===1?2:q.face:q.face,0).c,R=(u,v,w,h,k)=>{g.fillStyle=k;g.fillRect(x+u,y+v,w,h)};
 if(q.dead){R(-13,-6,26,9,'#0007');g.save();g.translate(x,y);g.rotate(q.flip?PI/2:-PI/2);g.drawImage(c,-15,-22);g.restore();return}
 const j=q.busy?((S.t*7|0)&1):0,low=q.i?8:0,gun=()=>{if(q.busy)return;g.drawImage(gunAt('pistol',a),x-28,y-38+low);if(q.muz>0){g.fillStyle='#ffd86b';g.fillRect(x+Math.cos(q.ang)*13-2|0,y-12+low+Math.sin(q.ang)*13|0,5,4)}},put=(h,dy)=>{if(q.face===2&&q.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,0,0,30,h,-15,y-37+dy,30,h);g.restore()}else g.drawImage(c,0,0,30,h,x-15,y-37+dy,30,h)};
 if(q.i){/* sitting against the wall, legs out, one of them bandaged */
  const s=q.flip?-1:1,L=(u,v,w,h,k)=>R(s>0?u:-u-w,v,w,h,k),pants=FRIENDS[q.v][4];R(-12,-2,26,6,'#0007');L(-6,3,15,3,'#4a1512');if(up)gun();put(28,low);L(-6,-3,17,6,'#14100c');L(-5,-2,14,4,pants);L(1,-2,5,4,'#e8e2cf');L(3,-1,2,2,'#a8302a');L(9,-4,4,7,'#14100c');L(10,-3,2,5,'#3a2a20');if(!up)gun()}
 else{R(-8,-2,16,4,'#0007');if(up)gun();put(c.height,j);if(!up)gun();if(q.busy){R(q.flip?-13:9,-24+j*8,4,8,'#6f5238');R(q.flip?-15:7,-26+j*8,8,4,'#c8d0d4')}}
 if(q.hp<q.max){R(-12,6,24,4,'#000');R(-11,7,Math.max(1,Math.round(22*q.hp/q.max)),2,q.hurt>0?'#fff':q.hp<q.max*.4?'#ff5a4a':'#7dffa0')}
}
