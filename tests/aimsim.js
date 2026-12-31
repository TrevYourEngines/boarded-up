// auto aim against twin sticks: kills by a bot with one gun in Holdout's hotel from round 5. GAME=old.html compares builds.
// The twin sticks player is a guess at a person: a quarter second to pick a new zombie, and a thumb that is off by SLIP degrees or so.
// node aimsim.js [runs] [gun,gun] [setup,setup]   setups: auto auto+sight auto+acog auto+grip auto+both auto+crit auto+all twin twin+grip twin+both. LOCKSET='{"t":0.5}' tries other numbers, W=1920 H=950 a computer's window
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
const N=+process.argv[2]||24,GUNS=(process.argv[3]||'pistol,magnum,semi,bolt,pump,smg,ar,lmg').split(','),HOW=(process.argv[4]||'auto,auto+both,twin').split(','),SLIP=+process.env.SLIP||8,TRY=JSON.parse(process.env.LOCKSET||'{}');
(async()=>{const b=await chromium.launch(),jobs=[],T={};for(const g of GUNS)for(const h of HOW)jobs.push([g,h]);
const work=async()=>{while(jobs.length){const[g,how]=jobs.shift(),c=await b.newContext({viewport:{width:+process.env.W||393,height:+process.env.H||739}}),p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"classic"}'));await p.goto(GAME);await p.waitForTimeout(200);await p.evaluate(BOT);
const r=await p.evaluate(([g,how,N,SLIP,TRY])=>{const G=__game,o=[],twin=how.startsWith('twin'),gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());G.manual(true);if(G.LOCK)Object.assign(G.LOCK,TRY);G.CFG.twin=twin;G.loadMap('hotel');
const m={'+sight':{sight:1},'+acog':{sight:2},'+grip':{grip:1},'+both':{sight:1,grip:1},'+crit':{crit:1},'+all':{sight:2,grip:1}}[how.replace(/^\w+/,'')];
for(let n=0;n<N;n++){G.play();const S=G.S;S.power=true;for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>true);G.grid();G.flow(true);const r0=S.round=4;S.guns=[{id:g,mag:G.GUNS[g].mag,up:false,m:m&&{...m}}];S.gren=0;let i=0,z=null,wait=0,slip=0,shots=0,last=0;
for(;i<60*900&&G.mode==='play';i++){const[a,c]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=c;
if(twin&&i%3===0){let b=null,bd=1e9;for(const q of S.z){if(q.dead||q.under||!['hunt','climb','tear'].includes(q.st))continue;const d=Math.hypot(q.x-S.p.x,q.y-S.p.y);if(d<bd&&d<G.rangeOf(G.GUNS[g])+12&&G.sees(S.p.x,S.p.y,q.x,q.y)){bd=d;b=q}}
 if(b!==z&&!(z&&!z.dead&&b&&bd>.7*Math.hypot(z.x-S.p.x,z.y-S.p.y))){if(b&&!wait)wait=5;if(!b||--wait<=0){z=b;wait=0}}if(i%15===0)slip=gauss()*SLIP*Math.PI/180;
 G.aim.on=!!z;if(z){const q=Math.atan2(z.y-S.p.y,z.x-S.p.x)+slip;G.aim.dx=Math.cos(q);G.aim.dy=Math.sin(q)}}
G.step();S.gren=0}o.push(S.kills)}
const mk=o.reduce((a,q)=>a+q,0)/N;return[mk,Math.sqrt(o.reduce((a,k)=>a+(k-mk)**2,0))/N]},[g,how,N,SLIP,TRY]);T[g+how]=r;await c.close()}};
await Promise.all([1,2,3,4].map(work));console.log(''.padEnd(8)+HOW.map(h=>h.padStart(12)).join(''));for(const g of GUNS)console.log(g.padEnd(8)+HOW.map(h=>(T[g+h][0].toFixed(0)+' ±'+T[g+h][1].toFixed(0)).padStart(12)).join(''));await b.close()})().catch(e=>{console.error(e);process.exit(1)})
