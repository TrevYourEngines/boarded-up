// pictures from the running game. save(name, bytes) gets each one
const BOT=require('../tests/bot'),raw=u=>Buffer.from(u.split(',')[1],'base64');
const open=async(b,URL,o,cfg)=>{const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true,...o});await c.addInitScript(x=>localStorage.setItem('bu_cfg',x),JSON.stringify({holiday:false,shake:false,...cfg}));const p=await c.newPage();p.on('pageerror',e=>{throw e});await p.goto(URL);await p.waitForTimeout(500);await p.evaluate(BOT);return p};
/* whole maps: every Night shift floor and Holdout's five */
exports.maps=async(b,URL,save)=>{const p=await open(b,URL,{},{mode:'night'});
 for(let r=1;r<=30;r++)save(`m${r}.jpg`,raw(await p.evaluate(r=>{const G=__game;G.manual(true);G.play();G.S.round=r-1;if(r>1)G.descend();return G.bg(1).toDataURL('image/jpeg',.88)},r)));
 for(const k of['hotel','water','woods','yard','tower'])save(k+'.jpg',raw(await p.evaluate(k=>{const G=__game;G.loadMap(k);return G.bg(1).toDataURL('image/jpeg',.85)},k)));await p.context().close()};
/* a play view of every floor: a bot plays each one a few times and the busiest moment is kept, so the pictures differ every time */
exports.play=async(b,URL,save)=>{const todo=[...Array(30)].map((_,i)=>i+1);await Promise.all([1,2,3,4].map(async()=>{const p=await open(b,URL,{viewport:{width:393,height:700},deviceScaleFactor:2},{mode:'night'});
 while(todo.length){const r=todo.shift(),u=await p.evaluate(r=>{const G=__game;G.manual(true);const cv=document.getElementById('cv'),modes={5:'tell',10:'',15:'rush',20:'blow',25:'tune',30:'rip'};let best=null;
  for(let t=0;t<7;t++){G.play();const S=G.S;S.round=r-1;if(r>1)G.descend();S.job=null;S.power=true;S.calm=0;S.cd=0;S.guns[0]={...S.guns[0]};
   for(let i=0;i<60*45&&S.phase!=='exit'&&G.mode==='play';i++){S.p.inv=1;S.p.hp=100;if(S.go)break;const m=BOT.move(i);G.joy.on=true;G.joy.dx=m[0];G.joy.dy=m[1];G.step();if(i<150||i%5)continue;
    const p=S.p,near=S.z.filter(z=>!z.dead&&z.k!=='boss'&&Math.abs(z.x-p.x)<85&&Math.abs(z.y-p.y+10)<135&&Math.hypot(z.x-p.x,z.y-p.y)>26).length,close=S.z.filter(z=>Math.hypot(z.x-p.x,z.y-p.y)<30).length;let sc=Math.min(near,7)-close*3+(S.muz>0?1.5:0);
    if(r>10&&r<16)sc+=S.clear||0;if(S.flood)sc+=S.flood.l*6;if(S.lift&&S.lift.o>.5&&S.lift.i>=0){const l=G.MP.lifts[S.lift.i];if(Math.abs(l[0]*24+24-p.x)<80&&Math.abs(l[1]*24-p.y)<120)sc+=6}
    if(S.glass)for(const g of S.glass)if(Math.abs(g.x*24-p.x)<80&&Math.abs(g.y*24-p.y)<100)sc+=g.on?1.5:.5;
    if(r%5===0){const B=S.boss;if(!B||B.under)continue;if(r===20&&S.carts.length)sc+=4;const dx=Math.abs(B.x-p.x),dy=p.y-B.y;if(dx>75||dy>105||dy<-105)continue;sc+=10-Math.abs(dy-70)*.03+(B.mode&&B.mode===modes[r]?6:B.mode?2:0)}
    if(!best||sc>best.sc){S.sayT=0;S.roundN=0;S.bossN=0;S.warp=0;S.hurtShow=0;p.hurtShow=0;S.shake=0;p.hurtT=9;p.inv=0;G.joy.on=false;const H=S.z.map(z=>z.hit);S.z.forEach(z=>z.hit=0);G.render();S.z.forEach((z,k)=>z.hit=H[k]);best={sc,u:cv.toDataURL('image/jpeg',.86)}}}}return best&&best.u},r);if(u)save(`p${r}.jpg`,raw(u))}await p.context().close()}))};
/* Daybreak: the house, a day, an attack, a trip and the screens, at phone size */
exports.dawn=async(b,URL,save)=>{const p=await open(b,URL,{deviceScaleFactor:2},{mode:'dawn'}),shot=async n=>save(n,await p.screenshot({type:'jpeg',quality:86}));
 await p.evaluate(()=>{const G=__game;G.manual(true);G.scenes(false);const n0=performance.now.bind(performance);let sk=0;performance.now=()=>n0()+sk;window.T=k=>{sk+=500;G.campTap(k)};
  window.run=(n,f)=>{for(let i=0;i<n*60;i++){if(G.mode!=='play')return;G.S.p.inv=9;G.step();if(f&&f(G.S))return}};
  window.day=(n,o={})=>{G.play();G.startCamp();const C=G.S.camp;Object.assign(C,{step:'day',day:n,food:5,scrap:7,ammo:9,fuel:2},o);C.told.boards=C.told.ready=1;C.folk[0].guns=[{id:'pistol',up:false,mag:12,m:{}},{id:'ar',up:false,mag:30,m:{}}];G.toDay();return C};
  window.look=()=>{const S=G.S;S.warp=S.roundN=S.sayT=0;G.render();G.hud()}});
 save('db-house.jpg',raw(await p.evaluate(()=>{day(8,{light:3,lit:3});run(.3);return __game.bg(1).toDataURL('image/jpeg',.88)})));
 /* the living room by day. The ward stands ready to be opened */
 await p.evaluate(()=>{const G=__game;day(8,{light:2,lit:2});G.S.p.x=10.5*24;G.S.p.y=18.6*24;run(1);look()});await shot('db-day.jpg');
 /* an attack: the spot in the house where the most zombies stand in view, one moment of a whole wave */
 await p.evaluate(()=>{const G=__game;day(8,{noise:12,light:2});G.toRaid();const S=G.S,at=G.MP.rooms.slice(0,2).concat(G.MP.rooms.slice(4,6)).map(([,x,y,w,h])=>[(x+w/2)*24,(y+h-1.4)*24]);let n=0;
  run(40,S=>{if(++n%10)return;for(const[x,y]of at)if(S.z.filter(z=>!z.dead&&Math.abs(z.x-x)<85&&z.y-y>-140&&z.y-y<50&&Math.hypot(z.x-x,z.y-y)>26).length>3){S.p.x=x;S.p.y=y;return true}});run(.4);S.p.inv=0;look()});await shot('db-attack.jpg');
 await p.evaluate(()=>{const G=__game;run(60,S=>{for(const z of S.z)if(!z.dead)G.killZ(z);return S.sun>0});G.S.p.x=10.5*24;G.S.p.y=18.6*24;run(9,S=>S.sun<1);G.S.p.inv=0;look()});await shot('db-dawn.jpg');
 for(const k of['hotel','woods']){await p.evaluate(k=>{const G=__game;day(8);G.goOut(k,0,2);const S=G.S;S.calm=0;run(3);S.left=0;S.z.length=0;S.spawnT=0;run(8,S=>S.phase==='exit');S.quiet=1e9;S.z.length=0;const q=S.cans[0];S.p.x=q.x+34;S.p.y=q.y+16;run(.2);if(G.mode==='cards')G.pickCard(S.hand[0]);run(.2);S.t=Math.ceil(S.t)+.02-q.v*.175;S.p.inv=0;look()},k);await shot(`db-trip-${k}.jpg`)}
 await p.evaluate(()=>{day(8,{noise:4});__game.openCamp('plan');T('jobpress')});await p.waitForTimeout(150);await shot('db-plan.jpg');
 await p.evaluate(()=>{day(8,{noise:4});__game.openCamp('night');T('gowoods')});await p.waitForTimeout(150);await shot('db-night.jpg');
 await p.context().close()};
/* every gun in the survivor's hands, bare and with everything that fits */
exports.hands=async(b,URL,save)=>{const p=await open(b,URL,{deviceScaleFactor:2},{mode:'night'});const l=await p.evaluate(()=>{const G=__game,o=[];G.manual(true);const cv=document.getElementById('cv');for(const k in G.GUNS)for(const full of[0,1]){G.play();const S=G.S,w={id:k,mag:9,up:false,m:{}};if(full)for(const m of['sight','grip','ext','crit'])if(G.takes(w,m))w.m[m]=1;S.guns=[w];S.cur=0;S.calm=99;S.z.length=0;G.step();S.p.ang=0;S.p.face=2;S.p.flip=false;S.p.moving=false;S.muz=0;S.warp=S.roundN=S.sayT=0;S.p.inv=0;G.render();
 const c=document.createElement('canvas');c.width=240;c.height=160;c.getContext('2d').drawImage(cv,(S.p.x-S.cam.x-22)*4,(S.p.y-S.cam.y-36)*4,240,160,0,0,240,160);o.push([`held-${k}${full?'-full':''}.jpg`,c.toDataURL('image/jpeg',.9)])}return o});for(const[n,u]of l)save(n,raw(u));await p.context().close()};
