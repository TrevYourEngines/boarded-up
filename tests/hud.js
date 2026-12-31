// the readouts over the game: the same parts in every mode, and nothing covers anything else at any size, with either control style and for either hand. Pictures hud-*.png
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];let n=0;
const full=G=>{const S=G.S;S.guns=[{id:'lmg',up:false,mag:80,two:'blast',m:{ext:1,dmag:1,grip:1,sight:1,crit:1}},{id:'auto',up:false,mag:9,m:{}}];S.cur=0;S.p.hp=S.p.maxHp};
const CASES={
 night:G=>{G.CFG.mode='night';G.play();full(G);G.S.points=3140;G.MP.name='Sunken ballroom';G.S.warp=G.S.roundN=0;G.render();G.S.phase='fight';G.S.pair={folk:[{n:'Tamsin'},{n:'Sol'}]};G.S.key=true;G.S.perks={H:1,Q:1,D:1,F:1,R:1};G.S.sayT=5;G.S.line='Now the living room and the workshop. Keep your back to a wall and call out if you go down.'},
 holdout:G=>{G.CFG.mode='classic';G.loadMap('hotel');G.play();full(G);G.S.points=12345;G.MP.name='The switchyard';G.S.warp=G.S.roundN=0;G.render();G.S.perks={H:1,Q:1,D:1,F:1,R:1};G.S.insta=20;G.S.dbl=20;G.NEWS.push({k:Object.keys(G.ACHIEVE)[0],t:4,rung:true})},
 day:G=>{day(G,8);full(G);Object.assign(G.S.camp,{food:114,scrap:123,ammo:105,fuel:104});G.S.warp=G.S.roundN=0;G.render()},
 job:G=>{day(G,8);full(G);Object.assign(G.S.camp,{light:2,scrap:3,fuel:4});G.S.p.x=5.6*24;G.S.p.y=7.6*24;G.S.warp=G.S.roundN=0;G.render()},
 trip:G=>{day(G,5);G.goOut('cellars',2,0);full(G);G.S.warp=G.S.roundN=0;G.render();G.S.pair={stray:true,folk:[{n:'Tamsin',i:3}]};G.S.sayT=5;G.S.line='Now the living room and the workshop. Keep your back to a wall and call out if you go down.'},
 raid:G=>{day(G,9);G.toRaid();full(G);G.S.phase='fight';G.S.total=30;G.S.pair.sides=[0,3];G.S.sayT=5;G.S.line='Now the living room and the workshop. Keep your back to a wall and call out if you go down.';G.S.warp=G.S.roundN=0;G.render()},
};
const day=(G,d)=>{G.play();G.startCamp();const C=G.S.camp;Object.assign(C,{step:'day',day:d,raids:3,ammo:9});C.told.boards=C.told.ready=1;G.toDay()};
for(const[w,h]of[[320,568],[375,553],[393,739],[430,840],[667,331],[844,390]])for(const twin of[false,true])for(const left of[false,true]){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:2});await c.addInitScript(m=>localStorage.setItem('bu_cfg',JSON.stringify(m)),{mode:'night',twin,left});
 const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(GAME);await p.waitForTimeout(200);
 await p.evaluate(`window.day=${day};window.full=${full};__game.manual(true);__game.scenes(false)`);
 for(const k in CASES)for(const boss of k==='night'||k==='trip'?[false,true]:[false]){n++;
  const l=await p.evaluate(`(()=>{const G=__game;(${CASES[k]})(G);const S=G.S;S.warp=S.roundN=0;S.mach=null;${boss?"S.boss={b:Object.keys(G.BOSS)[0],hp:1,max:1};S.bossN=0;":''}
   const o=[];G.hud();${k==='job'?"if(document.querySelectorAll('#use .bill>span').length!==2||!document.querySelector('#use .short')||!document.querySelector('#use .enough'))o.push('costs');":''}const $=q=>[...document.querySelectorAll(q)],box=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()};
   for(const q of['gun','mag','mods'])if(!document.getElementById(q).textContent&&!document.querySelector('#'+q+' svg'))o.push('no '+q);
   if($('#mods svg').length!==6)o.push('parts '+$('#mods svg').length);if(!/\\d+ \\/ \\d+/.test(document.querySelector('#pts .hp').textContent))o.push('health');
   if(document.getElementById('mods').getBoundingClientRect().top<document.getElementById('mag').getBoundingClientRect().bottom)o.push('parts not under the gun');
   const nm=document.querySelector('#pts span');if(nm.scrollWidth>nm.clientWidth+1&&innerWidth>350)o.push('name cut');
   const R=[...['gun','mag'].map(q=>[q,box(document.getElementById(q))]),...$('#mods svg,#perks b,#fx b,#br button,#use,#bpack,#say,#top>*').filter(e=>e.getClientRects().length).map(e=>[e.id||e.textContent||e.parentNode.id,e.getBoundingClientRect()])];
   if(${boss}){const m=Math.min(150,innerWidth/2-20),t=document.getElementById('stage').getBoundingClientRect().top;R.push(['boss bar',{left:innerWidth/2-m,right:innerWidth/2+m,top:t+8,bottom:t+42}])}
   R.forEach(([a,r],i)=>{if(r.left<0||r.right>innerWidth||r.bottom>innerHeight)o.push('off '+a);for(let j=0;j<i;j++){const[z,q]=R[j],x=Math.min(r.right,q.right)-Math.max(r.left,q.left),y=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top);if(x>1&&y>1)o.push(z+' / '+a+' '+(x|0)+'x'+(y|0))}});return o})()`).catch(e=>[e.message.slice(0,200)]);
  if(l.length)bad.push([`${w}x${h}${twin?' twin':''}${left?' left':''} ${k}${boss?' boss':''}`,l.join(', ')].join(': '));
  if(!left&&(w===393||w===375||w===844))await p.screenshot({path:`hud-${w}${twin?'t':''}-${k}${boss?'-boss':''}.png`})}
 await c.close()}
for(const x of bad)console.log('BAD',x);console.log(n,'screens, bad',bad.length,'errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
