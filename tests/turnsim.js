// what the turning speed of auto aim costs: kills by a bot in Holdout's hotel from round 4, the share of time the gun is loaded and still turning (quiet),
// how often it changes zombie, how many of those are outside the beam (big), dropped before it got there (abort), and the seconds until it is on them.
// node turnsim.js 30 pistol,ar '{"before":{"turn":1e9},"now":{},"fast":{"turn":9.42}}' ['{"sight":1,"grip":1}']
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
const N=+process.argv[2],GUNS=process.argv[3].split(','),SETS=JSON.parse(process.argv[4]),M=process.argv[5]?JSON.parse(process.argv[5]):null;
(async()=>{const b=await chromium.launch(),jobs=[],T={};for(const s in SETS)for(const g of GUNS)jobs.push([s,g]);
const work=async()=>{while(jobs.length){const[s,g]=jobs.shift(),c=await b.newContext({viewport:{width:393,height:739}}),p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"classic"}'));await p.goto(GAME);await p.waitForTimeout(200);await p.evaluate(BOT);
T[s+g]=await p.evaluate(([g,N,X,M])=>{const G=__game;G.manual(true);Object.assign(G.LOCK,X);G.loadMap('hotel');const R=[];let time=0,quiet=0,want=0,chg=0,abort=0,big=0,tt=[],bigt=[],ds=[];
for(let n=0;n<N;n++){G.play();const S=G.S;S.power=true;for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>true);G.grid();G.flow(true);S.round=4;S.guns=[{id:g,mag:G.GUNS[g].mag,up:false,m:M?{...M}:undefined}];S.gren=0;let old=null,t0=0,locked=true,off=0;
for(let i=0;i<60*600&&G.mode==='play';i++){const[a,c]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=c;const pa=S.p.ang;G.step();S.gren=0;time++;const z=S.target;
if(z){want++;if(!S.lock.on&&S.reload<=0&&S.cd<=0)quiet++;if(z!==old){chg++;if(!locked)abort++;old=z;t0=i;locked=false;const q=Math.atan2(z.y-S.p.y,z.x-S.p.x)-pa;off=Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));if(off>.61)big++;ds.push(off)}if(S.lock.on&&!locked){locked=true;tt.push(i-t0);if(off>.61)bigt.push(i-t0)}}}
R.push(S.kills)}const mean=a=>a.reduce((x,y)=>x+y,0)/(a.length||1),k=mean(R);bigt.sort((a,b)=>a-b);
return{k,se:Math.sqrt(R.reduce((a,x)=>a+(x-k)**2,0))/N,quiet:quiet/want,chg:chg/time*3600,big:big/chg,abort:abort/chg,tt:mean(tt)/60,bt:mean(bigt)/60,p95:(bigt[bigt.length*.95|0]||0)/60,off:mean(ds)*57.3}},[g,N,SETS[s],M]);await c.close()}};
await Promise.all([1,2,3,4].map(work));console.log('set'.padEnd(12),GUNS.map(g=>g.padStart(8)).join(''),' avg±   quiet  chg/min  big%  abort% avgAim bigAim p95');
for(const s in SETS){const r=GUNS.map(g=>T[s+g]),m=k=>r.reduce((a,q)=>a+q[k],0)/r.length;console.log(s.padEnd(12),r.map(q=>q.k.toFixed(0).padStart(8)).join(''),m('k').toFixed(1)+'±'+(Math.sqrt(r.reduce((a,q)=>a+q.se**2,0))/r.length).toFixed(1),(m('quiet')*100).toFixed(1)+'%',m('chg').toFixed(0),(m('big')*100).toFixed(0),(m('abort')*100).toFixed(1),m('tt').toFixed(2),m('bt').toFixed(2),m('p95').toFixed(2))}
await b.close()})()
