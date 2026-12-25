// the woods: node wshots.js  -> w1..w5.png whole maps, wa..we play views
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});await c.addInitScript(()=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night'})));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(900);
const fs=require('fs');for(let i=1;i<6;i++){const u=await p.evaluate(i=>{const G=__game;G.manual(true);G.play();G.S.round=9+i;G.S.at='x';G.descend();return G.bg(1).toDataURL()},i);fs.writeFileSync('w'+i+'.png',Buffer.from(u.split(',')[1],'base64'))}
const view=(r,n,f)=>p.evaluate(([r,n,f])=>{const G=__game;G.play();const S=G.S;S.round=r-1;G.descend();S.calm=0;G.step();for(let i=0;i<n;i++){S.p.inv=1;S.p.hp=60;G.step()}(new Function('G','S',f||''))(G,S);S.warp=0;S.sayT=0;S.roundN=0;S.bossN=0;G.render();G.hud()},[r,n,f]);
await view(11,500);await p.screenshot({path:'wa.png'});await view(12,500,"S.clear=1;if(S.job)S.job.spots.forEach(q=>q.on=true)");await p.screenshot({path:'wb.png'});await view(13,500);await p.screenshot({path:'wc.png'});
await view(15,60,"for(let i=0;i<900&&!(S.boss&&S.boss.mode==='aim'&&S.boss.tt<.4);i++){S.p.inv=1;G.step()}");await p.screenshot({path:'wd.png'});
await view(15,60,"for(let i=0;i<2400&&!(S.boss&&S.boss.mode==='open'&&S.boss.tt<3);i++){S.p.inv=1;G.step()}");await p.screenshot({path:'we.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
