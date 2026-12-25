// pictures of the journey: j0 title with places, j1 lobby radio, j2 flooded floor, j3 creature tell, j4 creature up, j5 landscape
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const mk=async(w=393,h=739)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(()=>{localStorage.setItem('bu_cfg',JSON.stringify({mode:'night'}));localStorage.setItem('bu_deep','26')});const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(900);return p};
const p=await mk();await p.screenshot({path:'j0.png'});
await p.evaluate(()=>{const G=__game;G.manual(true);G.play();for(let i=0;i<60;i++)G.step();G.render();G.hud()});await p.screenshot({path:'j1.png'});
const floor=(q,r,l,n)=>q.evaluate(([r,l,n])=>{const G=__game;G.play();const S=G.S;S.round=r-1;S.at=G.ROUTE[r-1];G.descend();S.calm=0;G.step();S.p.hp=1e4;S.flood.l=S.flood.max;for(let i=0;i<n;i++){S.p.inv=1;G.step()}S.p.hp=60;S.warp=0;S.sayT=4;if(l)S.roundN=0;G.render();G.hud()},[r,l,n]);
await floor(p,6,1,700);await p.screenshot({path:'j2.png'});
await floor(p,10,1,100);
await p.evaluate(()=>{const G=__game,S=G.S;S.p.hp=1e4;for(let i=0;i<900&&!(S.boss&&S.boss.mode==='mark'&&S.boss.tt<.5);i++){S.p.inv=1;G.step()}S.p.hp=60;S.sayT=0;S.bossN=0;G.render();G.hud()});await p.screenshot({path:'j3.png'});
await p.evaluate(()=>{const G=__game,S=G.S;S.p.hp=1e4;for(let i=0;i<900&&!(S.boss&&S.boss.mode==='up'&&S.haz.length);i++){S.p.inv=1;G.step()}S.p.hp=60;G.render();G.hud()});await p.screenshot({path:'j4.png'});
const q=await mk(844,390);await q.evaluate(()=>__game.manual(true));await floor(q,9,0,40);await q.screenshot({path:'j5.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
