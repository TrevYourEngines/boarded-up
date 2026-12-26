/* ===== The bowling alley: lanes, the pit at their far end, and pins that fall over =====
   A floor with `alley:{foul,lanes}` has lanes in its first room. lanes: the left tile of each, three tiles wide. foul: the row where the approach starts.
   Every window in the far wall of that room is the pit behind a lane. The pins are looks only: they never block anyone or change a shot. */
const isPit=w=>!!MP.alley&&w.room===0&&w.ny>0;
const bowl=(R,x,y,q)=>{R(x+1,y-1,7,11,'#0d0b10');R(x-1,y+1,11,7,'#0d0b10');R(x,y,9,9,'#0d0b10');R(x+1,y,7,9,q);R(x,y+1,9,7,q);R(x+1,y+6,7,2,shade(q,.65));R(x+2,y+1,3,2,shade(q,1.7));R(x+5,y+3,1,1,'#0d0b10');R(x+6,y+5,1,1,'#0d0b10')};
const BALLS=['#c8302c','#2f5f9c','#e0a43c','#3c7a48','#6a4390','#26262e'];
Object.assign(FURN,{
 /* the low cover between two lanes that the balls roll back along, ending in the rack where you pick one up */
 rail({R,B},X,Y,w,h){const L=h-50;R(X+6,Y+4,20,h-2,'#0005');
  B(X+3,Y,18,L+4,'#6b4a34');R(X+5,Y+2,2,L-2,'#94694a');R(X+17,Y+2,2,L-2,'#4a3022');R(X+8,Y+3,8,L-2,'#1a1418');R(X+8,Y+3,1,L-2,'#0d0b10');
  for(const[a,i]of[[.24,1],[.7,4]])bowl(R,X+8,Y+L*a|0,BALLS[i]);
  B(X-1,Y+L+4,26,44,'#4a4d58');R(X+2,Y+L+18,20,27,'#1c1c24');for(let j=0;j<3;j++)for(let i=0;i<2;i++)if(i+j*2!==4)bowl(R,X+2+i*11,Y+L+17+j*9,BALLS[(i+j*2)%6]);
  B(X-1,Y+L-4,26,19,'#b8402f',1.5);R(X+2,Y+L+3,20,3,'#f0e2c0');R(X+5,Y+L+10,14,4,'#14121a')},
 /* the counter where you swap your shoes: pairs waiting on top, a till at the end */
 shoes({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y-5,w,h+4,'#5a3448');R(X+2,Y-3,w-4,11,'#b07a48');R(X+2,Y-3,w-4,1,'#d8a468');R(X+1,Y+8,w-2,2,'#e0a43c');for(let i=0;i<w/12;i++)R(X+i*12+2,Y+12,8,7,shade('#5a3448',i&1?.8:1.25));
  for(let i=0;i<(w-32)/18;i++){const a=X+5+i*18,q=['#c8302c','#2f5f9c'][i&1];for(const b of[0,6]){R(a+b-1,Y-2,6,9,'#0d0b10');R(a+b,Y-1,4,4,'#e8e2cf');R(a+b,Y+3,4,3,q)}}
  B(X+w-23,Y-12,19,16,'#8a9298');R(X+w-20,Y-10,13,4,'#14301c');R(X+w-18,Y-9,8,2,'#7dffa0');for(let i=0;i<4;i++)R(X+w-20+i*4,Y-4,2,2,'#e8e2cf')}});
Object.assign(PIN,{
 cubby({R,B},X,Y){B(X,Y-6,24,22,'#6b4630');for(let j=0;j<3;j++)for(let i=0;i<2;i++){R(X+2+i*11,Y-4+j*6,9,5,'#24160f');if((X/24+i+j*2)%5|0){R(X+3+i*11,Y-2+j*6,7,3,(i+j)&1?'#c8302c':'#3a6aa8');R(X+3+i*11,Y+j*6,7,1,'#e8e2cf')}}},
 balls({R,B},X,Y){B(X,Y-5,24,20,'#4a3246');for(let j=0;j<2;j++){for(let i=0;i<2;i++)bowl(R,X+2+i*11,Y-5+j*9,BALLS[(i*2+j*3+X/24|0)%6]);R(X+1,Y+4+j*9,22,1,'#a87444')}}});
/* one lane from the wall to the foul line: gutters, pale maple at both ends, darker pine between, arrows and dots to aim by */
function oneLane({R,r},x,y0,y1){
 const X=x*TS,T=y0*TS,H=(y1-y0)*TS,E=T+H;
 for(const a of[0,63]){R(X+a,T,9,H,'#15131a');R(X+a+1,T,7,H,'#3a3843');R(X+a+3,T,3,H,'#4d4a57');R(X+a+1,T,1,H,'#23212a')}
 for(let i=0;i<13;i++){const b=X+10+i*4,w=.94+r()*.12;for(const[a,n,q]of[[0,32,'#d0a468'],[32,H-32-74,'#bd8748'],[H-74,74,'#d0a468']]){R(b,T+a,4,n,shade(q,w));R(b+3,T+a,1,n,shade(q,w*.86))}
  /* the boards of the two woods are laid into each other like fingers */
  if(i&1){R(b,T+32,3,8,shade('#d0a468',w));R(b,E-84,3,10,shade('#d0a468',w))}}
 R(X+9,T,1,H,'#5a3a1e');R(X+62,T,1,H,'#5a3a1e');
 /* oil: a soft shine down the middle */
 for(const[a,n]of[[20,32],[27,18],[32,7]])R(X+a,T,n,H-60,'#fff2d00f');
 for(let i=-3;i<4;i++){const a=X+35+i*7,b=E-86+Math.abs(i)*7;R(a,b,2,2,'#7a2418');R(a-1,b+2,4,2,'#7a2418');R(a-2,b+4,6,2,'#7a2418')}
 for(let i=-4;i<5;i++)if(i)R(X+35+i*6,E-34,2,2,'#5a3018');
}
/* all of a hall's flat paint. The rows before the foul line are lanes with a flat cover between them, the rest is the approach */
function laneHall(K){
 const{R}=K,[,x,y,w]=MP.areas[0],{foul,lanes:L}=MP.alley,F=foul*TS;
 R(x*TS,y*TS,w*TS,F-y*TS,'#4a3022');for(const a of L){oneLane(K,a,y,foul);if(a>x){const X=(a-1)*TS;R(X,y*TS,24,F-y*TS,'#5f412c');R(X+2,y*TS,2,F-y*TS,'#7d5a3e');R(X+20,y*TS,2,F-y*TS,'#3f291b')}
  for(const b of[38,86])for(let i=-3;i<4;i++)R(a*TS+35+i*8,F+b,2,2,'#5a3018')}
 R(x*TS,F-2,w*TS,5,'#1a1216');R(x*TS,F-1,w*TS,2,'#c8302c');
}
const DIGIT=['010110010010111','111001111100111','111001011001111'];
/* the far end: a painted board across the hall with each lane's number, the dark mouth under it, and the pinsetters behind */
function pits({R},l){
 l=l.filter(isPit).sort((a,b)=>a.x-b.x);if(!l.length)return;const Y=l[0].y*TS,A=(l[0].x-1)*TS,W=(l[l.length-1].x+2)*TS-A;
 R(A,Y-62,W,52,'#0d0b10');R(A+1,Y-61,W-2,51,'#24222b');for(let i=0;i<W/12-1;i++)R(A+6+i*12,Y-60,1,49,'#1c1a22');
 for(const w of l){const X=w.x*TS-24;
  /* the machine: a frame on each side of the way through, a belt, a wheel that lifts the pins */
  for(const s of[2,48]){R(X+s,Y-57,22,42,'#0d0b10');R(X+s+1,Y-56,20,40,'#565b66');R(X+s+1,Y-56,20,2,'#868d99');R(X+s+4,Y-51,14,14,'#0d0b10');R(X+s+5,Y-50,12,12,'#8a4a34');R(X+s+9,Y-46,4,4,'#d8a82e');R(X+s+3,Y-32,16,3,'#24222b');R(X+s+3,Y-26,16,3,'#24222b')}
  /* the mouth: side boards, a curtain, the bar that sweeps the lane */
  R(X,Y,72,24,'#0d0b10');R(X+4,Y+3,64,17,'#1a1720');for(let i=0;i<8;i++)R(X+6+i*8,Y+5,4,15,'#221e29');R(X+1,Y+2,4,22,'#a39a86');R(X+67,Y+2,4,22,'#a39a86');R(X+1,Y+2,1,22,'#d8cfb8');R(X+7,Y+4,58,4,'#0d0b10');R(X+8,Y+5,56,2,'#c8302c');R(X+4,Y+20,64,4,'#8a6438')}
 for(let i=1;i<l.length;i++){const X=l[i].x*TS-48;R(X,Y,24,24,'#0d0b10');R(X+1,Y+2,22,21,'#5a4a60');R(X+1,Y+2,22,1,'#8a7490');R(X+8,Y+8,8,8,'#0d0b10');R(X+9,Y+9,6,6,'#ffd98a');R(X+10,Y+10,2,2,'#fff6d8')}
 /* the painted board */
 R(A-1,Y-19,W+2,22,'#0d0b10');R(A,Y-18,W,20,'#2f3f78');R(A,Y-18,W,1,'#6a80c4');R(A,Y-5,W,3,'#e0a43c');R(A,Y-2,W,3,'#c8502c');
 for(let i=0;i<W/24;i++){const x=A+i*24+9;if(l.some(w=>Math.abs(w.x*TS+9-x)<12))continue;R(x+2,Y-15,2,8,'#f0e2c0');R(x-1,Y-12,8,2,'#f0e2c0');R(x+1,Y-13,4,4,'#f0e2c0')}
 l.forEach((w,n)=>{const X=w.x*TS+4;R(X-1,Y-18,18,17,'#0d0b10');R(X,Y-17,16,15,'#f0e2c0');[...DIGIT[n%3]].forEach((c,i)=>{if(c==='1')R(X+5+i%3*2,Y-15+(i/3|0)*2,2,2,'#a8242c')})});
}
/* ten pins to a lane, the head pin nearest to you. They start again with every floor */
function rackPins(){PINS=[];for(const w of WINS)if(isPit(w))for(let r=0;r<4;r++)for(let i=0;i<=r;i++)PINS.push({pin:1,x:w.cx+(i-r/2)*13,y:w.cy+40-r*7,vx:0,vy:0,l:w.cx,d:0,down:false})}
function knock(q,a,v){q.down=true;a+=(Math.random()-.5)*.9;q.vx=Math.cos(a)*v;q.vy=Math.sin(a)*v;q.d=Math.abs(q.vx)>Math.abs(q.vy)?q.vx>0?1:2:3;sfx('pin',45)}
/* whoever walks into a standing pin knocks it over, and so does a blast or another pin that is still sliding */
function stepPins(dt){
 for(const q of PINS){
  if(!q.down){const hit=e=>Math.abs(e.x-q.x)<9&&Math.abs(e.y-q.y)<6,push=e=>knock(q,Math.atan2(q.y-e.y,q.x-e.x),70+Math.random()*60);
   if(S.p.moving&&hit(S.p))push(S.p);else{const z=S.z.find(z=>!z.under&&z.st==='hunt'&&hit(z));if(z)push(z);else{const b=S.boom.find(b=>hyp(b.x-q.x,b.y-q.y)<b.r);if(b)knock(q,Math.atan2(q.y-b.y,q.x-b.x),190);else{const o=PINS.find(o=>o.down&&hyp(o.vx,o.vy)>35&&hyp(o.x-q.x,o.y-q.y)<7);if(o)knock(q,Math.atan2(o.vy,o.vx),hyp(o.vx,o.vy)*.75)}}}
   continue}
  if(!q.vx&&!q.vy)continue;q.x=clamp(q.x+q.vx*dt,q.l-30,q.l+30);q.y=Math.max(q.y+q.vy*dt,(WINS.find(isPit).y+1)*TS+3);if(WALK[tile(q.x,q.y+4)]){q.y-=q.vy*dt;q.vy=0}
  q.vx*=.93;q.vy*=.93;if(hyp(q.vx,q.vy)<4)q.vx=q.vy=0;
 }
}
const PINUP=sprite(7,14,R=>{R(2,1,3,4,'#f4f0e4');R(2,4,3,1,'#c8302c');R(2,6,3,1,'#c8302c');R(2,5,3,1,'#f4f0e4');R(1,7,5,5,'#f4f0e4');R(2,12,3,1,'#cfc8b4');R(5,7,1,5,'#c4bca6')},'#0d0b10');
const PINLIE=sprite(14,7,R=>{R(1,2,4,3,'#f4f0e4');R(4,2,1,3,'#c8302c');R(6,2,1,3,'#c8302c');R(5,2,1,3,'#f4f0e4');R(7,1,5,5,'#f4f0e4');R(12,2,1,3,'#cfc8b4');R(7,5,5,1,'#c4bca6')},'#0d0b10');
function drawPin(q,ox,oy){
 const x=q.x-ox|0,y=q.y-oy|0;if(x<-12||x>VW+12||y<-12||y>VH+16)return;
 if(!q.down){g.fillStyle='#0004';g.fillRect(x-3,y-1,8,3);g.drawImage(PINUP,x-3,y-12);return}
 g.fillStyle='#0003';if(q.d===3){g.fillRect(x-3,y-3,8,7);g.drawImage(PINUP,x-3,y-9)}else{g.fillRect(x-6,y-1,14,5);if(q.d===2)g.drawImage(PINLIE,x-7,y-4);else{g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(PINLIE,-7,y-4);g.restore()}}
}
