// choose your danger: when it is offered, that each one does what it says and pays, and that a floor with one always ends
const {serve,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const GAME=await serve(),b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(vp={width:393,height:739})=>{const c=await b.newContext({viewport:vp,hasTouch:true});await c.addInitScript(()=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg','{"mode":"night"}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(250);await p.evaluate(()=>__game.manual(true));await p.evaluate(BOT);return p};
let p=await open();
/* when */
let v=await p.evaluate(()=>{const G=__game,o={on:{},kinds:{},bad:[]};G.play();const S=G.S;for(let r=0;r<60;r++)for(let i=0;i<60;i++){S.round=r;S.p.maxHp=100;S.p.hp=i%2?100:50;S.armor=i%3?0:2;const l=G.riskHand();if(!l)continue;const n=r+1;o.on[n]=(o.on[n]||0)+1;if(n%5===0||n%5<3||n<3||!l.length||l.length>2||l[0]===l[1])o.bad.push([n,l]);const q=((n-1)%25)/5|0;if(l.includes('lights')&&(q===2||q===3))o.bad.push('lights '+n);if(l.includes('dogs')&&i%2)o.bad.push('unhurt');if(l.includes('fast')&&!(i%3))o.bad.push('armored');l.forEach(k=>o.kinds[k]=1)}return o});
ok('offered on the right floors',!v.bad.length&&v.on[3]>20&&v.on[4]>20&&!v.on[5]&&!v.on[6],v);ok('all four turn up',Object.keys(v.kinds).length===4,v.kinds);
/* the screen, by hand */
const ask=(r,l,f=()=>{})=>p.evaluate(([r,l])=>{const G=__game;G.play();const S=G.S;S.round=r-1;S.phase='exit';S.p.hp=50;let n=0;const m=Math.random;for(;n<400&&G.mode!=='risk';n++){S.round=r-1;S.phase='exit';S.p.hp=50;G.takeStairs()}S.risks=l;return[G.mode,S.round]},[r,l]);
v=await ask(8,['lights','full']);ok('asks',v[0]==='risk',v);await p.evaluate(()=>{const G=__game,S=G.S;});await p.waitForTimeout(450);
ok('nothing before a pick',await p.$eval('[data-a=take]',e=>e.disabled));await p.screenshot({path:'danger-ask.png'});await p.tap('[data-c=none]');ok('can say no',/normal floor/.test(await p.textContent('[data-a=take]')));await p.tap('[data-a=take]');
v=await p.evaluate(()=>[__game.mode,__game.S.risk,__game.S.round,__game.S.phase]);ok('a normal floor',v[0]==='play'&&v[1]===''&&v[3]==='calm',v);
/* each danger, on every place it can be on */
for(const k of['lights','full','dogs','fast'])for(const r of[3,8,13,18,23]){if(k==='lights'&&(r===13||r===18))continue;
 v=await p.evaluate(([k,r])=>{const G=__game,o={};for(const risk of['',k]){G.play();const S=G.S;S.round=r-1;S.phase='exit';S.at='d1s';S.risk=risk;G.descend();const c={job:S.job&&S.job.k,boards:G.WINS.reduce((n,w)=>n+w.boards,0),power:S.power,rng:Math.round(G.rangeOf(G.GUNS.bolt))};S.p.maxHp=200;S.p.hp=100;S.points=0;S.armor=0;S.rolls=1;
   let hounds=0;const seen=new Set();for(let i=0;i<60*6;i++){G.step();S.p.hp=100;S.p.inv=1}c.total=S.total;c.speed=(()=>{let n=0;for(let i=0;i<400;i++)n+=G.mkZ().sp;return n/400})();c.r=S.round;if(risk)G.render();
   for(let i=0;i<60*400&&S.phase==='fight';i++){S.p.inv=1;S.p.hp=100;S.armor=0;for(const z of S.z)if(!z.dead&&!z.under){if(z.k==='hound'&&!seen.has(z)){seen.add(z);hounds++}G.killZ(z)}if(S.go){const d=G.DOORS['bcd'[S.zone]].t[1];S.p.x=d.cx;S.p.y=d.cy-72}S.points=0;G.step()}
   c.hounds=hounds;c.phase=S.phase;c.hp=S.p.hp;c.cash=S.points;c.armor=S.armor;c.rolls=S.rolls;c.extra=S.extra;c.lit=S.power;c.log=S.log.f[S.log.f.length-1][10];o[risk?'on':'off']=c}return o},[k,r]);
 const{on,off}=v,n=k+' floor '+r;ok(n+' ends',on.phase==='exit'&&on.r===r,v);ok(n+' no activity',!on.job,on);ok(n+' in the log',on.log.startsWith('!'+k),on.log);
 if(k==='lights')ok(n,!on.power&&on.lit&&on.rng<=96&&on.extra===1,on);if(k==='full')ok(n,on.total>=off.total*1.35||r===18,[on.total,off.total]),ok(n+' pays',on.cash>=50+15*r,on.cash);if(k==='dogs')ok(n,on.hounds>=3&&on.hp===140,on);if(k==='fast')ok(n,on.speed>off.speed*1.1&&on.armor===2&&on.rolls===3,on)}
/* saved and continued: the danger stays */
await p.evaluate(()=>{const G=__game;G.play();const S=G.S;S.round=7;S.phase='exit';S.risk='lights';G.descend()});await p.reload();await p.waitForTimeout(250);await p.tap('[data-a=resumerun]');v=await p.evaluate(()=>[__game.S.risk,__game.S.power,__game.S.job]);ok('a saved run keeps its danger',v[0]==='lights'&&!v[1]&&!v[2],v);
await p.waitForTimeout(4200);await p.screenshot({path:'danger-lights.png'});
/* it fits */
for(const[w,h]of[[320,568],[375,553],[667,331],[844,390]]){p=await open({width:w,height:h});await ask(8,['fast','lights']);await p.waitForTimeout(100);const o=await p.evaluate(()=>{const t=document.querySelector('#take .go').getBoundingClientRect(),l=[...document.querySelectorAll('#ov .card')].map(e=>e.getBoundingClientRect());return{low:l.some(r=>r.left<0||r.right>innerWidth),take:t.bottom<=innerHeight+1,over:Math.max(...l.map(r=>r.bottom))-t.top}});ok(`fits ${w}x${h}`,!o.low&&o.take&&o.over<8,o);await p.screenshot({path:`danger-${w}.png`})}
console.log(bad.length?'BAD '+bad.join('\n BAD '):'all ok','errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
