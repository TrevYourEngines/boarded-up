/* ===== 5n3. The last stand, on trial. =====
   Four people are barricaded in and you hold the room with them. Three lanes, a barricade in each doorway, three waves, then the breaker.
   It runs on a mode of its own that keeps no score: nothing here may touch a saved run, a best floor, the run log or an achievement.
   S.stand holds it all. A bar is one side: b is what is left of its barricade, in seconds of one zombie tearing at it. */
const STAND={wood:18,metal:36,tear:2,waves:[[14],[12,11],[11,10,10]],lag:8,gap:1.1,first:15,rest:10,warn:5,fire:.2,drag:8,late:3,big:{hp:2.5,sp:1.8,at:20,wood:4,metal:8},mine:{r:2,hp:1.5,n:3},ups:2,price:200};
const SIDES=[
 {k:'top',say:'TOP SIDE',n:'the top',at:[15.5,13.5],in:[0,1],tiles:[[14,13],[15,13],[16,13]],posts:[[14,14],[16,14]],mine:[15.5,11.5]},
 {k:'left',say:'LEFT SIDE',n:'the left',at:[7.5,21.5],in:[1,0],tiles:[[7,20],[7,21],[7,22]],posts:[[8,20],[8,22]],mine:[5.4,21.5]},
 {k:'right',say:'RIGHT SIDE',n:'the right',at:[23.5,20.5],in:[-1,0],tiles:[[23,19],[23,20],[23,21]],posts:[[22,19],[22,21]],mine:[25.5,20.5]}];
/* none of them is on the list of forty: they followed the broadcast too */
const FOLK=['Marta','Owen','Priya','Theo'];
/* what you would carry by floor 22. The same every time, so two tries can be compared */
const BUILDS_={
 light:{n:'Light',d:'Assault Rifle, 250 health',guns:[['ar',{sight:1,ext:1}],['pump',{}]],perks:['F','H'],c:{sharp:3,hearty:2,pad:2,quick:1,drain:1}},
 typical:{n:'Typical',d:'Machine Gun, 150 health',guns:[['lmg',{sight:1,ext:1,crit:1}],['pump',{ext:1}]],perks:['F'],c:{sharp:3,hearty:2,pad:2,quick:1,drain:1,adren:1}},
 strong:{n:'Strong',d:'Machine Gun upgraded twice, 250 health',guns:[['lmg',{sight:1,grip:1,ext:1,crit:2},'quick2'],['auto',{ext:1}]],perks:['F','H'],c:{sharp:4,mark:1,hearty:2,pad:2,quick:1,drain:1}}};
MODES.test={...MODES.night,name:'Test floor',save:'bu_none',test:true,floor:'s1',start:{...MODES.night.start,points:500,calm:0},roundEnd(){}};
function startStand(build='typical',warn=false){
 const K=BUILDS_[build],p=S.p;S.round=22;S.phase='rest';S.line=S.place='';S.sayT=S.roundN=0;S.lost=S.hook=null;S.key=false;for(const w of WINS)w.boards=0;for(const o of FXP.fl)o.on=false;
 S.guns=K.guns.map(([id,m,two])=>{const w={id,up:true,mag:0,m:{...m}};if(two)w.two=two;w.mag=maxMag(w);return w});S.c={...K.c};for(const k of K.perks)S.perks[k]=true;p.maxHp=full();p.hp=p.maxHp;
 S.stand={build,warn,wave:0,t:STAND.first,plan:null,ups:0,mine:null,at:'',gen:0,kills:0,theirs:0,fell:0,log:[],over:false,
  bars:SIDES.map(q=>({...q,x:q.at[0]*TS,y:q.at[1]*TS,nx:q.in[0],ny:q.in[1],max:STAND.wood,b:STAND.wood,up:true,metal:false,trap:0,alarm:0,n:0,hand:null,hurt:0,tried:0})),folk:[]};
 const T=S.stand;for(const B of T.bars){const w=WINS.reduce((a,b)=>hyp(a.x-B.mine[0],a.y-B.mine[1])<hyp(b.x-B.mine[0],b.y-B.mine[1])?a:b);B.w=w;B.gate=[w.cx+w.nx*TS,w.cy+w.ny*TS]}
 T.folk=FOLK.map((n,i)=>{const B=T.bars[1+(i>>1)],[x,y]=B.posts[i&1];return{who:true,n,v:i+1,bar:B,slot:i&1,x:x*TS+12,y:y*TS+12,r:7,face:B.ny?1:2,flip:B.nx>0,anim:0,moving:false,cd:rnd(),ang:Math.atan2(-B.ny,-B.nx),muz:0,by:null,gone:false,held:0}});
 T.mine=T.bars[0];planWave();remap();S.warp=.55;tell(FOLK[0],'The elevator just died behind you. Hold a side with us until it is back.',7);
}
const tell=(who,t,s=5)=>{S.who=who;S.line=t;S.sayT=s;S.pa=S.own=S.crackle=false;sfx('radio')};
const safeOnes=()=>S.stand.folk.filter(q=>!q.gone);
/* part of grid(): a barricade that stands stops feet, and lets shots through */
function shutBars(){if(S.stand)for(const B of S.stand.bars)if(B.up)for(const[x,y]of B.tiles)WALK[y*COLS+x]=1}
/* the ways each side needs: to the barricade, and back out to where they came in */
function remap(){grid();flow(true);const T=S.stand;T.gen++;for(const B of T.bars){B.to=wayTo(tile(B.x-B.nx*TS,B.y-B.ny*TS));B.out=wayTo(tile(...B.gate));B.len=Math.max(4,B.out[tile(B.x+B.nx*TS,B.y+B.ny*TS)])}}
/* how far past a barricade something is, and how far from its middle. Below zero is the zombies' side */
const past=(B,e)=>(e.x-B.x)*B.nx+(e.y-B.y)*B.ny,aside=(B,e)=>(e.x-B.x)*B.ny+(e.y-B.y)*B.nx;
/* ----- the waves ----- */
const mixed=a=>a.map(q=>[rnd(),q]).sort((x,y)=>x[0]-y[0]).map(q=>q[1]);
function planWave(){
 const T=S.stand,W=STAND.waves[T.wave],l=mixed(T.bars),P=T.plan={t:0,q:[],calls:[]};
 W.forEach((n,i)=>{P.calls.push([i*STAND.lag-STAND.warn,l[i]]);for(let j=0;j<n;j++)P.q.push({t:i*STAND.lag+j*STAND.gap+rnd(),B:l[i]})});
 if(T.wave===STAND.waves.length-1){const B=T.bars[ri(3)];T.big=B.k;P.q.push({t:STAND.big.at,B,big:true});if(T.warn)P.calls.push([STAND.big.at-STAND.warn,B,true])}
 P.q.sort((a,b)=>a.t-b.t);
}
function arrive(q){
 const B=q.B,[x,y]=B.gate;B.tried++;callZ(x-B.w.ny*(rnd()*30-15),y+(B.w.nx?rnd()*30-15:0));const z=S.z[S.z.length-1];z.t=.12;z.bar=B;z.lat=rnd()*46-23;if(z.spit)z.spit=false;
 if(q.big){Object.assign(z,{big:true,k:'mech',r:10,sp:STAND.big.sp*TS,lat:0,sm:0});z.hp=z.max=S.M.hp(S.round)*STAND.big.hp}else if(rnd()<.3)sfx('groan',700);
}
function call(B,big){B.alarm=STAND.warn;sfx('bell');float(clamp(B.x,S.eye.x+60,S.eye.x+EW-60),clamp(B.y-20,S.eye.y+50,S.eye.y+EH-40),big?'THE BIG ONE: '+B.say:B.say+'!','#ff8a7a',1)}
/* everything but the zombies' own steps. Runs once a step, in place of the usual rounds */
function stepStand(dt){
 const T=S.stand,p=S.p,P=T.plan;if(S.phase==='exit')return stepFolk(dt);
 for(const B of T.bars){B.n=0;B.alarm=Math.max(0,B.alarm-dt);B.hurt=Math.max(0,B.hurt-dt);if(B.hand&&(B.hand.dead||!B.hand.prey||B.hand.prey.gone))B.hand=null}
 if(S.phase==='rest'){
  T.t-=dt;P.t=-T.t;const near=T.bars.reduce((a,b)=>hyp(a.x-p.x,a.y-p.y)<hyp(b.x-p.x,b.y-p.y)?a:b);
  T.near=near===T.next&&hyp(near.x-p.x,near.y-p.y)<4.5*TS?(T.near||0)+dt:0;T.next=near;if(T.near>.35&&T.mine!==near){T.mine=near;spread()}
  if(T.t<=0){S.phase='fight';T.wave++;T.began=S.t;for(const B of T.bars)B.tried=0;S.fixPay=0;sfx('round');float(p.x,p.y-44,'WAVE '+T.wave+' OF '+STAND.waves.length,'#e8584a',1)}
 }else P.t+=dt;
 while(P.calls.length&&P.t>=P.calls[0][0]){const c=P.calls.shift();call(c[1],c[2])}
 if(S.phase==='fight'){while(P.q.length&&P.t>=P.q[0].t&&S.z.length<S.M.alive())arrive(P.q.shift())}
 S.left=P.q.length;stepBars(dt);stepFolk(dt);
 if(S.phase==='fight'&&!P.q.length&&!S.z.some(z=>!z.dead)){
  T.log.push([Math.round(S.t-T.began),safeOnes().length]);
  if(T.wave<STAND.waves.length){S.phase='rest';T.t=STAND.rest;T.near=0;planWave();sfx('up');float(p.x,p.y-44,'WAVE '+T.wave+' HELD','#7dffa0',1)}
  else{S.phase='exit';S.left=0;const l=safeOnes();openExit();tell(l.length?l[0].n:'Radio',l.length>3?'That is all of them. The elevator is back. We will be fine here.':l.length?'The elevator is back. Go. We will hold what is left.':'The elevator is back. There is nobody left to say goodbye to.',7)}}
}
/* you hold the side you stand at, so its people go to the other two. The emptier side fills first */
function spread(){
 const T=S.stand,o=T.bars.filter(B=>B!==T.mine),l=safeOnes();let said=false;
 for(const q of l.filter(q=>q.bar===T.mine)){post(q,o);if(!said){said=true;float(q.x,q.y-34,'YOU TAKE THIS ONE','#8fd0ff',1)}}
 for(let n=0;n<2;n++){const[a,b]=o.map(B=>l.filter(q=>q.bar===B));if(Math.abs(a.length-b.length)>1)post((a.length>b.length?a:b).pop(),[a.length>b.length?o[1]:o[0]])}
}
function post(q,o){const n=B=>safeOnes().filter(e=>e!==q&&e.bar===B).length,B=o.reduce((a,b)=>n(b)<n(a)?b:a);q.bar=B;q.slot=safeOnes().some(e=>e!==q&&e.bar===B&&e.slot===0)?1:0;q.F=null}
/* ----- the barricades ----- */
function stepBars(dt){
 const T=S.stand,p=S.p,calm=S.phase==='rest',far=1.7*TS*(has('reach')?2:1);
 for(const B of T.bars){
  if(B.trap){const[x,y]=[B.mine[0]*TS,B.mine[1]*TS],l=S.z.filter(z=>!z.dead&&z.st==='hunt'&&hyp(z.x-x,z.y-y)<STAND.mine.r*TS);
   if(l.length>=STAND.mine.n||l.some(z=>z.big&&hyp(z.x-x,z.y-y)<30)){B.trap=0;S.boom.push({x,y,t:.5,l:.5,r:STAND.mine.r*TS,c:'#ffb14a'});S.shake=Math.max(S.shake,10);sfx('boom');stain(x,y,14,'#17130f');burst(x,y,6,26,['#ffd86b','#ff8a2a','#5a4a40'],120,2);for(const z of l)hurtZ(z,S.M.hp(S.round)*STAND.mine.hp,{ally:true,a:Math.atan2(z.y-y,z.x-x),kb:160})}}
  if(B.b>=B.max)continue;const s=past(B,p),mine=s>0&&s<far&&Math.abs(aside(B,p))<2*TS;let v=0;
  if(mine&&(calm||!S.target&&S.t-S.shotT>=.45))v=(calm?4:2)*(S.perks.Q?2:1)*(has('quick')?2:1);else if(calm&&safeOnes().some(q=>q.bar===B&&!q.by))v=.8;
  if(!v)continue;const was=Math.ceil(6*B.b/B.max);B.b=Math.min(B.max,B.b+v*dt*(B.metal?1.5:1));
  if(Math.ceil(6*B.b/B.max)>was&&mine){sfx('board',120);if(has('nurse'))heal(2)}
  /* it closes once a board is up and nobody is in the way */
  if(!B.up&&B.b>=B.max/6&&![p,...S.z,...safeOnes()].some(e=>Math.abs(past(B,e))<13+e.r&&Math.abs(aside(B,e))<2*TS)&&!T.folk.some(q=>!q.gone&&past(B,q)<0&&Math.abs(past(B,q))<14*TS&&q.bar===B)){B.up=true;remap()}
 }
}
function fall(B){
 B.b=0;B.up=false;S.stand.fell++;remap();S.shake=Math.max(S.shake,9);sfx('rip');sfx('boom',200);for(const[x,y]of B.tiles)burst(x*TS+12,y*TS+12,10,10,B.metal?['#9aa3a6','#5a636e']:['#8f6a42','#5a4632'],90);
 float(clamp(B.x,S.eye.x+60,S.eye.x+EW-60),clamp(B.y-20,S.eye.y+50,S.eye.y+EH-40),B.say+' IS OPEN','#ff5a4a',1);
}
/* ----- zombies. True when this has moved the zombie, false when it hunts you like any other ----- */
function steer(z,F,tx,ty,dt,v=z.sp){
 let vx=0,vy=0;if(z.stun>0)z.stun-=dt;else{
  let x=tx,y=ty;if(F&&!clearWalk(z.x,z.y,tx,ty)){const i=tile(z.x,z.y);let b=F[i]<0?999:F[i],n=i;for(const d of[1,-1,COLS,-COLS])if(F[i+d]>=0&&F[i+d]<b){b=F[i+d];n=i+d}x=n%COLS*TS+12;y=(n/COLS|0)*TS+12}
  const m=hyp(x-z.x,y-z.y);if(m>1){v=Math.min(v*pace(z,dt),m/dt);vx=(x-z.x)/m*v;vy=(y-z.y)/m*v;face(z,vx,vy);z.anim+=dt*(3+v/12)}}
 for(const o of S.z){if(o===z||o.dead||o.st!=='hunt'||z.hold)continue;const ax=z.x-o.x,ay=z.y-o.y,q=ax*ax+ay*ay,w=o.big||z.big?20:14;if(q<w*w){const m=Math.sqrt(q)||.1,f=(w-m)*5;vx+=(ax/m||rnd()-.5)*f;vy+=(ay/m||rnd()-.5)*f}}
 z.x+=(vx+z.kx)*dt;z.y+=(vy+z.ky)*dt;z.kx*=.86;z.ky*=.86;resolve(z);
}
function standZ(z,dt){
 const B=z.bar;if(!B||z.st!=='hunt')return false;z.unseen=z.stuck=0;if(z.big){z.kx*=.4;z.ky*=.4;z.stun=Math.min(z.stun||0,.3)}
 if(z.hold)return drag(z,B,dt);
 const s=past(B,z);unstick(z,B,s,dt);if(B.up&&s<0)return pull(z,B,s,dt);
 /* the breaker wants you, and nobody else */
 if(z.big)return false;
 if(!B.hand){const l=safeOnes().filter(q=>q.bar===B&&!q.by);if(l.length){B.hand=z;z.prey=l.reduce((a,b)=>hyp(a.x-z.x,a.y-z.y)<hyp(b.x-z.x,b.y-z.y)?a:b)}}
 /* the others crowd whoever is left there, and turn on you after a moment or when that side is empty */
 if(B.hand!==z){const l=safeOnes().filter(q=>q.bar===B&&!q.by);z.late=(z.late||0)+dt;if(!l.length||z.late>STAND.late||hyp(S.p.x-z.x,S.p.y-z.y)<40)return false;closeIn(z,l[0],dt,true);return true}
 const q=z.prey;if(hyp(q.x-z.x,q.y-z.y)<19){z.hold=q;q.by=z;q.held=0;sfx('hurt');float(q.x,q.y-34,'HELP!','#8fd0ff',1);return true}
 closeIn(z,q,dt);return true;
}
/* toward someone, and up to them but no closer when it isn't their turn */
function closeIn(z,q,dt,wait){
 if(q.fg2!==S.stand.gen||q.pt!==tile(q.x,q.y)){q.fg2=S.stand.gen;q.pt=tile(q.x,q.y);q.near=wayTo(q.pt)}
 if(wait&&hyp(q.x-z.x,q.y-z.y)<30)steer(z,null,z.x,z.y,dt);else steer(z,q.near,q.x,q.y,dt);
}
/* a zombie that hasn't got anywhere in 12 seconds, isn't at a barricade and isn't near you starts again, or a wave might never end */
function unstick(z,B,s,dt){
 if((z.look=(z.look||0)+dt)<12)return;const was=z.spot2;z.look=0;z.spot2=[z.x,z.y];
 if(was&&hyp(z.x-was[0],z.y-was[1])<20&&!(B.up&&s<0&&s>-90)&&hyp(z.x-S.p.x,z.y-S.p.y)>90&&!z.prey){z.x=B.gate[0];z.y=B.gate[1];z.spot2=null}
}
/* at a barricade that stands: two tear, the rest wait their turn. They claw at you if you are right behind it */
function pull(z,B,s,dt){
 const p=S.p,f=-(12+z.r+1);
 if(s<f-5||Math.abs(aside(B,z))>34){steer(z,B.to,B.x+B.nx*f+B.ny*z.lat,B.y+B.ny*f+B.nx*z.lat,dt);return true}
 if(z.stun>0||Math.abs(z.kx)+Math.abs(z.ky)>30){steer(z,null,z.x,z.y,dt);return true}
 face(z,B.nx,B.ny);const near=hyp(p.x-z.x,p.y-z.y)<48;
 if(z.big){z.anim+=dt*4;z.sm+=dt;B.hurt=.3;B.b-=dt*B.max/(B.metal?STAND.big.metal:STAND.big.wood);if((z.hitT=(z.hitT||0)-dt)<=0){z.hitT=.9;z.blow=.3;S.shake=Math.max(S.shake,7);sfx('boom',200);for(const[x,y]of B.tiles)burst(x*TS+12,y*TS+12,10,4,B.metal?['#c8ccd0','#7a848c']:['#8f6a42','#5a4632'],70)}z.blow=(z.blow||0)-dt;if(B.b<=0)fall(B);return true}
 if(z.atk>0){z.atk-=dt;if(z.atk<=0){z.cd=1;if(near)hurtP(20,Math.atan2(z.y-p.y,z.x-p.x),'window');else if(has('miss'))z.stun=1.6}return true}
 if(near&&B.b<B.max*5/6&&z.cd<=0){z.atk=.4;return true}
 if(B.n<STAND.tear){B.n++;z.anim+=dt*5;B.hurt=.3;const was=Math.ceil(6*B.b/B.max);B.b-=dt;if(Math.ceil(6*B.b/B.max)<was){sfx('rip',90);burst(B.x-B.nx*8+B.ny*z.lat,B.y-B.ny*8+B.nx*z.lat,10,6,B.metal?['#9aa3a6','#5a636e']:['#8f6a42','#5a4632'],50)}if(B.b<=0)fall(B)}
 return true;
}
/* one of them is pulled back to where the zombies came in. Kill the zombie and they run home */
function drag(z,B,dt){
 const q=z.hold,[x,y]=B.gate;if(q.gone){z.hold=null;return false}q.held+=dt;const v=B.len*TS/STAND.drag;steer(z,B.out,x,y,dt,v/(z.limp>0?.6:1));
 const a=Math.atan2(z.y-q.y,z.x-q.x);if(hyp(z.x-q.x,z.y-q.y)>15){q.x=z.x-Math.cos(a)*15;q.y=z.y-Math.sin(a)*15;resolve(q)}face(q,-Math.cos(a),-Math.sin(a));z.flip=q.x<z.x;z.face=Math.abs(q.x-z.x)>Math.abs(q.y-z.y)?2:q.y>z.y?0:1;q.anim+=dt*8;
 if(hyp(z.x-x,z.y-y)<14){q.gone=true;q.by=null;q.lostAt=B.k;q.wave=S.stand.wave;B.hand=null;z.dead=true;stain(q.x,q.y,9);sfx('no');S.shake=Math.max(S.shake,5);float(S.p.x,S.p.y-44,'THEY TOOK '+q.n.toUpperCase(),'#ff5a4a',1)}
 return true;
}
/* ----- the four ----- */
function stepFolk(dt){
 const T=S.stand;for(const q of T.folk){if(q.gone)continue;q.muz-=dt;
  if(q.by){if(q.by.dead){q.by=null;q.F=null;float(q.x,q.y-34,'THANKS!','#7dffa0')}else{q.moving=true;continue}}
  const B=q.bar,[X,Y]=B.posts[q.slot],x=X*TS+12,y=Y*TS+12;if(!q.F||q.fg!==T.gen){q.F=wayTo(Y*COLS+X);q.fg=T.gen}
  q.moving=hyp(x-q.x,y-q.y)>2&&follow(q,q.F,3.5*TS*dt);if(q.moving){resolve(q);if(hyp(x-q.x,y-q.y)>TS*1.5)continue}
  if((q.cd-=dt)>0)continue;let b=null,bs=1e9;
  for(const z of S.z){if(z.dead||!targetable(z))continue;const d=hyp(z.x-q.x,z.y-q.y),v=d*(z.hold?.2:z.bar===B?1:1.6);if(d>8.5*TS||v>=bs||!sees(q.x,q.y,z.x,z.y))continue;bs=v;b=z}
  if(!b){q.cd=.15;if(!q.moving){q.ang=Math.atan2(-B.ny,-B.nx);face(q,-B.nx,-B.ny)}continue}
  q.cd=.85+rnd()*.3;q.ang=Math.atan2(b.y-q.y,b.x-q.x);q.muz=.06;face(q,b.x-q.x,b.y-q.y);sfx('s0',140);
  const t=grab(FXP.tr);if(t)Object.assign(t,{x:q.x+Math.cos(q.ang)*14,y:q.y-12+Math.sin(q.ang)*14,x2:b.x,y2:b.y-12,t:.07,c:'#bfe0ff',w:1});hurtZ(b,S.M.hp(S.round)*STAND.fire,{ally:true,a:q.ang,kb:12});
 }
}
/* ----- metal or a mine ----- */
const nearBar=()=>S.stand.bars.find(B=>hyp(B.x-S.p.x,B.y-S.p.y)<2.4*TS&&past(B,S.p)>0),gearCost=()=>S.stand.ups?STAND.price:0;
function gearInfo(){
 const T=S.stand,B=S.phase==='rest'&&T.ups<STAND.ups&&nearBar();if(!B||B.metal&&B.trap)return null;const c=gearCost(),ok=S.points>=c;
 return{t:'Strengthen',sub:c?ok?'The second one is $'+c:'Costs $'+c+', you have $'+S.points:'The first one is free',ok,go(){T.pick=B;mode='gear';joyEnd();for(const k in keys)keys[k]=false;sfx('step');screen('gear')}}}
function takeGear(k){
 const T=S.stand,B=T.pick,c=gearCost();if(mode!=='gear')return;
 if(k&&S.points>=c&&(k==='metal'?!B.metal:!B.trap)){S.points-=c;T.ups++;(T.gear=T.gear||[]).push(k+' '+B.k);if(k==='metal'){B.metal=true;B.b=B.max=STAND.metal;if(!B.up&&![S.p,...safeOnes()].some(e=>Math.abs(past(B,e))<13+e.r&&Math.abs(aside(B,e))<2*TS)){B.up=true;remap()}sfx('board')}else B.trap=1;sfx('buy');float(S.p.x,S.p.y-34,k==='metal'?'METAL BARRICADE':'TRIP MINE SET','#7dffa0',1)}
 mode='play';screen();acc=0;hud();
}
const GEAR={metal:['Metal barricade','Holds twice as long as wood. The big one needs 8 seconds to break it, not 4.','7e425a42425a427e','#b4c0c8'],trap:['Trip mine','Goes off by itself when 3 zombies or the big one reach it. It kills an ordinary zombie outright. Works once.','995a3ce7e73c5a99','#ffb14a']};
const gearScreen=()=>{const B=S.stand.pick,c=gearCost();return`<h1>${B.say[0]+B.say.slice(1).toLowerCase()}</h1><p class="have">${c?'The second and last one. $'+c+' of your $'+S.points+'.':'The first one is free. A second one costs $'+STAND.price+'.'}</p>${Object.keys(GEAR).map(k=>{const G=GEAR[k],had=k==='metal'?B.metal:B.trap;return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:${G[3]}"${had?' disabled':''}>${glyph(G[2])}<span><b>${G[0]}</b>${had?'This side has it.':G[1]}</span></button>`}).join('')}<div class="take" id="take"></div>`};
function gearBar(){for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);$('take').innerHTML=`<div class="duo"><button class="go f-steel" data-a="leave">Leave</button><button class="go f-wood" data-a="take"${sel?'':' disabled'}>${sel?(gearCost()?'Buy':'Take')+' it':'Pick one'}</button></div>`}
/* the line at the top */
const standText=()=>{const T=S.stand,n=safeOnes().length+' OF 4 SAFE';return S.phase==='rest'?(T.wave?'NEXT WAVE ':'GET READY ')+Math.ceil(Math.max(0,T.t)):S.phase==='fight'?'WAVE '+T.wave+', '+n:n};
/* what an arrow at the edge points to: someone being dragged, a side they are coming to, a barricade under attack */
function standArrows(){const T=S.stand,o=[];for(const B of T.bars)if(B.alarm>0)o.push([B.x,B.y,'#ff5a4a']);else if(B.hurt>0)o.push([B.x,B.y,'#ffb14a']);for(const q of T.folk)if(q.by)o.push([q.x,q.y,'#8fd0ff']);return o}
/* ----- drawing ----- */
function drawBar(e,ox,oy){
 const{B,i}=e,n=Math.ceil(6*Math.max(0,B.b)/B.max),x=B.tiles[i][0]*TS-ox,y=B.tiles[i][1]*TS-oy,R=(a,b,w,h,q)=>{g.fillStyle=q;g.fillRect(x+a|0,y+b|0,w,h)};if(x<-90||x>VW+90||y<-60||y>VH+60)return;const j=B.hurt>0?((S.t*30|0)&1):0;
 const plank=(a,b,w,h,k)=>{const q=B.metal?['#7f8a92','#8d98a0','#747f88'][k%3]:['#866340','#94704a','#7a5a3a'][k%3];R(a,b,w,h,'#14100c');R(a+1,b+1,w-2,h-2,q);R(a+1,b+1,w-2,1,shade(q,1.28))};
 if(B.ny){if(i)return;/* across the top doorway, all three steps at once */
  for(const a of[2,34,64]){R(a,-18+j,6,40,'#14100c');R(a+1,-17+j,4,38,B.metal?'#5a636e':'#5f4630')}
  for(let k=0;k<n;k++){const b=14-k*6;if(B.metal){plank(-1,b-1+j,74,7,k);for(let a=4;a<72;a+=11)R(a,b+1+j,1,2,'#d8e0e6')}else{plank(-1+k%2*2,b+j,72-k%3*2,6,k);R(4,b+2+j,1,1,'#e0dccb');R(66,b+2+j,1,1,'#e0dccb')}}
  if(!n)for(let k=0;k<5;k++)R(3+k*15,8+k%3*4,9,3,B.metal?'#6a747c':'#6f5238');return}
 /* on the sides you look along it, so it is a stack with a top and an end */
 if(!n){R(5,4+i*3,3,9,'#6f5238');R(14,10,8,3,'#5a4632');return}
 const h=4+n*3;R(3,-h+j,18,24+h,'#14100c');for(let k=0;k<n;k++){const c=B.metal?['#7f8a92','#8d98a0','#747f88'][(k+i)%3]:['#866340','#94704a','#7a5a3a'][(k+i)%3];R(4+k*3-(k>3?1:0),-h+1+j,3,23,c);R(4+k*3-(k>3?1:0),-h+1+j,1,23,shade(c,1.25))}
 R(4,24-h+j,16,h-1,B.metal?'#5a636e':'#5f4630');for(let k=0;k<h-3;k+=5)R(4,25-h+k+j,16,1,B.metal?'#8d98a0':'#86694a');if(B.metal)for(const a of[6,17])R(a,2-h+j,1,2,'#e8f0f4');
}
function drawBars(ox,oy){
 for(const B of S.stand.bars){
  if(B.trap){const x=B.mine[0]*TS-ox|0,y=B.mine[1]*TS-oy|0,R=(a,b,w,h,q)=>{g.fillStyle=q;g.fillRect(x+a,y+b,w,h)};if(B.nx){R(0,-34,1,68,'#8a9298')}else R(-34,0,68,1,'#8a9298');R(-8,-6,17,13,'#0d0b10');R(-7,-5,15,11,'#5f6f3f');R(-7,-5,15,2,'#8aa05a');R(-3,-2,7,5,'#2c3420');R(-1,-1,3,3,(S.t*3|0)&1?'#ff5a4a':'#6a2a24')}
  if(B.alarm>0){const a=.2+.18*Math.sin(S.t*14);g.globalAlpha=a;g.fillStyle='#ff4a3a';for(const[x,y]of B.tiles)g.fillRect(x*TS-ox|0,y*TS-oy|0,TS,TS);g.globalAlpha=1}}
}
const sortBars=()=>{for(const B of S.stand.bars)B.tiles.forEach((t,i)=>{if(B.ny?!i:true)SORT.push({bar:true,B,i,y:(t[1]+1)*TS-1})});for(const q of S.stand.folk)if(!q.gone)SORT.push(q)};
function drawPerson(q,ox,oy){
 const x=Math.round(q.x-ox),y=Math.round(q.y-oy);if(x<-40||x>VW+40||y<-20||y>VH+50)return;const c=chr('friend',q.v,q.face,q.moving?(q.anim|0)&3:0),a=((Math.round(q.ang/(TAU/16))%16)+16)%16,up=a>8,gun=()=>{if(q.by||q.moving)return;g.drawImage(gunAt('pistol',a),x-28,y-38);if(q.muz>0){g.fillStyle='#ffd86b';g.fillRect(x+Math.cos(q.ang)*13-2|0,y-12+Math.sin(q.ang)*13|0,5,4)}};
 g.fillStyle='#0007';g.fillRect(x-8,y-2,16,4);if(up)gun();if(q.face===2&&q.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c.c,-15,y-37);g.restore()}else g.drawImage(c.c,x-15,y-37);if(!up)gun();
 if(q.by){const k=clamp(1-past(q.bar,q)/1e9,0,1),d=clamp(1-q.held/(STAND.drag+1),0,1);g.fillStyle='#000';g.fillRect(x-11,y+4,22,4);g.fillStyle='#8fd0ff';g.fillRect(x-10,y+5,Math.round(20*d*k),2)}
}
/* how much of a barricade is left, over the dark, while it is not whole */
function barMeters(ox,oy){for(const B of S.stand.bars){if(B.b>=B.max)continue;const x=B.x-ox-15+(B.nx*20)|0,y=B.y-oy+(B.ny?20:-52)|0;g.fillStyle='#000';g.fillRect(x-1,y-1,32,5);g.fillStyle=B.b<=0?'#5a1d1a':B.b<B.max/3?'#ff5a4a':'#ffb14a';g.fillRect(x,y,B.b<=0?30:Math.max(1,30*B.b/B.max|0),3)}}
/* the breaker: a site worker who swallowed the site. Same brush as the bosses, a size between them and everyone else. Faces right */
const BIGW=64,BIGH=64,BIG=[];
function bigArt(f){
 if(BIG[f])return BIG[f];const q=brush(BIGW,BIGH),{limb,ball,poly,dot,line}=q,a=f===4,s=[0,1,0,-1,0][f],y=f&1,k='#8a9a6c',V='#c8762a',D='#33384a',M='#7f868c';
 limb([[24,42,5],[22+s*2,50,4.5],[22+s*3,55,3.5]],D);limb([[36,42,5.5],[38-s*2,50,4.5],[39-s*3,55,3.5]],D);dot(18+s*3,56,9,3,'#1a1614');dot(36-s*3,56,9,3,'#1a1614');
 /* far arm, a stump of girder grown into the wrist */
 if(a)limb([[40,24,5],[50,22,4.5],[56,26,4]],k);else limb([[42,26+y,5],[48,35+y,4.5],[49,43+y,4]],k);
 limb([[30,38+y,10],[30,28+y,13],[34,21+y,10]],V,{n:.4});for(const u of[21,37])poly([[u,17+y],[u+4,17+y],[u+3,46+y],[u-1,46+y]],'#d8d8b0',{ink:0,n:.15});poly([[17,33+y],[44,33+y],[44,37+y],[17,37+y]],'#d8d8b0',{ink:0,n:.15});poly([[27,41+y],[35,41+y],[33,48+y],[29,46+y]],'#7a1f1c',{ink:0});
 const h=y+(a?3:0);ball(42,16+h,6.5,6.5,k);dot(43,15+h,3,3,'#0f0c0f');dot(47,15+h,2,3,'#0f0c0f');dot(44,16+h,2,1,a?'#ff5a3a':'#ffcf3d');dot(47,16+h,1,1,a?'#ff5a3a':'#ffcf3d');dot(43,20+h,5,a?3:2,'#2a0c10');dot(44,20+h,1,1,'#e8e2cf');dot(46,20+h,1,1,'#e8e2cf');
 ball(41,11+h,8,5,'#d8b02e');poly([[33,12+h],[51,12+h],[52,14+h],[33,14+h]],'#a8841e');line(40,6+h,42,6+h,'#f4dc7a');
 /* near arm: rubble set hard around the fist */
 if(a){limb([[22,24,7],[32,18,6],[44,24,5]],k);ball(50,29,9,8,M,{n:.9});for(const[u,v]of[[46,25],[53,31],[49,34]])dot(u,v,3,2,'#565c62');line(56,26,61,22,'#8a4a2c',2)}
 else{limb([[21,25+y,7],[15,34+y,6],[17,42+y+s,5]],k);ball(17,47+y+s,8.5,7.5,M,{n:.9});for(const[u,v]of[[13,44],[19,49],[16,52]])dot(u,v+y+s,3,2,'#565c62');line(10,48+y+s,5,51+y+s,'#8a4a2c',2)}
 const c=form(q.done());return BIG[f]={c,w:whiten(c)};
}
function drawBig(z,ox,oy){
 const x=Math.round(z.x-ox),y=Math.round(z.y-oy);if(x<-50||x>VW+50||y<-20||y>VH+70)return;const A=bigArt(z.blow>0||z.atk>0?4:(z.anim|0)&3),c=z.hit>0?A.w:A.c;
 g.fillStyle='#0007';g.fillRect(x-17,y-3,34,7);g.fillRect(x-12,y-5,24,10);if(z.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-30,y-57);g.restore()}else g.drawImage(c,x-30,y-57);
 g.fillStyle='#000';g.fillRect(x-14,y-60,28,4);g.fillStyle='#d23a2c';g.fillRect(x-13,y-59,Math.max(1,26*z.hp/z.max|0),2);
}
