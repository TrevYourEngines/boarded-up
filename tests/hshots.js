const {GAME,chromium,devices}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];
const mk=async(cfg,vp)=>{const c=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:true});await c.addInitScript(x=>localStorage.setItem('bu_cfg',x),JSON.stringify(cfg));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(900);return p};
// whole map as drawn, power off/on/holiday
await Promise.all([[{map:'hotel'},'A'],[{map:'hotel',holiday:true},'B']].map(async([cfg,n])=>{const p=await mk(cfg,{width:393,height:739});await p.screenshot({path:'h'+n+'title.png'});
const u=await p.evaluate(()=>{const c=document.createElement('canvas');const s=__game.bg(1);c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(s,0,0);return c.toDataURL()});require('fs').writeFileSync('h'+n+'map.png',Buffer.from(u.split(',')[1],'base64'));
await p.evaluate(()=>{__game.manual(true);__game.play()});await p.waitForTimeout(150);
let i=0;for(const[x,y,pow]of[[6,14.5,0],[15,16,0],[30,9,1],[8,42,1],[28,35,1],[7,8,1]]){await p.evaluate(([x,y,pow])=>{const G=__game,S=G.S;S.power=!!pow;S.powT=0;S.round=6;S.p.x=x*24;S.p.y=y*24;S.t=3;S.z.length=0;G.MP.types.forEach((k,i,A)=>{const a=i/A.length*6.28;S.z.push({k,v:i%3+(G.CFG.holiday&&i%2?3:0),hat:0,hp:50,max:100,r:8,sp:30,face:i%3,flip:i&1,anim:i,hit:0,atk:0,cd:9,st:'hunt',x:S.p.x+Math.cos(a)*58,y:S.p.y+Math.sin(a)*60,kx:0,ky:0,stuck:0,unseen:0})});G.step();G.hud();G.render()},[x,y,pow]);await p.screenshot({path:`h${n}${i++}.png`})}}));
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
