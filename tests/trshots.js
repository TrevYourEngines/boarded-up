// the train: node trshots.js  -> t1..t5.png whole maps, ta..te play views
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});await c.addInitScript(()=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night'})));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(900);
const fs=require('fs');for(let i=1;i<6;i++){const u=await p.evaluate(i=>{const G=__game;G.manual(true);G.play();G.S.round=14+i;G.S.at='x';G.descend();return G.bg(1).toDataURL()},i);fs.writeFileSync('t'+i+'.png',Buffer.from(u.split(',')[1],'base64'))}
const view=(r,n,f)=>p.evaluate(([r,n,f])=>{const G=__game;G.play();const S=G.S;S.round=r-1;G.descend();S.calm=0;G.step();for(let i=0;i<n;i++){S.p.inv=1;S.p.hp=60;G.step()}(new Function('G','S',f||''))(G,S);S.warp=0;S.sayT=0;S.roundN=0;S.bossN=0;G.render();G.hud()},[r,n,f]);

await view(17,500);await p.screenshot({path:'ta.png'});
await view(18,60,"for(let i=0;i<9000&&!S.go;i++){S.p.inv=1;for(const z of S.z)if(z.st==='hunt')G.killZ(z);G.step()}S.p.y-=60;for(let i=0;i<30;i++)G.step()");await p.screenshot({path:'tb.png'});
await view(20,60,"for(let i=0;i<3000&&!(S.carts.length&&S.carts[0].t<.4);i++){S.p.inv=1;G.step()}");await p.screenshot({path:'td.png'});
await view(20,60,"S.p.x=220;S.p.y=420;for(let i=0;i<3000&&!(S.carts.length&&S.carts[0].t<=0&&S.carts[0].y>S.p.y-90);i++){S.p.inv=1;G.step()}");await p.screenshot({path:'te.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})