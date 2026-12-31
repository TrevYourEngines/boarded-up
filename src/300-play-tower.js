/* ===== 5n. Play in the tower: glass, elevators, the watchman and the end of the road ===== */
function startTower(){
 S.glass=MP.glass?MP.glass.map(([x,y,w,h])=>({x,y,w,h,hp:4,on:true})):null;S.lift=MP.lifts?{t:3.5,i:-1,at:0,o:0}:null;S.mic=null;if(MP.glass)grid(),flow(true);
}
function crackGlass(x,y,n,near){for(const q of S.glass)if(q.on&&x>q.x*TS-near&&x<(q.x+q.w)*TS+near&&y>q.y*TS-near&&y<(q.y+q.h)*TS+near){q.hp-=n;sfx('tick',60);if(q.hp>0)continue;q.on=false;grid();flow(true);sfx('glass');S.shake=Math.max(S.shake,4);for(let i=0;i<Math.max(q.w,q.h);i++)burst((q.x+(q.w>1?i:0))*TS+12,(q.y+(q.h>1?i:0))*TS+12,8,9,['#dff6ff','#8fc8dc','#5f98ac'],90)}}
/* a shot goes through and cracks every pane on its way */
function shotGlass(x,y,c,s,len){const hit=new Set();for(let d=6;d<len;d+=8)for(const q of S.glass){const X=x+c*d,Y=y+s*d;if(q.on&&!hit.has(q)&&X>q.x*TS&&X<(q.x+q.w)*TS&&Y>q.y*TS&&Y<(q.y+q.h)*TS){hit.add(q);crackGlass(X,Y,1,0)}}}
const liftXY=i=>[MP.lifts[i][0]*TS+24,MP.lifts[i][1]*TS+38];
function stepTower(dt){
 const L=S.lift;if(L){if(L.o>0&&L.i<0)L.o=Math.max(0,L.o-dt*1.2);
  if(S.phase==='fight'&&!S.hounds&&S.left>0||L.i>=0){L.t-=dt;
   const l=L.i<0?liftsOn():0;if(L.i<0&&L.t<=0&&!l.length)L.t=0;
   else if(L.i<0&&L.t<=0){L.i=l[ri(l.length)];L.at=L.i;L.t=1.9;sfx('bell');const[x,y]=liftXY(L.i);float(x,y-34,'DING','#ffd257',1)}
   else if(L.i>=0){L.o=clamp(1-(L.t-.25)*2.5,0,1);if(L.t<=0){const[x,y]=liftXY(L.i),n=Math.min(S.left,3+ri(2));for(let k=0;k<n;k++){callZ(x+(k%3-1)*13,y+(k/3|0)*12);const z=S.z[S.z.length-1];z.t=.15+k*.12;maybeSpit(z)}S.left-=n;L.i=-1;L.t=(S.M.deep?8:14)+rnd()*4;L.o=1;if(n)sfx('groan')}}}}
}
function drawTower(ox,oy){
 const R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x-ox|0,y-oy|0,w|0,h|0)},L=S.lift;
 if(L)MP.lifts.forEach(([x,y],i)=>{const X=x*TS,Y=y*TS,on=L.at===i,o=on?L.o:0,w=20*(1-o)|0;R(X-2,Y-12,52,37,'#0d0b10');R(X,Y-10,48,35,'#5f6872');R(X+3,Y,42,25,'#1a1410');if(o>0){R(X+4,Y+1,40,23,'#e8c878');R(X+4,Y+17,40,7,'#a8843c')}R(X+4,Y+1,w,23,'#a4aeb8');R(X+4+w-1,Y+1,1,23,'#5a636e');R(X+44-w,Y+1,w,23,'#98a2ac');R(X+44-w,Y+1,1,23,'#d8e0e6');R(X+20,Y-5,8,4,on&&L.i>=0?'#ffd257':'#3a2a20')});
 if(S.glass)for(const q of S.glass)for(let j=0;j<q.h;j++)for(let i=0;i<q.w;i++){const X=(q.x+i)*TS,Y=(q.y+j)*TS,s=(i*7+j*5+q.x)%5;
  if(!q.on){for(let k=0;k<5;k++)R(X+(k*9+s*4)%21,Y+(k*7+s*3)%20,2+k%2,1+k%2,k&1?'#cfeaf2':'#7fa8b4');continue}
  g.globalAlpha=.4;if(q.h>1){R(X+8,Y-14,8,TS,'#9fdcec')}else R(X,Y-10,TS,28,'#9fdcec');g.globalAlpha=1;
  if(q.h>1){R(X+8,Y-14,1,TS,'#e8fbff');R(X+15,Y-14,1,TS,'#5f98ac');if(j===q.h-1){R(X+7,Y+8,10,14,'#5f98ac');g.globalAlpha=.5;R(X+8,Y+9,8,12,'#dff6ff');g.globalAlpha=1}}
  else{R(X,Y-11,TS,2,'#e8fbff');R(X,Y+16,TS,3,'#4a6a78');R(X+5+s*2,Y-6,2,16,'#dff6ff');R(X+9+s*2,Y-6,1,16,'#dff6ff');if(!i)R(X,Y-11,2,30,'#7f97a4');if(i===q.w-1)R(X+22,Y-11,2,30,'#7f97a4')}
  for(let k=0;k<4-q.hp;k++){const a=X+6+(k*7+s*3)%14,b=Y-6+(k*9+s*2)%16;R(a,b,1,7,'#fff');R(a-3,b+3,7,1,'#fff');R(a+2,b-2,1,3,'#fff')}}
 const z=S.boss;if(z&&z.b===6&&z.mode==='tune'){const q=1-z.tt/z.T;g.strokeStyle='#ff5a4a';g.lineWidth=2;for(let i=0;i<4;i++){const r=((q*3+i/4)%1)*150;g.globalAlpha=1-r/150;g.beginPath();g.ellipse(z.x-ox,z.y-46-oy,r,r*.8,0,0,TAU);g.stroke()}
  const p=S.p,ok=!sees(z.x,z.y,p.x,p.y);g.globalAlpha=ok?.5:.35+q*.65;g.strokeStyle=ok?'#7dffa0':'#ff5a4a';g.setLineDash(ok?[4,5]:[]);g.beginPath();g.moveTo(z.x-ox,z.y-40-oy);g.lineTo(p.x-ox,p.y-12-oy);g.stroke();g.setLineDash([]);g.globalAlpha=1}
}
/* ----- the watchman: he guards the signal, and turns it up until it hurts. Only something solid stops it ----- */
BOSS.push({n:'The Watchman',hp:12,sp:1.3,gap:1});
function watchman(z,dt){
 const p=S.p,hot=z.hp<z.max/2,q=Math.pow(.88,z.lap),dx=p.x-z.x,dy=p.y-z.y;z.tt-=dt;if(z.wt===undefined){z.wt=4;z.ft=2.5}
 if(z.mode==='tune'){z.stun=0;face(z,dx,dy);sfx('radio',900);if(z.tt<=0){z.mode='';z.wt=(hot?5:7)*q;S.shake=12;sfx('boom');S.boom.push({x:z.x,y:z.y,t:.4,l:.4,r:190,c:'#ff5a4a'});if(sees(z.x,z.y,p.x,p.y))hurtP(44,Math.atan2(-dy,-dx),'signal');else float(p.x,p.y-34,'BLOCKED','#7dffa0',1);
   /* the signal draws more of them */
   if(hot)for(let i=0;i<2;i++)spawnZ()}return true}
 if(z.stun>0)return false;z.wt-=dt;z.ft-=dt;
 if(z.wt<=0){z.mode='tune';z.T=z.tt=hot?1.7:2.1;return true}
 if(z.ft<=0&&z.wt>1){z.ft=(hot?2.4:3.4)*q;const v=S.vel||[0,0];for(let i=0;i<(hot?3:2);i++)lob('coal',z.x,z.y-34,clamp(p.x+v[0]*.45*i,4*TS+8,MW-4*TS-8),clamp(p.y+v[1]*.45*i,4*TS+8,MH-4*TS-8),.9+i*.2)}
 return false;
}
/* ----- the end of the road. The roof has a tape with two sides, and under it all there is a microphone ----- */
const theEnd=()=>!!MP.mic&&!S.camp;
const TAPE=[['Come up','There\'s nobody here. But the light\'s on, and I\'ll leave it on. Come up.'],['Stay away','Don\'t come to the tower. There\'s no one here. Stay where you are, and stay quiet.'],['It can be done','I walked it. Hotel, pipes, woods, train, stairs, and back down. If I can, you can.'],['The names','There were forty of them. I found the list. I\'ll read it every night, so someone does.']];
let myTape=0;
/* saved with its time in front, so the newest one wins when two devices meet */
const tape=()=>{let q=myTape;try{q=Math.max(q,+localStorage.getItem('bu_msg')||0)}catch(e){}return q?TAPE[q%10]:null};
function putMic(){S.mic={x:MP.mic[0]*TS,y:MP.mic[1]*TS,t:0,done:false,side:0};float(S.p.x,S.p.y-34,MP.lab?'THE MICROPHONE IS STILL ON':'THERE IS NOBODY HERE','#ffd257',1)}
/* true when it has opened its screen */
function stepMic(dt){const m=S.mic;m.t+=dt;if(S.phase!=='exit'||m.done||hyp(m.x-S.p.x,m.y-S.p.y)>=34)return false;mode='end';dealtAt=performance.now();joyEnd();for(const k in keys)keys[k]=false;screen('end');return true}
function drawMic(ox,oy){const m=S.mic;if(!m||m.done||S.phase!=='exit')return;const q=Math.sin(S.t*5)*3;g.fillStyle='#7dffa0';for(const[x,y,w,h]of[[-5,-50,10,4],[-3,-46,6,3],[-1,-43,2,2]])g.fillRect(m.x+x-ox|0,m.y+y+q-oy|0,w,h)}
/* a button on that screen: the roof's tape is turned over first, the labs' microphone records at once */
function record(i){
 const m=S.mic;if(mode!=='end'||!m)return;
 if(!MP.lab&&!m.side){m.side=1;dealtAt=performance.now();sfx('radio');return screen('end')}
 if(MP.lab){myTape=Date.now()*10+i;try{localStorage.setItem('bu_msg',myTape)}catch(e){}S.line=TAPE[i][1];S.own=true;S.pa=false}else{S.line='The forty are still underneath. Take the service elevator.';S.own=S.pa=false}
 m.done=true;mode='play';screen();acc=0;sfx('radio');S.sayT=9;openExit();hud()}
const tales=(h,...l)=>`<h1>${h}</h1>`+l.map(t=>`<p class="tale">${t}</p>`).join(''),oneWay=(n,t)=>`<button class="card say" data-r="0"><span><b>${n}</b>${t}</span></button>`;
const endScreen=()=>MP.lab?tales('The last name','The list on the desk has forty names. Thirty-nine are crossed out. The last one is in the same handwriting as the label on the tape.','The way out climbs into the hotel kitchen, and what was in the tubes will come up with you. The microphone still works. What do you say?')+TAPE.map(([n,t],i)=>`<button class="card say" data-r="${i}"><span><b>${n}</b>${t}</span></button>`).join('')+'<p class="best">You will hear it as the next night begins, and so will your next run.</p>'
 :S.mic.side?tales('Side two','"If you\'re hearing this side, you got further than we hoped. The light was never a rescue. It was the last test."','"The forty are still underneath."')+oneWay('Take the service elevator','It only goes down.')
 :tales('The roof is empty','A tape recorder sits by the mast, still turning. It is the voice from the radio. The label says day 9.','It has been playing to nobody for a very long time. You press stop.')+oneWay('Turn the tape over','There is something on the other side.');
