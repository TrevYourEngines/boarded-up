// how healing plays out: node healsim.js <dmg|rand> <hits> <aid base> <aid per floor>
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(300);await p.evaluate(BOT);
console.log(process.argv.slice(2).join(' '),await p.evaluate(([how,h,a,k])=>{const G=__game;G.manual(true);G.MODES.night.hits=+h;G.MODES.night.aid=r=>+a+k*r;
 const D=['glass','dice','up','crit','sharp','ext','sight','grip','mark','point','arc','last','slip','free','nail','bang','mag'],pick=how==='rand'?q=>q[Math.random()*q.length|0]:(q,S)=>{if(q.includes('gun')&&S.guns.every(g=>g.id==='pistol'))return'gun';for(const c of D)if(q.includes(c))return c;return q[0]};
 const R=[],buys=[],left=[],spent=[];let broke=0,wanted=0;const t=performance.now();
 while(performance.now()-t<40000){const desc=G.placeMachine;BOT.run(45,pick,60*1500);if(G.mode!=='dead')continue;const S=G.S,l=G.RUNS[G.RUNS.length-1];R.push(l.r);buys.push(l.buy[0]/l.r);left.push(S.points);spent.push(l.buy[1]/Math.max(1,l.buy[1]+S.points))}
 const med=q=>q.sort((x,y)=>x-y)[q.length>>1],avg=q=>q.reduce((x,y)=>x+y,0)/q.length,n=R.length;const early=R.filter(r=>r<=5).length/n;
 return`n${n} median ${med(R)}, best tenth ${R[n*.9|0]}, died by floor 5 ${(early*100).toFixed(0)}%, heals a floor ${avg(buys).toFixed(2)}, share of cash spent ${(avg(spent)*100).toFixed(0)}%, cash left ${med(left)}`},process.argv.slice(2)),er.length?er:'');await b.close()})()
