// Holdout on its five maps, and the hospital it started with: a bot that can't die buys, opens and throws at random while every step is checked. node classicsoak.js [seconds]
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],SEC=+process.argv[2]||45;
const o=await Promise.all(['hotel','water','woods','yard','tower','hospital'].map(async map=>{const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(m=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'classic',map:m,holiday:true})),map);const p=await c.newPage();p.on('pageerror',e=>er.push(map+' '+e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(300);
return p.evaluate(([map,SEC])=>{const G=__game;G.manual(true);G.loadMap(map);const bad={},seen={};let rounds=0,runs=0;const say=(k,d)=>{const q=bad[k]||(bad[k]={n:0,ex:[]});q.n++;if(q.ex.length<3)q.ex.push(d)},t0=performance.now();
 while(performance.now()-t0<SEC*1000){runs++;G.play();const S=G.S,W=G.MP.rows[0].length;let r=0,fr=0,dir=[1,0],F=null;
  for(let i=0;performance.now()-t0<SEC*1000&&S.round<30;i++){const p=S.p;if(G.mode==='shop'){const k=['ext','grip','sight','crit'][Math.random()*4|0];if(S.points>=G.modCost(k))G.buyMod(k);G.closeShop();continue}if(G.mode!=='play'){say('mode '+G.mode,S.round);break}
   if(S.round!==r){r=S.round;rounds++;fr=0}fr++;if(i%400===0)S.points+=3000;
   if(i%240===0){const c=[];for(let k=0;k<G.FLOW.length;k++)if(G.FLOW[k]>=0)c.push(k);const t=c[Math.random()*c.length|0];F=new Int16Array(G.WALK.length).fill(-1);const q=[t];F[t]=0;const L={};for(const l of G.LINKS)0;while(q.length){const c=q.shift();for(const d of[1,-1,W,-W])if(F[c+d]<0&&!G.WALK[c+d]){F[c+d]=F[c]+1;q.push(c+d)}}}
   const at=(p.y/24|0)*W+(p.x/24|0);let n=at,v=F[at]<0?999:F[at];for(const d of[1,-1,W,-W])if(F[at+d]>=0&&F[at+d]<v){v=F[at+d];n=at+d}
   if(v===999){if(i%60===0){const a=Math.random()*6.28;dir=[Math.cos(a),Math.sin(a)]}}else{const x=n%W*24+12-p.x,y=(n/W|0)*24+12-p.y,m=Math.hypot(x,y)||1;dir=[x/m,y/m]}
   G.joy.on=true;G.joy.dx=dir[0];G.joy.dy=dir[1];if(p.hp<60)p.hp=p.maxHp;p.inv=p.hp<100?.1:0;
   if(i%23===0){const u=G.useInfo();if(u&&u.ok&&Math.random()<.5){seen[u.t]=1;const b0=S.points;G.use();if(S.points<0)say('neg',u.t)}}if(i%200===0&&S.z.length>3)G.throwNade();if(i%500===0)G.swap();if(i%90===0){G.render();G.hud()}
   if(i%3000===0)G.takePU(['atom','insta','dbl','carp','med','gren'][i/3000%6]);
   G.step();const ti=(p.y/24|0)*W+(p.x/24|0);
   if(G.WALK[ti])say('player in wall',S.round);if(p.hp>p.maxHp+.01)say('hp>max',p.hp+'/'+p.maxHp);if(!isFinite(p.x+p.y+p.hp+S.points))say('nan',S.round);if(S.guns.length>1&&S.guns[0].id===S.guns[1].id)say('dupgun',S.guns[0].id);if(S.guns.some(w=>w.mag<0))say('mag',S.round);if(S.gren>4||S.gren<0)say('gren',S.gren);
   if(i%10===0)for(const z of S.z){if(!isFinite(z.x+z.y+z.hp))say('nan z',S.round);if(z.st==='hunt'&&G.WALK[(z.y/24|0)*W+(z.x/24|0)])say('zombie in wall',S.round);if(z.stuck>10)say('stuck z',S.round+z.k+(z.x/24|0)+','+(z.y/24|0))}for(const q of S.pu)if(q.t>19.9&&G.FLOW[(q.y/24|0)*W+(q.x/24|0)]<0)say('prize out of reach',q.k);
   if(fr===60*400)say('round over 400s','round '+S.round+' left '+S.left+' '+JSON.stringify(S.z.slice(0,3).map(z=>[z.k,z.st,z.x/24|0,z.y/24|0,z.stuck|0,z.unseen|0])))}}
 return{map,runs,rounds,bought:Object.keys(seen).length,bad}},[map,SEC])}));
for(const q of o)console.log(JSON.stringify(q));console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
