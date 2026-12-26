// A bot that can't die walks many floors with random cards while every step is checked. Prints anything that can't be right.
// node bugsoak.js [first place 0-4] [seconds]
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch(),er=[],SEC=+process.argv[2]||50;
const one=async(at,tw)=>{const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(t=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'night',map:'hotel',twin:false})),tw);const p=await c.newPage();p.on('pageerror',e=>er.push(at+' '+e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(300);await p.evaluate(BOT);
return p.evaluate(([at,SEC])=>{const G=__game;G.manual(true);const bad={},info=[];const t0=performance.now();let runs=0,floors=0;const times={};
 const say=(k,d)=>{const q=bad[k]||(bad[k]={n:0,ex:[]});q.n++;if(q.ex.length<3)q.ex.push(d)};
 while(performance.now()-t0<SEC*1000){runs++;G.play();BOT.far(at);const S=G.S;let fr=0,cur='',slow=0;for(let i=0;performance.now()-t0<SEC*1000&&S.round<70;i++){
  if(G.mode==='dead'){say('died',S.at+' '+S.why);break}
  if(G.mode==='end'){G.record(i%4);continue}
  if(G.mode==='cards'){const h=S.hand;if(new Set(h).size!==h.length)say('dupcard',h.join());if(h.some(x=>!G.CARDS[x]))say('nocard',h.join());if(S.rolls>0&&Math.random()<.2){G.reroll();continue}const k=Math.random()<.1?undefined:h[Math.random()*h.length|0];let g;if(k&&S.guns.length>1){const o=[0,1].filter(j=>k==='gun'||G.takes(S.guns[j],k));g=o[Math.random()*o.length|0]}G.pickCard(k,g);continue}
  const key=S.round+S.at;if(key!==cur){if(cur){floors++;const a=cur.replace(/^\d+(?=[dwbx])/,'');times[a]=Math.max(times[a]||0,fr/60|0)}cur=key;fr=0;slow=0}fr++;
  const[a,q]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=q;S.perks.R=false;delete S.perks.R;if(S.p.hp<S.p.maxHp*.6)S.p.hp=S.p.maxHp;S.p.inv=Math.max(S.p.inv,S.p.hp<60?.1:0);const r0=S.reload,g0=S.guns[S.cur];G.step();
  if(i%200===0&&S.z.length>4)G.throwNade();if(i%700===0)G.swap();if(i%90===0){G.render();G.hud()}
  const W=G.MP.rows[0].length,p=S.p,ti=(p.y/24|0)*W+(p.x/24|0);
  if(!isFinite(p.x+p.y+p.hp+S.points))say('nan player',key);if(G.WALK[ti])say('player in wall',key+' '+(p.x/24).toFixed(1)+','+(p.y/24).toFixed(1));if(p.hp>p.maxHp+.01)say('hp>max',key+' '+p.hp+'/'+p.maxHp);if(S.points<0)say('neg cash',key);
  if(S.guns.length===2&&S.guns[0].id===S.guns[1].id)say('dupgun',key);if(S.cur>=S.guns.length)say('cur',key);if(S.guns.some(w=>w.mag<0||!isFinite(w.mag)))say('mag',key);
  if(i%10===0)for(const z of S.z){if(!isFinite(z.x+z.y+z.hp))say('nan z',key);if(z.st==='hunt'&&!z.under&&z.k!=='boss'&&G.WALK[(z.y/24|0)*W+(z.x/24|0)])say('zombie in wall',key+' '+z.k+' '+(z.x/24).toFixed(1)+','+(z.y/24).toFixed(1));if(z.stuck>10)say('stuck z',key+' '+z.k+' '+z.st+' '+(z.x/24|0)+','+(z.y/24|0)+' flow '+G.FLOW[(z.y/24|0)*W+(z.x/24|0)])}
  if(S.phase==='calm'&&S.job)for(const s of S.job.spots)if(G.FLOW[(s.y/24|0)*W+(s.x/24|0)]<0)say('job unreachable',key+S.job.k);
  if(S.phase==='calm'&&S.mach&&G.FLOW[(S.mach.y/24|0)*W+(S.mach.x/24|0)]<0)say('machine unreachable',key);
  if(fr===60*240){say('floor over 240s',key+' '+S.phase+' left '+S.left+' z '+S.z.length+' warn '+S.warn.length+' flood '+(S.flood?S.flood.n:'-')+' job '+(S.job?S.job.k+S.job.done+S.job.wait:'')+' open '+!!S.open.a+' boss '+(S.boss?S.boss.b+S.boss.mode+(S.boss.hp/S.boss.max).toFixed(2):'')+' at '+(p.x/24|0)+','+(p.y/24|0)+' gun '+S.guns.map(w=>w.id).join()+' z0 '+JSON.stringify(S.z.slice(0,3).map(z=>[z.k,z.st,z.x|0,z.y|0,z.stuck|0,z.unseen|0])))}
  if(fr>60*300){S.left=0;S.warn.length=0;for(const z of[...S.z]){z.under=false;G.killZ(z)}if(S.phase!=='fight'||fr>60*400){say('gave up',key+S.phase);break}}
 }}
 return{at,runs,floors,bad,times}},[at,SEC])};
const o=await Promise.all([0,1,3,4].map(a=>one(a)));for(const q of o){console.log('from',q.at,'runs',q.runs,'floors',q.floors,JSON.stringify(q.times));for(const k in q.bad)console.log('  ',k,q.bad[k].n,q.bad[k].ex)}
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
