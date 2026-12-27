// the last stand on Test floors: the way in from Settings, people moving over, barricades, both upgrades, a drag you can stop, the breaker, both endings, nothing saved elsewhere, and bots. Pictures stand-*.png
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js'),SB=require('./standbot.js');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(w=393,h=739,cfg={})=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(q=>{localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',JSON.stringify(q))},{mode:'night',shake:false,...cfg});const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));p.setDefaultTimeout(4000);await p.goto(GAME);await p.waitForTimeout(250);await p.evaluate(BOT);await p.evaluate(SB);
 await p.evaluate(()=>{const G=__game;window.run=(n,f)=>{const S=G.S;for(let i=0;i<n*60;i++){S.p.inv=9;G.step();if(f&&f(S,S.stand,i))return i/60}return-1};
  /* a try with nobody shooting unless the test asks for it */
  window.quiet=(warn)=>{G.manual(true);G.TEST.build='typical';G.TEST.warn=!!warn;G.playTest();const S=G.S;S.guns=[{id:'pistol',mag:0}];S.reload=1e9;S.gren=0;for(const q of S.stand.folk)q.cd=1e9;return S};
  window.fight=S=>{const T=S.stand;S.phase='fight';T.wave=2;T.plan={t:0,q:[{t:1e9,B:T.bars[0]}],calls:[]};return T};
  window.put=(S,k)=>{const B=S.stand.bars.find(B=>B.k===k);S.p.x=B.x+B.nx*26;S.p.y=B.y+B.ny*26;return B};
  window.bring=(S,B,n,s=60)=>{for(let i=0;i<n;i++){G.callZ(B.x-B.nx*s+B.ny*(i%3-1)*18,B.y-B.ny*s+B.nx*(i%3-1)*18);Object.assign(S.z[S.z.length-1],{bar:B,lat:(i%3-1)*18,t:.01})}return S.z.slice(-n)}});return p};
let p=await open(),v;const tap=a=>p.tap(`#ov [data-a=${a}]`),ls=()=>p.evaluate(()=>{const o={};for(const k in localStorage)if(/^bu/.test(k))o[k]=localStorage[k];return o});
/* the way in, by hand */
await p.evaluate(()=>{localStorage.bu_deep='7'});await p.evaluate(()=>{const G=__game;G.play();G.S.round=3;G.descend();G.S.calm=0;for(let i=0;i<60;i++)G.step()});
await p.tap('#bpause');await tap('settings');ok('not offered from a paused run',!(await p.$('#ov [data-a=tests]')));await p.reload();await p.waitForTimeout(250);await p.evaluate(BOT);await p.evaluate(SB);const before=await ls();
await tap('settings');await tap('tests');await p.tap('#ov [data-b=strong]');await tap('testwarn');await p.screenshot({path:'stand-tests.png'});ok('choices are kept',JSON.stringify(await p.evaluate(()=>{const q=JSON.parse(localStorage.bu_test);return[q.build,q.warn]}))==='["strong",true]');
await tap('back');ok('back goes to settings',await p.evaluate(()=>__game.scr)==='settings');await tap('tests');await tap('test');v=await p.evaluate(()=>[__game.mode,__game.S.stand.build,__game.S.stand.warn,__game.S.points,__game.standText()]);ok('Start starts it',v[0]==='play'&&v[1]==='strong'&&v[2]===true&&v[3]===500&&/GET READY/.test(v[4]),v);
/* a whole try leaves the rest of the game's saved data alone */
v=await p.evaluate(()=>{const G=__game;G.manual(true);const r=BOT.go2('move',['metal','trap']);G.S.stand.over;return r});ok('a strong try ends',v.won||v.end==='dead',v);await p.waitForTimeout(1000);
{const a=await ls(),d=Object.keys({...a,...before}).filter(k=>k!=='bu_test'&&k!=='bu_cfg'&&a[k]!==before[k]);ok('nothing else is saved',!d.length,d.map(k=>[k,(before[k]||'').slice(0,80),(a[k]||'').slice(0,80)]))}
ok('the result shows',await p.evaluate(()=>__game.scr)==='tested');await p.screenshot({path:'stand-result.png'});ok('one try kept',await p.evaluate(()=>JSON.parse(localStorage.bu_test).log.length)===1);
await p.waitForTimeout(700);await tap('tests');ok('and is listed',/of 4 safe/.test(await p.textContent('.tries')));await p.screenshot({path:'stand-tests2.png'});await tap('back');await tap('back');ok('the start screen again',await p.evaluate(()=>[__game.scr,!!__game.S.stand,__game.S.M.test||0].join())==='title,false,0');

p=await open();
/* people leave the side you stand at, and never bunch up */
v=await p.evaluate(()=>{const S=quiet(),o=[];for(const k of['left','right','top','left']){put(S,k);run(6);const n={};for(const q of S.stand.folk){n[q.bar.k]=(n[q.bar.k]||0)+1;if(Math.hypot(q.x-(q.bar.posts[q.slot][0]*24+12),q.y-(q.bar.posts[q.slot][1]*24+12))>8)o.push('not there '+q.n)}o.push(k+':'+['top','left','right'].map(k=>n[k]||0).join(''));S.stand.t=15}return o});
ok('they make room',JSON.stringify(v)==='["left:202","right:220","top:022","left:202"]',v);
/* wood lasts 9 seconds with two at it, metal 18, however many wait behind them */
v=await p.evaluate(()=>{const o={};for(const metal of[0,1]){const S=quiet(),T=S.stand,B=T.bars[1];put(S,'right');if(metal){B.metal=true;B.b=B.max=36}fight(S);const z=bring(S,B,7,30);let on=0;run(1.5);const b0=B.b;o[metal]=run(60,()=>!B.up)*b0/(b0)+(B.max-b0)/2;o['up'+metal]=__game.WALK[__game.tile(B.x,B.y)]}return o});
ok('wood and metal',Math.abs(v[0]-9)<1.2&&Math.abs(v[1]-18)<1.5&&!v.up0,v);
/* one is dragged off at a time, in about 8 seconds. Killing the zombie saves them. Then the side is empty and the rest come for you */
v=await p.evaluate(()=>{const S=quiet(),T=S.stand,B=T.bars[1],o={max:0};put(S,'right');fight(S);bring(S,B,3,30);run(40,()=>!B.up);const held=()=>T.folk.filter(q=>q.by);run(10,()=>held().length);const q=held()[0];o.who=!!q;const t=run(4,()=>{o.max=Math.max(o.max,held().length)});__game.killZ(q.by);run(.2);o.freed=!q.by&&!q.gone;const f=run(20,()=>{o.max=Math.max(o.max,held().length);return T.folk.some(q=>q.gone)});o.first=f;run(20,()=>T.folk.filter(q=>q.gone).length===2);o.gone=T.folk.filter(q=>q.gone).length;o.left=S.z.length;return o});
ok('dragged off, and saved',v.who&&v.max===1&&v.freed&&v.first>5&&v.first<14&&v.gone===2,v);
await p.evaluate(()=>{const S=quiet(),T=S.stand,B=T.bars[1];S.p.x=B.x+150;S.p.y=B.y-20;fight(S);bring(S,B,3,30);run(40,()=>T.folk.some(q=>q.by));run(1.2);S.warp=0;__game.render();__game.hud()});await p.screenshot({path:'stand-drag.png'});
/* the first upgrade is free, the second $200, and there is no third. The choice stops the clock */
await p.evaluate(()=>{const S=quiet();put(S,'left');run(.5);__game.hud()});const use=async()=>{await p.evaluate(()=>__game.hud());await p.tap('#use')};
await use();await p.waitForTimeout(400);v=await p.evaluate(()=>[__game.mode,__game.scr,__game.S.stand.t]);await p.screenshot({path:'stand-gear.png'});await p.tap('#ov [data-c=metal]');await tap('take');v.push(...await p.evaluate(()=>{const S=__game.S,B=S.stand.bars[1];return[__game.mode,B.metal,B.b,S.points]}));
ok('metal is free',v[0]==='gear'&&v[3]==='play'&&v[4]&&v[5]===36&&v[6]===500,v);
await use();await p.waitForTimeout(400);ok('metal once a side',await p.$eval('#ov [data-c=metal]',e=>e.disabled));await p.tap('#ov [data-c=trap]');await tap('take');ok('the mine costs $200',JSON.stringify(await p.evaluate(()=>[__game.S.stand.bars[1].trap,__game.S.points,!!__game.useInfo()]))==='[1,300,false]');
/* the mine waits for three, then kills them */
v=await p.evaluate(()=>{const S=__game.S,T=S.stand,B=T.bars[1];T.t=1e9;bring(S,B,2,50);run(1);const a=[B.trap,S.z.length];bring(S,B,1,50);run(1);return[...a,B.trap,S.z.length]});ok('the mine',JSON.stringify(v)==='[1,2,0,0]',v);
/* the breaker: 4 seconds for wood, 8 for metal, walks past people. No word of it unless you ask */
v=await p.evaluate(()=>{const o={};for(const metal of[0,1]){const S=quiet(),T=S.stand,B=T.bars[2];S.p.x=12*24;S.p.y=21*24;fight(S);if(metal){B.metal=true;B.b=B.max=36}const[z]=bring(S,B,1,30);Object.assign(z,{big:true,sm:0,lat:0,r:10,k:'mech',sp:1.8*24});run(20,()=>B.hurt>0);o[metal]=run(20,()=>!B.up);if(!metal){run(3);o.held=T.folk.some(q=>q.by);__game.render();__game.hud()}}return o});
ok('the breaker',v[0]>3.4&&v[0]<4.6&&v[1]>7&&v[1]<9&&!v.held,v);
v=await p.evaluate(()=>{const o=[];for(const warn of[false,true]){let n=0,on={};for(let k=0;k<12;k++){const S=quiet(warn),T=S.stand;T.wave=2;__game.S.stand.plan=null;S.phase='rest';T.t=.01;T.wave=2;__game.planWave();on[T.big]=1;const at=T.plan.q.find(q=>q.big).t;n+=T.plan.calls.filter(c=>c[2]).length;o.at=at}o.push(n,Object.keys(on).length,o.at)}return[...o]});
ok('no warning unless asked for',v[0]===0&&v[3]===12&&v[1]>1&&v[2]===20,v);
await p.evaluate(()=>{const S=quiet(),T=S.stand,B=T.bars[0];S.p.x=B.x;S.p.y=B.y+70;fight(S);const[z]=bring(S,B,1,30);Object.assign(z,{big:true,sm:0,lat:0,r:10,k:'mech',sp:1.8*24});bring(S,B,4,60);run(4);S.warp=0;__game.render();__game.hud()});await p.screenshot({path:'stand-breaker.png'});
/* the elevator comes back, and takes you out */
v=await p.evaluate(()=>{const G=__game,S=quiet(),T=S.stand;T.wave=3;S.phase='fight';T.plan={t:0,q:[],calls:[]};G.step();const a=[S.phase,!!S.open.a];S.p.x=10.5*24;S.p.y=13.6*24;G.step();return[...a,G.mode,G.scr,G.TEST.log[G.TEST.log.length-1].won]});ok('the way out',JSON.stringify(v)==='["exit",true,"title","tested",true]',v);await p.screenshot({path:'stand-won.png'});
v=await p.evaluate(()=>{const G=__game,S=quiet();S.p.inv=0;S.p.hp=1;S.armor=0;S.perks={};G.hurtP(500,0);const l=G.TEST.log;for(let i=0;i<12;i++)l.push({...l[0]});return[G.mode,l[l.length-13].won]});ok('dying ends it',v[0]==='dead'&&v[1]===false,v);await p.waitForTimeout(1000);ok('with its own screen',await p.evaluate(()=>__game.scr)==='tested');
/* pausing and restarting stay on the test floor */
await p.evaluate(()=>{quiet();__game.manual(false)});await p.tap('#bpause');await tap('start');await p.waitForTimeout(350);await tap('start');ok('Restart',await p.evaluate(()=>__game.mode+!!__game.S.stand)==='playtrue');
/* every screen fits */
await Promise.all([[320,568],[667,331],[1280,800]].map(async([w,h])=>{const q=await open(w,h);await q.evaluate(()=>{const S=quiet();put(S,'left');run(.3);S.stand.pick=S.stand.bars[1]});const no=async n=>{const o=await q.evaluate(()=>{const o=document.getElementById('ov'),l=[...o.querySelectorAll('h1,p,button,.set')].filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1||e.scrollWidth>e.clientWidth+2});return l.map(e=>e.textContent.slice(0,30))});ok(n+' at '+w,!o.length,o);await q.screenshot({path:`stand-${n}-${w}.png`})};
 await q.evaluate(()=>__game.use());await no('gear');await q.evaluate(()=>{const G=__game;G.takeGear();G.S.p.inv=0;G.S.p.hp=1;G.S.perks={};G.hurtP(500,0);G.screen('tested')});await no('tested');await q.evaluate(()=>{__game.screen('tests')});await no('tests');await q.context().close()}));
/* bots: going where you are needed must be worth it, and no try may hang */
v=(await Promise.all([1,2].map(async()=>{const q=await open();return q.evaluate(()=>{const G=__game;G.manual(true);const o=[];for(const how of['stay','move'])for(let i=0;i<14;i++){G.TEST.build='typical';G.TEST.warn=false;o.push([how,BOT.go2(how,['metal','trap'])])}return o})}))).flat();
{const m=h=>{const l=v.filter(q=>q[0]===h).map(q=>q[1]);return[l.filter(r=>r.won).length/l.length,l.reduce((a,r)=>a+r.safe,0)/l.length]},a=m('stay'),c=m('move');console.log('bots, share that held and people safe: staying',a.map(q=>q.toFixed(2)).join(' '),'moving',c.map(q=>q.toFixed(2)).join(' '));ok('moving pays',c[0]>a[0]+.1&&c[1]>a[1]+.5,[a,c]);ok('no try hangs',v.every(q=>q[1].secs<280),v.map(q=>q[1].secs))}
console.log(bad.length?'BAD '+bad.join('\n BAD '):'all ok','errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
