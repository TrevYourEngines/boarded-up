// strategies: camp = stand at the start tile all floor; window = stand beside the nearest window (repairing while shooting); kite = the old bot
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));const p=await c.newPage();await p.goto(GAME);await p.waitForTimeout(300);await p.evaluate(BOT);
console.log(await p.evaluate(([how,picks])=>{const G=__game,o=[];G.manual(true);const D=['glass','dice','up','sharp','mark','point','arc','last','slip','free','nail','bang','mag'];
const pick=picks==='dmg'?(h,S)=>{if(h.includes('gun')&&(S.guns.every(g=>g.id==='pistol')))return'gun';for(const k of D)if(h.includes(k))return k;return h[0]}:h=>h[Math.random()*h.length|0];
const kite=BOT.move;let F=null,K='';BOT.move=i=>{const S=G.S;if(S.phase==='exit'||how==='kite')return kite(i);if(how==='camp')return[0,0];const k=S.round+S.at+S.phase;
 if(K!==k){K=k;const s=G.WINS.map(w=>[Math.hypot(w.cx-S.p.x,w.cy-S.p.y),w]).sort((a,b)=>a[0]-b[0])[0][1];F=[s,BOT.field(s.x+s.nx,s.y+s.ny)]}
 const w=F[0];if(Math.hypot(w.cx+w.nx*24-S.p.x,w.cy+w.ny*24-S.p.y)<16)return[0,0];return BOT.goto(F[1])};
const t=performance.now();while(performance.now()-t<30000)o.push(BOT.run(45,pick,60*1500));const r=o.map(q=>q.r).sort((a,b)=>a-b);return`${how} ${picks} n${r.length} median ${r[r.length>>1]} low ${r[r.length/4|0]} high ${r[r.length*3/4|0]} secs/floor ${o.reduce((a,q)=>a+q.s,0)/r.reduce((a,b)=>a+b,0)|0}`},process.argv.slice(2)));await b.close()})()
