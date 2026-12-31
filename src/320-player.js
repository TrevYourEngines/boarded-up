/* ===== 6. Player, guns, purchases ===== */
function hurtP(n,a,why='claw'){
 const p=S.p;if(p.inv>0||mode!=='play')return;
 /* small ticks from puddles and steam go around the armor */
 if(S.armor>0&&n>=12){S.armor--;p.inv=.6;p.hurtA=a;S.shake=Math.max(S.shake,4);sfx('board');burst(p.x,p.y,14,9,['#9fc4e8','#5f7f9c'],70);float(p.x,p.y-34,S.armor?'ARMOR HELD':'ARMOR BROKE','#9fc4e8',!S.armor);return}
 if(S.M.hits)n*=S.M.hits;if(has('pad'))n*=Math.pow(.9,S.c.pad);p.hp-=n;if(S.log){S.why=why;S.log.hurt[why]=Math.round((S.log.hurt[why]||0)+n);const q=row();if(q)q[4]+=n}p.hurtT=0;p.hurtA=a;p.hurtShow=.9;S.shake=Math.max(S.shake,4);sfx('hurt',80);burst(p.x,p.y,14,5,CFG.blood?'#a32a22':'#e8e2cf',50);if(n>=8)spray(p.x,p.y,15,a,6,70);
 if(p.hp>0)return;
 if(S.perks.R){S.perks={};p.maxHp=full();p.hp=p.maxHp;p.inv=3;S.boom.push({x:p.x,y:p.y,t:.6,l:.6,r:84,c:'#7fc8ff'});S.shake=9;sfx('boom');
  for(const z of S.z)if(!z.dead&&hyp(z.x-p.x,z.y-p.y)<84&&targetable(z)){if(z.k==='boss'){push(z,p.x,p.y,330,1.5);z.daze=1.5}else killZ(z,{})}float(p.x,p.y-34,'SECOND WIND','#9fd0ff',1);hud();return}
 if(S.camp&&campDown())return;p.hp=0;if(S.camp&&S.camp.record)S.record=true;mode='dead';saveAch();endLog('died');dropSave();sfx('dead');deadAt=performance.now();if(!S.camp&&S.round>bestOf(S.M)){S.record=true;try{localStorage.setItem(S.M.save+MP.sfx,S.round)}catch(e){}}setTimeout(()=>mode==='dead'&&screen('dead'),900);
}
function reload(){const w=S.guns[S.cur];if(S.reload>0||w.mag>=maxMag(w)||S.camp&&!canLoad(w))return;S.relMax=S.reload=reloadOf(w);sfx('rel')}
function swap(){if(dropFuse())return;if(S.guns.length<2)return;if(has('swap')){const q=S.guns[S.cur];q.mag=maxMag(q);S.first=true}S.cur=1-S.cur;S.reload=0;S.cd=Math.max(S.cd,.2);S.idle=0;sfx('rel');hud()}
function shoot(){
 const p=S.p,w=S.guns[S.cur],G=GUNS[w.id],m=w.up?2.2:1;S.cd=1/((w.up&&G.upRate||G.rate)*(w.two&&TWO[w.two].rate||1)*(S.perks.D?1.33:1)*steadied(w));w.mag--;{const q=row();if(q)q[17]=(q[17]||0)+1}S.muz=.06;S.shotT=S.t;if(S.magT>0)S.cd/=2;const ammo=w.mag===0||(S.first&&both('last','swap'));S.first=false;S.idle=0;sfx('s'+G.snd,45);
 const mx=p.x+Math.cos(p.ang)*18,my=p.y+Math.sin(p.ang)*18,hits=new Map(),off=wide(w);if(G.pel||w.id==='bolt'||w.id==='magnum')S.shake=Math.max(S.shake,2);
 part(p.x,p.y,14,-Math.sin(p.ang)*40+rnd()*14,Math.cos(p.ang)*40,50,.5,'#d8b04a',1);
 for(let i=0;i<(G.pel||1);i++){
  const a=p.ang+off+(G.pel?((i+.5)/G.pel-.5)*2*spreadOf(G)+(rnd()-.5)*.06:(rnd()-.5)*2*spreadOf(G));
  let len=ray(p.x,p.y,a,rangeOf(G)+10),pr=w.up&&G.upPierce||G.pierce||1;const c=Math.cos(a),s=Math.sin(a),L=[];
  for(const z of S.z){if(z.dead||!targetable(z))continue;const X=z.x-p.x,Y=z.y-p.y,al=X*c+Y*s;if(al<-4||al>len+6)continue;if(Math.abs(X*s-Y*c)<11)L.push([al,z])}
  L.sort((q,r)=>q[0]-r[0]);
  for(const [al,z] of L){hits.set(z,(hits.get(z)||0)+G.dmg*m);if(--pr<=0){len=Math.max(4,al);break}}
  if(MP.glass)shotGlass(p.x,p.y,c,s,len);
  if(G.splash){const ex=p.x+c*len,ey=p.y+s*len;S.boom.push({x:ex,y:ey,t:.3,l:.3,r:G.splash*TS,c:w.up?'#ff8adf':'#6bffd8'});
   for(const z of S.z)if(!z.dead&&targetable(z)&&!hits.has(z)&&hyp(z.x-ex,z.y-ey)<G.splash*TS&&sees(ex-c*3,ey-s*3,z.x,z.y))hits.set(z,G.dmg*m*.7)}
  const t=grab(FXP.tr);if(t)Object.assign(t,{x:mx,y:my-12,x2:p.x+c*len,y2:p.y+s*len-12,t:.07,c:w.up?['#ff8adf','#6bffd8','#ffd257'][ri(3)]:G.splash?'#6bffd8':'#fff2b0',w:G.splash?3:1});
 }
 if(w.two==='blast')blast(hits);
 const k0=S.kills;for(const [z,d] of hits)hurtZ(z,(S.M.cards?d*shotPower(z,ammo):d)*headshot(z),{pay:true,a:p.ang,kb:G.kb||35});
 oneShot(S.kills-k0);
 if(G.limp)for(const z of hits.keys())if(!z.dead&&z.k!=='boss'){z.limp=Math.max(z.limp||0,G.limp);burst(z.x,z.y,4,2,['#d3d9e4','#8b93a3'],35)}
 if(w.mag<=0)reload();
}
/* Blast rounds: every zombie that a shot hit passes on part of the damage to the ones beside it, once each, and never through a wall */
function blast(hits){
 const T=TWO.blast,near=new Map();for(const[z,d]of hits){burst(z.x,z.y,12,3,['#ffd86b','#ff8a2a'],70);for(const o of S.z)if(!o.dead&&!hits.has(o)&&targetable(o)&&hyp(o.x-z.x,o.y-z.y)<T.reach*TS&&sees(z.x,z.y,o.x,o.y))near.set(o,Math.max(near.get(o)||0,d*T.share))}
 for(const[o,d]of near)hits.set(o,d);
}
function throwNade(){const m=has('molo');
 if(mode!=='play'||S.gren<=0){sfx('no',150);return}const p=S.p;let bx=null,bn=0;
 for(const z of S.z){if(z.dead||!targetable(z)||hyp(z.x-p.x,z.y-p.y)>6*TS||!sees(p.x,p.y,z.x,z.y))continue;let n=0;for(const o of S.z)if(!o.dead&&hyp(o.x-z.x,o.y-z.y)<2.2*TS)n++;if(n>bn){bn=n;bx=z}}
 let tx,ty;if(byMouse()){const t=mouseSpot(),a=Math.atan2(t.y-p.y,t.x-p.x),d=Math.max(0,Math.min(hyp(t.x-p.x,t.y-p.y),6*TS,ray(p.x,p.y,a,6*TS)-6));tx=p.x+Math.cos(a)*d;ty=p.y+Math.sin(a)*d}else if(bx){tx=bx.x;ty=bx.y}else{const d=Math.max(0,ray(p.x,p.y,p.ang,4*TS)-6);tx=p.x+Math.cos(p.ang)*d;ty=p.y+Math.sin(p.ang)*d}
 S.gren--;if(S.log)S.log.th[m?1:0]++;S.nades.push({m,x0:p.x,y0:p.y,x:p.x,y:p.y,tx,ty,t:0});sfx('throw');hud();
}
/* by counts the kills of one grenade together with those of its cluster. small is one blast of that cluster: half the damage and 60% of the reach */
function explode(x,y,by={n:0},small=false){const R=2.2*TS*(has('bang')?1.5:1)*(small?.6:1),k0=S.kills;
 if(has('cluster')&&!small){const a0=rnd()*TAU;for(let i=0;i<4;i++){const a=a0+i*TAU/4,d=Math.min(36,Math.max(0,ray(x,y,a,42)-6));S.nades.push({small:true,by,x0:x,y0:y,x,y,tx:x+Math.cos(a)*d,ty:y+Math.sin(a)*d,t:0})}}
 S.boom.push({x,y,t:.45,l:.45,r:R,c:'#ffb14a'});S.shake=Math.max(S.shake,small?4:8);if(MP.glass)crackGlass(x,y,small?3:9,40);sfx('boom');stain(x,y,14,'#17130f');burst(x,y,6,22,['#ffd86b','#ff8a2a','#5a4a40'],110,2);
 for(const z of S.z){const d=hyp(z.x-x,z.y-y);if(!z.dead&&targetable(z)&&d<R&&(d<8||sees(x,y,z.x,z.y)))hurtZ(z,(260+90*S.round)*(small?.5:1)*(1-.4*d/R),{pay:true,a:Math.atan2(z.y-y,z.x-x),kb:200})}
 const was=by.n;by.n+=S.kills-k0;oneThrow(by.n);if(has('bang')&&was<4&&by.n>=4)S.gren=Math.min(maxGren(),S.gren+1);
}
function rollGun(){const own=S.guns.map(g=>g.id),q=rnd();if(q<.12&&!own.includes('lmg'))return'lmg';if(q>.88&&!own.includes('arc'))return'arc';
 const l=['bolt','semi','pump','smg','ar','auto','magnum','nail'].filter(k=>!own.includes(k));return l[ri(l.length)]}
function give(id,i=S.cur){if(S.box.gun===id&&S.box.state!=='idle')S.box.gun=['bolt','semi','pump','smg','ar','auto'].find(k=>k!==id&&!S.guns.some(q=>q.id===k));const g=mkGun(id);if(has('dice')){g.m=S.guns[S.cur].m;g.up=true;g.mag=maxMag(g);S.guns=[g];S.cur=0;S.reload=0;S.cd=.25;return}if(S.guns.length<2){S.guns.push(g);S.cur=S.guns.length-1}else{S.cur=i;S.guns[i]=g}S.reload=0;S.cd=.25}
/* what the Use button would do right now: {t,sub,cost,ok,go} */
function useInfo(){if(S.camp)return campInfo();if(S.M.deep)return giftInfo()||smithInfo()||vaultInfo()||machineInfo();
 const p=S.p;let bd=1.6*TS,b=null;const near=(x,y,o)=>{const d=hyp(x-p.x,y-p.y);if(d<bd){bd=d;b=o}};
 for(const k in DOORS)if(!S.open[k])for(const t of DOORS[k].t)near(t.cx,t.cy,{door:k});
 for(const i of ITEMS)if(i.c!=='X'||i===BOXES[S.box.spot])near(i.cx,i.cy,{it:i});
 if(!b)return null;const can=c=>S.points>=c;
 if(b.door){const c=MP.cost[b.door];return{t:'Open door',cost:c,ok:can(c),go(){S.open[b.door]=true;grid();flow(true);openRooms();for(const t of DOORS[b.door].t)burst(t.cx,t.cy,8,14,['#8f6a42','#5a4632'],80);sfx('rip');S.shake=4}}}
 const c=b.it.c;
 if(WALLGUN[c]){const id=WALLGUN[c],G=GUNS[id];if(S.guns.some(g=>g.id===id))return{t:G.n,sub:'You have this gun',ok:false};
  return{t:G.n,cost:G.cost,sub:S.guns.length>1?'Replaces '+lose(S.guns[S.cur]):'',ok:can(G.cost),go(){give(id)}}}
 if(PERK[c]){const P=PERK[c];if(S.perks[c])return{t:P.n,sub:'You have this perk',ok:false};if(!S.power&&c!=='R')return{t:P.n,sub:'Needs power',ok:false};if(c==='H'&&has('glass'))return{t:P.n,sub:'Glass jaw caps your health',ok:false};if(c==='R'&&!S.windsLeft)return{t:P.n,sub:'Sold out',ok:false};
  return{t:P.n,cost:P.cost,sub:P.d,ok:can(P.cost),go(){S.perks[c]=true;if(c==='R')S.windsLeft--;if(c==='H'){p.maxHp=full();p.hp=p.maxHp}sfx('up')}}}
 if(c==='G')return S.power?null:{t:'Turn on power',cost:0,ok:true,go(){S.power=true;S.powT=1.2;sfx('hum');S.shake=4;if(MP.on)float(p.x,p.y-34,MP.on,'#7dffa0',1)}};
 if(c==='A')return benchInfo();
 if(c==='U'){const w=S.guns[S.cur];if(!S.power)return{t:'Upgrade bench',sub:'Needs power',ok:false};if(w.up)return{t:'Upgrade bench',sub:'This gun is already upgraded',ok:false};
  return{t:'Upgrade gun',cost:5000,sub:gname(w)+(GUNS[w.id].upSay?'. '+GUNS[w.id].upSay:''),ok:can(5000),go(){w.up=true;w.mag=maxMag(w);S.reload=0;sfx('up');float(p.x,p.y-34,GUNS[w.id].up.toUpperCase(),'#ff8adf',1)}}}
 const B=S.box;if(B.state==='roll')return{t:'Rolling...',ok:false};
 if(B.state==='offer')return{t:'Take gun',sub:GUNS[B.gun].n+(S.guns.length>1?', replaces '+lose(S.guns[S.cur]):''),cost:0,ok:true,go(){give(B.gun);endBox()}};
 return{t:'Mystery box',cost:boxCost(),ok:can(boxCost()),go(){B.state='roll';B.t=3;B.uses++;B.gun=rollGun()}};
}
function endBox(){const B=S.box;B.state='idle';if(B.uses>=B.max){B.spot=1-B.spot;B.uses=0;B.max=4+ri(4);float(S.p.x,S.p.y-40,'THE BOX MOVED','#9fd0ff',1)}}
function use(){if(mode!=='play')return;const u=useInfo();if(!u){if(S.camp&&packQuiet())openPack();return}if(!u.ok){sfx('no',150);return}if(u.cost){if(S.points<u.cost)return;S.points-=u.cost;float(S.p.x,S.p.y-(S.M.deep?44:26),(S.M.deep?'-$':'-')+u.cost,'#ff8a7a');sfx('buy')}u.go();openedAll();hud()}
function openRooms(){const r=MP.rooms.map(()=>false);r[START.room]=true;for(let n=0;n<r.length;n++)for(const[k,a,b]of JOIN)if((!k||S.open[k])&&(r[a]||r[b]))r[a]=r[b]=true;S.rooms=r}
function takePU(k){
 const p=S.p;sfx('up');float(p.x,p.y-38,PUPS[k][0].toUpperCase(),PUPS[k][1],1);
 if(k==='atom'){S.flash=1;S.shake=12;sfx('boom');for(const z of S.z)if(!z.dead)killZ(z,{free:true});S.warn.length=0;if(S.hounds&&S.left===0)S.gren=4;pay(400)}
 else if(k==='insta')S.insta=20;else if(k==='dbl')S.dbl=20;else if(k==='carp'){for(const w of WINS)w.boards=6;pay(200)}
 else if(k==='med')p.hp=p.maxHp;else S.gren=4;hud();
}
