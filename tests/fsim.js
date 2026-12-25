// how hard each floor is: the same bot, kit and round on every floor. node fsim.js <file> <share> <of>
const {chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto('file://'+process.argv[2]);await p.waitForTimeout(300);await p.evaluate(BOT);
const r=await p.evaluate(([me,of])=>{const G=__game,o={};G.manual(true);const n=G.loadMap('d9')||G.MP.name==='Sunken ballroom'?10:5,ks=[];for(let i=0;i<n;i++)ks.push('d'+i);const t=performance.now();for(let k=0;performance.now()-t<46000;k++){const f=ks[(k*of+me)%n];for(const R of[7,13]){G.play();const S=G.S;S.round=R-1;S.at='d0';
 // drop straight onto the floor under test
 S.bag=[];G.descend();S.at=f;G.loadMap(f);S.rooms=G.MP.rooms.map(()=>true);S.open={};for(const w of G.WINS)w.boards=6;S.job=null;S.power=true;S.p.x=G.MP.rows.join('').indexOf('P')%G.MP.rows[0].length*24+12;S.p.y=G.MP.rows.findIndex(q=>q.includes('P'))*24+12;G.grid();G.flow(true);S.calm=0;
 S.guns=[{id:'ar',mag:30,up:R>10},{id:'pump',mag:6,up:false}];S.p.maxHp=S.p.hp=1e6;const S0=S;let i=0,still=0;for(;i<60*150&&S.phase!=='exit';i++){const[a,b]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=b;S.p.hurtT=0;G.step();if(i%200===0&&S.z.length>4)G.throwNade()}
 const q=o[f+' '+G.MP.name+' r'+R]=o[f+' '+G.MP.name+' r'+R]||[0,0,0,0];q[0]++;q[1]+=1e6-S.p.hp;q[2]+=i/60;if(S.phase!=='exit')q[3]++}}return o},[+process.argv[3],+process.argv[4]]);
console.log(JSON.stringify(r),er.length?er:'');await b.close()})()
