// graphics check: node gshots.js file.html prefix [floors] -> one contact sheet of play views, same dice each time
const {GAMEFILE,chromium}=require('./lib'),fs=require('fs');
const [,,file=GAMEFILE,pre='g',list='1,3,5,7,8,9,10,11,13,15,18,21,23,25']=process.argv;
(async()=>{const b=await chromium.launch(),er=[];
const mk=async cfg=>{const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true});await c.addInitScript(x=>{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;localStorage.setItem('bu_cfg',JSON.stringify(x))},cfg);const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto('file://'+file);await p.waitForTimeout(1500);return p};
const p=await mk({mode:'night',shake:false}),out=[];
for(const r of list.split(',').map(Number)){await p.evaluate(r=>{const G=__game;G.manual(true);G.play();const S=G.S;S.round=r-1;S.at=G.ROUTE[r-1]||S.at;G.descend();S.calm=0;for(let i=0;i<420;i++){S.p.inv=1;S.p.hp=60;S.job=null;G.step()}
 const K=['bell','maid','chef','office'];for(let i=0;i<5;i++){G.spawnZ();const z=S.z[S.z.length-1];if(!z||z.k==='boss')continue;const a=i*1.25+.4;z.st='hunt';z.w=null;z.x=S.p.x+Math.cos(a)*64;z.y=S.p.y+Math.sin(a)*80}
 G.step();S.warp=0;S.sayT=0;S.roundN=0;S.bossN=0;S.shake=0;S.muz=.05;G.render();G.hud()},r);await p.waitForTimeout(80);await p.evaluate(()=>__game.render());const f=pre+r+'.png';await p.screenshot({path:f});out.push(f)}
for(const map of ['hotel','water','woods','yard','tower']){const q=await mk({mode:'classic',map});await q.evaluate(()=>{const G=__game;G.manual(true);G.play();const S=G.S;S.power=true;S.round=6;for(let i=0;i<300;i++){S.p.inv=1;G.step()}for(let i=0;i<5;i++){G.spawnZ();const z=S.z[S.z.length-1];const a=i*1.25+.4;z.st='hunt';z.w=null;z.x=S.p.x+Math.cos(a)*64;z.y=S.p.y+Math.sin(a)*70}G.step();S.roundN=0;S.shake=0;G.render();G.hud()});await q.waitForTimeout(80);await q.evaluate(()=>__game.render());const f=pre+map+'.png';await q.screenshot({path:f});out.push(f)}
fs.writeFileSync(pre+'.list',out.join('\n'));console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
