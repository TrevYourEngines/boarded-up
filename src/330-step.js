/* ===== 7. Fixed 60 Hz step ===== */
const DT=1/60;
function step(){
 const dt=DT,p=S.p;S.t+=dt;
 for(const k of['insta','dbl','flash','roundN','powT','muz','warp'])S[k]=Math.max(0,S[k]-dt);S.shake=Math.max(0,S.shake-dt*22);
 /* move */
 let ix=joy.on?joy.dx:pad.x,iy=joy.on?joy.dy:pad.y;if(keys.a)ix--;if(keys.d)ix++;if(keys.w)iy--;if(keys.s)iy++;
 const im=hyp(ix,iy);p.moving=im>.12;const w=S.guns[S.cur],G=GUNS[w.id];
 if(p.moving){const v=3.6*TS*(S.perks.F?1.15:1)*(has('adren')&&p.hp<p.maxHp/2?1.25:1)*(G.slow||1)*(S.camp&&S.camp.me===JOAN?1.1:1)*(isWet(p)?.76:1)*Math.min(1,im*1.25)*dt;p.x+=ix/im*v;p.y+=iy/im*v;p.anim+=dt*9;resolve(p);const i=tile(p.x,p.y);if(LINK[i]>=0){travel(p,i);S.warp=.3;sfx('step');if(has('shove'))shoveAll()}}
 camera();flow();p.inv-=dt;p.hurtT+=dt;p.hurtShow-=dt;if(!S.M.deep&&p.hurtT>4&&p.hp<p.maxHp)p.hp=Math.min(p.maxHp,p.hp+45*dt);
 /* target and fire */
 const range=rangeOf(G);let T=byMouse()?mouseAim():CFG.twin?aimAt(range):autoTarget(range);if(holding()||searching())T=null;
 const td=T?hyp(T.x-p.x,T.y-p.y):range;S.target=T;S.cd-=dt;let ready=lockOn(byHand()?null:T,w,dt);
 if(T&&byHand()){ready=true;p.ang=Math.atan2(T.y-p.y,T.x-p.x)}else if(!T&&p.moving&&!byMouse())p.ang=Math.atan2(iy,ix);
 face(p,Math.cos(p.ang),Math.sin(p.ang));
 if(S.reload>0){S.reload-=dt;{const q=row();if(q)q[18]=(q[18]||0)+dt}if(S.reload<=0){w.mag=S.camp?loaded(w):maxMag(w);if(mod(w,'dmag'))w.turned=!w.turned;if(has('mag'))S.magT=2;sfx('rel')}}
 else if(T){S.idle=0;if(w.mag<=0)reload();else if(ready&&S.cd<=0)shoot()}
 else{S.idle+=dt;if(S.idle>.5&&selfReload()&&w.mag<maxMag(w)&&(S.lookT=(S.lookT||0)-dt)<=0){S.lookT=.1;if(timeToReload(w,p.moving?ix/im:0,p.moving?iy/im:0)){S.top=true;if(S.log)S.log.rl[0]++;reload()}}}
 if(S.top){if(T){S.top=false;if(S.log&&S.reload>0){S.log.rl[1]++;if(td<4*TS)S.log.rl[2]++}}else if(S.reload<=0)S.top=false}
 /* windows repair themselves while you stand by them */
 if(!athome()||S.camp.day<2)for(const q of WINS){if(q.boards<6&&byWindow(q,REACH*(has('reach')?2:1))){if(S.M.deep&&(S.target||S.t-S.shotT<.45))continue;q.fix+=dt*(S.perks.Q?2:1)*(has('quick')?2:1);if(q.fix>=.7){q.fix=0;q.boards++;if(S.log&&row())row()[7]++;if(has('nurse'))heal(2);sfx('board');burst(q.cx,q.cy,8,3,'#c9a06a',30);if(S.fixPay<100){S.fixPay+=10;pay(10,q.cx,q.cy+10)}}}else q.fix=0}
 if(S.M.cards){stepCards(dt);if(mode!=='play')return;if(S.deal>0&&(S.deal-=dt)<=0){S.hand=dealCards();mode='cards';joyEnd();for(const k in keys)keys[k]=false;screen('cards');sfx('up');return}}
 else{stepPlace(dt);if(mode!=='play')return;S.still=p.moving?0:S.still+dt;const q=row();if(q&&S.phase==='fight'){q[2]+=dt;if(!p.moving)q[3]+=dt}}
 /* rounds */
 if(S.pair)stepPair(dt);
 if(S.phase==='calm'){S.calm-=dt;if(S.calm<=0)startRound()}
 else if(S.phase==='fight'){S.spawnT-=dt;
  if(S.left>0&&S.spawnT<=0&&alive()<S.M.alive(S.hounds)){if(S.hounds?spawnHound():spawnZ())S.left--;S.spawnT=S.M.gap(S.round,S.hounds)}
  if(S.left<=0&&alive()===0&&!(S.M.deep&&pushOn())){clearedOne();S.phase='calm';S.calm=S.M.calm;if(S.M.roundEnd)S.M.roundEnd(S);else saveRun()}}
 for(const q of S.warn){q.t-=dt;if(q.t<=0){const z={k:'hound',hp:S.M.hp(S.round)*.55,r:7,sp:3.3*TS,face:2,anim:0,hit:0,atk:0,cd:.3,st:'hunt',x:q.x,y:q.y,kx:0,ky:0,stuck:0,unseen:0};z.max=z.hp;S.z.push(z);burst(q.x,q.y,8,14,['#ff8a2a','#ffd86b'],80);sfx('s4',100)}}
 keep(S.warn,running);
 for(const z of S.z)if(!z.dead){stepZ(z,dt);if(mode!=='play')break}
 keep(S.z,living);if(PINS.length)stepPins(dt);
 /* grenades: 0.55 s flight, 1 s fuse */
 for(const n of S.nades){n.t+=dt;if(n.small){const q=Math.min(1,n.t/.3);n.x=n.x0+(n.tx-n.x0)*q;n.y=n.y0+(n.ty-n.y0)*q;n.z=Math.sin(q*PI)*14;if(q===1){n.t=1;explode(n.x,n.y,n.by,true)}continue}const q=Math.min(1,n.t/.55);n.x=n.x0+(n.tx-n.x0)*q;n.y=n.y0+(n.ty-n.y0)*q;n.z=Math.sin(q*PI)*30;if(n.m){if(n.t>=.55){n.t=1;ignite(n.x,n.y)}}else if(n.t>=1)explode(n.x,n.y)}
 keep(S.nades,flying);keep(S.z,living);
 for(const q of S.pu){q.t-=dt;if(q.t>0&&hyp(q.x-p.x,q.y-p.y)<18){q.t=0;takePU(q.k)}}keep(S.pu,running);keep(S.z,living);
 const B=S.box;if(B.state!=='idle'){B.t-=dt;if(B.t<=0){if(B.state==='roll'){B.state='offer';B.t=8;sfx('up')}else endBox()}}
 stepNews(dt);for(const b of S.boom)b.t-=dt;keep(S.boom,running);
 for(const o of FXP.part)if(o.on){o.t-=dt;if(o.t<=0){o.on=false;continue}o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.vz-=260*dt;if(o.z<0){o.z=0;o.vz*=-.3;o.vx*=.5;o.vy*=.5}}
 stepBlood(dt);
 for(const k of['tr','fl','st','co'])for(const o of FXP[k])if(o.on&&(o.t-=dt)<=0)o.on=false;
}
