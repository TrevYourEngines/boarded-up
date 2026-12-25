// the woods: node wshots.js  -> w1..w5.png whole maps, wa..we play views
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});await c.addInitScript(()=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night'})));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(900);
const fs=require('fs');for(let i=1;i<6;i++){const u=await p.evaluate(i=>{const G=__game;G.manual(true);G.play();G.S.round=19+i;G.S.at='x';G.descend();return G.bg(1).toDataURL()},i);fs.writeFileSync('x'+i+'.png',Buffer.from(u.split(',')[1],'base64'))}
const view=(r,n,f)=>p.evaluate(([r,n,f])=>{const G=__game;G.play();const S=G.S;S.round=r-1;G.descend();S.calm=0;G.step();for(let i=0;i<n;i++){S.p.inv=1;S.p.hp=60;G.step()}(new Function('G','S',f||''))(G,S);S.warp=0;S.sayT=0;S.roundN=0;S.bossN=0;G.render();G.hud()},[r,n,f]);
const kill="for(const z of S.z)if(z.st==='hunt')G.killZ(z);";
await view(21,60,"for(let i=0;i<3000&&!(S.lift.i>=0&&S.lift.o>.6);i++){S.p.inv=1;"+kill+"G.step()}const l=G.MP.lifts[S.lift.at];S.p.x=l[0]*24+20;S.p.y=(l[1]+4)*24;G.step()");await p.screenshot({path:'xa.png'});
await view(23,60,"S.p.x=7*24;S.p.y=9*24;for(const q of S.glass)q.hp=2;G.crackGlass(100,13*24+12,9,0);G.step();G.step()");await p.screenshot({path:'xb.png'});
await view(25,60,"for(let i=0;i<3000&&!(S.boss&&S.boss.mode==='tune'&&S.boss.tt<.7);i++){S.p.inv=1;S.p.x=300;S.p.y=350;G.step()}");await p.screenshot({path:'xc.png'});
await view(25,60,"S.p.x=300;S.p.y=390;for(let i=0;i<3000&&S.phase!=='exit';i++){S.p.inv=1;for(const z of S.z)G.killZ(z);G.step()}");await p.evaluate(()=>{const G=__game;for(let i=0;i<200&&G.mode!=='cards';i++)G.step();G.pickCard();G.step();G.render();G.hud()});await p.screenshot({path:'xd.png'});
await p.evaluate(()=>{const G=__game;G.S.p.y=G.S.mic.y+20;G.S.p.x=G.S.mic.x;for(let i=0;i<5;i++)G.step()});await p.waitForTimeout(700);await p.screenshot({path:'xe.png'});
await p.click('[data-r="2"]');console.log(await p.evaluate(()=>{const G=__game,S=G.S,o=[G.mode,S.open.a,S.line,localStorage.getItem('bu_msg')];G.descend();o.push(S.at,S.line);G.play();o.push(G.S.line);return o}));
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})