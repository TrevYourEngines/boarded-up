/* ===== 5m. Play on the train: one carriage at a time, and the conductor ===== */
const GATES=['b','c','d'];
function startPush(){S.zone=0;S.go=false;S.goT=0;S.late=0;S.quota=null;S.carts=[];if(MP.push)S.rooms=MP.rooms.map((_,i)=>i===0),grid(),flow(true)}
/* a floor's zombies are shared out over its carriages */
function sharePush(){if(!MP.push)return;const n=MP.rooms.length,a=[];let l=S.left;for(let i=0;i<n;i++){const q=Math.round(l/(n-i));a.push(q);l-=q}S.quota=a;S.left=a[0]}
/* called when nothing is left alive. True while there is still train ahead */
function pushOn(){
 if(!MP.push||S.zone>=MP.rooms.length-1)return false;
 if(!S.go){S.go=true;S.goT=0;S.late=0;S.open[GATES[S.zone]]=true;grid();flow(true);S.shake=3;sfx('rip');float(S.p.x,S.p.y-34,'NEXT CARRIAGE','#7dffa0',1)}
 return true;
}
function stepPush(dt){
 if(MP.yard)stepCarts(dt);
 if(!S.go||S.phase!=='fight')return;const p=S.p,k=GATES[S.zone],d=DOORS[k];S.goT+=dt;
 /* wait around and more break in. These pay nothing */
 if(S.goT>7&&S.late<6&&S.goT>7+S.late*2.2){S.late++;if(spawnZ())S.z[S.z.length-1].poor=true}
 if(roomOf(p.x/TS|0,p.y/TS|0)===S.zone+1&&p.y<(d.t[0].y-2)*TS-8){
  S.open[k]=false;S.go=false;S.zone++;S.rooms=MP.rooms.map((_,i)=>i===S.zone);S.left=S.quota[S.zone];S.spawnT=.8;for(const z of S.z)if(z.y>(d.t[0].y-1)*TS)z.dead=true;keep(S.z,living);keep(S.warn,q=>q.y<=(d.t[0].y-1)*TS);grid();flow(true);sfx('board');S.shake=3;float(p.x,p.y-34,'LOCKED BEHIND YOU','#ffd257',1)}
}
const pushText=()=>S.go?'GO TO NEXT CARRIAGE':'CARRIAGE '+(S.zone+1)+' OF '+MP.rooms.length;
/* a sliding steel door with a lamp: red while it is locked, green when it lets you through */
function trainDoor(X,Y,w,open){
 const R=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(X+x|0,Y+y|0,a,b)},h=w/2;R(-3,-7,w+6,31,'#0d0b10');R(-2,-6,w+4,5,'#8a9298');R(-2,-6,w+4,1,'#c8d0d4');R(0,-1,w,24,open?'#4a4f57':'#0a090d');
 if(open)for(let i=0;i<4;i++)R(0,i*6,w,1,'#6a717c');const s=open?h-7:0;
 for(const e of[-1,1]){const x=e<0?-s:h+s,a=e<0?Math.max(x,0):x,c=e<0?h-s:h-s;R(e<0?0:w-c,-1,c,24,'#9aa4a8');R(e<0?0:w-c,-1,c,2,'#dfe6ea');R(e<0?0:w-c,17,c,3,'#a83038');if(!open){R(e<0?h-20:h+8,3,12,9,'#0d0b10');R(e<0?h-19:h+9,4,10,7,'#26414a');R(e<0?h-18:h+10,5,4,2,'#8fc8dc')}}
 if(!open)R(h-1,-1,2,24,'#0d0b10');R(h-5,-12,10,7,'#0d0b10');R(h-3,-10,6,3,open?'#5dff8a':'#ff4a3a');
}
function drawGates(ox,oy){for(const k of GATES){const d=DOORS[k];if(!d)continue;const X=d.t[0].x*TS-ox,Y=d.t[0].y*TS-oy;if(Y>VH+30||Y<-40)continue;trainDoor(X,Y,72,!!S.open[k]);if(S.open[k])for(let i=0;i<3;i++){const q=(S.t*2+i*.33)%1;g.globalAlpha=1-Math.abs(q-.5)*1.6;g.fillStyle='#7dffa0';g.fillRect(X+26,Y+20-q*26|0,20,3);g.fillRect(X+31,Y+17-q*26|0,10,3);g.globalAlpha=1}}}
/* ----- the conductor: blows his whistle, and loose wagons come down the line. Off the rails you are safe. On them, so is nothing else, him included ----- */
BOSS.push({n:'The Conductor',hp:16,sp:1.55,gap:1});
let CART=null;
const cartArt=()=>CART||(CART=sprite(50,92,R=>{R(3,4,46,88,'#0007');R(1,0,46,88,'#0d0b10');R(3,2,42,84,'#7a3a24');R(3,2,42,3,'#b0603c');for(let i=0;i<7;i++)R(3,10+i*11,42,1,'#54281a');R(7,8,34,62,'#241d1c');for(let i=0;i<26;i++)R(8+(i*13)%30,9+(i*17)%56,5+i%3,5,['#38343a','#4a454c','#2c282e'][i%3]);R(3,72,42,14,'#8a4a2c');R(3,72,42,2,'#c0704a');R(9,77,7,6,'#ffe9a0');R(33,77,7,6,'#ffe9a0');R(18,76,12,8,'#0d0b10');R(20,78,8,4,'#9aa4a8')},null));
const lane=x=>MP.yard.findIndex(c=>Math.abs(x-c*TS)<27);
function sendCarts(n){if(!MP.yard)return;
 const l=[0,1,2],p=lane(S.p.x),o=[];if(p>=0)o.push(l.splice(p,1)[0]);while(o.length<n)o.push(l.splice(ri(l.length),1)[0]);
 for(const i of o)S.carts.push({x:MP.yard[i]*TS,y:-60,t:1.35,hit:false});sfx('whistle')
}
function stepCarts(dt){
 const p=S.p;for(const c of S.carts){if(c.t>0){c.t-=dt;if(inYard(p)){if(c.t<=0)sfx('boom');else sfx('tick',160)}continue}
  c.y+=23*TS*dt;if(inYard(p)){S.shake=Math.max(S.shake,4);sfx('hoof',90)}
  if(!c.hit&&inYard(p)&&Math.abs(p.x-c.x)<30&&Math.abs(p.y-c.y)<50){c.hit=true;hurtP(48,Math.atan2(1,0),'wagon');const s=p.x<c.x?-1:1;for(let i=0;i<7;i++){p.x+=s*5;resolve(p)}}
  for(const z of S.z){if(z.dead||z.st!=='hunt'||!inYard(z)||Math.abs(z.x-c.x)>30||Math.abs(z.y-c.y)>50)continue;
   if(z.k==='boss'){if(c.boss)continue;c.boss=true;z.mode='';z.wt=3;z.stun=z.daze=2.4;S.shake=12;float(z.x,z.y-56,'HIT BY HIS OWN TRAIN','#ffd257',1);hurtZ(z,z.max*.09,{arc:9})}else hurtZ(z,z.max,{arc:9,pay:true})}}
 keep(S.carts,c=>c.y<(MP.track?MP.track[2]*TS+50:MH+80));
}
function conductor(z,dt){
 const p=S.p,hot=z.hp<z.max/2,q=Math.pow(.88,z.lap),dx=p.x-z.x,dy=p.y-z.y,d=hyp(dx,dy)||1;z.tt-=dt;if(z.wt===undefined){z.wt=2.4;z.ft=4;z.sl=0}
 if(z.mode==='blow'){z.stun=0;face(z,dx,dy);if(z.tt<=0){z.mode='';z.wt=(hot?4.2:5.6)*q;sendCarts(hot||z.lap?2:1)}return true}
 if(z.mode==='slam'){z.stun=0;if(z.tt<=0){z.mode='';S.shake=Math.max(S.shake,9);sfx('boom',150);S.boom.push({x:z.x,y:z.y,t:.35,l:.35,r:70,c:'#ffb14a'});burst(z.x,z.y,2,16,['#8a8577','#3a3c42'],110);if(d<64)hurtP(34,Math.atan2(-dy,-dx),'slam')}return true}
 if(z.stun>0)return false;z.wt-=dt;z.ft-=dt;z.sl-=dt;
 if(d<54&&z.sl<=0){z.sl=3;z.mode='slam';z.tt=.85;sfx('no');return true}
 if(z.wt<=0&&!S.carts.length){z.mode='blow';z.tt=.6;return true}
 /* his lantern: fire where you stand and where you are going */
 if(z.ft<=0){z.ft=(hot?3:4.2)*q;const v=S.vel||[0,0];for(let i=0;i<(hot?2:1);i++)lob('coal',z.x,z.y-34,clamp(p.x+v[0]*.6*i,5*TS+8,MW-5*TS-8),clamp(p.y+v[1]*.6*i,5*TS+8,MH-4*TS-8),.95+i*.15)}
 return false;
}
function drawCarts(ox,oy){
 const top=(MP.track?MP.track[1]:4)*TS,len=(MP.track?MP.track[2]-MP.track[1]:16)*TS;
 for(const c of S.carts)if(c.t>0){const q=1-c.t/(c.T||1.35);g.globalAlpha=(c.t*9|0)&1?.5:.26;g.fillStyle='#ff4a3a';g.fillRect(c.x-26-ox|0,top-oy,52,len);g.globalAlpha=.9;for(let i=0;i<8;i++){const y=(i*70+q*140)%len+top-oy|0,x=c.x-ox|0;g.fillRect(x-10,y,20,4);g.fillRect(x-6,y+4,12,4);g.fillRect(x-2,y+8,4,4)}g.globalAlpha=1}
 const z=S.boss;if(z&&z.b===5&&z.mode==='slam'){g.strokeStyle='#ff5a4a';g.lineWidth=2;g.globalAlpha=.75;g.beginPath();g.ellipse(z.x-ox,z.y-oy,68,60,0,0,TAU);g.stroke();g.globalAlpha=1}}
/* on Holdout's track it comes out of one shed door and goes in at the other */
const drawCartsAir=(ox,oy)=>{g.save();if(MP.track){g.beginPath();g.rect(0,MP.track[1]*TS-8-oy,VW,(MP.track[2]-MP.track[1])*TS+8);g.clip()}for(const c of S.carts)if(c.t<=0)g.drawImage(cartArt(),c.x-25-ox|0,c.y-46-oy|0);g.restore()};
/* a railway coat down to the ankles, a peaked cap, a watch on a chain and a green lamp */
BART.push((R,s)=>{
 R(15,42-s,8,8+s,'#0f1114');R(26,42+s,8,8-s,'#0f1114');R(13,48,11,4,'#0d0b10');R(25,48,11,4,'#0d0b10');
 R(9,17,31,29,'#23262c');R(9,17,31,2,'#454b56');R(9,43,31,3,'#a83038');R(23,19,3,26,'#14161a');for(let i=0;i<5;i++){R(19,21+i*5,2,2,'#ffd257');R(28,21+i*5,2,2,'#ffd257')}R(13,30,7,1,'#ffd257');R(11,31,6,6,'#d8b04a');R(12,32,4,4,'#fff6dc');R(12,17,7,3,'#c8a03c');R(30,17,7,3,'#c8a03c');
 R(3,19+s,8,20,'#23262c');R(38,19-s,8,20,'#23262c');R(3,36+s,8,3,'#c8a03c');R(38,36-s,8,3,'#c8a03c');R(3,39+s,7,6,'#a8a88e');R(39,39-s,7,6,'#a8a88e');R(39,44-s,8,8,'#0d0b10');R(40,45-s,6,6,'#5dff8a');R(41,46-s,3,3,'#e8fff0');
 R(16,6,17,13,'#a8a88e');R(16,14,17,5,'#8a8a70');R(14,0,21,6,'#23262c');R(14,4,21,2,'#a83038');R(12,6,25,2,'#0d0b10');R(22,1,6,3,'#ffd257');R(19,9,4,3,'#0d0b10');R(27,9,4,3,'#0d0b10');R(20,10,2,1,'#ff5a4a');R(28,10,2,1,'#ff5a4a');R(17,13,16,2,'#d8d4c4');R(15,14,4,3,'#d8d4c4');R(31,14,4,3,'#d8d4c4');R(23,16,6,2,'#c8ccd0')});
