const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(400);
console.log(await p.evaluate(()=>{const G=__game,o={};G.manual(true);G.play();let S=G.S;S.round=1;S.phase='fight';S.left=1;S.spawnT=1e9;
 // a started top-up reload finishes even with a target in view; an empty gun still reloads
 S.guns[0].mag=6;for(let i=0;i<45;i++)G.step();const a=S.reload>0;const z=G.mkZ();Object.assign(z,{st:'hunt',x:S.p.x+70,y:S.p.y,kx:0,ky:0,stuck:0,unseen:0,hp:1e6,max:1e6,sp:0});S.z.push(z);G.step();G.step();const mid=S.reload>0;let q=0;while(S.reload>0&&q++<200)G.step();o.topUp=[a,mid,S.guns[0].mag];S.guns[0].mag=0;S.reload=0;G.step();const r0=S.reload;G.step();o.empty=[r0>0,S.reload>0];
 // gun offers over ten floors
 let n=0,gap=0,worst=0;const R=400;for(let t=0;t<R;t++){G.play();S=G.S;gap=0;for(let r=1;r<=10;r++){S.round=r;const h=G.dealCards();if(h.includes('gun')){n++;gap=0}else worst=Math.max(worst,++gap);const k=h[Math.random()*h.length|0];S.roll&&G.takeCard(k==='dice'?'gun':k)}}o.guns=[(n/R).toFixed(1)+' of 10 hands','longest gap '+worst];
 // which gun goes
 G.play();S=G.S;S.guns=[{id:'pistol',mag:1},{id:'semi',mag:1}];S.cur=1;S.roll={gun:'ar'};G.takeCard('gun');o.swap=S.guns.map(q=>q.id).join();
 // reinforcements stop with the boss
 G.play();S=G.S;S.round=9;G.descend();S.round=10;S.phase='fight';S.left=0;G.enterBoss();S.guns[0].mag=0;S.boss.hp=S.boss.max=1e9;let mx=0;for(let i=0;i<1200;i++){S.p.inv=9;S.reload=9;G.step();mx=Math.max(mx,S.z.length)}G.killZ(S.boss);G.step();const L=S.z.length;for(let i=0;i<300;i++){S.p.inv=9;S.reload=9;G.step()}o.more=[mx,L,S.z.length];return JSON.stringify(o)}));
// board pictures: Night shift, side windows, partly broken, and Classic
await p.evaluate(()=>{const G=__game;G.play();const S=G.S;S.round=2;S.phase='fight';S.left=1;S.spawnT=1e9;G.WINS.forEach((w,i)=>{w.boards=[6,3,6,4,2,5][i%6];w.fix=i%6===3?.35:0});S.p.x=4*24;S.p.y=17.2*24;S.guns[0].mag=12;G.render();G.hud()});await p.waitForTimeout(50);await p.evaluate(()=>{__game.render()});await p.screenshot({path:'w0.png'});
await p.evaluate(()=>{const G=__game,S=G.S;S.p.x=4*24;S.p.y=10*24;G.render()});await p.screenshot({path:'w1.png'});await p.evaluate(()=>{const G=__game;const S=G.S;S.round=2;G.descend();S.warp=0;G.WINS.forEach((w,i)=>{w.boards=[6,3,6,4,2,5][i%6]});S.p.x=4*24;S.p.y=15*24;G.render()});await p.screenshot({path:'w2.png'});
console.log('errors',er);await b.close()})()
