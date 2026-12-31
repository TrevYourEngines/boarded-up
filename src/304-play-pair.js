/* ===== 5n3. Two people on the floor before you. =====
   One boards up a window and guards a wounded friend in the corner. Neither follows you. Zombies go for whoever is nearest, you or them.
   S.pair holds it: w is their window, folk the guard and then the friend. Acid is only ever aimed at you, so spitters can't hurt them.
   share: how much of the floor comes through their window. hp: the guard's and the friend's on floor 8. It follows the floor number, as the crowds do. bite: what one claw takes. fire: part of a zombie's health one shot takes.
   held: how much of the roof's crowd each survivor there takes away. Their shots do three quarters up there, or four of them win the fight for you. turn: how near you have to be before a zombie leaves them for you. Every zombie on the floor goes for whoever is nearest, you or them. */
const PAIR={share:.33,hp:[120,80],bite:12,every:1.2,fire:[.16,.12],wait:[1,1.7],range:7,fix:1.5,turn:44,held:.05};
/* who you can meet, in turn, and how they look: see FRIENDS. None of them is on the radio's list of forty */
const DUOS=[['Marta','Owen',1,2,'Owen can\'t walk. I have this window. Can you take the rest?'],['Priya','Theo',3,4,'Theo is hurt, and I can\'t hold more than one window. Help us?'],['Nell','Reed',5,6,'Reed lost a lot of blood. I am not leaving. Watch the other side?'],
 ['Joan','Wes',7,8,'Wes fell, and it\'s his leg. If they reach this corner, we are done.'],['Tamsin','Sol',9,10,'Sol can still shoot. He just can\'t run. Stay close if you can.']];
/* a window for the guard and a corner for the friend, on any floor. The best corners see few other windows, have more than one way in, lie away
   from the stairs and aren't far from where you start. One corner a window, the three best, kept with the map */
function pairSpots(){
 if(MP.corners)return MP.corners;const E=DOORS.a.t[1],X=i=>i%COLS,Y=i=>i/COLS|0,mid=i=>[X(i)*TS+12,Y(i)*TS+12],l=[];
 const W=WINS.map(w=>({w,i:tile(w.cx+w.nx*TS,w.cy+w.ny*TS)})).filter(q=>!WALK[q.i]&&FLOW[q.i]>=0),near=(i,j,d)=>hyp(X(i)-X(j),Y(i)-Y(j))<d;
 const bad=i=>at(X(i),Y(i))!=='.'||hyp(X(i)-E.x,Y(i)-E.y)<5||byTube(X(i),Y(i))||(MP.lifts||[]).some(q=>Math.abs(q[0]+.5-X(i))<2.6&&Y(i)>q[1]&&Y(i)<q[1]+4)||(MP.drains||[]).some(([x,y])=>hyp(x-X(i),y-Y(i))<2);
 for(const q of W){const o=W.filter(w=>w!==q);if(bad(q.i)||!o.length)continue;const F=wayTo(q.i);let top=null;
  for(let i=0;i<F.length;i++){if(F[i]<2||F[i]>5||bad(i)||!((WALK[i-COLS]||WALK[i+COLS])&&(WALK[i-1]||WALK[i+1]))||WINS.some(w=>hyp(w.cx-mid(i)[0],w.cy-mid(i)[1])<1.8*TS)||!sees(...mid(i),...mid(q.i)))continue;
   const m=tile((X(i)+X(q.i)+1)/2*TS,(Y(i)+Y(q.i)+1)/2*TS),see=o.filter(w=>[i,q.i,m].some(k=>!WALK[k]&&near(k,w.i,8)&&sees(...mid(k),...mid(w.i)))).length;if(see>o.length*.34)continue;
   const G=wayTo(i),far=o.reduce((a,w)=>a+G[w.i],0)/o.length,ways=new Set();
   for(const w of o){let c=w.i;while(G[c]>4){const n=[1,-1,COLS,-COLS].map(d=>c+d).find(n=>G[n]>=0&&G[n]<G[c]);if(n===undefined)break;c=n}ways.add(Math.round(Math.atan2(Y(c)-Y(i),X(c)-X(i))/(PI/4)))}
   const v=-6*see/o.length+.6*Math.min(ways.size,3)-.12*Math.abs(far-14)-.2*Math.max(0,FLOW[q.i]-12)-.3*Math.max(0,4-FLOW[q.i]);if(!top||v>top.v)top={v,g:q.i,f:i,w:WINS.indexOf(q.w)}}
  if(top)l.push(top)}
 l.sort((a,b)=>b.v-a.v);return MP.corners=l.filter(q=>q.v>l[0].v-1.5).slice(0,3)}
const person=(i,n,v,at,w,far)=>{const x=X_(at),y=Y_(at),hp=PAIR.hp[i]*(S.round+1)/8;return{who:true,i,n,v,x,y,r:7,hp,max:hp,face:i?0:w.ny>0?1:w.ny<0?0:2,flip:!i&&w.nx>0||!!i&&far>0,anim:0,cd:rnd(),ang:Math.atan2(-w.ny,-w.nx),muz:0,hurt:0,fix:0,dead:false,F:wayTo(at)}},X_=i=>i%COLS*TS+12,Y_=i=>(i/COLS|0)*TS+12;
/* the activity itself, or null when this floor has no corner for them */
function planPair(){
 const l=pairSpots();if(!l.length)return null;const q=l[ri(l.length)],w=WINS[q.w],D=DUOS[S.duos%DUOS.length];w.boards=3;
 S.pair={w,duo:S.duos%DUOS.length,hello:D[4],sent:0,came:0,theirs:0,t:0,over:false,gift:false,folk:[person(0,D[0],D[2],q.g,w,0),person(1,D[1],D[3],q.f,w,X_(q.f)-X_(q.g))]};
 return{k:'pair',done:false,over:false,wait:false,left:0,jet:0,spots:S.pair.folk.map(e=>({x:e.x,y:e.y,t:0,on:true}))};
}
const tell=(who,t,s=5)=>{S.who=who;S.said=S.line=t;S.sayT=s;S.pa=S.own=S.crackle=false;sfx('radio')};
const livePair=()=>S.pair&&!S.pair.safe?S.pair.folk.filter(q=>!q.dead):[];
/* their window gets a steady share for as long as one of them lives, so a floor with more windows is no safer for them */
function pairTurn(){
 const P=S.pair;if(P&&P.home)return raiding()?waveWindow():null;if(!P||!livePair().length)return null;P.came++;if(P.sent>=PAIR.share*P.came||S.z.filter(z=>z.w===P.w&&z.st!=='hunt').length>3)return null;P.sent++;return P.w}
/* zombies. True when this has moved the zombie, false when it hunts you like any other */
function pairZ(z,dt){
 if(z.st!=='hunt'||z.k==='boss'||z.loot)return false;const l=livePair().filter(q=>!q.leave),d=hyp(S.p.x-z.x,S.p.y-z.y);if(!l.length)z.prey=null;if(!l.length||d<PAIR.turn)return false;
/* the shortest walk away. It sticks with that until someone else is 3 steps nearer */
 if((z.look=(z.look||0)-dt)<=0||z.prey&&z.prey.dead){z.look=.5+rnd()*.3;const i=tile(z.x,z.y),far=(F,own)=>F[i]<0?999:F[i]-(own?3:0);let b=null,bs=far(FLOW,!z.prey);for(const q of l){const v=far(q.F,z.prey===q);if(v<bs){bs=v;b=q}}z.prey=b}
 if(!z.prey)return false;
 const q=z.prey;z.unseen=z.stuck=0;z.atk=0;const m=hyp(q.x-z.x,q.y-z.y);if(m>19||z.stun>0){steer(z,q.F,q.x,q.y,dt);return true}
 face(z,q.x-z.x,q.y-z.y);steer(z,null,z.x,z.y,dt);z.bite=(z.bite===undefined?.5:z.bite)-dt;
 if(z.bite<=0){z.bite=PAIR.every;q.hp-=PAIR.bite;q.hurt=.25;sfx('hurt',90);burst(q.x,q.y,14,5,CFG.blood?'#a32a22':'#e8e2cf',50);spray(q.x,q.y,14,undefined,4,60);if(q.hp<=0)fallen(q)}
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
 const P=S.pair;if(P.home)return campFallen(q);q.dead=true;q.hp=0;stain(q.x,q.y,10);sfx('no');S.shake=Math.max(S.shake,4);float(q.x,q.y-34,q.n.toUpperCase()+' IS DEAD','#ff5a4a',1);if(P.stray)strayDied(q);
 const o=livePair()[0];if(o)tell(o.n,o.i?q.n+'! No! Get them off me!':q.n+' is gone. I should have stood closer.',5);
}
/* the floor is clear. Both alive: an attachment, handed over in person. One: cash. S.met keeps who lived, for the floors at the end of the night */
function endPair(){
 const P=S.pair,J=S.job;if(!P||P.safe||P.over)return;P.over=true;const l=livePair(),n=l.length,q=row();if(J){J.done=n>0;J.over=true}S.duos++;S.met+=P.duo+P.folk.map(q=>q.dead?0:1).join('');if(q)q[10]='pair'+n+'+'+Math.round(q[2]);
 if(!n)return;const c=prize()*n;
 if(n>1&&MODS.some(k=>S.guns.some(w=>takes(w,k)))){P.gift=true;tell(l[0].n,'That was all of them. We can rest here. Come over, I have something for you.',7)}
 else{S.points+=c;S.earned+=c;float(S.p.x,S.p.y-62,'THEY LIVE: +$'+c,'#7dffa0',1);tell(l[0].n,n>1?'That was all of them. We can rest here. Take our cash, we have no use for it.':'Go on without me. I will stay with '+P.folk.find(q=>q.dead).n+' a while.',7)}
 sfx('up');
}
function giftInfo(){const P=S.pair;if(!P||!P.gift||S.phase!=='exit'||!P.folk.some(q=>hyp(q.x-S.p.x,q.y-S.p.y)<1.8*TS))return null;return{t:'Take their gift',sub:'An attachment, free',ok:true,go(){openVault('gift')}}}
/* ----- what became of them, at the end of the night ----- */
const metAll=()=>(S.met.match(/[0-9][01][01]/g)||[]).flatMap(q=>[0,1].map(i=>({i,duo:+q[0],n:DUOS[q[0]%DUOS.length][i],v:DUOS[q[0]%DUOS.length][2+i],alive:q[i+1]==='1'})));
const list=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l[l.length-1];
/* as the floor under the roof falls quiet: a voice, or nobody */
function metRadio(){
 if(S.round%NIGHT!==24||!S.met)return;const l=metAll(),a=l.filter(q=>q.alive);
 if(a.length)tell(a[0].n,a.length>1?`We made it up here ahead of you. ${list(a.map(q=>q.n))}. We heard you coming. We will hold a side of the roof.`:'I made it up here ahead of you. Just me. I heard you coming. I will hold a side of the roof.',9);
 else{tell('',list(l.slice(-4).map(q=>q.n))+'? Is anyone up there? Nobody answers.',9);S.own=true}
}
/* the roof: whoever is alive keeps a window shut and shoots. Nothing goes for them there. Each of them means fewer zombies, four people at most */
function placeHolders(){
 if(!MP.roof||!S.met)return;const l=metAll().filter(q=>q.alive).slice(-4);if(!l.length)return;const g=[];for(const q of l){const a=g[g.length-1];if(a&&a[0].duo===q.duo)a.push(q);else g.push([q])}
 const W=WINS.filter(w=>!WALK[tile(w.cx+w.nx*TS,w.cy+w.ny*TS)]),ws=[],folk=[];
 for(const a of g.slice(-2)){const w=W.filter(w=>!ws.includes(w)).sort((p,q)=>{const d=e=>ws.length?hyp(e.cx-ws[0].cx,e.cy-ws[0].cy):hyp(e.cx-DOORS.a.t[1].cx,e.cy-DOORS.a.t[1].cy);return d(q)-d(p)})[0];if(!w)break;ws.push(w);
  const i=tile(w.cx+w.nx*TS,w.cy+w.ny*TS);for(const q of a){const t=a.length<2?i:q.i?[2,-2,1,-1].map(d=>i+d*(w.nx?COLS:1)).find(t=>!WALK[t]):i;folk.push(person(q.i,q.n,q.v,t===undefined?i:t,w,q.i?1:0))}}
 if(folk.length)S.pair={safe:true,ws,hello:folk.length>1?'We said we would hold a side. It is ours. You take the tall one.':'This side is mine. You take the tall one.',folk,theirs:0,t:0};
}
/* a window nobody comes through, because they stand at it */
const heldWindow=w=>!!S.pair&&(S.pair.safe?S.pair.ws.includes(w):!S.pair.home&&S.pair.w===w&&livePair().length>0),helpers=()=>S.pair&&S.pair.safe?S.pair.folk.length:0;
/* the labs keep the ones who died, in the tubes of floor 29 */
const lostOnes=()=>(S.round+1)%NIGHT===29?metAll().filter(q=>!q.alive).slice(-4):[];
/* the two of them, once a step: shoot what comes, and the guard boards up when nothing does */
function stepPair(dt){
 const P=S.pair;P.t+=dt;if(P.hello&&S.sayT<=0){if(!P.over&&P.folk[0]&&!P.folk[0].dead)tell(P.folk[0].n,P.hello,7);P.hello=''}else if(P.hello&&!P.cry&&P.t>.8){P.cry=true;if(!P.safe&&P.folk[0])float(P.folk[0].x,P.folk[0].y-34,'OVER HERE!','#8fd0ff',1)}
 for(const q of P.folk){if(q.dead||q.leave)continue;q.muz-=dt;q.hurt-=dt;q.cd-=dt;let b=null,bs=1e9;const home=P.home&&!P.safe,walks=home&&fightMove(q,dt);
  for(const z of S.z){if(z.dead||z.k==='boss'||!targetable(z))continue;const d=hyp(z.x-q.x,z.y-q.y),v=d*(z.prey?.5:1);if(d>PAIR.range*TS||v>=bs||!sees(q.x,q.y,z.x,z.y))continue;bs=v;b=z}
  if(!b){if(P.safe)continue;/* at home everyone minds a window of their own */const w=q.w||P.w;if(walks)continue;if(!q.i&&w.boards<6&&(!home||hyp(w.cx-q.x,w.cy-q.y)<40)&&S.phase!=='exit'&&(q.fix+=dt)>=PAIR.fix){q.fix=0;w.boards++;sfx('board',120);burst(w.cx,w.cy,8,3,'#c9a06a',30)}
   if(!q.i){q.busy=w.boards<6&&S.phase!=='exit';q.ang=Math.atan2(-w.ny,-w.nx);face(q,-w.nx,-w.ny)}continue}
  q.busy=false;q.ang=Math.atan2(b.y-q.y,b.x-q.x);face(q,b.x-q.x,b.y-q.y);if(q.cd>0)continue;q.cd=(home&&!q.i?FIGHT.wait:PAIR.wait[q.i])*(.85+rnd()*.3);q.muz=.06;sfx('s0',140);
  const t=grab(FXP.tr);if(t)Object.assign(t,{x:q.x+Math.cos(q.ang)*14,y:q.y-12+Math.sin(q.ang)*14,x2:b.x,y2:b.y-12,t:.07,c:'#bfe0ff',w:1});const k=S.kills;hurtZ(b,S.M.hp(S.round)*(home?q.i?PAIR.fire[1]:theirHit(q):PAIR.fire[q.i]*(P.safe?.75:1)),{ally:true,a:q.ang,kb:8});P.theirs+=S.kills-k;
 }
}
const pairText=()=>{if(S.pair.home||S.pair.stray)return'';const P=S.pair,l=livePair();return P.over?P.gift?'THEY HAVE A GIFT':'':l.length>1?P.folk.map(q=>q.n.toUpperCase()).join(' AND ')+' ALIVE':l.length?'ONLY '+l[0].n.toUpperCase()+' IS LEFT':'THEY ARE GONE'};
/* the edge arrow: as you arrive, while one of them is being hurt, and when they have something for you */
const pairArrows=()=>S.pair.stray?[]:S.pair.home?S.pair.safe?[]:S.pair.folk.filter(q=>!q.gone&&(q.dead||q.hurt>-1.5&&q.hp<q.max)).map(q=>[q.x,q.y,q.dead?'#ff5a4a':'#8fd0ff']):livePair().filter(q=>S.pair.over?S.pair.gift&&!q.i:q.hurt>-1.5&&q.hp<q.max||!q.i&&S.pair.t<8).map(q=>[...via(q.x,q.y),'#8fd0ff']);
function drawPerson(q,ox,oy){
 if(q.gone)return;const x=Math.round(q.x-ox),y=Math.round(q.y-oy);if(x<-40||x>VW+40||y<-20||y>VH+50)return;const a=((Math.round(q.ang/(TAU/16))%16)+16)%16,up=a>8,k_=q.v<0?'player':'friend',v_=Math.max(0,q.v),F=q.i&&q.face===1?2:q.face,armed=!(q.busy||q.calm||q.leave||q.dead),br=!q.moving&&!q.dead&&Math.sin(S.t*2.2+q.x)>.35?1:0,c=chr(k_,v_,F,q.moving?(q.anim*2|0)&7:0,q.dead?{pose:'lie'}:{still:!q.moving,breath:br,gun:armed}).c,R=(u,v,w,h,k)=>{g.fillStyle=k;g.fillRect(x+u,y+v,w,h)};
 if(q.dead){R(-13,-6,26,9,'#0007');g.save();g.translate(x,y);g.rotate(q.flip?PI/2:-PI/2);g.drawImage(c,-PX,-PY+15);g.restore();return}
 const j=q.busy?((S.t*7|0)&1):0,low=q.i?11:0,gun=()=>{if(!armed)return;holdGun(g,x,y+low,a,F,q.flip,wears(k_,v_),S.pair.home?S.camp.folk[q.id].guns.at(-1).id:'pistol',undefined,br,q.muz>0);if(q.muz>0){g.fillStyle='#ffd86b';g.fillRect(x+Math.cos(q.ang)*13-2|0,y-12+low+Math.sin(q.ang)*13|0,5,4)}},put=(h,dy)=>{if(q.face===2&&q.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,0,0,PW,h,-PX,y-PY+dy,PW,h);g.restore()}else g.drawImage(c,0,0,PW,h,x-PX,y-PY+dy,PW,h)};
 if(q.i){/* sitting against the wall, legs out, one of them bandaged */
  const s=q.flip?-1:1,L=(u,v,w,h,k)=>R(s>0?u:-u-w,v,w,h,k),pants=FRIENDS[q.v][4];R(-12,-2,26,6,'#0007');L(-6,3,15,3,'#4a1512');if(up)gun();put(36,low);L(-6,-3,17,6,'#14100c');L(-5,-2,14,4,pants);L(1,-2,5,4,'#e8e2cf');L(3,-1,2,2,'#a8302a');L(9,-4,4,7,'#14100c');L(10,-3,2,5,'#3a2a20');if(!up)gun()}
 else{R(-8,-2,16,4,'#0007');if(up)gun();put(c.height,j);if(!up)gun();if(q.busy){R(q.flip?-13:9,-24+j*8,4,8,'#6f5238');R(q.flip?-15:7,-26+j*8,8,4,'#c8d0d4')}}
 if(q.hp<q.max){R(-12,6,24,4,'#000');R(-11,7,Math.max(1,Math.round(22*q.hp/q.max)),2,q.hurt>0?'#fff':q.hp<q.max*.4?'#ff5a4a':'#7dffa0')}
}
