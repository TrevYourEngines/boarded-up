// whole-floor pictures, one per floor, plus phone views
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});const hol=process.argv[2]==='h';await c.addInitScript(h=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night',map:'hospital',holiday:h})),hol);
const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(500);await p.screenshot({path:'d_title.png'});
const ks=['d0','d1','d2','d3','d4','d5','d6','d7','d8','d9','d6m','d1s','d2s','d3s','d4s','d5s','d6s','d9s'];
const r=await p.evaluate(ks=>{const G=__game;G.manual(true);return ks.map(k=>{G.loadMap(k);const t=performance.now(),c=G.bg(1);return[k,performance.now()-t|0,c.toDataURL()]})},ks);console.log(r.map(q=>q[0]+' '+q[1]+'ms').join(' | '));
for(const q of r)require('fs').writeFileSync(q[0]+'.png',Buffer.from(q[2].split(',')[1],'base64'));
await p.reload();await p.waitForTimeout(400);
for(let n=0;n<10;n++){await p.evaluate(n=>{const G=__game;G.manual(true);if(!n)G.play();const S=G.S;S.round=n;if(n)G.descend();S.calm=0;S.warp=0;for(let i=0;i<560&&G.mode==='play';i++){S.p.hp=100;G.step()}S.warp=0;S.roundN=n%2?1.5:0;G.render();G.hud()},n);await p.screenshot({path:'v'+n+'.png'})}
await p.evaluate(()=>{const G=__game,S=G.S;S.round=2;G.descend();S.phase='exit';S.warp=0;S.open.a=true;S.z.length=0;G.grid();S.p.x=G.DOORS.a.t[1].cx;S.p.y=G.DOORS.a.t[1].cy+40;for(let i=0;i<10;i++)G.step();S.warp=0;G.render();G.hud()});await p.screenshot({path:'vx.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
