/* one tile of open country: grass, or snow in the holidays */
function openGround({R,r,pick,X_},X,Y){
   if(X_){R(X,Y,TS,TS,pick(['#a9bccf','#a3b6ca','#b0c2d3']));for(let i=0;i<5;i++)R(X+(r()*20|0),Y+(r()*22|0),4,1,pick(['#c4d3e0','#93a7bd']));if(r()<.2){const a=X+4+(r()*10|0),b=Y+8+(r()*6|0);R(a,b+2,8,3,'#3a4048');R(a-1,b,10,3,'#dbe6ef')}}
   else{R(X,Y,TS,TS,pick(['#1d2a22','#1b2720','#1f2d24']));
    for(let i=0;i<7;i++){const a=X+(r()*22|0),b=Y+(r()*20|0);R(a,b,1,3,'#2c4030');R(a+1,b+1,1,2,'#35503a')}
    if(r()<.18){const a=X+4+(r()*10|0),b=Y+6+(r()*8|0);R(a,b,6,4,'#3a4048');R(a,b,6,1,'#565e68')}
    if(r()<.3){const a=X+(r()*18|0),b=Y+(r()*18|0);R(a,b,3,2,pick(['#6b4a24','#7a5a28','#54381e']));R(a+3,b+1,1,1,'#3a2a18')}}
}
/* static map, drawn once per power state and per set of looks */
function buildMap(power){
 const c=mkc(MW,MH),g=c.getContext('2d'),r=seeded(77),X_=CFG.holiday;
 const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const pick=a=>a[r()*a.length|0];
 const WC=MP.walls;
 /* a thing on the wall hangs at the middle of its height. K.up is how much taller than one tile that wall is */
 const on=(x,y,fn)=>{const u=riseAt(MP.flip?COLS-1-x:x,y);K.up=u;K.tx=x;K.ty=y;fn(x*TS,y*TS+8-(u>>1))},K={g,R,pick,r,X_,on,power,slantOut:(x,y)=>SL.some(q=>q.t<0&&((q.Vx===x&&q.y===y&&q.tip)||(q.x===x&&q.Hy===y&&q.out))),slant:(x,y)=>slanted(SL,MP.flip?COLS-1-x:x,y)},faces=[];
 /* the ground outside, one tile at a time */
 const ground=(x,y)=>{const X=x*TS,Y=y*TS;
   if(MP.ground&&MP.ground(K,X,Y,x,y))return;
   openGround(K,X,Y)};
 const SL=slants();
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
  const ch=at(x,y),X=x*TS,Y=y*TS;
  if(ch===','){if(!MP.moving)ground(x,y);continue}
  const rm=roomOf(x,y);
  if(isFloor(ch)||ch==='o'||ch==='O'){
   if(ch===':'||(isDoor(ch)&&!(MP.deep&&ch==='a')))doorway(K,x,y,X,Y);else MP.floor(K,rm,X,Y,x,y);
   if(MP.deep&&ch==='a'){R(X,Y,TS,TS,'#3b332c');for(let i=0;i<4;i++)R(X+2,Y+3+i*6,20,1,'#544a40')}
  }else if(MP.edge&&MP.edge(K,x,y,X,Y)){}else if(skyWall(x,y)){ground(x,y);if(ch!=='W'){if(openAt(x,y+1))faces.push([x,y,X,Y,MP.walls[roomOf(x,y+1)]]);else if(openAt(x,y-1)&&outAt(x,y+1))ledgeNear(K,X,Y,x);else ledgeSide(K,x,y,X,Y)}}else{
   const below=at(x,y+1),face=below!=='#'&&(isFloor(below)||below==='o'||below==='O'),W=WC[roomOf(x,face?y+1:y)];
   wallTop(K,x,y,X,Y);
   if(face)faces.push([x,y,X,Y,W]);
  }
 }
 const turned=fn=>{if(!MP.flip)return fn();g.save();g.translate(MW,0);g.scale(-1,1);fn();g.restore()};
 slantBase(K,SL,ground);
 /* what runs on outside the walls: a railway, or a zombie's tunnel */
 if(MP.outside||MP.under){g.save();g.beginPath();for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(at(x,y)===',')g.rect(x*TS,y*TS,TS,TS);g.clip();if(MP.under)for(const w of WINS)if(!isPit(w))burrow(K,w);if(MP.outside)turned(()=>MP.outside(K));g.restore()}
 const inside=(fn)=>{g.save();g.beginPath();for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const q=at(x,y);if(isFloor(q)||q==='o'||q==='O')g.rect(x*TS,y*TS,TS,TS)}for(const q of SL)for(const f of slantFloor(q))g.rect(...f);g.clip();fn();g.restore()};
 /* floor markings, all flat, so nobody walks through anything solid */
 inside(()=>{
  turned(()=>MP.flat(K));
  /* uneven wear across every floor */
  const n=mkc(COLS*2,ROWS*2),q=n.getContext('2d');for(let i=0;i<n.width*n.height;i++){q.fillStyle=`rgba(${r()<.5?'0,0,0':'255,236,200'},${r()*.08})`;q.fillRect(i%n.width,i/n.width|0,1,1)}
  g.imageSmoothingEnabled=true;g.drawImage(n,0,0,MW,MH);g.imageSmoothingEnabled=false;
  /* papers and rubble */
  const kinds=litterOf();if(!MP.woods)for(let i=0,n=COLS*ROWS/20|0;i<n;i++){const x=72+r()*(MW-144)|0,y=80+r()*(MH-168)|0;if(r()<.42)LITTER[pick(kinds)](R,x,y);else{R(x,y,3,2,pick(['#d8d0b8','#3a3230','#8a8577']));R(x+3,y+1,1,1,'#2a2523')}}
  if(CFG.blood)for(const[x,y]of MP.blood)for(let i=0;i<9;i++)R(x*TS+i*3+(r()*5|0),y*TS+(r()*9|0),4-(i>>2),2,'#5a1d1a88');
 });
 /* soft shade where floors meet walls and furniture */
 const solid=(x,y)=>!isFloor(at(x,y))&&!(MP.glass&&at(x,y)==='o')&&!onTube(x,y); // glass that can break leaves no shade behind
 /* outdoors, only a hut's walls throw this shade. A fence, a tent or a rock has its own shadow, not a square one */
 const shady=MP.woods?(x,y)=>solid(x,y)&&!'oO'.includes(at(x,y))&&hutWall(x,y):solid;
 inside(()=>softShade(g,shady,SL));
 if(!MP.woods)for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++){if(solid(x,y)||SL.some(q=>q.fill&&q.x===x&&q.y===y))continue;const X=x*TS,Y=y*TS;
  for(const[w,a]of[[2,.22]]){g.fillStyle=`rgba(5,4,12,${a})`;if(solid(x,y-1))g.fillRect(X,Y,TS,w);if(solid(x,y+1))g.fillRect(X,Y+TS-w,TS,w);if(solid(x-1,y))g.fillRect(X,Y,w,TS);if(solid(x+1,y))g.fillRect(X+TS-w,Y,w,TS)}}
 /* wall faces, as tall as a person. They go over the floor's shade, since they stand in front of it */
 const face=(x,y)=>{const X=x*TS,Y=y*TS,W=MP.walls[roomOf(x,y+1)];if(skyWall(x,y))return ledgeFace(K,X,Y,x);const up=riseAt(x,y),T=Y+8-up;R(X,T-1,TS,1,'#0d0b10');R(X,T,TS,up+16,W);
  g.save();g.beginPath();g.rect(X,T+4,TS,up+4);g.clip();if(MP.plain)MP.plain(K,roomOf(x,y+1),X,T,W,up+4);else for(const o of[10,20])MP.wall(K,roomOf(x,y+1),X,Y-o,W,x);R(X,T,TS,up+8,'#0b091426');g.restore();
  R(X,T,TS,3,shade(W,1.4));R(X,T+3,TS,1,shade(W,.55));
  MP.wall(K,roomOf(x,y+1),X,Y,W,x);R(X,Y+20,TS,4,shade(W,.5));R(X,Y+20,TS,1,shade(W,.85));
  /* a frame where the wall stops at a doorway */
  for(const[a,b]of[[-1,0],[1,20]])if(gap(x+a,y)){R(X+b,T,4,up+16,'#0d0b10');R(X+b+(a<0?0:1),T,3,up+16,trimOf());R(X+b+(a<0?0:1),T,1,up+16,shade(trimOf(),1.4))}};
 for(const[x,y]of faces)slanted(SL,x,y)?within(g,straight(SL,x,y,y*TS-30,TS+30),()=>face(x,y)):face(x,y);
 slantFace(K,SL,face);slantTop(K,SL,skyWall);
 /* furniture */
 const B=(x,y,w,h,col,k=1.25)=>{R(x,y,w,h,'#0d0b10');R(x+1,y+1,w-2,h-2,col);R(x+1,y+1,w-2,1,shade(col,k));R(x+1,y+h-3,w-2,2,shade(col,.6))};
 const gift=(x,y,w,h,a,b)=>{B(x,y,w,h,a,1.4);R(x+(w>>1)-1,y+1,2,h-2,b);R(x+1,y+(h>>1)-1,w-2,2,b);R(x+(w>>1)-4,y-2,3,3,b);R(x+(w>>1)+1,y-2,3,3,b)};
 K.B=B;K.gift=gift;turned(()=>MP.furn(K));
 /* moonlight through windows. The house in Daybreak has mornings, so drawBeams does it there */
 if(!MP.under&&!MP.hide)for(const w of WINS){if(skyWall(w.x,w.y))continue;const px=w.ny!==0;for(let i=0;i<46;i++){g.fillStyle=`rgba(130,175,235,${.2*(1-i/46)})`;const h=9+i*.3|0,cx=w.cx+w.nx*(12+i),cy=w.cy+w.ny*(12+i);
  px?g.fillRect(cx-h,cy,h*2,1):g.fillRect(cx,cy-h,1,h*2)}}
 /* things hung on the walls */
 turned(()=>MP.hang(K));
 if(X_){
  const wreath=(x,y)=>{R(x-6,y-4,12,9,'#2f7a48');R(x-4,y-6,8,13,'#2f7a48');R(x-5,y-4,3,2,'#4fa368');R(x+1,y-5,3,2,'#4fa368');R(x-2,y-2,4,5,'#1b1820');R(x-3,y+4,6,3,'#c8302c');R(x-5,y,2,2,'#ff4a3d');R(x+4,y-1,2,2,'#ff4a3d')};
  turned(()=>MP.festive(K,wreath));
  let px=null;for(const[x,y]of BULBS){if(px&&x-px[0]<=9){R(px[0]+1,Math.max(y,px[1])-2,8,1,'#1d3a26')}R(x,y-2,1,1,'#1d3a26');px=[x,y]}
 }
 /* window frames */
 pits(K,WINS);for(const w of WINS){if(isPit(w))continue;if(skyWall(w.x,w.y)){ledgeGap(K,w);continue}const X=w.x*TS,Y=w.y*TS;if(MP.front&&w.x===MP.front[0]&&w.y===MP.front[1]){entrance(K,...MP.front);continue}if(MP.woods&&!MP.hut.includes(w.room))continue;if(MP.under){R(X,Y,TS,TS,'#3a322c');for(let i=0;i<6;i++){R(X+(i*9)%20,Y+(i%2?0:20),6,4,shade('#5a4a40',.8+i*.07));R(X+(i%2?0:20),Y+(i*7)%20,4,5,shade('#5a4a40',.75+i*.06))}R(X+3,Y+3,18,18,'#0b080a');R(X+5,Y+4,13,3,'#1c1412');continue}windowArt(K,w)}
 if(MP.sky)for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(openAt(x,y-1)&&solidAt(x,y)&&skyWall(x,y)&&outAt(x,y+1))within(g,straight(SL,x,y,y*TS-20,40),()=>ledgeRail(K,x*TS,y*TS));
 if(MP.holes)turned(()=>MP.holes(K));
 /* wall items */
 for(const it of ITEMS){const X=it.x*TS,Y=it.y*TS;
  if(WALLGUN[it.c]){R(X-2,Y+3,28,20,'#1c1a20');R(X-1,Y+4,26,18,'#2b2830');g.drawImage(chalk[WALLGUN[it.c]],0,0,28,16,X-2,Y+2,28,16);num(g,GUNS[WALLGUN[it.c]].cost,it.cx,Y+17)}
  else if(PERK[it.c]){const p=PERK[it.c],on=power||it.c==='R',C=on?p.c:shade(p.c,.45);
   B(X+1,Y-8,22,33,C,1.5);R(X+3,Y-6,18,9,on?'#fff2c4':'#4a4640');g.fillStyle=C;
   const ic={H:[[8,-5,8,3],[9,-2,6,3],[11,1,2,1]],Q:[[7,-4,3,6],[11,-5,3,7],[15,-4,2,6]],D:[[7,-4,4,2],[7,-1,4,2],[13,-4,4,2],[13,-1,4,2]],F:[[7,-5,4,5],[7,0,9,2]],R:[[11,-5,2,7],[8,-3,8,2]]}[it.c];
   for(const q of ic)g.fillRect(X+q[0],Y+q[1],q[2],q[3]);
   R(X+4,Y+5,10,11,shade(C,.6));for(let i=0;i<3;i++)R(X+5+i*3,Y+7,2,7,on?'#e8f6ff':'#6a6f76');R(X+16,Y+6,4,5,'#1a1a20');if(on)R(X+17,Y+7,2,1,'#7dffa0');R(X+4,Y+18,16,3,'#15131a')}
  else if(it.c==='G'){B(X+2,Y-4,20,28,'#6b7078');R(X+5,Y,14,3,'#d8b03a');R(X+7,Y,3,3,'#1a1a20');R(X+13,Y,3,3,'#1a1a20');R(X+10,Y+6,4,13,'#1c1f26');R(X+9,power?Y+5:Y+14,6,5,power?'#5dff8a':'#d23a2c')}
  else if(it.c==='U'){B(X-2,Y-2,28,26,'#4a3a6b',1.5);R(X,Y+1,24,8,power?'#7a4fd0':'#352a4d');if(power){R(X+3,Y+3,4,4,'#ffd257');R(X+17,Y+3,4,4,'#6bffd8')}R(X+2,Y+12,20,3,'#9aa3b2');R(X+9,Y+9,6,3,'#c9cfd8');R(X+4,Y+17,4,5,'#2a2140');R(X+16,Y+17,4,5,'#2a2140')}
 else if(it.c==='A')benchArt((x,y,w,h,q)=>R(X-1+x,Y-9+y,w,h,q));
 }
 return c;
}
const bg=p=>BGS[p]||(BGS[p]=(()=>{const c=buildMap(!!p);surface(c);
 /* steady lamps warm the room once, here, instead of on every frame */
 if(p){const g=c.getContext('2d'),cut=MP.moving?mkc(MW,MH):null;if(cut)cut.getContext('2d').drawImage(c,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=.1;for(const L of LAMPS)if(!L[2])g.drawImage(tint('#ffb45a'),L[0]*TS-88,L[1]*TS-88,176,176);/* the ground beside a moving train shows through this picture, so nothing may be added there */if(cut){g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(cut,0,0)}}return c})());
