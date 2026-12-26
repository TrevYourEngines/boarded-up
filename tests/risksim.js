// how much harder each danger is: bots clear the same floor with and without it. Prints share cleared, seconds and health lost
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch(),er=[];const jobs=[['',0],['lights',0],['full',0],['dogs',0],['fast',0]],T=+process.argv[2]||45000;
const out=await Promise.all([0,1,2].map(async w=>{const p=await b.newPage({viewport:{width:393,height:739}});p.on('pageerror',e=>er.push(e.message));await p.goto(GAME);await p.waitForTimeout(300);await p.evaluate(BOT);
return p.evaluate(([T,w])=>{const G=__game;G.manual(true);const R={},K=['','lights','full','dogs','fast'],pick=h=>{for(const k of['gun','up','sharp','glass','ext','crit','mark','arc','hearty','pad'])if(h.includes(k))return k;return h[0]},t0=performance.now();
for(let n=w;performance.now()-t0<T;n++){let k=K[n%5],r=[4,9,14,24][(n/5|0)%4];if(k==='lights'&&r===14)continue;G.play();const S=G.S;for(let i=1;i<r;i++){S.round=i;S.hand=null;const h=(()=>{const m=G.dealCards();return m})();G.takeCard(pick(h))}
S.round=r-1;S.phase='exit';S.points=0;S.p.hp=S.p.maxHp;S.risk=k;G.descend();if(!k&&n%2)S.job=null,S.power=true,k='plain, no job';const hp=S.p.hp;let i=0,lost=0,last=hp;for(;i<60*240&&G.mode==='play'&&!(S.phase==='exit');i++){const[a,c]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=c;G.step();if(S.p.hp<last)lost+=last-S.p.hp;last=S.p.hp;if(i%200===0&&S.z.length>4)G.throwNade();if(i%60===0&&S.guns[1]&&S.guns[S.cur].id==='pistol')G.swap()}
const e=R[r+' '+(k||'plain')]=R[r+' '+(k||'plain')]||[0,0,0,0];e[0]++;e[1]+=S.phase==='exit'?1:0;e[2]+=i/60;e[3]+=lost}return R},[T,w])}));
const R={};for(const o of out)for(const k in o){const e=R[k]=R[k]||[0,0,0,0];o[k].forEach((v,i)=>e[i]+=v)}
for(const k of Object.keys(R).sort((a,b)=>parseInt(a)-parseInt(b)||(a>b?1:-1))){const e=R[k];console.log(k.padEnd(18),'n',String(e[0]).padStart(3),' cleared',String(Math.round(100*e[1]/e[0])).padStart(3)+'%',' secs',Math.round(e[2]/e[0]),' health lost',Math.round(e[3]/e[0]))}
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
