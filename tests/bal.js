// how long a simple bot lasts from round 8 with given cards. argv: part, parts
const {GAME,chromium}=require('./lib');const [,,P,Q]=process.argv.map(Number);
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night","map":"hospital"}'));const p=await c.newPage();await p.goto(GAME);await p.waitForTimeout(300);
const all=await p.evaluate(()=>[[],[],...Object.keys(__game.CARDS).filter(k=>!['gun','cash','patch','swap'].includes(k)).map(k=>[k]),...__game.PAIRS.map(q=>[q[0],q[1]]),['glass','last','mark','point','slip'],['glass','slip','mark'],['arc','oil','bang','pins']]);
for(let i=P;i<all.length;i+=Q){const r=await p.evaluate(cs=>{const G=__game;G.manual(true);const out=[];
 const loop=[[8,14],[8,10.5],[11,10.5],[11.5,8.5],[15,8.5],[15.5,10.5],[20,10.5],[20,14],[15,14],[15,18.8],[11,18.8],[11,14]];
 for(let g=0;g<5;g++){G.play();const S=G.S;S.points=0;S.power=true;S.open={a:1,b:1,c:1,d:1};S.rooms=S.rooms.map(()=>true);G.grid();S.p.x=192;S.p.y=336;G.flow(true);S.guns=[{id:'smg',mag:32,up:true},{id:'pump',mag:9,up:true}];S.round=7;S.roll={gun:'ar',perk:'H'};for(const k of cs)G.takeCard(k);let w=0,i=0,D=1,turnT=0;S.round=5;
  for(;i<60*200&&(G.mode==='play'||G.mode==='cards');i++){if(G.mode==='cards'){G.pickCard('cash')}const q=loop[w],dx=q[0]*24-S.p.x,dy=q[1]*24-S.p.y,d=Math.hypot(dx,dy);if(d<9)w=(w+D+loop.length)%loop.length;turnT--;if(turnT<0)for(const z of S.z){if(z.st!=='hunt'||z.stun>0)continue;const X=z.x-S.p.x,Y=z.y-S.p.y,m=Math.hypot(X,Y);if(m<85&&(X*dx+Y*dy)/(m*(d||1))>.75){D=-D;w=(w+D+loop.length)%loop.length;turnT=50;break}}G.joy.on=true;G.joy.dx=dx/(d||1);G.joy.dy=dy/(d||1);G.step();if(i%240===0)G.throwNade();if(i%300===0)G.swap()}
  out.push([S.kills,S.round,i/60|0])}
 const m=j=>out.reduce((a,o)=>a+o[j],0)/out.length;return[m(0),m(1),m(2)].map(v=>v.toFixed(0))},all[i]);console.log(`${all[i].join('+')||'none'}: kills ${r[0]} round ${r[1]} secs ${r[2]}`)}
await b.close()})().catch(e=>{console.error(e);process.exit(1)})
