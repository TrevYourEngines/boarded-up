const {ARCADE,chromium,devices}=require('./lib');
(async()=>{const b=await chromium.launch();const ip={...devices['iPhone 14'],viewport:{width:393,height:739}};delete ip.defaultBrowserType;
const er=[];const mk=async(f,cfg)=>{const c=await b.newContext(ip);if(cfg)await c.addInitScript(x=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',x),cfg);const p=await c.newPage();p.on('pageerror',e=>er.push(f+' '+e.message));await p.goto(ARCADE+'/games/'+f);await p.waitForTimeout(1200);return p};
// the same scripted player and the same random numbers in both versions: rules must match
const bot=(p,secs,seed)=>p.evaluate(([secs,seed])=>{let a=seed;Math.random=()=>0.5;const G=__game;G.manual(true);G.play();const S=G.S;const log=[];const path=[[5,14],[10,14],[10,19.5],[4,19.5]];let w=0;
 for(let i=0;i<secs*60&&G.mode==='play';i++){const S=G.S,q=path[w],dx=q[0]*24-S.p.x,dy=q[1]*24-S.p.y,d=Math.hypot(dx,dy);if(d<8)w=(w+1)%4;G.joy.on=true;G.joy.dx=dx/(d||1);G.joy.dy=dy/(d||1);G.step();if(i%600===0)log.push([S.round,S.points,S.kills,Math.round(S.p.hp),S.z.length].join('/'))}
 return{mode:G.mode,round:G.S.round,kills:G.S.kills,earned:G.S.earned,log:log.join(' ')}},[secs,seed]);
const o=await mk('zombies.html'),n=await mk('zombies-2.html');const A=await bot(o,240,1),B=await bot(n,240,1);console.log('old',JSON.stringify(A));console.log('new',JSON.stringify(B));
// long random runs with every door, power, perk and gun, in holiday mode, hunting for errors
const h=await mk('zombies-2.html','{"holiday":true}');
console.log('soak',await h.evaluate(()=>{const G=__game;G.manual(true);const out=[];for(let g=0;g<3;g++){G.play();const S=G.S;S.points=1e6;S.power=g>0;for(const k in G.DOORS){const t=G.DOORS[k].t[0];S.p.x=t.cx;S.p.y=t.cy+24;const u=G.useInfo();if(u&&u.t==='Open door')G.use()}
 const loop=[[8,14],[8,10.5],[11,10.5],[11.5,8],[15,8],[15.5,10.5],[20,10.5],[20,14],[15,14],[15,16.5],[11,16.5],[11,14]];let w=0;S.p.x=8*24;S.p.y=14*24;
 for(let i=0;i<60*260&&G.mode==='play';i++){const q=loop[w],dx=q[0]*24-S.p.x,dy=q[1]*24-S.p.y,d=Math.hypot(dx,dy);if(d<9)w=(w+1)%loop.length;G.joy.on=true;G.joy.dx=dx/(d||1);G.joy.dy=dy/(d||1);if(S.p.hp<60)S.p.hp=100;G.step();if(i%200===0){const u=G.useInfo();if(u&&u.ok)G.use();G.throwNade();G.swap()}if(i%2000===0)for(const k of['atom','insta','dbl','carp','med','gren'])G.takePU(k);if(i%40===0){G.render();G.hud()}}
 out.push([S.round,S.kills,Object.keys(S.open).join(''),S.guns.map(q=>q.id+(q.up?'+':'')).join(',')].join(' '))}return out}));
// dying, records, menus
const m=await mk('zombies-2.html');await m.click('[data-a=look]');await m.click('[data-o=hat][data-i="4"]');await m.click('[data-o=top][data-i="5"]');await m.click('[data-a=back]');await m.click('[data-a=settings]');await m.click('[data-t=left]');await m.click('[data-t=blood]');await m.fill('#vol','3');await m.click('[data-a=back]');await m.click('[data-a=night]');await m.click('[data-a=start]');await m.waitForTimeout(400);
console.log('playing',await m.evaluate(()=>[__game.mode,document.body.className,Math.round(document.getElementById('br').getBoundingClientRect().left),localStorage.bu_cfg]));
await m.click('#bpause');await m.waitForTimeout(100);await m.click('[data-a=settings]');await m.click('[data-t=holiday]');await m.click('[data-a=back]');await m.screenshot({path:'m1.png'});await m.click('[data-a=resume]');await m.waitForTimeout(200);
await m.evaluate(()=>{__game.S.round=7;__game.S.p.hp=1;__game.hurtP(50,0)});await m.waitForTimeout(1200);await m.screenshot({path:'m2.png'});console.log('dead',await m.textContent('#ov'),await m.evaluate(()=>localStorage.bu_best));await m.click('[data-a=quit]');await m.waitForTimeout(200);console.log('menu',(await m.textContent('#ov .menu p')));
await m.reload();await m.waitForTimeout(400);console.log('kept',await m.evaluate(()=>JSON.stringify(__game.CFG)));
// work done per frame
const perf=p=>p.evaluate(()=>{const G=__game;G.manual(true);G.play();const S=G.S;S.power=true;S.round=12;S.p.hp=60;const T=(n,f)=>{const t=performance.now();for(let i=0;i<n;i++)f();return+((performance.now()-t)/n).toFixed(2)};for(let i=0;i<28;i++){G.spawnZ();const z=S.z[S.z.length-1];if(z){z.st='hunt';z.w=null;z.x=S.p.x+(i%6-3)*22+11;z.y=S.p.y+((i/6|0)-2)*20+10}}for(let i=0;i<20;i++)G.render();return{z:S.z.length,render:T(150,G.render)}});
console.log('render ms old',await perf(await mk('zombies.html')),'new',await perf(await mk('zombies-2.html')),'holiday',await perf(await mk('zombies-2.html','{"holiday":true}')));
const cdp=async f=>{const c=await b.newContext(ip),p=await c.newPage(),s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:4});await p.goto(ARCADE+'/games/'+f);return p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return Math.round(n.domContentLoadedEventEnd-n.responseEnd)})};
console.log('start ms, slowed 4x: old',await cdp('zombies.html'),'new',await cdp('zombies-2.html'));
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
