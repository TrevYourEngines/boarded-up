// the woods: node wshots.js  -> w1..w5.png whole maps, wa..we play views
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});await c.addInitScript(()=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night'})));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(900);
const fs=require('fs');for(let i=1;i<6;i++){const u=await p.evaluate(i=>{const G=__game;G.manual(true);G.play();G.S.round=14+i;G.S.at='x';G.descend();return G.bg(1).toDataURL()},i);fs.writeFileSync('b'+i+'.png',Buffer.from(u.split(',')[1],'base64'))}
const view=(r,n,f)=>p.evaluate(([r,n,f])=>{const G=__game;G.play();const S=G.S;S.round=r-1;G.descend();S.calm=0;G.step();for(let i=0;i<n;i++){S.p.inv=1;S.p.hp=60;G.step()}(new Function('G','S',f||''))(G,S);S.warp=0;S.sayT=0;S.roundN=0;S.bossN=0;G.render();G.hud()},[r,n,f]);
await view(16,500);await p.screenshot({path:'ba.png'});await view(18,60,"for(let i=0;i<9000&&!S.go;i++){S.p.inv=1;for(const z of S.z)if(z.st==='hunt')G.killZ(z);G.step()}for(let i=0;i<30;i++)G.step()");await p.screenshot({path:'bb.png'});
await view(20,60,"for(let i=0;i<900&&!(S.boss&&S.boss.mode==='lift');i++){S.p.inv=1;G.step()}");await p.screenshot({path:'bd.png'});
await view(20,60,"for(let i=0;i<2400&&!(S.boss&&S.boss.b===5&&S.air.length&&S.air[0].t>.35);i++){S.p.inv=1;G.step()}");await p.screenshot({path:'be.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
