/* ===== 5m2. The train on its way. You stay put and the ground rolls by, so nothing inside has to move.
   S.train: v how fast it goes, d how far it went, s how far the picture rolled, both in pixels, t the time on this floor.
   A device set to reduce motion gets the same rules with ground that hardly moves and no passing lamps ===== */
const RIDE={v:165,up:44,down:58,wait:.9,joint:230,lamp:430};
let ROAD=null,ROADOF='',STAND=null;
function startTrain(){S.train=null;if(!MP.moving)return;S.train={v:MP.depart?0:RIDE.v,d:0,s:0,t:0,calm:calmMotion(),off:false}}
/* fast enough that nobody can walk beside it: from here on they jump onto it */
const riding=()=>!!S.train&&S.train.v>60;
function stepTrain(dt){
 const q=S.train;if(!q)return;const was=q.t,stop=MP.brake&&S.phase==='exit',to=stop||MP.depart&&q.t<RIDE.wait?0:RIDE.v,d0=q.d;q.t+=dt;
 if(MP.depart&&was<RIDE.wait&&q.t>=RIDE.wait){sfx('whistle');S.shake=3;float(S.p.x,S.p.y-34,'THE TRAIN IS LEAVING','#ffd257',1)}
 if(stop&&!q.off){q.off=true;sfx('brake');S.shake=4;float(S.p.x,S.p.y-50,'THE TRAIN IS STOPPING','#ffd257',1)}
 const v=q.v;q.v+=clamp(to-v,-RIDE.down*dt,RIDE.up*dt);if(stop&&v>0&&q.v<=0)S.shake=3;
 const go=q.v*dt;q.d+=go;const m=go*(q.calm?.12:1);q.s+=m;
 if(CFG.air&&(q.d/RIDE.joint|0)!==(d0/RIDE.joint|0))sfx('rail',150);
 /* whatever fell off is left behind */
 if(m)for(const k of['co','st','part','bl','dr'])for(const o of FXP[k])if(o.on&&at(o.x/TS|0,o.y/TS|0)===',')o.y+=m;
}
/* the ones that come from beside you on the stopped train do the same: they drop off its roof */
const hops=w=>MP.hull?w.nx>0:riding()&&w.nx!==0;
/* how a zombie gets on: it stands ahead beside the line, and grabs the window as it goes by */
function hopOn(z){const w=z.w,q=clamp(z.t/.8,0,1),lat=(z.slot%2?6:-6)*.6;z.x=w.cx-w.nx*(13+q*24);z.y=w.cy+8+lat-(z.slot>1?22:0)-q*(MP.hull?0:S.train&&S.train.calm?24:130);z.anim+=.12;face(z,w.nx,w.ny)}
/* 20 rows of the ground the train runs over. They repeat, so nothing on it may cross the edge */
function roadArt(){
 const k=S.at+CFG.holiday;if(ROAD&&ROADOF===k)return ROAD;ROADOF=k;const n=20,c=mkc(MW,n*TS),g=c.getContext('2d'),r=seeded(41),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x,y,w,h)},K={g,R,r,pick:a=>a[r()*a.length|0],X_:CFG.holiday};
 for(let y=0;y<n;y++)for(let x=0;x<COLS;x++)if(!MP.ground(K,x*TS,y*TS,x,y))openGround(K,x*TS,y*TS);
 trackUp(K,9.5*TS,0,n,56,76);
 /* beside the line: a cable run on one side, posts, boxes and bushes. They show how fast you go */
 const bush=(x,y)=>{R(x-9,y+3,20,5,'#0005');for(const[a,b,s]of[[-7,-2,9],[1,-3,10],[-3,-7,9]]){R(x+a-1,y+b-1,s+2,s+2,'#0d0b10');R(x+a,y+b,s,s,K.X_?'#7f95a4':'#2f4a34');R(x+a+1,y+b,s-3,3,K.X_?'#e4eef5':'#4a6a48')}};
 R(66,0,9,n*TS,'#1c1a1a');for(let y=0;y<n*TS;y+=16){R(67,y,7,15,'#6a665f');R(67,y,7,1,'#8f8a80')}
 for(const[x,y]of[[82,40],[82,200],[82,360],[378,120],[378,280],[378,440]]){R(x-3,y,8,16,'#0d0b10');R(x-2,y+1,6,14,'#d8d4c8');R(x-2,y+5,6,4,'#a33327')}
 for(const[x,y]of[[34,90],[18,250],[40,410],[392,60],[390,350]])bush(x,y);
 for(const[x,y]of[[36,320],[380,200]]){R(x-8,y-13,18,26,'#0d0b10');R(x-7,y-12,16,20,'#7d858e');R(x-7,y-12,16,3,'#a8b0b8');R(x-4,y-5,10,1,'#3a4048');R(x-4,y-1,10,1,'#3a4048')}
 /* the telegraph line from the station */
 for(const y of[110,350])pole(K,MW-20,y);for(const s of[-11,11])R(MW-20+s,0,1,n*TS,'#0a0c10');
 surface(c);return ROAD=c;
}
/* the platform you leave from: paving, the yellow line, a lamp and a bench now and then */
function standArt(){
 if(STAND)return STAND;const c=mkc(4*TS,240),g=c.getContext('2d'),r=seeded(9),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x,y,w,h)};
 for(let y=0;y<10;y++)for(let x=0;x<4;x++){const q=shade('#6d6c70',.9+r()*.18);R(x*TS,y*TS,TS,TS,'#3c3b40');R(x*TS,y*TS,23,23,q);R(x*TS,y*TS,23,1,shade(q,1.2))}
 R(80,0,4,240,'#c8a030');R(90,0,6,240,'#a8a498');R(94,0,2,240,'#0d0b10');R(20,40,12,40,'#0d0b10');R(21,41,10,38,'#8f5f3a');R(21,41,3,38,'#a8744a');R(38,150,10,10,'#0d0b10');R(40,152,6,6,'#ffe9a0');return STAND=c;
}
function drawRoad(ox,oy){
 const q=S.train,c=roadArt(),h=c.height,put=(img,x,s,a,b,flip)=>{const n=img.height;for(let y=a-((a-s)%n+n)%n;y<b;y+=n){const t=Math.max(a,y),l=Math.min(b,y+n)-t;if(l>0){if(flip){g.save();g.translate(x-ox+img.width,0);g.scale(-1,1);g.drawImage(img,0,t-y,img.width,l,0,t-oy,img.width,l);g.restore()}else g.drawImage(img,0,t-y,img.width,l,x-ox,t-oy,img.width,l)}}},s=Math.round(q.s);
 put(c,0,s%h,oy-4,oy+VH+4);
 if(!MP.depart)return;const top=Math.max(oy-4,(ROWS-26)*TS+s),end=oy+VH+4;if(top>=end)return;put(standArt(),0,s,top,end);put(standArt(),15*TS,s,top,end,true);
}
/* lamps beside the line. Each one throws its light through the windows as it goes by */
function passingLamps(ox,oy){
 const q=S.train;if(q.calm)return;
 for(const e of[0,1]){const n=RIDE.lamp*2,x=e?15.8*TS:2.9*TS;for(let y=(q.s+e*RIDE.lamp)%n-n;y<oy+VH+120;y+=n){if(y<oy-120)continue;spot('#ffd9a0',x-ox,y-oy,46,.34);
  for(const w of WINS){if((w.nx<0)!==!!e||Math.abs(y-w.cy)>96)continue;const a=1-Math.abs(y-w.cy)/96,u=w.cy-(y-w.cy)*.45;for(let i=0;i<3;i++)spot('#ffd9a0',w.cx+w.nx*(24+i*20)-ox,u-(y-w.cy)*.12*i-oy,26+i*6,.24*a*(1-i*.22))}}}
 g.globalAlpha=1;
}
