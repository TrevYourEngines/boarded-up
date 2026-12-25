/* ===== 5k. The journey: five floors to a place, a boss at the end of each, and a voice on the radio =====
   floors: map keys in order, the fifth one holds the boss. wet: the water rises there and zombies also climb out of the drains.
   After the last place that exists, floors come shuffled, as before. */
const BIOMES=[
 {n:'The hotel',floors:['d0','d1s','d2s','d3s','d9']},
 {n:'The flooded under',wet:1,floors:['d4s','d5s','d6s','d8','d7']},
 {n:'The woods',floors:['w1','w2','w3','w4','w5']},
 {n:'The train',floors:['t1','t2','t3','t4','t5']},
 {n:'The tower',floors:['x1','x2','x3','x4','x5']}];
const ROUTE=BIOMES.flatMap(b=>b.floors);
for(const k in MAPS)if(/^d[4-8]/.test(k)){const m=MAPS[k];m.wet=true;m.tank=/^d7/.test(k);m.types=['drown','drown',...m.types]}
const RADIO=[
 'If anyone can hear this, we\'re on the roof of the tower. There\'s still a light on.',
 'Don\'t use the front doors. The street is gone. Go down, and under.',
 'There were forty of us at first. I\'ll read you their names tomorrow.',
 'If you meet the night manager, don\'t sign anything. He never let a guest leave.',
 'He\'ll be in the ballroom. He always did like an audience.',
 'You got past him? Nobody gets past him. Follow the pipes now.',
 'The pumps quit when the power did. Watch the water. It only goes up.',
 'They come up through the drains. Listen for the bubbles.',
 'Something big moved in down there. We used to feed it.',
 'It\'s right under you. When the bubbles come, get to dry ground.',
 'You made it outside? Stay off the road. Follow the creek.',
 'There\'s a campsite past the creek. If you see a fire pit, light it. The fog hates fire.',
 'The ranger left supplies in the cabin. He won\'t be needing them.',
 'Do you see eyes in the trees? If they\'re higher than yours, run.',
 'It used to be a deer. Put something solid between you.',
 'A train stopped on the line outside the trees. The doors still work. Go through it, not around.',
 'Clear a carriage, go through, lock it behind you. That\'s how we did it.',
 'Some of the forty went that way. If you find a red scarf, leave it where it is.',
 'Don\'t look in the bunks. The engine is just ahead.',
 'The conductor still runs to time. When he blows the whistle, get off the rails.',
 'You made it to the tower. Take the stairs. Don\'t trust the elevators.',
 'When you hear the bell, get away from the doors. They ride up together.',
 'The glass keeps them off you. It won\'t if you shoot through it.',
 'Almost there. I\'ll read you the names when you get up here. All forty.',
 'If anyone can hear this, we\'re on the roof. There\'s still a light on. When it hums, get behind something.'];
/* later nights: nobody is left to send anything new */
const LOOPED=['The tape is still turning somewhere. You know every word.','You left the light on. You can see it from here.','Someone else is on this frequency. They\'re not talking. They\'re listening.','Forty names, and there\'s room at the bottom of the page.','If anyone can hear this, keep going up.'];
const lineFor=r=>RADIO[r-1]||LOOPED[(r-RADIO.length-1)%LOOPED.length];
function speak(){const r=S.round+1,b=(r-1)%5===0?BIOMES[(r-1)%25/5]:null,t=r%LAST===1&&tape();S.own=!!t;S.line=t?t[1]:lineFor(r);S.place=b?b.n:'';if(r%LAST===1&&r>1)float(S.p.x,S.p.y-44,'NIGHT '+(nightOf(r)+1),'#ff8a7a',1);S.sayT=8;S.crackle=true}
/* the furthest place you have walked into. Runs from there start with the cards you would have picked on the way */
let startAt=0,seenPlace=0;
const reached=()=>{let q=seenPlace;try{q=Math.max(q,+localStorage.getItem('bu_biome')||0,+localStorage.getItem('bu_deep')>5?1:0)}catch(e){}return Math.min(q,BIOMES.length-1)};
function arrivePlace(){const q=(S.round-1)/5;if(S.round%5!==1||q<1||q>=BIOMES.length||q<=reached())return;seenPlace=q;try{localStorage.setItem('bu_biome',q)}catch(e){}float(S.p.x,S.p.y-34,'YOU CAN START HERE NOW','#7dffa0',1)}
/* one hand for every floor you skip, dealt as that floor would have */
function catchUp(){const r=S.round;S.round=r-S.skip+1;S.hand=dealCards();S.round=r;mode='cards';screen('cards');hud()}
/* ----- water ----- */
/* RANK: how early each tile floods, 0 first to 1 last. Water spreads from the drains, or from the pool */
let RANK=new Float32Array(1),WIMG=null,WSEEN=-9;
const isWet=e=>!!S.flood&&RANK[tile(e.x,e.y)]<S.flood.l;
function startFlood(){
 S.flood=null;WSEEN=-9;if(!MP.wet)return;const n=COLS*ROWS,floor=[],r=S.round+1,boss=bossFloor(r)&&bossAt(r)===3;
 for(let i=0;i<n;i++)if(MP.drains?isFloor(at(i%COLS,i/COLS|0)):!WALK[i])floor.push(i);
 /* drains: open floor, apart from each other, the windows, the stairs and where you start */
 const X=i=>i%COLS,Y=i=>i/COLS|0,E=DOORS.a.t[1],D=MP.drains?MP.drains.map(([x,y])=>y*COLS+x):[];
 const ok=floor.filter(i=>FLOW[i]>4&&at(X(i),Y(i))==='.'&&![1,-1,COLS,-COLS].some(d=>at(X(i+d),Y(i+d))===':')&&hyp(X(i)-E.x,Y(i)-E.y)>4&&!WINS.some(w=>hyp(w.x-X(i),w.y-Y(i))<2.5));
 for(let gap=9;gap>2&&D.length<3;gap--)for(let k=0;k<20&&D.length<3&&ok.length;k++){const i=ok[ri(ok.length)];if(D.every(j=>hyp(X(i)-X(j),Y(i)-Y(j))>=gap))D.push(i)}
 RANK=new Float32Array(n).fill(2);const src=MP.tank?[]:D.slice();if(MP.tank)for(let i=0;i<n;i++)if(at(X(i),Y(i))==='o')src.push(i);
 const a=rnd()*9,b=rnd()*9,h=i=>{let m=99;for(const j of src)m=Math.min(m,hyp(X(i)-X(j),Y(i)-Y(j)));return m+Math.sin(X(i)*.9+a)*1.1+Math.sin(Y(i)*.8+b)*1.1};
 const v=floor.map(i=>[h(i),i]).sort((p,q)=>p[0]-q[0]);v.forEach(([,i],k)=>{RANK[i]=k/v.length});
 if(MP.tank)for(const i of src)RANK[i]=-.4;
 /* walls borrow a value from the floor beside them, so the water's edge stays smooth */
 for(let i=COLS+1;i<n-COLS-1;i++)if(WALK[i]&&RANK[i]>1){let m=9;for(const d of[1,-1,COLS,-COLS,COLS+1,COLS-1,1-COLS,-1-COLS])if(!WALK[i+d]&&RANK[i+d]<m)m=RANK[i+d];if(m<9)RANK[i]=m}
 S.flood={l:.06,max:boss?.68:Math.min(.6,.38+.05*((r-1)%5)),rate:boss?1/22:1/48,n:0,D:D.map(i=>({x:X(i)*TS+12,y:Y(i)*TS+12,t:0}))};
}
function stepFlood(dt){
 if(S.sayT>0){S.sayT-=dt;if(S.crackle){S.crackle=false;sfx('radio')}}
 const F=S.flood;if(!F)return;if(MP.drains)F.max=waterTop();const to=S.phase==='fight'?F.max:S.phase==='exit'?.05:.06;F.l+=clamp(to-F.l,-dt*.25,dt*F.max*F.rate);
 for(const d of F.D)if(d.t>0){if(rnd()<.3)burst(d.x+ri(14)-7,d.y+ri(8)-4,2,1,['#bfe6ea','#6fb0b8'],18);d.t-=dt;if(d.t<=0){F.n--;callZ(d.x,d.y);maybeSpit(S.z[S.z.length-1]);burst(d.x,d.y,4,9,['#8fd0d8','#2f6a74'],80)}}
}
/* true when a drain takes this zombie. Nothing comes up right beside you */
function drainZ(){const F=S.flood,c=F.D.filter(d=>d.t<=0&&hyp(d.x-S.p.x,d.y-S.p.y)>2.2*TS);if(!c.length)return false;const d=c[ri(c.length)];d.t=1.2;F.n++;sfx('bubble',200);return true}
function paintWater(){
 const F=S.flood,w=COLS*6,h=ROWS*6;if(!WIMG||WIMG.width!==w||WIMG.height!==h)WIMG=mkc(w,h);const q=WIMG.getContext('2d'),I=q.createImageData(w,h),d=I.data;WSEEN=F.l;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const tx=x/6|0,ty=y/6|0,c=ty*COLS+tx;if(WALK[c]&&!(MP.tank&&RANK[c]<0))continue;
  const u=(x+.5)/6-.5,v=(y+.5)/6-.5,a=Math.max(0,u|0),b=Math.max(0,v|0),fu=u-a,fv=v-b,i=b*COLS+a,g0=k=>RANK[k]>1.5?RANK[c]:RANK[k];
  const H=(g0(i)*(1-fu)+g0(i+1)*fu)*(1-fv)+(g0(i+COLS)*(1-fu)+g0(i+COLS+1)*fu)*fv+((x*7+y*13)%5-2)*.0018,e=F.l-H;if(e<=0)continue;
  const j=(y*w+x)*4,k=Math.min(1,e*3.2),o=e<.009;d[j]=o?120:34-14*k;d[j+1]=o?178:92-34*k;d[j+2]=o?182:104-30*k;d[j+3]=o?105:Math.min(1,.45+e*9)*(128+72*k)}
 q.putImageData(I,0,0);
}
function drawWater(ox,oy){
 const F=S.flood;if(!F)return;if(Math.abs(F.l-WSEEN)>.008)paintWater();
 for(const D of F.D){const x=D.x-ox|0,y=D.y-oy|0;g.fillStyle='#0d0b10';g.fillRect(x-11,y-8,22,16);g.fillStyle='#59646a';g.fillRect(x-10,y-7,20,14);g.fillStyle='#0a1214';for(let i=0;i<5;i++)g.fillRect(x-8+i*4,y-5,2,10)}
 g.drawImage(WIMG,-ox,-oy,WIMG.width*4,WIMG.height*4);
 /* slow glints */
 const x0=Math.max(0,ox/TS|0),y0=Math.max(0,oy/TS|0);g.fillStyle='#a8dce0';
 for(let y=y0;y<y0+VH/TS+2&&y<ROWS;y++)for(let x=x0;x<x0+VW/TS+2&&x<COLS;x++){if(RANK[y*COLS+x]>F.l-.03||(WALK[y*COLS+x]&&!MP.tank))continue;const s=(x*37+y*91)%17/17,q=(S.t*.35+s)%1;if(q>.5)continue;g.globalAlpha=.4*Math.sin(q*TAU);g.fillRect(x*TS-ox+4+s*8+q*8|0,y*TS-oy+4+((x*5+y*3)%14),5+s*5|0,1)}
 g.globalAlpha=1;
 for(const D of F.D)if(D.t>0)for(let i=0;i<5;i++){const q=(S.t*2.2+i*.23)%1;g.globalAlpha=1-q;g.fillStyle=i&1?'#dff6f8':'#8fd0d8';const s=2+(q*4|0);g.fillRect((D.x-ox+Math.sin(i*2.4)*9|0)-(s>>1),(D.y-oy+Math.cos(i*3.1)*5|0)-(s>>1),s,s)}
 g.globalAlpha=1;
}
/* water over the feet of whoever stands in it */
function wade(e,ox,oy){if(!S.flood||e.under||e.k==='boss'||!isWet(e))return;const x=e.x-ox|0,y=e.y-oy|0,q=(S.t*3+e.x*.1|0)&1;g.globalAlpha=.72;g.fillStyle='#1f5a66';g.fillRect(x-9,y-4,18,6);g.globalAlpha=.7;g.fillStyle='#a8dce0';g.fillRect(x-10-q,y-5,20+q*2,1);g.fillRect(x-7,y+2+q,14,1);g.globalAlpha=1}
/* ----- the thing in the pool: it swims under the floor and can only come up through water ----- */
function creature(z,dt){
 const p=S.p,hot=z.hp<z.max/2,q=Math.pow(.85,z.lap),d=hyp(p.x-z.x,p.y-z.y)||1;z.stun=0;z.kx=z.ky=0;z.atk=0;
 if(!z.mode){z.mode='swim';z.under=true;z.tt=1.6}
 z.tt-=dt;
 if(z.mode==='swim'){const v=Math.min(d,5.2*TS*dt);z.x+=(p.x-z.x)/d*v;z.y+=(p.y-z.y)/d*v;if(z.tt>0)return;
  /* on dry ground you are out of its reach, so it comes up at the edge and throws instead */
  const V=S.vel||[0,0],aim={x:p.x+V[0]*.4,y:p.y+V[1]*.4},t=isWet(p)&&!WALK[tile(aim.x,aim.y)]&&isWet(aim)?aim:isWet(p)?p:null;
  if(t){z.mx=t.x;z.my=t.y}else{let b=1e9;z.mx=z.x;z.my=z.y;for(let i=0;i<RANK.length;i++)if(!WALK[i]&&RANK[i]<S.flood.l-.02){const x=i%COLS*TS+12,y=(i/COLS|0)*TS+12,m=Math.abs(hyp(x-p.x,y-p.y)-70);if(m<b){b=m;z.mx=x;z.my=y}}}
  z.mode='mark';z.tt=hot?.85:1.05;sfx('bubble');return}
 if(z.mode==='mark'){z.x+=(z.mx-z.x)*Math.min(1,dt*8);z.y+=(z.my-z.y)*Math.min(1,dt*8);if(rnd()<.5)burst(z.mx+ri(40)-20,z.my+ri(26)-13,2,1,['#bfe6ea','#6fb0b8'],30);if(z.tt>0)return;
  z.x=z.mx;z.y=z.my;z.under=false;z.mode='up';z.tt=hot?3.9:4.6;z.sw=.7;S.shake=Math.max(S.shake,9);sfx('boom',200);burst(z.x,z.y,14,26,['#dff6f8','#6fb0b8','#2f6a74'],140,2);S.boom.push({x:z.x,y:z.y,t:.35,l:.35,r:46,c:'#8fd0d8'});
  if(hyp(p.x-z.x,(p.y-z.y)*1.2)<38){hurtP(46,Math.atan2(z.y-p.y,z.x-p.x)+PI,'lunge');const a=Math.atan2(p.y-z.y,p.x-z.x);for(let i=0;i<5;i++){p.x+=Math.cos(a)*5.2;p.y+=Math.sin(a)*5.2;resolve(p)}}return}
 /* up: swings at anything close, throws at anything far */
 face(z,p.x-z.x,p.y-z.y);z.anim+=dt*3;z.sw-=dt;
 if(z.wind>0){z.wind-=dt;if(z.wind<=0){z.sw=(hot?.85:1.2)*q;if(z.far){const n=1+(hot?1:0)+z.lap;for(let i=0;i<=n;i++){const a=rnd()*TAU,r=i?42+rnd()*40:0,x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!WALK[tile(x,y)])lob('brine',z.x,z.y-34,x,y,.9+i*.12)}}else if(d<64)hurtP(34,Math.atan2(z.y-p.y,z.x-p.x)+PI,'lash');sfx('groan',200)}}
 else if(z.sw<=0&&z.tt>.5){z.far=d>=58;z.wind=z.far?.4:.6}
 if(z.tt<=0){z.wind=0;z.mode='swim';z.under=true;z.tt=(hot?.9:1.5)*q;burst(z.x,z.y,8,16,['#8fd0d8','#2f6a74'],90);sfx('spit')}
}
function drawCreatureFloor(ox,oy){
 const z=S.boss;if(!z||z.b!==3)return;const x=z.x-ox|0,y=z.y-oy|0,k=S.t*5;
 if(z.under&&z.mode){g.globalAlpha=.5;g.fillStyle='#04121a';for(let i=0;i<5;i++){const s=17-i*3;g.fillRect(x-s+Math.sin(k-i*.9)*3|0,y-6+i*7,s*2,8)}g.globalAlpha=.6;g.fillStyle='#8fd0d8';g.fillRect(x-19,y-9+((k|0)&1),38,1);g.globalAlpha=1}
 if(z.mode==='mark'){const q=clamp(1-z.tt,0,1),X=z.mx-ox,Y=z.my-oy;g.strokeStyle='#ff5a4a';g.lineWidth=2;for(const s of[1,q]){g.beginPath();g.ellipse(X,Y,38*s,31*s,0,0,TAU);g.stroke()}}
 if(z.mode==='up'&&z.wind>0&&!z.far){g.strokeStyle='#ff5a4a';g.lineWidth=2;g.globalAlpha=.7;g.beginPath();g.ellipse(x,y,62,50,0,0,TAU);g.stroke();g.globalAlpha=1}
}
BOSS.push({n:'The Thing Below',hp:16,sp:1,gap:1});
PUD.brine={c:'#6fc8d8',d:'#1f4a58',hit:20,tick:6,life:2.4};
/* a pale bulk with too many eyes, a round mouth of teeth and two long arms */
BART.push((R,s)=>{
 R(9,16,32,32,'#2c4a4c');R(6,24,38,24,'#2c4a4c');R(12,8,26,12,'#3f6a68');R(9,14,32,20,'#4a7a76');R(7,24,36,18,'#4a7a76');R(13,8,22,3,'#7fb0a4');R(10,14,5,10,'#6a9c92');R(35,16,5,24,'#345a58');
 R(16,20,18,18,'#0d0b10');R(14,23,22,12,'#0d0b10');R(17,22,16,14,'#5a1420');R(20,25,10,8,'#22060c');for(let i=0;i<6;i++){R(16+i*3,20+(i&1),2,4,'#efe8d0');R(16+i*3,33+(i&1),2,4,'#efe8d0')}for(let i=0;i<3;i++){R(14,24+i*4,3,2,'#efe8d0');R(33,24+i*4,3,2,'#efe8d0')}
 for(const[x,y,w]of[[14,12,4],[21,10,5],[30,12,4],[11,18,3],[37,18,2]]){R(x-1,y-1,w+2,w+1,'#1a2c2e');R(x,y,w,w-1,'#ffe98a');R(x+(w>>1),y+1,1,w-2,'#1a0c0c')}
 for(const[x,d]of[[2,1],[41,-1]]){const u=x===2?s:-s;R(x,18+u,6,28,'#3f6a68');R(x+1,18+u,2,28,'#7fb0a4');R(x-d,12+u,7,9,'#4a7a76');for(let i=0;i<3;i++)R(x-1+i*3,8+u,2,6,'#efe8d0');for(let i=0;i<4;i++)R(x+(d>0?4:0),24+i*5+u,2,2,'#c98a8a')}
 for(let i=0;i<5;i++)R(9+i*8,40+(i*3+s)%4,3,8,'#2f5a34');R(2,46,46,4,'#1f5a66');R(4+s,45,42,1,'#a8dce0');R(8-s,49,34,1,'#8fd0d8')});
