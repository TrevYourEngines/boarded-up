/* ===== 5n2. Play in the labs: test tubes and Subject Forty =====
   A tube is solid cover with a zombie afloat inside. In the fight one lights up, bubbles, bursts, and its zombie joins in.
   While it bubbles you can shoot the zombie through the glass, where it takes double damage. A burst tube is gone for good.
   st: 0 asleep, 1 bubbling, 2 gone, 3 was empty from the start */
const TUBET=2;
function startLabs(){
 const lost=lostOnes();S.tubeT=5;S.tubes=MP.tubes?MP.tubes.map(([x,y,w,h,none],i)=>({tube:true,tx:x,ty:y,w,h,n:none?40:i+(MP.first||1),x:(x+w/2)*TS,y:(y+h)*TS-5,st:none?3:0,t:0,T:TUBET,k:i%3===2?'soldier':'patient',v:i%3,z:null,...lost[i]&&!none?{k:'lost',v:lost[i].v,name:lost[i].n}:{}})):null;if(MP.tubes)grid(),flow(true);
}
/* part of grid(): a bubbling tube lets shots in, a burst one lets everyone through */
function openTubes(){if(MP.tubes&&S.tubes)for(const q of S.tubes)if(q.st===1||q.st===2)for(let y=0;y<q.h;y++)for(let x=0;x<q.w;x++){const i=(q.ty+y)*COLS+q.tx+x;SHOT[i]=0;if(q.st===2)WALK[i]=0}}
const onTube=(x,y)=>!!MP.tubes&&MP.tubes.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h);
/* too close to a tube for a stall or a key: its glass is tall and would hide them */
const byTube=(x,y)=>!!MP.tubes&&MP.tubes.some(([a,b,w,h])=>x>=a-1&&x<=a+w&&y>=b-2&&y<=b+h);
function wakeTube(q,T=TUBET){
 const z=mkZ();Object.assign(z,{x:q.x,y:(q.ty+q.h/2)*TS,k:q.k,v:q.v,w:{nx:0,ny:1},slot:9,st:'tube',call:true,tube:q,stuck:0,unseen:0,kx:0,ky:0});dress(z);S.z.push(z);if(q.name&&!q.known){q.known=true;float(q.x,q.y-86,q.name.toUpperCase(),'#ff8a7a',1)}
 Object.assign(q,{st:1,t:T,T,z});grid();sfx('bubble',60);
}
function burstTube(q){
 q.st=2;grid();flow(true);sfx('glass');S.shake=Math.max(S.shake,5);for(let i=0;i<q.w*q.h;i++)burst((q.tx+i%q.w)*TS+12,(q.ty+(i/q.w|0))*TS+12,14,8,['#dff6ff','#8fe8b0','#5f98ac','#bff6d0'],95);
 stain(q.x,q.y-6,16,'#1f4a36');const z=q.z;q.z=null;if(z&&!z.dead){z.st='hunt';z.tube=null;z.fire=0;z.stun=.25}
}
function stepLabs(dt){
 const T=S.tubes;if(!T)return;
 for(const q of S.tubes)if(q.name&&!q.known&&q.st<2&&hyp(q.x-S.p.x,q.y-S.p.y)<110){q.known=true;float(q.x,q.y-86,q.name.toUpperCase(),'#ff8a7a',1);sfx('no')}
 if(S.phase==='fight'&&!bossFloor(S.round)&&S.left>0&&(S.tubeT-=dt)<=0){S.tubeT=5+rnd()*3;
  /* one that you can see, if there is one */
  const l=T.filter(q=>q.st===0),on=l.filter(q=>Math.abs(q.x-S.eye.x-EW/2)<EW/2-10&&Math.abs(q.y-S.eye.y-EH/2)<EH/2-20),a=on.length?on:l;if(a.length){wakeTube(a[ri(a.length)]);S.left--}}
 for(const q of T)if(q.st===1){q.t-=dt;if(rnd()<.35)burst(q.x+ri(26)-13,q.y,8+ri(30),1,['#dff6ff','#bff6d0'],14,1);
  if(q.z.dead){float(q.x,q.y-50,'STILL IN THE GLASS','#8fe8b0');burstTube(q)}else if(q.t<=0){burstTube(q);sfx('groan')}}
}
/* a tube upright at x,y, the middle of its foot. a: how full of light it is */
function glassTube(R,x,y,w,h,a,full,crack){
 const l=x-w/2|0;R(l-3,y-9,w+6,11,'#0d0b10');R(l-2,y-8,w+4,9,'#5a6a6c');R(l-2,y-8,w+4,2,'#94a8a8');for(let i=0;i<w/9;i++)R(l+2+i*9,y-4,4,2,a>.3?'#8fe8b0':'#2a3a38');
 g.globalAlpha=full?.34+a*.2:.16;R(l,y-h,w,h-9,full?a>.3?'#8ff0b4':'#4fa87c':'#8fb4b4');if(full){g.globalAlpha=.5;R(l,y-h+5,w,1,'#dfffe8')}
 g.globalAlpha=.55;R(l,y-h,2,h-9,'#dff6f0');R(l+w-2,y-h,2,h-9,'#3a6a64');R(l+5,y-h+6,2,h-24,'#ffffff');R(l+9,y-h+6,1,h-30,'#ffffff');g.globalAlpha=1;
 for(let k=0;k<crack;k++){const a=l+5+(k*11)%(w-9),b=y-h+10+(k*17)%(h-28);R(a,b,1,8,'#fff');R(a-3,b+3,7,1,'#fff');R(a+2,b+6,1,4,'#fff')}
 R(l-3,y-h-8,w+6,10,'#0d0b10');R(l-2,y-h-7,w+4,8,'#6a7a7c');R(l-2,y-h-7,w+4,2,'#a8bcbc');R(x-4,y-h-11,8,5,'#0d0b10');R(x-3,y-h-10,6,4,'#4a5a5c');
}
const tubeSize=q=>q.h>1?[42,66]:[34,46];
function drawTube(q,ox,oy){
 const on=q.st===1,x=(q.x-ox+(on&&q.t<.7?((S.t*30|0)&1?1:-1):0))|0,y=q.y-oy|0,[w,h]=tubeSize(q);if(x<-60||x>VW+60||y<-20||y>VH+90)return;
 const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},a=on?1:0;R(x-w/2-4,y-2,w+10,6,'#0006');
 if(q.st!==3){const c=chr(q.k,q.v,0,on?(S.t*18|0)&7:0,{still:!on,n:q.n*7%30}),b=Math.sin(S.t*(on?9:1.1)+q.n)*(on?1:2);
  g.globalAlpha=on?1:.82;g.drawImage(on&&q.z&&q.z.hit>0?c.w:c.c,x-PX,y-h/2-32+b|0);g.globalAlpha=1}
 glassTube(R,x,y,w,h,a,q.st!==3,on?1+(1-q.t/q.T)*4|0:0);
 R(x-6,y-h-6,12,7,'#0d0b10');digits(R,q.n,x-3,y-h-5,on?'#ffd257':'#8fe8b0');
 for(let i=0;i<(on?9:q.st?0:2);i++){const u=(S.t*(on?1.3:.25)+i*.37+q.n*.21)%1;R(x-w/2+5+(i*13+q.n*7)%(w-10),y-12-u*(h-20),2,2,'#dfffe8')}
 if(on){g.strokeStyle='#ffd257';g.lineWidth=2;g.beginPath();g.arc(x,y-h-18,6,-PI/2,-PI/2+TAU*q.t/q.T);g.stroke()}
}
/* glass on the floor where a tube stood */
function drawTubesFloor(ox,oy){
 if(!S.tubes)return;for(const q of S.tubes)if(q.st===2){const x=q.tx*TS-ox|0,y=q.ty*TS-oy|0;for(let i=0;i<q.w*q.h*6;i++){g.fillStyle=i%3?'#8fc8b8':'#dff6ff';g.fillRect(x+3+(i*17+q.n*5)%(q.w*TS-8),y+4+(i*11+q.n*3)%(q.h*TS-8),2+i%2,1+(i>>1)%2)}}
}
function tubeGlow(ox,oy){if(S.tubes)for(const q of S.tubes)if(q.st<2)spot('#5dffa0',q.x-ox,q.y-24-oy,q.st?58:34,q.st?.34+.1*Math.sin(S.t*14):.12)}
/* ----- Subject Forty: the last test. Three trials, each at a third of its health, and a speaker calls them out =====
   strength: tears out a tube, or a lump of the floor, and throws it. speed: leaps to where you are heading, so running in circles stops working.
   numbers: bursts every tube that is left. It keeps two for that, so breaking them early is worth it */
BOSS.push({n:'Subject Forty',hp:10,sp:1.5,gap:1});
const TRIALS=['','Subject Forty is awake. Trial one: strength.','Trial two: speed. It knows where you are going.','Trial three: numbers. Release the others.'];
const TNAME=['','TRIAL ONE: STRENGTH','TRIAL TWO: SPEED','TRIAL THREE: NUMBERS'];
function speaker(t,s=5){S.pa=true;S.own=false;S.line=t;S.sayT=s;S.crackle=false;sfx('radio')}
PUD.tube={c:'#8fe8b0',d:'#1f4a36',hit:34,tick:5,life:2.4,r:36,land(h){sfx('glass');S.shake=Math.max(S.shake,7);burst(h.x,h.y,6,22,['#dff6ff','#8fe8b0','#5f98ac'],120);if(S.z.length<24)callZ(h.x,h.y)},draw(x,y,h){g.save();g.translate(x,y);g.rotate(h.t*7);g.fillStyle='#0d0b10';g.fillRect(-13,-24,26,48);g.fillStyle='#6fc89a';g.fillRect(-11,-18,22,36);g.fillStyle='#2f5a48';g.fillRect(-5,-12,10,24);g.fillStyle='#6a7a7c';g.fillRect(-12,-23,24,6);g.fillRect(-12,17,24,6);g.fillStyle='#dff6f0';g.fillRect(-9,-17,2,34);g.restore()}};
PUD.rubble={c:'#b8b4aa',d:'#4a4c4c',hit:26,tick:0,life:.4,r:27,land(){S.shake=Math.max(S.shake,4)},draw(x,y,h){g.save();g.translate(x,y);g.rotate(h.t*8);g.fillStyle='#0d0b10';g.fillRect(-10,-9,20,18);g.fillStyle='#7f8886';g.fillRect(-9,-8,18,16);g.fillStyle='#a8b0ac';g.fillRect(-9,-8,18,3);g.fillStyle='#5a4632';g.fillRect(-13,1,6,2);g.fillRect(6,-4,8,2);g.restore()}};
/* somewhere on the floor near x,y that a boss can stand */
function landing(x,y){const p=S.p;for(let k=1;k>=0;k-=.25){const X=p.x+(x-p.x)*k,Y=p.y+(y-p.y)*k;if(!WALK[tile(X,Y)])return[X,Y]}return[p.x,p.y]}
function forty(z,dt){
 const p=S.p,v=S.vel||[0,0],q=Math.pow(.88,z.lap),f=z.hp/z.max,n=f>2/3?1:f>1/3?2:3,dx=p.x-z.x,dy=p.y-z.y,d=hyp(dx,dy)||1,live=(S.tubes||[]).filter(t=>t.st===0);z.tt-=dt;
 if(!z.mode&&z.trial!==n){z.trial=n;z.ct=n===1?1.6:1;speaker(TRIALS[n]);float(p.x,p.y-48,TNAME[n],'#8fe8b0',1);if(n===3){z.sp*=1.2;live.forEach((t,i)=>wakeTube(t,TUBET+i*.25));S.shake=9;sfx('boom')}}
 if(z.mode==='leap'){const k=1-Math.max(0,z.tt)/z.T;z.x=z.x0+(z.mx-z.x0)*k;z.y=z.y0+(z.my-z.y0)*k;z.air=Math.sin(k*PI)*58;if(z.tt>0)return true;
  z.air=0;z.mode='land';z.tt=n===3?.7:.95;resolve(z);S.shake=12;sfx('boom');S.boom.push({x:z.x,y:z.y,t:.35,l:.35,r:52,c:'#8fe8b0'});burst(z.x,z.y,4,20,['#8a9490','#4a5452','#b8c4c0'],110);if(hyp(p.x-z.x,(p.y-z.y)*1.15)<42)hurtP(42,Math.atan2(z.y-p.y,z.x-p.x)+PI,'leap');return true}
 if(z.mode==='land'){z.daze=.1;if(z.tt<=0){z.mode='';z.ct=(n===3?1.3:1.9)*q}return true}
 if(z.mode==='crouch'){z.flip=dx<0;if(z.tt<=0){const T=.72;[z.mx,z.my]=landing(p.x+v[0]*T*.95,p.y+v[1]*T*.95);Object.assign(z,{mode:'leap',T,tt:T,x0:z.x,y0:z.y});sfx('throw')}return true}
 if(z.mode==='seek'){const t=z.want,a=t.x-z.x,b=t.y-z.y,m=hyp(a,b)||1;if(t.st!==0){z.mode='';z.ct=.3;return true}
  if(m<44||z.tt<=0){if(m<70){z.mode='rip';z.tt=.75;z.flip=a<0;sfx('rip')}else{z.mode='heave';z.tt=.6}return true}
  const s=z.sp*1.7*dt;z.x+=a/m*s;z.y+=b/m*s;z.anim+=dt*9;z.flip=a<0;resolve(z);return true}
 if(z.mode==='rip'){if(z.tt<=0){burstTube(z.want);z.mode='';z.ct=3*q;hurl(z,'tube',1.1)}return true}
 if(z.mode==='heave'){z.flip=dx<0;if(z.tt<=0){z.mode='';z.ct=(n===1?2.6:2)*q;hurl(z,'rubble',.95);for(let i=0;i<z.lap+(n===3?1:0);i++){const a=rnd()*TAU,x=p.x+Math.cos(a)*62,y=p.y+Math.sin(a)*62;if(!WALK[tile(x,y)])lob('rubble',z.x,z.y-40,x,y,1.1+i*.15)}}return true}
 z.ct-=dt;if(z.ct>0||z.stun>0)return false;
 /* two tubes are left standing for the last trial */
 if(n===1&&live.length>2){z.want=live.reduce((a,b)=>hyp(a.x-z.x,a.y-z.y)<hyp(b.x-z.x,b.y-z.y)?a:b);z.mode='seek';z.tt=3.5;return true}
 if(n===1||n===3&&(z.turn=!z.turn)){z.mode='heave';z.tt=.6;return true}
 if(d>9*TS)return false;z.mode='crouch';z.tt=n===3?.45:.6;sfx('no');return true;
}
function hurl(z,k,T){const p=S.p,v=S.vel||[0,0],[x,y]=landing(p.x+v[0]*.7,p.y+v[1]*.7);lob(k,z.x,z.y-40,x,y,T)}
/* bent double over one arm that never stopped growing, in what is left of a gown, with the tube's hoses still in its back. Faces right */
BOSSART.push(({limb,ball,poly,dot,line,arc},s,b,a)=>{
 const y=b,k='#93a68c',d='#64775f',G='#b9cbd0',H='#8397a0',V='#6a4358',on=a?'#eafff0':'#7dffa8';
 /* the hoses, torn off the tube, still dripping */
 for(const[q,c]of[[[[24,30],[14,22+s],[8,34],[8,52],[7,72]],'#28463c'],[[[29,24],[19,12-s],[9,22],[12,44],[13,73]],'#3a6e54'],[[[35,20],[29,7],[17,9+s],[14,26],[17,40]],'#2f5a48']]){limb(q.map((v,i)=>[v[0],v[1]+(i<2?y:0),2.5-i*.15]),c);const e=q[q.length-1];dot(e[0]-2,e[1]-1,5,2,'#8a9698');dot(e[0]-1,e[1]+1,2,2,'#7dffa8')}
 for(const[u,v]of[[9,22],[13,34],[8,50],[21,12]])dot(u,v,1,2,'#8fe8b0');
 /* far leg and the arm that stayed small */
 limb([[37,54+y,5.5],[40-s*3,63,4],[37-s*4,71,3]],d);limb([[36-s*4,73,2.2],[42-s*4,73,1.8]],'#4a5a46');
 if(a)limb([[52,34,3.4],[62,40,2.6],[70,35,2]],d);else{limb([[51,36+y,3.4],[57,45+y,2.6],[54,52+y+s,2]],d);for(let i=0;i<3;i++)line(52+i*2,53+y+s,51+i*3,57+y+s,'#c9c4a4')}
 /* near leg, bare to the hip */
 limb([[27,55+y,7],[23+s*3,63,5],[24+s*4,70,3.6]],k,{n:.4});ball(23+s*3,62,3,2.4,'#a9bb9c',{ink:0});limb([[23+s*4,73,2.4],[31+s*4,73,2]],k);for(let i=0;i<3;i++)dot(29+s*4+i*2,73,1,2,'#c9c4a4');line(27,58+y,25+s*3,66,V);
 /* the gown: a hump of back, a torn hem */
 poly([[17,42+y],[45,42+y],[49,55+y],[45,53+y],[43,62+y],[38,55+y],[35,64+y],[30,57+y],[26,65+y],[22,56+y],[17,60+y],[14,52+y]],H,{fold:.9});
 limb([[28,46+y,13],[31,36+y,15],[41,29+y,11]],G,{n:.35});for(const[p,q,u,v]of[[20,46,26,56],[30,48,31,58],[41,43,44,52],[22,34,17,45]])line(p,q+y,u,v+y,'#7d929b');
 /* it opens down the back, over a spine that has come through */
 poly([[17,38+y],[20,28+y],[29,20+y],[39,17+y],[42,21+y],[31,26+y],[24,33+y],[21,41+y]],'#7f9478',{n:.6});for(let i=0;i<6;i++){const u=19+i*4,v=36-i*4+(i>2?(i-2)*1.6:0);ball(u,v+y,2.1,2.1,'#d4ccaa');dot(u,v+y,1,1,'#7a6c54')}for(const[u,v]of[[24,30],[29,24],[35,20]]){ball(u,v+y,3.2,3.2,'#59646a');dot(u-1,v+y-1,2,2,'#1a2024')}line(21,31+y,25,38+y,'#7a1f1c');line(31,27+y,33,31+y,'#7a1f1c');
 for(const[u,v]of[[20,43],[26,36],[34,29]]){dot(u,v+y,4,1,'#dfe9ea');dot(u+4,v+y+1,1,3,'#dfe9ea')}
 /* where the number is printed */
 poly([[26,41+y],[41,40+y],[42,50+y],[27,51+y]],'#e4ebe8',{n:.15});poly([[37,54+y],[42,52+y],[43,60+y],[39,58+y]],'#8a2a24',{ink:0});dot(24,52+y,3,4,'#7a2a26');
 /* head: low, hairless, wired, and too small for the rest */
 const h=y+(a?-3:0);limb([[47,28+h,6],[56,29+h,5]],d);ball(60,27+h,7.5,7,k);ball(58,23+h,6,4,'#a9bb9c',{ink:0});limb([[57,33+h,3],[63,34+h+(a?2:0),2.8],[67,32+h+(a?2:0),2]],k);
 dot(58,25+h,4,4,'#0f1612');dot(64,25+h,3,4,'#0f1612');dot(59,26+h,2,2,on);dot(65,26+h,2,2,on);dot(60,30+h,8,a?5:3,'#22080c');for(let i=0;i<4;i++){dot(60+i*2,30+h,1,1+(i&1),'#efe8d0');dot(61+i*2,(a?34:32)+h,1,1,'#efe8d0')}
 line(54,19+h,64,20+h,'#4a5a56');for(const u of[54,59,64]){dot(u-1,18+h,3,3,'#c8ccd4');dot(u,19+h,1,1,'#ff5a4a')}line(53,19+h,44,25+y,'#a8302c');line(59,17+h,46,21+y,'#2a3a36');line(52,24+h,55,30+h,V);
 /* the arm */
 const vein=(...q)=>{for(let i=1;i<q.length;i++)line(q[i-1][0],q[i-1][1],q[i][0],q[i][1],V)};
 if(a){limb([[42,31,10],[45,20,8.5],[43,12,8]],k,{n:.45});limb([[43,12,8.5],[51,9,9.5]],k,{n:.45});for(let i=0;i<4;i++)limb([[55+i*2,3+i*4,3],[61+i,5+i*4,2.4]],'#7f9478');for(let i=0;i<4;i++)dot(62+i,4+i*4,3,2,'#d4ccaa');vein([38,30],[41,22],[39,14],[46,8]);vein([44,24],[48,17],[47,11]);dot(47,29,4,3,'#7a1f1c');limb([[36,35,2],[43,38,2.4],[50,35,2]],G)}
 else{const u=s*1.5;limb([[45,37+y,10],[52,47+y,8.5]],k,{n:.45});limb([[52,47+y,8.5],[59,57+u,10],[61,64+u*.5,10]],k,{n:.45});limb([[37,33+y,3],[44,28+y,3.4],[52,31+y,2.4]],G);
  for(let i=0;i<4;i++)limb([[54+i*5,66+u*.5,3.6],[54+i*5.6,71,2.6]],'#7f9478');for(let i=0;i<4;i++)dot(53+i*5.6,72,3,2,'#d4ccaa');
  vein([40,34+y],[46,40+y],[47,46+y],[55,54+u],[54,61+u]);vein([50,36+y],[53,43+y],[60,49+u],[66,58+u]);vein([55,54+u],[60,60+u]);for(const[p,q]of[[49,33],[56,45]]){ball(p,q+y,2.4,2,'#8fe8b0');dot(p,q+y,1,1,'#eafff0')}dot(63,55+u,3,3,'#7a1f1c')}
});
BOSSPOSE.push('rip','heave','leap');
function drawForty(z,ox,oy){
 const m=z.mode,A=bossArt(7,BOSSPOSE.includes(m)||z.wind>0?4:(z.anim|0)&3),c=z.hit>0||m==='crouch'&&(S.t*14|0)&1?A.w:A.c,x=Math.round(z.x-ox),y=Math.round(z.y-oy),u=z.air||0,k=m==='crouch'||m==='land'?.86:1,j=m==='rip'?Math.sin(S.t*40)*2|0:0;
 if(m==='leap'||m==='crouch'){const X=(m==='leap'?z.mx:S.p.x)-ox,Y=(m==='leap'?z.my:S.p.y)-oy,e=m==='leap'?1-z.tt/z.T:0;if(m==='leap'){g.strokeStyle='#ff5a4a';g.lineWidth=2;for(const s of[1,e]){g.beginPath();g.ellipse(X,Y,42*s,36*s,0,0,TAU);g.stroke()}}}
 if(x<-60||x>VW+60||y<-20||y>VH+90)return;g.fillStyle='#0007';const s=1-u/120;g.fillRect(x-23*s,y-4,46*s,9);g.fillRect(x-16*s,y-6,32*s,13);
 g.save();g.translate(x+j,y-u+2);if(z.flip)g.scale(-1,1);g.drawImage(c,-BOSSX,-BOSSY*k,BOSSW,BOSSH*k);g.restore();
 /* its number reads the right way round whichever way it faces */
 if(c===A.c){const X=x+j+(z.flip?1:-12),Y=y-u+2-(BOSSY-42)*k;g.fillStyle='#a8302c';for(const[a,b,w,h]of[[0,0,1,4],[0,3,4,1],[3,0,1,7],[6,0,4,1],[6,6,4,1],[6,0,1,7],[9,0,1,7]])g.fillRect(X+a|0,Y+b|0,w,h)}
}
