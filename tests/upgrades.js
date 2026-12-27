// the upgrade bench on the floor after each boss: where it stands, what it asks, buying by hand, and what an upgrade does. Pictures upgrade-*.png
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(w=393,h=739,cfg={})=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(m=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',JSON.stringify(m)),{mode:'night',...cfg});const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));p.setDefaultTimeout(4000);await p.goto(GAME);await p.waitForTimeout(250);await p.evaluate(()=>{const G=__game;G.manual(true);window.floor=(f,pts=5000)=>{G.play();const S=G.S;S.round=f-1;S.at=G.ROUTE[f-2]||'d1';G.descend();S.points=pts;S.p.inv=1e9;return S}});return p};
let p=await open();
/* on the right floors, against a wall you can reach, clear of everything else you can use */
let v=await p.evaluate(()=>{const G=__game,o={none:[],shut:[],near:[],extra:[],price:{},n:0};for(let t=0;t<25;t++)for(let f=2;f<=31;f++){const S=floor(f),e=S.smith;if(f%5!==1){if(e)o.extra.push(f);continue}o.n++;if(!e){o.none.push(f);continue}
 const W=G.MP.rows[0].length,x=e.x/24|0,y=e.y/24|0;if(G.WALK[y*W+x]||!G.MP.push&&G.FLOW[y*W+x]<0)o.shut.push(f);const m=S.mach;for(const q of[...S.job?S.job.spots:[],S.bench,m,m&&m.ax&&{x:m.ax,y:m.y}])if(q&&Math.hypot(q.x-e.x,q.y-e.y)<33)o.near.push(f);
 S.p.x=e.x;S.p.y=e.y+8;const u=G.useInfo();o.price[f]=G.smithCost();if(!u||u.t!=='Upgrade a gun')o.shut.push([f,u&&u.t])}return o});
ok('always there on the floor after a boss',!v.none.length,v.none);ok('and on no other',!v.extra.length,v.extra);ok('within reach',!v.shut.length,v.shut);ok('clear of the rest',!v.near.length,v.near);
ok('price',JSON.stringify(v.price)==='{"6":500,"11":500,"16":750,"21":1000,"26":1000,"31":1000}',v.price);
/* by hand, with two guns */
const stand=(f,pts,guns)=>p.evaluate(([f,pts,guns])=>{const S=floor(f,pts);S.job=null;S.guns=guns;S.cur=0;S.p.x=S.smith.x;S.p.y=S.smith.y+10;S.warp=0;__game.step();__game.render();__game.hud()},[f,pts,guns]);
const at=()=>p.evaluate(()=>{const G=__game,S=G.S;return[G.mode,S.points,S.guns.map(w=>w.id+(w.up?'+':'')).join('/'),!!S.smith.used].join()});
await stand(6,550,[{id:'smg',mag:3},{id:'bolt',mag:5,m:{ext:1}}]);await p.screenshot({path:'upgrade-bench.png'});await p.tap('#use');ok('opens',await p.evaluate(()=>__game.mode)==='shop');await p.waitForTimeout(400);
ok('starts on the gun in hand',(await p.textContent('.card')).includes('Hornet Nest'));await p.tap('[data-a=leave]');ok('Leave buys nothing',await at()==='play,550,smg/bolt,false',await at());
await p.tap('#use');await p.waitForTimeout(400);await p.tap('[data-w="1"]');ok('says what the bolt rifle gains',(await p.textContent('.card')).includes('twice as fast'));await p.screenshot({path:'upgrade-shop.png'});
ok('and the price',/\$500/.test(await p.textContent('[data-a=take]')));await p.tap('[data-a=take]');ok('upgrades that one',await at()==='play,50,smg/bolt+,true',await at());
v=await p.evaluate(()=>{const G=__game,S=G.S;G.hud();const u=G.useInfo();return{mag:S.guns[1].mag,m:S.guns[1].m.ext,ups:S.log.ups,buy:S.log.buy.join(),sub:u.sub,ok:u.ok}});ok('fills it, keeps attachments, logs it',v.mag===11&&v.m===1&&v.ups===1&&v.buy==='0,500,0,0,0',v);ok('one gun a bench',!v.ok&&/^Used/.test(v.sub),v);
/* too little cash, and one gun already done */
await stand(11,499,[{id:'arc',mag:3,up:true},{id:'pump',mag:5}]);await p.tap('#use');await p.waitForTimeout(400);ok('goes to the gun that needs it',(await p.textContent('.card')).includes('Door Knocker')&&await p.$eval('[data-w="0"]',e=>e.disabled));ok('says what is missing',await p.$eval('[data-a=take]',e=>e.disabled&&e.textContent)==='You need $1 more');
await p.evaluate(()=>document.querySelector('[data-a=take]').click());await p.keyboard.press('KeyP');ok('P leaves',await at()==='play,499,arc+/pump,false',await at());
v=await p.evaluate(()=>{const G=__game;G.S.guns.forEach(w=>w.up=true);return G.useInfo()});ok('nothing left to do',!v.ok&&/already/.test(v.sub),v);
/* the attachment shop is still itself afterwards */
v=await p.evaluate(()=>{const S=floor(6);S.guns=[{id:'smg',mag:3}];S.cur=0;__game.openSmith();__game.closeShop();S.bench={x:S.p.x,y:S.p.y,k:0};__game.openShop();return document.querySelectorAll('#ov [data-c]').length});ok('attachments unchanged',v===4,v);
/* a saved run finds its bench again */
v=await p.evaluate(()=>{const G=__game;G.play();const S=G.S;S.round=5;S.phase='exit';S.log.f=[[5,'d9',1,0,0,0,3,0,'','','','pistol']];G.descend();const a=!!G.S.smith;G.loadRun('night');return[a,!!G.S.smith,G.S.smith.used,G.S.round]});ok('after Continue',v.join()==='true,true,false,5',v);
/* the card is gone, and the card screen after a boss tells you about the bench */
v=await p.evaluate(()=>{const G=__game;let n=0;for(let i=0;i<1500;i++){G.play();G.S.round=4+i%20;G.S.guns=[{id:'pistol',mag:8},{id:'semi',mag:9}];if(G.dealCards().includes('up'))n++}const say=r=>{G.play();G.S.round=r;G.S.hand=['pad','oil','mark'];G.screen('cards');const t=document.querySelector('#ov').textContent.includes('upgrade bench');G.screen();return t};return[n,say(5),say(6)]});ok('no card, and a word after a boss',v.join()==='0,true,false',v);
/* what a shot does */
v=await p.evaluate(()=>{const G=__game,f=(id,up)=>{const S=floor(1);S.phase='exit';S.job=null;S.guns=[{id,up,mag:99}];S.cur=0;S.z.length=0;for(let i=1;i<6;i++)S.z.push(Object.assign(G.mkZ(),{hp:1e7,max:1e7,sp:0,st:'hunt',stuck:0,unseen:0,kx:0,ky:0,cd:1e9,x:S.p.x+3*i+20,y:S.p.y}));S.z.forEach(z=>z.z0=z.hp);const x=S.z.map(z=>z.x),y=S.p.y;for(let i=0;i<600;i++){S.z.forEach((z,k)=>{z.x=x[k];z.y=y;z.kx=z.ky=0});S.p.inv=1e9;G.step()}return[99-S.guns[0].mag,S.z.filter(z=>z.hp<1e7).length]};return{bolt:f('bolt'),up:f('bolt',true),semi:f('semi'),semiUp:f('semi',true)}});
ok('upgraded bolt rifle: twice the pace, through everything',v.up[0]>=v.bolt[0]*1.9&&v.bolt[1]===3&&v.up[1]===5,v);ok('others keep their pace',v.semi[0]===v.semiUp[0]&&v.semiUp[1]===2,v);
/* fits every size */
for(const[w,h]of[[320,568],[375,553],[393,739],[667,331],[844,390]]){p=await open(w,h);await stand(16,900,[{id:'lmg',mag:3,m:{grip:1,ext:1}},{id:'bolt',mag:5,m:{ext:1,crit:2}}]);await p.evaluate(()=>{__game.S.cur=1;__game.openSmith()});await p.waitForTimeout(100);
 const o=await p.evaluate(()=>[...document.querySelectorAll('#ov button,#ov .card')].filter(e=>{const r=e.getBoundingClientRect();return r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight+1||e.scrollWidth>e.clientWidth+1}).map(e=>e.textContent));ok(`fits ${w}x${h}`,!o.length,o);await p.screenshot({path:`upgrade-${w}x${h}.png`});await p.context().close()}
for(const m of bad)console.log('BAD',m);console.log(bad.length?'':'all ok','errors',er);await b.close();if(bad.length||er.length)process.exit(1)})().catch(e=>{console.error(e.stack);process.exit(1)})
