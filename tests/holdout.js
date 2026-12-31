// Holdout's five maps: everything can be reached, each hazard works and the power tames it. Also the attachment bench in both modes
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(cfg,vp={width:393,height:739})=>{const c=await b.newContext({viewport:vp});if(cfg)await c.addInitScript(o=>{for(const k in o)localStorage.getItem(k)===null&&localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))},cfg);const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(300);await p.evaluate(()=>__game.manual(true));return p};
const MAPS=['hotel','water','woods','yard','tower'];
/* the start screen */
let p=await open();ok('Night shift is the default',await p.evaluate(()=>__game.CFG.mode)==='night');await p.click('[data-a=holdout]');
ok('five maps',(await p.$$eval('[data-m]',l=>l.map(e=>e.dataset.m))).join()===MAPS.join());ok('name',(await p.textContent('.bar h1'))==='Holdout');
p=await open({bu_cfg:{mode:'classic',map:'hospital'},bu_best:'17',bu_best_water:'9'});ok('a saved hospital opens the hotel',await p.evaluate(()=>__game.CFG.map+__game.MP.name)==='hotelHotel');
await p.click('[data-a=holdout]');await p.click('[data-m=water]');ok('best round shows',/Waterworks.*Best round: 9/.test(await p.textContent('#stop')));ok('hospital best kept',await p.evaluate(()=>localStorage.getItem('bu_best'))==='17');
/* every map */
for(const m of MAPS){p=await open({bu_cfg:{mode:'classic',map:m}});
 const r=await p.evaluate(()=>{const G=__game;G.play();const S=G.S,o={name:G.MP.name,sfx:G.MP.sfx},W=G.MP.rows[0].length;
  o.start=S.rooms.filter(Boolean).length;for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>true);G.grid();G.flow(true);
  const near=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>G.FLOW[(y+c)*W+x+a]>=0);
  o.win=G.WINS.filter(w=>G.FLOW[(w.y+w.ny)*W+w.x+w.nx]<0).length;o.item=G.ITEMS.filter(i=>!near(i.x,i.y)).map(i=>i.c);o.kinds=[...new Set(G.ITEMS.map(i=>i.c))].sort().join('');o.box=G.BOXES.length;
  o.rooms=G.MP.rooms.map((_,i)=>G.MP.areas?G.MP.areas.some(a=>a[0]===i&&(()=>{for(let y=a[2];y<a[2]+a[4];y++)for(let x=a[1];x<a[1]+a[3];x++)if(G.FLOW[y*W+x]>=0)return 1})()):true).filter(v=>!v).length;
  o.wroom=G.MP.rooms.filter((_,i)=>!G.WINS.some(w=>w.room===i)).map(q=>q[0]);o.cost=Object.values(G.DOORS).filter(d=>!d.cost).length;return o});
 ok(m+' windows',!r.win,r);ok(m+' items',!r.item.length&&r.kinds==='123456ADFGHQRUX'&&r.box===2,r);ok(m+' rooms',!r.rooms&&!r.cost&&r.start<3,r);ok(m+' save',r.sfx==='_'+m,r);
 console.log(m,r.name,'rooms without a window:',r.wroom.join(', ')||'none');
 /* a few rounds with a bot, doors shut, and then open with the power on */
 const q=await p.evaluate(()=>{const G=__game,o={nan:0};for(const pow of[0,1]){G.play();const S=G.S;S.points=0;if(pow){for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>true);S.power=true;G.grid();G.flow(true)}
  S.round=6;for(let i=0;i<60*70;i++){S.p.hp=S.p.maxHp;S.p.inv=9;if(G.mode!=='play')break;G.step();if(i%90===0){G.render();G.hud()}if(S.z.some(z=>!isFinite(z.x+z.hp)))o.nan++}o['r'+pow]=S.round;o['k'+pow]=S.kills;o['w'+pow]=S.flood&&+S.flood.max.toFixed(2)}return o});
 console.log(m,'kills',q.k0,q.k1);ok(m+' plays',!q.nan&&q.k0+q.k1>5,q);if(m==='water')ok('pumps lower the water',q.w0>.35&&q.w1<=.2,q)}
/* fog */
p=await open({bu_cfg:{mode:'classic',map:'woods'}});let v=await p.evaluate(()=>{const G=__game;G.play();G.S.guns=[{id:'bolt',mag:5}];G.S.cur=0;for(let i=0;i<120;i++)G.step();const a=G.rangeOf(G.GUNS.bolt);G.S.power=true;for(let i=0;i<180;i++)G.step();return[a,G.rangeOf(G.GUNS.bolt)]});ok('floodlights',v[0]<150&&v[1]>200,v);
/* the fog's round picture meets the solid fog around it without a line, wherever the player stands */
for(const vp of[{width:1600,height:1133},{width:393,height:739}]){p=await open({bu_cfg:{mode:'classic',map:'woods',shake:false}},vp);v=await p.evaluate(()=>{const G=__game;G.play();const S=G.S;for(let i=0;i<200;i++)G.step();S.z.length=0;const X=S.p.x,Y=S.p.y;let m=0;
 for(const clear of[0,.37])for(const f of[0,.2,.45,.7,.9]){S.clear=clear;S.p.x=X+f;S.p.y=Y+f;G.render();const W=G.wc.width,H=G.wc.height,d=G.wc.getContext('2d').getImageData(0,0,W,H).data,L=(x,y)=>{const j=(y*W+x)*4;return d[j]+d[j+1]+d[j+2]},r=6.2*24*(1+.9*clear)*1.04,ex=S.p.x-S.cam.x,ey=S.p.y-10-S.cam.y;
  for(const s of[-1,1])for(let k=-3;k<4;k++)for(const v of[0,1]){const q=Math.round((v?ey:ex)+s*r)+k,A=v?W:H,B=v?H:W;if(q<2||q>B-3)continue;let t=0,c=0;for(let i=0;i<A;i++){if(Math.abs(i-(v?ex:ey))>r*.9)continue;const at=e=>v?L(i,q+e):L(q+e,i);t+=at(0)-(at(-2)+at(2))/2;c++}m=Math.max(m,Math.abs(t/c))}}return m});ok('no box around the fog',v>0&&v<8,[vp.width,v])}
/* the wagon */
p=await open({bu_cfg:{mode:'classic',map:'yard'}});v=await p.evaluate(()=>{const G=__game,o={};const run=(room,pow)=>{G.play();const S=G.S;for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>room);S.power=pow;G.grid();S.phase='fight';S.round=5;S.left=0;S.spawnT=99;S.p.x=720;S.p.y=12*24;const z=G.mkZ();Object.assign(z,{x:720,y:18*24,st:'hunt',w:G.WINS[0],slot:0,kx:0,ky:0,stuck:0,unseen:0,cd:99,sp:0});S.z.push(z);S.trackT=.1;let warn=0,hp=S.p.hp;for(let i=0;i<60*6&&(S.carts.length||i<30);i++){S.p.hurtT=0;S.p.x=720;G.step();S.spawnT=99;S.left=1;if(S.carts[0]&&S.carts[0].t>0)warn+=1/60}return{warn,hurt:hp-S.p.hp,dead:z.dead,n:S.kills}};
 o.off=run(true,false);o.on=run(true,true);o.shut=run(false,false);
 G.play();const S=G.S;S.p.x=720;S.p.y=24.6*24;S.phase='fight';S.left=1;S.spawnT=99;S.carts=[{x:720,y:500,t:0,hit:false}];const h=S.p.hp;for(let i=0;i<40;i++){S.p.x=720;G.step()}o.wall=h-S.p.hp;return o});
ok('wagon hits both',v.off.hurt>40&&v.off.n>0,v);ok('signals warn longer',v.on.warn>v.off.warn*1.8,v);ok('no wagon in a shut yard',!v.shut.warn&&!v.shut.hurt,v);ok('no wagon through the wall',!v.wall,v);
/* elevators and glass */
p=await open({bu_cfg:{mode:'classic',map:'tower'}});v=await p.evaluate(()=>{const G=__game,o={};const run=(pow,hall)=>{G.play();const S=G.S;S.power=pow;if(hall)S.rooms=S.rooms.map(()=>true);let n=0,at=new Set(),t=0;S.phase='fight';S.round=5;for(let i=0;i<60*(hall?240:50);i++){S.p.hp=100;S.p.inv=9;S.left=20;S.spawnT=99;G.step();if(S.lift.i>=0&&!t){n++;at.add(S.lift.i)}t=S.lift.i>=0;S.z.length=0}return[n,[...at].join()]};
 o.off=run(false);o.on=run(true);o.all=run(false,true);G.play();o.glass=G.S.glass.length;const q=G.S.glass[0];G.crackGlass(q.x*24+12,q.y*24+12,9,9);o.broke=!q.on&&!G.WALK[q.y*G.MP.rows[0].length+q.x];o.storeys=G.MP.floors.length;return o});
ok('elevators',v.off[0]>1&&v.off[1]==='0'&&!v.on[0]&&v.all[1].length===3,v);ok('glass',v.glass===2&&v.broke&&v.storeys===3,v);
/* the bench in Holdout, by hand */
p=await open({bu_cfg:{mode:'classic',map:'water'}});await p.evaluate(()=>{const G=__game;G.play();const S=G.S,i=G.ITEMS.find(q=>q.c==='A');S.p.x=i.cx;S.p.y=i.cy+26;S.points=1600;S.guns=[{id:'smg',mag:30},{id:'bolt',mag:5}];S.cur=0;G.step();G.hud()});
ok('use offers it',(await p.textContent('#use')).startsWith('Attachments'));await p.click('#use');ok('shop opens',await p.evaluate(()=>__game.mode)==='shop');await p.waitForTimeout(450);
const off=k=>p.$eval(`[data-c=${k}]`,e=>e.disabled),shopAt=()=>p.evaluate(()=>[__game.mode,__game.S.points,JSON.stringify(__game.S.guns.map(w=>w.m||0))].join());
ok('opens on the gun in hand',await p.getAttribute('[data-w="0"]','aria-pressed')==='true');ok('too dear is off',await off('crit')&&!await off('grip'));ok('nothing before a pick',await p.$eval('[data-a=take]',e=>e.disabled));
await p.click('[data-w="1"]');ok('an accurate gun is offered a grip, and says what it does there, with a mouse',!await off('grip')&&(await p.textContent('[data-c=grip]')).includes('25% faster'));await p.evaluate(()=>{__game.S.guns[1]={id:'arc',mag:5}});
await p.click('[data-c=ext]');await p.click('[data-w="0"]');ok('the pick stays when the other gun takes it too',!await p.$eval('[data-a=take]',e=>e.disabled));await p.click('[data-c=grip]');await p.click('[data-w="1"]');ok('and goes when it does not',await p.$eval('[data-a=take]',e=>e.disabled));
await p.click('[data-c=ext]');await p.click('[data-a=leave]');ok('Leave after a pick buys nothing',await shopAt()==='play,1600,[0,0]',await shopAt());await p.evaluate(()=>__game.openShop());await p.waitForTimeout(400);
await p.click('[data-c=grip]');ok('says the price',(await p.textContent('[data-a=take]')).includes('1000'));await p.click('[data-a=take]');
v=await p.evaluate(()=>{const G=__game,S=G.S;return{pt:S.points,m:S.guns[0].m,mode:G.mode,over:document.body.classList.contains('over')}});ok('bought',v.pt===600&&v.m.grip===1&&v.mode==='play'&&!v.over,v);
v=await p.evaluate(()=>{const G=__game,S=G.S;S.points=9999;G.openShop();G.buyMod('ext',0);G.openShop();G.buyMod('sight',1);const w=S.guns[0],mag=(G.step(),w.mag);G.openShop();G.buyMod('ext',0);const same=S.points;const i=G.ITEMS.find(q=>q.c==='1'),y=S.p.y;S.guns[0]={id:'smg',mag:30,m:{ext:1}};S.guns[1]={id:'semi',mag:5};S.p.x=i.cx;S.p.y=i.cy+26;G.step();const u=G.useInfo();u&&u.go();return{mag,same,mode:G.mode,sub:u&&u.sub,left:S.guns[0].m}});
ok('extended mag fills',v.mag===45&&v.same===9999-3000,v);ok('no second one',v.mode==='shop',v);ok('a replaced gun says so and loses them',/and its attachments/.test(v.sub)&&!v.left,v);
await p.keyboard.press('KeyP');ok('P leaves',await p.evaluate(()=>__game.mode)==='play');await p.evaluate(()=>__game.openShop());await p.waitForTimeout(400);await p.click('[data-a=leave]');ok('Leave leaves',await p.evaluate(()=>__game.mode)==='play');
/* the bench in Night shift: on every floor with a machine, always within reach and clear of everything */
p=await open({bu_cfg:{mode:'night',map:'hotel'}});v=await p.evaluate(()=>{const G=__game,o={n:0,none:[],far:[],on:[],shut:[],price:[]};
 for(let t=0;t<12;t++)for(let f=2;f<=25;f++){if(f%5!==3&&f%5)continue;G.play();const S=G.S;S.round=f-1;S.at=G.ROUTE[f-2];G.descend();o.n++;const e=S.bench,m=S.mach||{x:-99,y:-99},W=G.MP.rows[0].length;if(!e){o.none.push(f);continue}
  const d=Math.hypot(e.x-m.x,e.y-m.y)/24;if(d>30&&S.mach)o.far.push([f,+d.toFixed(1)]);if(d<.9||m.ax&&Math.hypot(e.x-m.ax,e.y-m.y)<16)o.on.push(f);if(!G.MP.push&&G.FLOW[(e.y/24|0)*W+(e.x/24|0)]<0)o.shut.push(f);
  S.points=5000;S.p.x=e.x;S.p.y=e.y+8;const u=G.useInfo();if(!u||u.t!=='Attachments')o.shut.push('use '+f);if(!t&&f%5===3)o.price.push(f+': $'+G.modCost('grip'))}
 G.play();const S=G.S;S.round=2;S.at='d1s';G.descend();S.points=1000;S.guns=[{id:'smg',mag:30}];S.cur=0;const a=G.modCost('grip');G.openShop();G.buyMod('grip');o.paid=1000-S.points===a&&S.guns[0].m.grip===1&&G.modCost('ext')>a;return o});
console.log('night floors with a bench',v.n,'prices',v.price.join(', '));ok('night bench',!v.none.length&&!v.on.length&&!v.shut.length&&v.paid,v);if(v.far.length)console.log('far from the machine',JSON.stringify(v.far));
/* the start screen and the shop at every size: all of it on screen, no word cut, nothing on top of anything else */
await Promise.all([[320,568],[375,553],[393,739],[667,331],[844,390],[1280,800]].map(async([w,h])=>{const p=await open({bu_cfg:{mode:'classic',map:'yard'},bu_best_water:'104',bu_biome:'4'},{width:w,height:h});
 const check=(n,fit)=>p.evaluate(([fit])=>{const o=[],R=[...document.querySelectorAll('#ov button')].filter(e=>e.offsetParent).map(e=>[e,e.getBoundingClientRect()]);R.forEach(([e,a],i)=>{if(e.scrollWidth>e.clientWidth+1||a.left<0||a.right>innerWidth||fit&&(a.top<0||a.bottom>innerHeight+1))o.push(e.textContent);if(!e.closest('.take'))for(const[f,b]of R.slice(0,i))if(!f.closest('.take')&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)o.push(e.textContent+'/'+f.textContent)});return o},[fit]).then(l=>ok(`${w}x${h} ${n}`,!l.length,l));
 await check('start screen',true);await p.evaluate(()=>{const G=__game;G.play();G.S.points=1700;G.S.guns=[{id:'semi',mag:5,m:{ext:1,sight:1,crit:3}},{id:'auto',mag:5}];G.openShop()});await check('shop',true);await p.waitForTimeout(400);await p.click('[data-w="1"]');await p.click('[data-c=grip]');await check('shop, picked',true);await p.close()}));
for(const m of bad)console.log('BAD',m);console.log('errors',er);await b.close();if(bad.length||er.length)process.exit(1)})().catch(e=>{console.error(e);process.exit(1)})
