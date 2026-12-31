// the same player and the same random numbers must give the same run, however long the page took to open
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch();const run=async wait=>{const p=await b.newPage({viewport:{width:393,height:739}});await p.addInitScript(()=>{let q=0;Math.random=()=>.5;});await p.goto(GAME);await p.waitForTimeout(wait);
const r=await p.evaluate(()=>{const G=__game;G.manual(true);G.CFG.mode='classic';G.loadMap('hospital');G.play();const path=[[5,14],[10,14],[10,19.5],[4,19.5]];let w=0,h=0,o=[];for(let i=0;i<120*60&&G.mode==='play';i++){const S=G.S,q=path[w],dx=q[0]*24-S.p.x,dy=q[1]*24-S.p.y,d=Math.hypot(dx,dy);if(d<8)w=(w+1)%4;G.joy.on=true;G.joy.dx=dx/(d||1);G.joy.dy=dy/(d||1);G.step();if(i%1200==0)o.push(S.points+'/'+S.kills+'/'+S.p.hp.toFixed(1))}return o.join(' ')});console.log(wait,r);return r};
const r=await Promise.all([run(300),run(900)]);if(r[0]!==r[1])console.log('BAD the same run came out two ways');await b.close()})()
