// windows: every one can be boarded up from beside it, not from afar, and a zombie claws through a gap. Then the top row in the iPhone Home Screen app
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];let bad=0;const ok=(k,v,x='')=>{if(!v)bad++;console.log(v?'ok ':'BAD',k,x)};
const open=async(cfg,vp={width:393,height:793},ios=false)=>{const c=await b.newContext({viewport:vp,hasTouch:true,deviceScaleFactor:2});await c.addInitScript(([x,i])=>{localStorage.setItem('bu_cfg',x);if(i)Object.defineProperty(Navigator.prototype,'standalone',{get:()=>true})},[JSON.stringify(cfg),ios]);const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForFunction(()=>window.__game);return p};
const p=await open({mode:'classic'});
const r=await p.evaluate(()=>{const G=__game,o={far:[],n:0};G.manual(true);
 /* a map with one zombie at one window, and you at a distance from it */
 const scene=(m,i,dist,boards,...cards)=>{G.CFG.mode=m[0]==='d'?'night':'classic';if(m[0]!=='d')G.CFG.map=m;G.play();G.loadMap(m);const S=G.S;S.rooms=G.MP.rooms.map(()=>true);S.job=null;S.power=true;S.haz=[];S.phase='fight';S.round=1;S.left=0;S.spawnT=1e9;for(const q of G.WINS){q.boards=6;q.fix=0}G.grid();const w=G.WINS[i];w.boards=boards;S.p.x=w.cx+w.nx*dist;S.p.y=w.cy+w.ny*dist;S.p.r=8;G.flow(true);for(const c of cards)G.takeCard(c);S.p.inv=0;return[S,w]};
 const visit=(S,w,slot=0)=>{G.spawnZ();const z=S.z[S.z.length-1];Object.assign(z,{st:'tear',w,slot,t:1,spit:false,hp:1e9,max:1e9,x:w.cx-w.nx*13,y:w.cy-w.ny*6,atk:0,cd:0});S.guns=[{id:'pistol',mag:0,up:false}];S.reload=1e9;return z};
 const run=n=>{for(let i=0;i<n&&G.mode==='play';i++){G.S.left=1;G.S.spawnT=1e9;G.step()}};
 for(const m of['hospital','hotel','water','woods','yard','tower','d0','d1','d2','d3','d4','d5','d6','d7','d8','d9','d9s']){G.loadMap(m);const n=G.WINS.length;for(let i=0;i<n;i++){const[S,w]=scene(m,i,24,2);o.n++;const x=S.p.x,y=S.p.y;run(60);if(w.boards<3||Math.hypot(S.p.x-x,S.p.y-y)>7)o.far.push([m,i,w.boards])}}
 const hot=(dist,boards,cards=[],n=150)=>{const[S,w]=scene('hotel',0,dist,boards,...cards),z=visit(S,w);let low=S.p.hp,first=0;const h=S.p.hp;for(let i=0;i<n;i++){w.boards=Math.min(w.boards,boards);if(boards===6)z.t=1;run(1);if(S.p.hp<low){low=S.p.hp;first=first||i}}return{lost:h-low,first,why:S.why,tear:w.boards,stun:z.stun>0}};
 o.gap=hot(24,3);o.whole=hot(24,6);o.away=hot(48,3);
 {const[S,w]=scene('hotel',0,46,2);run(90);o.old=w.boards}
 {const[S,w]=scene('hotel',0,60,2,'reach');run(90);o.reach=w.boards}
 {const f=(...c)=>{const[S,w]=scene('hotel',0,24,3,...c),z=visit(S,w),h=S.p.hp;run(10);const swing=z.atk>0;S.p.x+=w.nx*40;S.p.y+=w.ny*40;run(30);return[swing,h-S.p.hp,z.stun>0]};o.dodge=f();o.miss=f('miss')}
 {const[S,w]=scene('hotel',0,24,1),z=visit(S,w);z.t=.01;z.cd=1;run(2);const st=z.st,a=z.atk;run(70);o.climb=[w.boards,st,z.st,a]}
 {const[S,w]=scene('hotel',0,24,3);S.p.hp=10;S.p.hurtT=0;visit(S,w);run(60);o.dead=[G.mode,S.why]}
 return o});
ok('every window can be boarded up from the tile beside it',!r.far.length&&r.n>60,r.n+' '+JSON.stringify(r.far));
ok('a gap lets a claw through, after a windup',r.gap.lost>0&&r.gap.first>20&&r.gap.why==='window',JSON.stringify(r.gap));
ok('whole boards keep you safe',!r.whole.lost,JSON.stringify(r.whole));ok('so does a step back, and it tears instead',!r.away.lost&&r.away.tear<3,JSON.stringify(r.away));
ok('the old distance is too far now',r.old===2);ok('Long reach works from farther',r.reach>2);
ok('you can dodge it',r.dodge[0]&&!r.dodge[1]&&!r.dodge[2],JSON.stringify(r.dodge));ok('Near miss stuns it',r.miss[2]&&!r.miss[1],JSON.stringify(r.miss));
ok('no boards left: it climbs in',r.climb[1]!=='tear'||r.climb[2]!=='tear',JSON.stringify(r.climb));ok('it can kill you',r.dead[0]==='dead'&&r.dead[1]==='window',r.dead);
// the arms: they rear back, strike, and draw back after the blow, at a window on each side. Then the zombie has its own arms again
{const n=await p.evaluate(()=>{const G=__game,o=[];for(const l of[[0,1],[0,-1],[1,0],[-1,0]]){G.CFG.mode='classic';G.CFG.map='hotel';G.play();const S=G.S,w=G.WINS.find(q=>q.nx===l[0]&&q.ny===l[1]);S.rooms=S.rooms.map(()=>true);S.p.x=w.cx+w.nx*26;S.p.y=w.cy+w.ny*26;S.phase='fight';S.left=1;S.spawnT=1e9;G.flow(true);w.boards=3;G.spawnZ();const z=S.z[0];Object.assign(z,{st:'tear',w,slot:0,t:1,spit:false,x:w.cx-w.nx*13,y:w.ny<0?w.cy+22:w.cy+4});S.roundN=0;
 const pic=(atk,cd,side)=>{Object.assign(z,{atk,cd,side});G.render();return G.wc.toDataURL()},u=[pic(.3,0,1),pic(.3,0,-1),pic(.02,0,1),pic(0,.95,1),pic(0,.5,1)];o.push(new Set(u).size,pic(0,.5,-1)===u[4])}return o}).catch(x=>[x.message]);ok('the arms swing and draw back on every side',n.length===8&&n.every(v=>v===5||v===true),JSON.stringify(n))}
// a picture of the arms
for(const[i,n]of[[0,'win-a'],[1,'win-b'],[2,'win-c'],[3,'win-d']]){await p.evaluate(i=>{const G=__game;G.CFG.mode='classic';G.CFG.map='hotel';G.play();const S=G.S,l=[[0,1],[0,-1],[1,0],[-1,0]][i],w=G.WINS.find(q=>q.nx===l[0]&&q.ny===l[1]);if(!w)return;S.rooms=S.rooms.map(()=>true);S.power=true;S.p.x=w.cx+w.nx*26;S.p.y=w.cy+w.ny*26;S.phase='fight';S.left=1;S.spawnT=1e9;G.flow(true);w.boards=3;G.spawnZ();Object.assign(S.z[0],{st:'tear',w,slot:0,hp:1e9,max:1e9,x:w.cx-w.nx*13,y:w.cy-w.ny*6+(w.ny<0?28:0),atk:0,cd:0,t:1});S.guns[0].mag=0;S.reload=9;S.relMax=9;for(let k=0;k<14;k++)G.step();S.roundN=0;G.hud();G.render()},i);await p.screenshot({path:n+'.png'})}
// the Home Screen app on an iPhone: nothing to read in the blurred strip, and nothing changes anywhere else
const top=async(vp,ios,cfg={mode:'night'})=>{const q=await open(cfg,vp,ios);await q.tap('[data-a=night]');await q.tap('#ov [data-a=start]');await q.waitForTimeout(500);const y=await q.evaluate(()=>Math.min(...[...document.querySelectorAll('#top *')].filter(e=>e.offsetHeight).map(e=>e.getBoundingClientRect().top)));const s=await q.evaluate(()=>{const c=document.getElementById('cv').getBoundingClientRect();return[c.top,innerHeight-c.bottom]});return[y,q,s]};
const U={width:393,height:793},L={width:793,height:393};
for(const[k,vp,ios,lo,hi]of[['upright, Home Screen',U,true,33,40],['upright, browser',U,false,0,12],['sideways, Home Screen',L,true,0,12]]){const[y,q,s]=await top(vp,ios);ok(k,y>=lo&&y<=hi&&Math.abs(s[1])<1,'top row at '+y);if(ios&&vp===U){await q.waitForTimeout(2600);await q.screenshot({path:'ios-top.png'});await q.evaluate(()=>__game.screen('pause'));await q.screenshot({path:'ios-pause.png'})}}
{const q=await open({mode:'night'},U,true);await q.screenshot({path:'ios-title.png'});await q.tap('#ov [data-a=settings]');await q.waitForTimeout(200);const y=await q.evaluate(()=>document.querySelector('#ov h1').getBoundingClientRect().top);ok('menu headings clear it too',y>=33,y);await q.screenshot({path:'ios-set.png'})}
console.log('errors',er);await b.close();process.exit(bad||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
