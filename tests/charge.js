// charges: the red strip ends where the boss stops, off it you are safe, on it you are hit. Pictures charge-*.png
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[],ok=(n,v,x='')=>{console.log(v?'ok ':'BAD',n,JSON.stringify(x));if(!v)bad.push(n)};
const c=await b.newContext({viewport:{width:1280,height:800}}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));await p.goto(GAME);await p.waitForTimeout(300);
const run=(round,N)=>p.evaluate(([round,N])=>{
 const G=__game,o={n:0,badEnd:0,bends:0,wrongHit:0,wrongMiss:0,hits:0,safe:0};G.manual(true);
 const hurt=()=>(G.S.log.hurt.charge||0)+(G.S.log.hurt.stag||0),runs=z=>z.mode==='charge'||z.mode==='rush';
 for(let k=0;k<N;k++){
  G.play();const S=G.S;S.round=round-1;G.descend();S.calm=0;S.guns=[{id:'pistol',mag:0,m:{}}];
  /* the boss alone, no shots, no fire */
  const calm=z=>{if(z)S.z=S.z.filter(q=>q===z);S.haz.length=S.pud.length=0;S.p.maxHp=S.p.hp=1e6;S.reload=9;S.moreT=S.spawnT=1e9};
  for(let i=0;i<1500&&!S.boss;i++){S.p.inv=9;S.p.hp=S.p.maxHp;S.reload=9;G.step()}
  const z=S.boss;if(!z)continue;S.left=0;let done=0;
  for(let i=0;i<4000&&done<4;i++){
   calm(z);S.p.inv=0;
   if(i%200===0)for(let t=0;t<300;t++){const n=Math.random()*G.WALK.length|0;if(!G.WALK[n]&&G.FLOW[n]>=0){const C=G.MP.rows[0].length;S.p.x=n%C*24+12;S.p.y=(n/C|0)*24+12;if(G.tile(S.p.x,S.p.y)===n)break}}
   const m=z.mode;G.step();if(m!=='tell'&&m!=='aim'||!runs(z))continue;
   const P=z.path,w=z.mode==='charge'?28:27;o.n++;done++;
   /* jump to a spot near the edge of the strip, inside or outside */
   /* always on the map: past its edge there is no floor, and nobody can get there */
   let x,y,tries=0;const far=()=>Math.min(...P.slice(1).map(q=>Math.hypot(q[0]-x,q[1]-y))),out=o.n%2>0;/* every other try stands outside, or luck could put nearly all of them inside */do{const e=P[Math.random()*P.length|0],a=Math.random()*6.283,r=w+(Math.random()<.5?-1:1)*(3+Math.random()*9);x=e[0]+Math.cos(a)*r;y=e[1]+Math.sin(a)*r}while(x<0||y<0||x>=G.MP.rows[0].length*24||y>=G.MP.rows.length*24||far()>w!==out&&tries++<400);
   const d=far(),h0=hurt();let last=[z.x,z.y];
   for(let j=0;j<200&&runs(z);j++){calm(z);S.p.x=x;S.p.y=y;S.p.inv=0;last=[z.x,z.y];G.step()}
   const hit=hurt()>h0,E=P[P.length-1];if(Math.abs(d-w)>.5){if(hit&&d>w)o.wrongHit++;if(!hit&&d<w)o.wrongMiss++}hit?o.hits++:o.safe++;
   if(Math.hypot(E[0]-last[0],E[1]-last[1])>8)o.badEnd++;
   let len=0;for(let j=1;j<P.length;j++)len+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);if(len>Math.hypot(E[0]-P[0][0],E[1]-P[0][1])+4)o.bends++}}
 return o},[round,N]);
for(const[r,n]of[[5,10],[15,10]]){const v=await run(r,n);ok(`floor ${r}: ends where drawn, hits only on the strip`,v.n>12&&v.hits>3&&v.safe>3&&!v.badEnd&&!v.wrongHit&&!v.wrongMiss,v)}
/* how it looks: aiming, just before it goes, and on the way */
for(const r of[5,15])for(const[name,go,tt]of[['aims',false,.5],['locked',false,.12],['runs',true,0]]){
 await p.evaluate(([r,go,tt])=>{const G=__game;G.play();const S=G.S;S.round=r-1;G.descend();S.calm=0;for(let i=0;i<1500&&!S.boss;i++){S.p.inv=9;G.step()}const z=S.boss;
  for(let i=0;i<3000;i++){S.p.inv=9;S.p.hp=S.p.maxHp;S.z=S.z.filter(q=>q===z);z.hp=z.max;S.reload=9;S.left=0;S.moreT=1e9;G.step();if(go?(z.mode==='charge'||z.mode==='rush')&&z.pi>12:(z.mode==='tell'||z.mode==='aim')&&z.tt<=tt)break}
  S.shake=0;S.roundN=S.warp=S.bossN=0;S.sayT=0;G.hud();G.render()},[r,go,tt]);await p.screenshot({path:`charge-${r}-${name}.png`})}
console.log('errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error('Error:',e);process.exit(1)});
