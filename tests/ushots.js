// button and screen review: pictures u-<size>-<state>.png plus sizes and overlaps of everything on screen
// usage: node ushots.js [prefix]
const {GAME,chromium}=require('./lib');const pre=process.argv[2]||'u';
(async()=>{const b=await chromium.launch(),er=[];
for(const [w,h] of [[393,739],[375,553],[844,390],[667,331]])for(const twin of [false,true]){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:1});
 await c.addInitScript(t=>{localStorage.setItem('bu_cfg',JSON.stringify({mode:'night',twin:t}));localStorage.setItem('bu_deep','26');localStorage.setItem('bu_biome','4')},twin);
 const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,400)));await p.goto(GAME);await p.waitForTimeout(500);
 const tag=`${pre}-${w}${twin?'t':''}-`,shot=async n=>{await p.waitForTimeout(80);await p.screenshot({path:tag+n+'.png'});
  const r=await p.evaluate(()=>{const v=[...document.querySelectorAll('#bl>*,#br>*,#say,#fx>*,#ov button,#top>*')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility==='visible'&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0),R=v.map(e=>[e.id||Object.entries(e.dataset).map(q=>q.join('=')).join()||e.textContent.slice(0,14),e.getBoundingClientRect(),e]);const out=[];
   for(const[n,q,e]of R){if(e.tagName==='BUTTON'&&(q.width<44||q.height<44))out.push(`small ${n} ${q.width|0}x${q.height|0}`);if(q.right>innerWidth+1||q.left<-1||q.top<0)out.push('off '+n)}
   for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){const a=R[i][1],b=R[j][1],x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>1&&y>1&&!R[i][2].closest('.take')&&!R[j][2].closest('.take'))out.push(`overlap ${R[i][0]}/${R[j][0]} ${x|0}x${y|0}`)}
   const o=document.getElementById('ov');if(o.scrollHeight>o.clientHeight+2)out.push(`scrolls ${o.scrollHeight}/${o.clientHeight}`);return out});
  if(r.length)console.log(tag+n,r.join('; '))};
 if(!twin)await shot('title');await p.evaluate(()=>{__game.play();__game.hud()});await p.waitForTimeout(150);
 await p.evaluate(()=>{const G=__game;G.manual(true);G.play();const S=G.S;S.round=3;S.at=G.ROUTE[3];G.descend();S.calm=0;G.step();for(let i=0;i<400;i++){S.p.inv=1;G.step()}S.p.hp=45;S.warp=0;S.points=140;S.perks={H:true,Q:true,D:true,F:true};S.guns.push({...S.guns[0],id:'auto'});S.armor=2;S.sayT=4;S.job=null;S.mach={x:S.p.x,y:S.p.y-20,n:0};G.render();G.hud()});await shot('play');
 await p.evaluate(()=>{const G=__game;G.manual(true);G.S.boss=null;G.enterBoss&&0});
 await p.evaluate(()=>{const G=__game,S=G.S;const k=Object.keys(G.BOSS)[0];S.boss={k:'boss',b:k,hp:60,max:100,x:-900,y:-900,st:'hunt'};S.bossN=0;S.sayT=4;S.run=9;S.c.slip=1;S.M;G.hud();try{G.render()}catch(e){console.log(e)}});await shot('boss');await p.evaluate(()=>{const G=__game;G.S.boss=null;G.S.mach=null});
 await p.evaluate(()=>{const G=__game,S=G.S;S.sayT=0;S.phase='exit';S.deal=9;S.round=5;Object.assign(S.c,{slip:1,oil:1,mark:1,sharp:3,hearty:2,bang:1});S.hand=['gun','up','free'];S.roll={gun:'arc',perk:'R' in G.PERK?'R':'H'};S.hand=G.dealCards();G.cards?G.cards():0});
 await p.evaluate(()=>{const G=__game;G.S.deal=.01;G.S.hand=null;for(let i=0;i<5;i++){G.S.p.inv=1;G.step()}});await p.waitForTimeout(450);await shot('cards');
 await p.evaluate(()=>document.querySelector('#ov .card').click());await shot('picked');
 if(!twin){await p.evaluate(()=>{__game.pickCard()});await p.evaluate(()=>document.getElementById('bpause').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true})));await shot('pause');await p.click('[data-a=quit]');await shot('sure');
 await p.evaluate(()=>__game.screen('settings'));await shot('settings');
 await p.evaluate(()=>{__game.screen('dead')});await shot('dead')}
 await c.close()}
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
