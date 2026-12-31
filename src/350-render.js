/* ===== 8. Rendering ===== */
const stage=$('stage'),cv=$('cv'),ctx=cv.getContext('2d');let CW=0,CH_=0,DPR=1,Z=2,VW=180,VH=300,EW=180,EH=300,wc=mkc(8,8),g=wc.getContext('2d'),lc=mkc(8,8),lg=lc.getContext('2d');
function resize(){const r=stage.getBoundingClientRect();CW=r.width;CH_=r.height;if(CW<2||CH_<2)return;DPR=Math.min(2,window.devicePixelRatio||1);{const n=CW>900?3:2;Z=CFG.wide?n===3?2:1.5:n;EW=Math.ceil(CW/n);EH=Math.ceil(CH_/n)}
 cv.width=Math.round(CW*DPR);cv.height=Math.round(CH_*DPR);VW=Math.ceil(CW/Z);VH=Math.ceil(CH_/Z);wc.width=VW;wc.height=VH;lc.width=Math.ceil(VW/4)+2;lc.height=Math.ceil(VH/4)+2;if(S)camera();dirty=true}
new ResizeObserver(resize).observe(stage);
/* cam is what you see, VW by VH. eye is the normal view, EW by EH, whatever the Wider view setting says.
   Everything that decides who shoots or spits asks eye, so the setting shows more and changes no rule */
function lookFrom(c,w,h){const p=mode==='scene'?SCENE.eye:S.p,[a,b]=MP.floors[floorAt(p.y)],t=a*TS,H=(b-a)*TS;c.x=w>=MW?-(w-MW>>1):Math.round(clamp(p.x-w/2,0,MW-w));c.y=h>=H?t-(h-H>>1):Math.round(clamp(p.y-12-h/2,t,t+H-h))}
function camera(){lookFrom(S.cam,VW,VH);lookFrom(S.eye,EW,EH)}
/* the picture a zombie shows right now */
const zPic=z=>chr(z.k,z.v,z.face,(z.anim*2|0)&7,{n:numOf(z),run:z.fast?2:z.loot?1:0,plate:z.plate>0,bare:swipeAt(z)>=0,pose:z.jerk>S.t&&z.jerk<S.t+.2&&z.st==='hunt'?'hit':''});
function drawZ(z,ox,oy){
 if(stairClip(z.dip,oy)){const l=z.dip;z.dip=null;drawZ(z,ox,oy);z.dip=l;g.restore();return}
 if(z.k==='boss')return drawBoss(z,ox,oy);if(z.st==='tube')return;
 let x=Math.round(z.x-ox),y=Math.round(z.y-oy-(z.hop||0));if(x<-24||x>VW+24||y<-8||y>VH+50)return;
 const lunge=z.atk>0?Math.round(Math.sin(clamp(1-z.atk/.4,0,1)*PI)*4):0;
 if(z.st==='rise'&&!z.ride){const q=1-z.t/.8,h=Math.max(1,Math.round(50*q)),c=chr(z.k,z.v,z.w.nx?2:z.w.ny<0?1:0,0,{n:numOf(z),run:z.fast?2:0,plate:z.plate>0}).c;g.save();g.beginPath();g.rect(x-PX,y-60,PW,62);g.clip();flipped(g,c,x,y+2-h,z.w.nx<0);g.restore();g.fillStyle='#3a3026';g.fillRect(x-10,y-1,20,4);g.fillStyle='#51432f';g.fillRect(x-7,y-2,5,2);g.fillRect(x+2,y-2,6,2);return}
 if(lunge&&S){const a=Math.atan2(S.p.y-z.y,S.p.x-z.x);x+=Math.round(Math.cos(a)*lunge);y+=Math.round(Math.sin(a)*lunge)}
 if(z.st==='hunt'){g.fillStyle='#0006';g.fillRect(x-8,y-2,16,4);g.fillRect(x-6,y-3,12,6)}
 if(z.k==='hound'){const f=dog(CFG.holiday?1:0,(z.anim|0)&3),c=z.hit>0?f.w:f.c,W=c.width;if(z.flip){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-(W>>1),y-c.height+3);g.restore()}else g.drawImage(c,x-(W>>1),y-c.height+3)}
 else{const f=zPic(z);flipped(g,z.hit>.035?f.w:f.c,x,y-PY,z.flip&&z.face===2)}
 if(z.spit&&z.st!=='rise'){const w=z.wind>0?3:0;g.fillStyle='#2f5a1a';g.fillRect(x-4-w/3,y-21-w,8+w,7+w);g.fillStyle=z.wind>0?'#e0ffb0':'#8ae04a';g.fillRect(x-3-w/3,y-20-w,6+w,5+w)}
 if(z.hp<z.max&&z.st==='hunt'&&z.max>300){g.fillStyle='#000';g.fillRect(x-8,y-37,16,3);g.fillStyle='#d23a2c';g.fillRect(x-7,y-36,Math.max(1,14*z.hp/z.max|0),1)}
}
/* the dead jerk, give way at the knees, topple away from the shot, lie there a moment, then fade */
function drawFall(o,ox,oy){
 if(stairClip(o.dip,oy)){const l=o.dip;o.dip=null;drawFall(o,ox,oy);o.dip=l;g.restore();return}
 const q=clamp((o.l-o.t)/.28,0,1),e=q*q,x=Math.round(o.x-ox+Math.cos(o.a)*o.sl*q),y=Math.round(o.y-oy+Math.sin(o.a)*o.sl*q);if(x<-40||x>VW+40||y<-40||y>VH+40)return;
 g.globalAlpha=Math.min(1,o.t/.6);g.save();
 if(o.k==='hound'){g.translate(x,y);g.scale(o.fl?-1:1,1-e*.55);g.drawImage(dog(CFG.holiday?1:0,0).c,-15,-23)}
 else{const t=o.l-o.t,u=clamp((t-.16)/.34,0,1)**2;g.translate(x,y-1-u*2);g.rotate(o.dir*u*PI/2);if(o.fl&&o.f===2)g.scale(-1,1);g.drawImage(chr(o.k,o.v,o.f,2,{n:o.n,run:o.fast?2:0,plate:o.pl,pose:t<.08?'hit':u<.5?'buckle':'lie'}).c,-PX,1-PY+u*8)}
 g.restore();g.globalAlpha=1;
}
/* ---- light and air, all worked out from the clock, so none of it needs saving ---- */
const faulty=L=>{const q=Math.sin(S.t*1.3+L[0])+Math.sin(S.t*3.1+L[1]);return q>1.45?((S.t*22|0)&1?.25:.8):q<-1.7?.5:1};
const spot=(q,x,y,r,a)=>{if(x<-r||x>VW+r||y<-r||y>VH+r)return;g.globalAlpha=a;g.drawImage(tint(q),x-r,y-r,r*2,r*2)};
function ambience(ox,oy,T,pow){
 if(pow)for(const L of LAMPS)if(L[2])spot('#ffb45a',L[0]*TS-ox,L[1]*TS-oy,88,.1*faulty(L));
 for(const i of ITEMS){const c=PERK[i.c]?PERK[i.c].c:i.c==='U'?'#8a5cff':i.c==='A'?'#ffb14a':i.c==='G'?(pow?'#5dff8a':'#ff4a3a'):0;if(c&&(pow||i.c==='R'||i.c==='G'||i.c==='A'))spot(c,i.cx-ox,i.cy+8-oy,i.c==='G'?22:38,.34+.07*Math.sin(T*2.4+i.x))}
 {let i=0;const f=MP.hide?1-(MP.mix||0):1;for(const[q,x,y,r,a]of MP.glows)spot(q,x*TS-ox,y*TS-oy,r,f*(FIRELIGHT[q]&&!REDUCE.matches?a*(.75+.5*flicker(T,++i)):a))}
 if(MP.f)for(const[k,x,y,w]of MP.f)if(k==='mast'&&!REDUCE.matches){const b=beacon(T);if(b)spot('#ff4a3a',(MP.flip?MW-(x+w/2)*TS:(x+w/2)*TS)-ox,y*TS-73-oy,30,.6*b)}
 /* eyes in the dark */
 if(S.camp)campGlow(ox,oy);g.globalAlpha=.85;g.fillStyle='#ffcf3d';for(const z of S.z){if(z.k==='hound'||z.k==='boss'||z.st==='rise'||z.st==='tube'||z.face===1||z.hit>0)continue;const e=zPic(z).eyes;if(!e||hiddenAt(z,z.y-(z.hop||0)+e[1]))continue;const x=Math.round(z.x-ox),y=Math.round(z.y-oy-(z.hop||0))+e[1];g.fillStyle=z.fast?'#ff4a34':'#ffcf3d';if(z.face===0){g.fillRect(x+e[0],y,2,1);g.fillRect(x+e[2],y,2,1)}else g.fillRect(z.flip?x-e[0]-2:x+e[0],y,2,1)}
 /* dust */
 g.fillStyle='#cfd8e8';for(let i=0;i<16;i++){const x=wrap(i*97.3+T*(3+i%4)+Math.sin(T*.5+i)*9-ox,VW),y=wrap(i*61.7+T*(1.5+i%3)+Math.cos(T*.4+i*2)*7-oy,VH);g.globalAlpha=.16+.12*Math.sin(T+i);g.fillRect(x|0,y|0,1,1)}
 if(CFG.holiday){
  const bulb=(x,y,i)=>{if(x<-4||x>VW+4||y<-4||y>VH+4)return;const on=((T*1.4|0)+i)%3!==0;g.fillStyle=XC[i%5];g.globalAlpha=on?1:.3;g.fillRect(x,y-1,2,2);if(on){g.globalAlpha=.16;g.drawImage(tint(XC[i%5]),x-7,y-8,16,16)}};
  for(let i=0;i<BULBS.length;i++)bulb(BULBS[i][0]-ox,BULBS[i][1]-oy,i);
  /* the tree's lights stay off while someone stands in front of it */
  const p=S.p,front=p.y>TREEAT.y&&Math.abs(p.x-TREEAT.x)<26&&p.y<TREEAT.y+34;if(!front)TREEB.forEach(([x,y],i)=>bulb(TREEAT.x-20+x-ox|0,TREEAT.y-60+y-oy|0,i));spot('#ffd98a',TREEAT.x-ox,TREEAT.y-30-oy,40,.14)}
 g.globalAlpha=1;
}
/* drifting specks are placed in the world but wrapped to the view, so a bigger map costs nothing extra */
const wrap=(v,m)=>(v%m+m)%m;
/* snow falls only over the ground outside */
function outside(ox,oy,T){
 if(CFG.holiday&&!MP.under){g.fillStyle='#eef5fb';g.globalAlpha=.8;
  for(let i=0,n=VW*VH*.0011|0;i<n;i++){const X=wrap(i*71.3+Math.sin(T*.8+i)*5+T*4-ox,VW),Y=wrap(i*43.9+T*(16+i%5*5)-oy,VH);if(at((X+ox)/TS|0,(Y+oy)/TS|0)!==',')continue;g.fillRect(X|0,Y|0,i%7?1:2,i%7?1:2)}
  g.globalAlpha=1}
 /* on a very tall screen, hide the other floor */
 if(MP.floors.length>1){const f=MP.floors[floorAt(S.p.y)],a=f[0]*TS-oy,b=f[1]*TS-oy;g.fillStyle='#0b0d12';if(a>0)g.fillRect(0,0,VW,a);if(b<VH)g.fillRect(0,b,VW,VH-b)}
}

/* the dark corners and the hurt frame, scaled once to the size of the view and added to the small picture, not the full screen */
let EDGE=[],edgeK='';
function edges(hurt){
 const k=VW+'x'+VH;if(k!==edgeK){edgeK=k;EDGE=[VIG,HURT].map(q=>{const c=mkc(VW,VH);c.getContext('2d').drawImage(q,0,0,VW,VH);return c})}
 g.drawImage(EDGE[0],0,0);if(hurt>.05){g.globalAlpha=hurt*.75;g.drawImage(EDGE[1],0,0);g.globalAlpha=1}
}
/* in Daybreak you can be somebody else */
const meLook=()=>{const v=S.camp?FOLK[S.camp.me].v:-1;return v<0?['player',0]:['friend',v]};
function drawP(ox,oy){
 const p=S.p,x=Math.round(p.x-ox),y=Math.round(p.y-oy),w=S.guns[S.cur];if(p.inv>0&&(S.t*12|0)&1)return;
 g.fillStyle='#0007';g.fillRect(x-8,y-2,16,4);g.fillRect(x-6,y-3,12,6);
 const a=((Math.round(p.ang/(TAU/16))%16)+16)%16,up=a>8,[k,v]=meLook(),armed=mode!=='scene',still=!p.moving,by=still&&Math.sin(S.t*2.4)>.35?1:0,dx=p.face===2?p.flip?-2:2:0,
  gun=()=>{if(!armed)return;const kick=S.muz>0&&w.id!=='arc';holdGun(g,x,y,a,p.face,p.flip,wears(k,v),w.id,w.m,by,kick);if(kick){const A=a*TAU/16,q=REACHG[w.id],mx=x+dx+Math.cos(A)*q|0,my=y-13+Math.sin(A)*q|0;g.fillStyle='#ff9a3a';g.fillRect(mx-4,my-3,8,6);g.fillRect(mx-3,my-4,6,8);g.fillStyle='#fff6c8';g.fillRect(mx-2,my-2,5,4)}};
 if(up)gun();
 flipped(g,chr(k,v,p.face,still?0:(p.anim*2|0)&7,{gun:armed,still,breath:by,blink:still&&S.t%3.7<.12}).c,x,y-PY,p.face===2&&p.flip);
 if(!up)gun();if(!armed)return;
 g.fillStyle='#000';g.fillRect(x-11,y+4,22,4);g.fillStyle=p.hp/p.maxHp>.4?'#6fe08a':'#ff5a4a';g.fillRect(x-10,y+5,Math.max(0,Math.round(20*p.hp/p.maxHp)),2);
 for(let i=0;i<S.armor;i++){g.fillStyle='#000';g.fillRect(x-11+i*11,y+8,11,4);g.fillStyle='#8fc4f0';g.fillRect(x-10+i*11,y+9,9,2)}
}
const SORT=[],NOBOX={cx:-9e3,cy:-9e3,y:20};
function render(){
 if(CW<2||CH_<2)return;if(S.fly&&(mode==='scene'||mode==='dead')&&drawRescue())return;camera();const ox=S.cam.x,oy=S.cam.y,sh=CFG.shake?S.shake:0,sx=Math.round((rnd()-.5)*sh),sy=Math.round((rnd()-.5)*sh),T=S.t;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#0b0d12';g.fillRect(0,0,VW,VH);g.translate(sx,sy);
 const pow=S.power&&!(S.powT>0&&(S.powT*14|0)&1);if(S.train)drawRoad(ox,oy);g.drawImage(bg(pow?1:0),-ox,-oy);if(MP.term){g.fillStyle='#7dffc0';const i=(T*3|0)%12;if((T*2|0)&1)g.fillRect(MP.term[0]*TS+17+i-ox,MP.term[1]*TS+10-oy,2,1)}
 if(S.flood)drawWater(ox,oy);drawMoving(ox,oy,pow);
 for(const o of FXP.st)if(o.on){g.globalAlpha=Math.min(.6,o.t/8);g.fillStyle=o.c;const x=o.x-ox,y=o.y-oy,s=o.s;const q=splat(o.c,s,(o.x*7+o.y)%4);g.drawImage(q,x-(q.width>>1),y-(q.height>>1))}g.globalAlpha=1;
 drawBlood(ox,oy);if(S.oil.length)drawOil(ox,oy);drawHazFloor(ox,oy);drawCreatureFloor(ox,oy);drawFire(ox,oy);
 for(const q of PINS)if(q.down)drawPin(q,ox,oy);
 for(const o of FXP.co)if(o.on)drawFall(o,ox,oy);
 if(MP.tower)drawTower(ox,oy);if(MP.tubes)drawTubesFloor(ox,oy);drawMic(ox,oy);if(MP.rail){drawGates(ox,oy);drawCarts(ox,oy)}if(MP.track)drawCarts(ox,oy);if(MP.deep)drawExit(DOORS.a,ox,oy);else drawDoors(Object.keys(DOORS),ox,oy);
 drawKey(ox,oy);drawVault(ox,oy);drawJob(ox,oy);drawMachine(ox,oy);drawLocker(ox,oy);drawBench(ox,oy);drawSmith(ox,oy);drawCamp(ox,oy);
 for(const q of S.warn){g.fillStyle=(q.t*16|0)&1?'#ffd86b':'#ff8a2a';const r=4+(1-q.t)*10|0,x=q.x-ox|0,y=q.y-oy|0;g.fillRect(x-r,y-1,r*2,2);g.fillRect(x-1,y-r,2,r*2)}
 for(const z of S.z)if(z.st!=='hunt'&&z.st!=='climb')drawZ(z,ox,oy);
 for(const w of WINS)drawWindow(g,w,ox,oy);
 const claws=S.z.filter(z=>swipeAt(z)>=0);for(const z of claws)drawArms(g,z,ox,oy);
 const B=S.box,bs=BOXES[B.spot]||NOBOX,bx=bs.cx-ox,by=bs.cy-oy;drawBox(CFG.holiday?1:0,B.state==='idle'?0:1,bx|0,by|0);if(B.state==='idle')num(g,boxCost(),bx,by+12);
 for(const z of S.z)if(z.stun>0){const a=S.t*8,x=z.x-ox,y=z.y-oy-39-(z.dip?z.hop:0);if(hiddenAt(z,y+oy))continue;g.fillStyle='#ffe36b';for(let i=0;i<3;i++)g.fillRect(x+Math.cos(a+i*2.1)*8|0,y+Math.sin(a+i*2.1)*3|0,2,2)}
 castShadows(ox,oy);SORT.length=0;for(const z of S.z)if(z.st==='hunt'||z.st==='climb')SORT.push(z);SORT.push(S.p);if(S.pair)for(const q of S.pair.folk)SORT.push(q);for(const q of PINS)if(!q.down)SORT.push(q);if(CFG.holiday)SORT.push(TREEAT);if(S.tubes)for(const q of S.tubes)if(q.st!==2)SORT.push(q);SORT.sort((a,b)=>a.y-b.y);
 for(const e of SORT)e.who?drawPerson(e,ox,oy):e.pin?drawPin(e,ox,oy):e.tube?drawTube(e,ox,oy):e.tree?g.drawImage(TREE,e.x-20-ox|0,e.y-60-oy|0):e===S.p?mode==='dead'?deadP(ox,oy):(drawP(ox,oy),drawFolk(ox,oy),wade(e,ox,oy)):(drawZ(e,ox,oy),wade(e,ox,oy));
 for(const z of claws){if(z.w.ny<=0)drawArms(g,z,ox,oy,true);drawRakes(g,z,ox,oy)}
 for(const z of S.z)if(z.fire>0&&!z.dead){const x=z.x-ox|0,y=z.y-oy-(z.dip?z.hop:0)|0;if(hiddenAt(z,y+oy-9))continue;flame(x-5,y-4,11,1);flame(x+5,y-9,13,2);flame(x,y-19,9,3)}
 for(const n of S.nades){const x=n.x-ox|0,y=n.y-oy-(n.z||0)|0;if(n.m){const k=(S.t*16|0)&1;g.fillStyle='#0d0b10';g.fillRect(x-4,y-9,8,12);g.fillStyle='#3f7a4a';g.fillRect(x-3,y-5,6,7);g.fillRect(x-1,y-8,2,3);g.fillStyle='#ff8a2a';g.fillRect(x-2,y-13-k,4,5+k);g.fillStyle='#ffd86b';g.fillRect(x-1,y-11,2,3);continue}g.fillStyle='#0006';g.fillRect(x-3,(n.y-oy|0)-1,6,2);g.fillStyle='#0d0b10';g.fillRect(x-4,y-7,8,9);g.fillStyle=n.t>.6&&(n.t*20|0)&1?'#ff6b5e':'#6f8a45';g.fillRect(x-3,y-5,6,6);g.fillStyle='#c9cfd8';g.fillRect(x-1,y-7,3,2)}
 drawCrowns(ox,oy);if(MP.yard||MP.track)drawCartsAir(ox,oy);drawHazAir(ox,oy);
 drawDrops(ox,oy);for(const o of FXP.part)if(o.on){g.fillStyle=o.c;g.fillRect(o.x-ox|0,o.y-oy-o.z|0,o.s,o.s)}
 /* light: darkness with cached lamp mask and a player light cut out */
 lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.clearRect(0,0,lc.width,lc.height);{const a=(MP.amb||(pow?1.08-(MP.dark||.5):MP.deep?.12:.28))*255,q=MP.tone||AMB();lg.fillStyle=`rgb(${q.map(v=>v*a|0).join()})`}lg.fillRect(0,0,lc.width,lc.height);
 lg.globalCompositeOperation='lighter';if(!dark()&&!lightsOut())lampLight(pow?1:0,ox,oy);
 const cut=(x,y,r,a,q='#ffeed2')=>{lg.globalAlpha=a;lg.drawImage(tint(q),(x-ox-r)/4,(y-oy-r)/4,r/2,r/2)};
 if(!MP.notorch)torch(ox,oy);fireLight(cut);sunYard(ox,oy);for(const z of S.z)if(z.st!=='hunt')cut(z.x,z.y-14,34,.42,'#a9bce6');for(const b of S.boom)cut(b.x,b.y,b.r*2.4,b.t/b.l,pale(b.c));for(const q of S.pu)cut(q.x,q.y,34,.8);for(const z of S.z)if(z.k==='hound')cut(z.x,z.y-8,38,.8,'#ffa860');else if(z.k==='boss')cut(z.x,z.y-20,70,z.under?.35:.8);for(const q of S.pud)cut(q.x,q.y,40,.6,pale(PUD[q.k].c));for(const q of S.fire)cut(q.x,q.y,104,Math.min(.9,q.t),'#ffb068');if(S.mach)cut(S.mach.x,S.mach.y-26,58,.85,'#a8ffdc');if(S.bench)cut(S.bench.x,S.bench.y-24,50,.8,'#ffdca8');if(S.vault)cut(S.vault.x,S.vault.y-26,48,.55,'#ffdca8');if(S.smith)cut(S.smith.x,S.smith.y-24,56,.85,'#cdb8ff');if(S.job&&S.job.k==='fires')for(const q of S.job.spots)if(q.on)cut(q.x,q.y-14,118,.85,'#ffb878');if(S.job&&!S.job.done&&!S.job.over)for(const q of S.job.spots)if(!q.on)cut(q.x,q.y-14,44,.85);
 {const q=stray()||S.camp&&S.relic;if(q)cut(q.x,q.y-16,60,.8)}
 for(const L of LAMPS)if(L[2]){if(!CFG.fx){cut(L[0]*TS,L[1]*TS,150,(pow?.52:.12)*faulty(L),LAMPC());continue}const F=LIGHTS.f||(LIGHTS.f=new Map()),x=L[0]*TS,y=L[1]*TS;if(!F.has(L))F.set(L,lampArt(x,y,150,LAMPC()));if(x-ox>-150&&x-ox<VW+150&&y-oy>-150&&y-oy<VH+150){lg.globalAlpha=(pow?.52:.12)*faulty(L);lg.drawImage(F.get(L),(x-ox-150)/4,(y-oy-150)/4)}}if(CFG.holiday)cut(TREEAT.x,TREEAT.y-28,58,.6);
 g.imageSmoothingEnabled=true;g.globalCompositeOperation='multiply';g.drawImage(lc,0,0,lc.width*4,lc.height*4);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
 drawFog(ox,oy,T);stagLine(ox,oy);stagEyes(ox,oy);
 /* glowing things, drawn over the dark */
 g.globalCompositeOperation='lighter';
 ambience(ox,oy,T,pow);if(S.train)passingLamps(ox,oy);if(S.muz>0&&CFG.fx)spot('#ffa040',S.p.x+Math.cos(S.p.ang)*(REACHG[S.guns[S.cur].id]+2)-ox,S.p.y-12+Math.sin(S.p.ang)*(REACHG[S.guns[S.cur].id]+2)-oy,24,.26);if(S.smith&&!S.smith.used)spot('#8a5cff',S.smith.x-ox,S.smith.y-20-oy,40,.3+.07*Math.sin(T*2.4));if(S.mach)spot('#7dffc0',S.mach.x-ox,S.mach.y-26-oy,36,.22);if(S.job&&S.job.k==='fires')for(const q of S.job.spots)if(q.on)spot('#ff8a2a',q.x-ox,q.y-16-oy,66+3*Math.sin(T*11+q.x),.42);for(const q of S.fire)spot('#ff8a2a',q.x-ox,q.y-8-oy,70+4*Math.sin(T*13),Math.min(.4,q.t*.4));if(S.job&&!S.job.done&&!S.job.over)for(const q of S.job.spots)if(!q.on)spot(JOBS[S.job.k].c,q.x-ox,q.y-18-oy,30,.24);for(const q of S.pud)spot(PUD[q.k].c,q.x-ox,q.y-oy,34,.3);for(const z of S.z)if(z.spit)spot('#8aff4a',z.x-ox,z.y-14-oy,z.wind>0?24:13,z.wind>0?.35:.2);tubeGlow(ox,oy);if(S.boss&&S.boss.b===1)spot('#ff8a2a',S.boss.x-ox,S.boss.y-20-oy,46,.4);g.globalAlpha=1;if(MP.deep){const e=DOORS.a.t[1];spot(S.open.a?'#7dffa0':'#ff4a3a',e.cx-ox,e.cy-oy,S.open.a?38:22,S.open.a?.26+.08*Math.sin(T*5):.26)}
 {const s=bs.y<12?1:-1;g.fillStyle='rgba(110,170,255,.13)';g.fillRect(bx-9,-60,18,by+54);g.fillRect(bx-5,-60,10,by+54)}
 for(const b of S.boom){const q=1-b.t/b.l;g.globalAlpha=(1-q)*.3;g.drawImage(glow,b.x-ox-b.r,b.y-oy-b.r,b.r*2,b.r*2);g.globalAlpha=1}
 g.globalCompositeOperation='source-over';
 for(const b of S.boom){const q=1-b.t/b.l,r=b.r*(.4+.6*q);g.strokeStyle=b.c;g.lineWidth=Math.max(1,5*(1-q));g.beginPath();g.arc(b.x-ox,b.y-oy,r,0,TAU);g.stroke()}
 for(const t of FXP.tr)if(t.on){g.strokeStyle=t.c;g.beginPath();g.moveTo(t.x-ox,t.y-oy);g.lineTo(t.x2-ox,t.y2-oy);g.lineWidth=t.w+4;g.globalAlpha=t.t/.07*.22;g.stroke();g.lineWidth=t.w;g.globalAlpha=t.t/.07;g.stroke();g.globalAlpha=1}
 for(const q of S.pu){if(q.t<5&&(q.t*6|0)&1)continue;const x=q.x-ox|0,y=q.y-oy-9+Math.sin(T*4)*2|0;g.globalAlpha=.35;g.drawImage(glow,x-18,y-18,36,36);g.globalAlpha=1;g.drawImage(PUI[q.k],x-9,y-8)}
 if(B.state!=='idle'){const ks=Object.keys(GUNS),k=B.state==='roll'?ks[1+(B.t*12|0)%(ks.length-1)]:B.gun;g.globalAlpha=.4;g.drawImage(glow,bx-22,by-46,44,44);g.globalAlpha=1;g.drawImage(gunS[k],bx-14,by-32+Math.sin(T*3)*2|0)}
 if(S.reload>0){const x=S.p.x-ox,y=S.p.y-oy-12,q=1-S.reload/S.relMax;g.lineWidth=2;g.strokeStyle='#0009';g.beginPath();g.arc(x,y,21,0,TAU);g.stroke();g.strokeStyle='#ffd257';g.beginPath();g.arc(x,y,21,-PI/2,-PI/2+TAU*q);g.stroke()}
 outside(ox,oy,T);g.setTransform(1,0,0,1,0,0);bloom();g.setTransform(1,0,0,1,0,0);edges(S.M.deep?clamp(Math.max(S.p.hurtShow*.6,1-2*S.p.hp/S.p.maxHp),0,1):clamp(1-S.p.hp/S.p.maxHp,0,1));
 /* to the screen, whole-number scale */
 const K=Z*DPR;ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(wc,0,0,VW*K,VH*K);
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.textAlign='center';
 for(const o of FXP.fl)if(o.on){const q=1-o.t/o.l;ctx.globalAlpha=Math.min(1,o.t*3);ctx.font=`700 ${o.big?17:14}px ui-monospace,Menlo,Consolas,monospace`;const x=clamp((o.x-ox)*Z,o.big?90:20,CW-(o.big?90:20)),y=(o.y-oy)*Z-q*26;ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.strokeText(o.s,x,y);ctx.fillStyle=o.c;ctx.fillText(o.s,x,y)}
 ctx.globalAlpha=1;const p=S.p;
 const px=(p.x-ox)*Z,py=(p.y-oy-12)*Z;if(p.hurtShow>0&&mode==='play'){ctx.strokeStyle=`rgba(255,70,50,${p.hurtShow})`;ctx.lineWidth=7;ctx.beginPath();ctx.arc(px,py,64,p.hurtA+PI-.45+PI,p.hurtA+PI+.45+PI);ctx.stroke()}
 /* edge arrows */
 const arrow=(x,y,c)=>{const X=(x-ox)*Z,Y=(y-oy)*Z;if(X>-6&&X<CW+6&&Y>-6&&Y<CH_+20)return;const a=Math.atan2(Y-CH_/2,X-CW/2),u=Math.cos(a),v=Math.sin(a),m=Math.min((CW/2-22)/Math.abs(u||1e-6),(CH_/2-22)/Math.abs(v||1e-6));
  ctx.save();ctx.translate(CW/2+u*m,CH_/2+v*m);ctx.rotate(a);ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(-10,-12);ctx.lineTo(-10,12);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-7,-8);ctx.lineTo(-7,8);ctx.fill();ctx.restore()};
 if(mode==='play'){if(S.pair)for(const q of pairArrows())arrow(...q);strayMark(ox,oy);for(const w of WINS)if(S.z.some(z=>z.w===w&&(z.st==='tear'||z.st==='climb')))arrow(...via(w.cx,w.cy),'#ffb14a');if(S.phase==='fight'&&S.left===0&&S.z.length<=3)for(const z of S.z)arrow(...via(z.x,z.y),'#ff5a4a');if(S.lift&&S.lift.i>=0)arrow(...via(...liftXY(S.lift.i)),'#ffd257');if(S.mic&&S.phase==='exit'&&!S.mic.done)arrow(S.mic.x,S.mic.y,'#7dffa0');if(S.go){const d=DOORS[GATES[S.zone]].t[1];arrow(d.cx,d.cy,'#7dffa0')}if(S.phase==='exit'&&S.open.a)arrow(DOORS.a.t[1].cx,DOORS.a.t[1].cy,'#7dffa0');if(S.phase==='exit'&&S.mach&&S.p.hp<S.p.maxHp&&S.points>=healCost())arrow(S.mach.x,S.mach.y,'#ff8ab0');if(S.job&&!S.job.done&&!S.job.over){if(S.job.z&&!S.job.z.dead)arrow(...via(S.job.z.x,S.job.z.y),'#ffd257');if(S.job.k!=='power')for(const q of S.job.spots)if(!q.on&&!(S.job.k==='fuse'&&q===S.job.spots[1]&&!S.job.hold))arrow(q.x,q.y,JOBS[S.job.k].c)}}
 if(S.roundN>0||(S.phase==='calm'&&S.round>0&&S.calm>5)){const t=S.roundN>0?S.roundN:S.calm-5,show=S.roundN>0;ctx.globalAlpha=Math.min(1,t);ctx.lineWidth=8;ctx.strokeStyle='#000';ctx.font='700 72px ui-monospace,Menlo,Consolas,monospace';ctx.fillStyle='#e0483a';const y=CH_*.27;
  const title=S.camp?campTitle():null;if(show){const n=title?title[0]:S.round;ctx.strokeText(n,CW/2,y);ctx.fillText(n,CW/2,y)}ctx.font='700 19px ui-monospace,Menlo,Consolas,monospace';ctx.fillStyle='#ece6d4';const s=show?title?title[1]:S.M.deep?MP.name.toUpperCase()+(bossFloor(S.round)?': BOSS':''):S.hounds?'HOUNDS':'ROUND':'ROUND '+S.round+' SURVIVED';ctx.lineWidth=5;ctx.strokeText(s,CW/2,y+(show?30:0));ctx.fillText(s,CW/2,y+(show?30:0));if(show&&S.round%5===1&&S.place){ctx.fillStyle='#8fd0d8';const q=S.place.toUpperCase();ctx.strokeText(q,CW/2,y-66);ctx.fillText(q,CW/2,y-66)}if(show&&(S.risk||S.job&&!S.job.done||stray())){ctx.font='700 '+(CW<360?13:15)+'px ui-monospace,Menlo,Consolas,monospace';const K=S.risk?RISKS[S.risk]:stray()?{c:'#8fd0ff',say:'SOMEBODY IS ALIVE HERE'}:JOBS[S.job.k],q=S.risk?K.n.toUpperCase():K.say;ctx.fillStyle=K.c;ctx.strokeText(q,CW/2,y+56);ctx.fillText(q,CW/2,y+56)}ctx.globalAlpha=1}
 drawBossBar();if(S.bossN>0&&S.boss){ctx.globalAlpha=Math.min(1,S.bossN);ctx.font='700 '+(CW<360?21:25)+'px ui-monospace,Menlo,Consolas,monospace';ctx.lineWidth=7;ctx.strokeStyle='#000';ctx.fillStyle='#ff6a5a';const n=BOSS[S.boss.b].n.toUpperCase();ctx.strokeText(n,CW/2,CH_*.27);ctx.fillText(n,CW/2,CH_*.27);ctx.globalAlpha=1}
 if(S.warp>0){ctx.globalAlpha=Math.min(1,S.warp/.22);ctx.fillStyle='#07060b';ctx.fillRect(0,0,CW,CH_);ctx.globalAlpha=1}
 if(S.flash>0){ctx.globalAlpha=S.flash;ctx.fillStyle='#fff';ctx.fillRect(0,0,CW,CH_);ctx.globalAlpha=1}
 if(CFG.twin&&mode==='play'&&!pad.on&&!mouse.on)drawSticks();else if(joy.on&&mode==='play'){ctx.globalAlpha=.35;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(joy.bx,joy.by,48,0,TAU);ctx.fill();ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(joy.bx+joy.dx*40,joy.by+joy.dy*40,21,0,TAU);ctx.fill();ctx.globalAlpha=1}
}
function deadP(ox,oy){g.save();g.translate(Math.round(S.p.x-ox),Math.round(S.p.y-oy));g.rotate(PI/2);g.drawImage(chr(...meLook(),0,0,{pose:'lie'}).c,-PX,-PY+17);g.restore()}
