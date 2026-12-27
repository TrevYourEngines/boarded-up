// achievements: each is earned by really doing it, stays after a reload, is announced once, and older scores count
const {serve,chromium}=require('./lib');
(async()=>{const GAME=await serve(),b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(ls={},vp={width:393,height:739})=>{const c=await b.newContext({viewport:vp,hasTouch:true});await c.addInitScript(o=>{if(!localStorage.getItem('t')){localStorage.setItem('t',1);for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))}},ls);const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(GAME);await p.waitForTimeout(250);await p.evaluate(()=>{const G=__game;G.manual(true);
 /* n still zombies in a heap beside the player, each with so much health */
 window.heap=(n,hp,d=60)=>{const S=G.S;S.z.length=0;for(let i=0;i<n;i++)S.z.push(Object.assign(G.mkZ(),{hp,max:hp,sp:0,st:'hunt',x:S.p.x+d,y:S.p.y,kx:0,ky:0,stuck:0,unseen:0,cd:99}))};
 window.got=()=>Object.keys(G.ACH.got).sort().join();window.fight=r=>{const S=G.S;S.round=r-1;S.phase='calm';G.startRound();S.left=0;S.spawnT=99;S.bossIn=0;S.dogs=0;S.z.length=0}});return p};
const fresh=async mode=>open(mode?{bu_cfg:{mode}}:{});
/* nothing at first */
let p=await fresh();ok('starts empty',await p.evaluate(()=>got())==='');
/* grenades */
await p.evaluate(()=>{const G=__game;G.play();G.S.p.inv=1e9;fight(3);heap(4,10);G.explode(G.S.p.x+60,G.S.p.y)});ok('four is not five',await p.evaluate(()=>got())==='');
await p.evaluate(()=>{const G=__game;heap(5,10);G.explode(G.S.p.x+60,G.S.p.y)});ok('five',await p.evaluate(()=>got())==='nade5',await p.evaluate(()=>got()));
await p.evaluate(()=>{const G=__game;heap(8,10);G.explode(G.S.p.x+60,G.S.p.y)});ok('eight',await p.evaluate(()=>got())==='nade5,nade8');
/* the news waits for the radio, shows one at a time, then goes */
let v=await p.evaluate(()=>{const G=__game,o=[],e=document.getElementById('say');const say=()=>{G.hud();o.push(e.hidden?'':e.textContent)};heap(0);G.S.phase='exit';G.S.sayT=2;say();G.S.sayT=0;say();for(let i=0;i<60*4+3;i++)G.step();say();for(let i=0;i<60*4+3;i++)G.step();say();return o});
ok('news',/^RADIO/.test(v[0])&&v[1]==='ACHIEVEMENT Fire in the hole'&&v[2]==='ACHIEVEMENT Strike'&&v[3]==='',v);
/* kept over a reload, and listed */
await p.reload();await p.waitForTimeout(250);ok('kept',await p.evaluate(()=>Object.keys(__game.ACH.got).sort().join())==='nade5,nade8');ok('kills kept',await p.evaluate(()=>__game.ACH.kills)===17,await p.evaluate(()=>__game.ACH.kills));
/* Molotovs: only what burns to death counts, across the whole fire */
p=await fresh();await p.evaluate(()=>{const G=__game;G.play();G.S.c.molo=1;G.S.p.inv=1e9;fight(3);heap(6,60,90);G.S.guns[0].mag=0;G.S.guns[0].id='pistol';G.S.cd=99;G.S.reload=99;G.ignite(G.S.p.x+90,G.S.p.y);for(let i=0;i<150;i++)G.step()});ok('fire',await p.evaluate(()=>got())==='nade5',await p.evaluate(()=>[got(),__game.S.kills]));
/* one shot through four */
p=await fresh();await p.evaluate(()=>{const G=__game;G.play();const S=G.S;S.p.inv=1e9;fight(3);S.guns=[{id:'bolt',up:true,mag:5}];S.cur=0;heap(4,10,50);for(let i=0;i<200&&S.z.length;i++)G.step()});ok('one shot',/shot4/.test(await p.evaluate(()=>got())),await p.evaluate(()=>[got(),__game.S.kills]));
/* floors: clean, close, harder ones, the pistol, the bosses, the daily */
const clear=(p,r,o={})=>p.evaluate(([r,o])=>{const G=__game;if(o.play)G.play();const S=G.S;S.job=null;S.p.hp=100;fight(r);S.job=null;S.p.inv=0;if(o.hurt)G.hurtP(o.hurt,0);if(o.hp)S.p.hp=o.hp;if(o.risk)S.risk='full';S.p.inv=1e9;G.step();G.step();const f=S.phase;S.risk='';S.deal=0;return f+' '+got()},[r,o]);
p=await fresh();v=[await clear(p,9,{play:1}),await clear(p,11,{hurt:20}),await clear(p,11)];ok('clean from floor 10 on',v.join('|')==='exit |exit |exit clean',v);
v=[await clear(p,3,{hp:11}),await clear(p,3,{hp:10})];ok('close call',v[0]==='exit clean'&&v[1]==='exit clean,close',v);
v=[await clear(p,6,{play:1,risk:1}),await clear(p,7,{risk:1}),await clear(p,8,{risk:1})];ok('three harder floors',!/dares/.test(v[1])&&/dares/.test(v[2]),v);
p=await fresh();v=await p.evaluate(()=>{const G=__game,o=[];G.play();const S=G.S;S.p.inv=1e9;for(const r of[5,10,15,20,25,30,35]){S.round=r;S.phase='fight';if(r===10)S.guns.push({id:'ar',mag:9});const z=Object.assign(G.mkZ(),{k:'boss',b:0,x:S.p.x+90,y:S.p.y,st:'hunt',kx:0,ky:0});S.z.push(z);S.boss=z;G.killZ(z);S.z.length=0;o.push(got())}return o});
ok('bosses',v[0]==='boss1,pistol'&&v[4]==='boss1,boss2,boss3,boss4,boss5,pistol'&&v[5]==='boss1,boss2,boss3,boss4,boss5,boss6,pistol'&&v[6]===v[5],v);
p=await fresh();v=await p.evaluate(()=>{const G=__game;G.play();fight(6);const a=got();G.startDaily();fight(5);const c=got();fight(6);return[a,c,got()]});ok('daily',v.join('|')==='||daily',v);
/* the locked door */
p=await fresh();v=await p.evaluate(()=>{const G=__game;G.play();const S=G.S;S.vault={x:S.p.x,y:S.p.y,used:false};S.key=true;S.phase='exit';G.openVault();const a=got();G.takeLoot('hearty');return[a,got()]});ok('door',v.join('|')==='|door',v);
/* lifetime kills */
p=await open({bu_ach:{got:{},kills:998}});v=await p.evaluate(()=>{const G=__game;G.play();fight(3);const o=[];for(let i=0;i<2;i++){heap(1,1);G.killZ(G.S.z[0]);o.push(got())}return o});ok('thousandth kill',v.join('|')==='|k1000',v);
/* Holdout: doors and power on every map, then rounds */
p=await fresh('classic');for(const m of['hotel','water','woods','yard','tower']){v=await p.evaluate(m=>{const G=__game;delete G.ACH.got.doors;localStorage.removeItem('bu_ach');G.CFG.mode='classic';G.CFG.map=m;G.loadMap(m);G.play();const S=G.S,o=[];S.p.inv=1e9;S.points=1e6;const go=(x,y)=>{S.p.x=x;S.p.y=y;const u=G.useInfo();if(u&&u.ok){G.use();return u.t}};
 for(const k in G.DOORS)for(const t of G.DOORS[k].t)if(!S.open[k])go(t.cx,t.cy);o.push(Object.keys(G.DOORS).length,Object.keys(S.open).length,!!G.ACH.got.doors);for(const i of G.ITEMS)if(i.c==='G')o.push(go(i.cx,i.cy));o.push(!!G.ACH.got.doors);S.round=9;G.startRound();o.push(got());return o},m);ok('doors '+m,v[0]===v[1]&&v[0]>0&&!v[2]&&v[4],v);ok('all five '+m,/holdall/.test(v[5])===(m==='tower')&&/hold10/.test(v[5]),v)}
v=await p.evaluate(()=>{const G=__game;G.S.round=19;G.startRound();return got()});ok('round 20',/hold20/.test(v),v);
/* announced on the death screen */
await p.evaluate(()=>{const S=__game.S;S.perks={};S.p.inv=0;S.armor=0;__game.hurtP(9999,0)});await p.waitForSelector('#ov.dead');ok('death screen',/New achievements: .*Still standing/.test(await p.textContent('#ov.dead')),await p.textContent('#ov.dead'));
/* what someone did before this version counts, quietly */
const f=(r,k,x='')=>[r,'d0',30,0,0,0,k,0,'','',x,'pistol'],old=[{id:'a',at:1,r:3,end:'died',key:[1,1,0],f:[f(1,50),f(3,60,'!full+20'),f(4,70,'!dogs+20'),f(5,70,'!fast+20')]},{id:'b',at:2,r:1,end:'died',f:[f(1,800)]}];
p=await open({bu_deep:'16',bu_best_hotel:'12',bu_best_water:'21',bu_daily:{'2026-12-26':{r:7,k:80,id:'x'}},bu_runs:old});v=await p.evaluate(()=>[got(),__game.ACH.kills,__game.NEWS.length,Object.values(__game.ACH.got).every(t=>t===0)]);
ok('earned before',v[0]==='boss1,boss2,boss3,daily,dares,door,hold10,hold20,k1000'&&v[1]===1050&&!v[2]&&v[3],v);
await p.tap('[data-a=runs]');ok('runs first',/last 2 runs/.test(await p.textContent('#ov')));await p.tap('[data-tab=ach]');const t=await p.textContent('#ov');ok('list',/9 of 21 done/.test(t)&&/1,050 of 10,000/.test(t)&&/2 of 5/.test(t)&&await p.$$eval('.ach.on',l=>l.length)===9,t);await p.screenshot({path:'ach-list.png'});
await p.tap('[data-a=back]');ok('back',await p.evaluate(()=>__game.scr)==='title');
/* what is stored may be broken, or come from a newer version */
p=await open({bu_ach:'{"got":{"nade5":5,"later9":7,"bad key":1,"clean":"x"},"kills":"zz"}'});v=await p.evaluate(()=>{const G=__game;G.play();fight(3);heap(8,1);G.explode(G.S.p.x+60,G.S.p.y);return JSON.parse(localStorage.bu_ach)});ok('keeps what it does not know',v.got.nade5===5&&v.got.later9===7&&v.got.nade8>0&&Object.keys(v.got).length===3&&v.kills===8,v);
for(const s of['[]','null','7','{"got":7}','nope']){p=await open({bu_ach:s});ok('broken '+s,await p.evaluate(()=>got())===''&&await p.evaluate(()=>__game.ACH.kills)===0)}
/* a saved run keeps what it earned for its death screen */
p=await fresh();v=await p.evaluate(()=>{const G=__game;G.play();fight(3);heap(5,1);G.explode(G.S.p.x+60,G.S.p.y);G.S.phase='exit';G.descend();G.play();const a=G.S.got.join();G.loadRun('night');return[a,G.S.got.join()]});ok('saved run',v.join('|')==='|nade5',v);
/* saving blocked: it still plays */
{const c=await b.newContext({viewport:{width:393,height:739}});await c.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}}));const q=await c.newPage();q.on('pageerror',e=>er.push('blocked '+e.message));await q.goto(GAME);await q.waitForTimeout(250);v=await q.evaluate(()=>{const G=__game;G.manual(true);G.play();G.award('nade5');G.step();G.hud();return document.getElementById('say').hidden+Object.keys(G.ACH.got).join()});ok('blocked',/nade5/.test(v),v)}
/* fits every screen */
for(const[w,h]of[[320,568],[393,739],[667,331],[1280,800]]){const q=await open({bu_runs:old},{width:w,height:h});ok('title fits '+w,await q.$$eval('#ov.title button',l=>l.every(e=>e.scrollWidth<=e.clientWidth+1)));await q.tap('[data-a=runs]');await q.tap('[data-tab=ach]');v=await q.evaluate(()=>[...document.querySelectorAll('#ov *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-1||r.right>innerWidth+1)||e.matches('button')&&e.scrollWidth>e.clientWidth+1}).map(e=>e.textContent.slice(0,30)));ok('fits '+w,!v.length,v);await q.screenshot({path:`ach-list-${w}.png`});
 await q.evaluate(()=>{const G=__game;G.screen();G.play();G.S.sayT=0;G.award('k10000');G.step();G.hud();G.render()});v=await q.$eval('#say',e=>{const r=e.getBoundingClientRect();return[r.left>=0,r.right<=innerWidth,e.textContent]});ok('news fits '+w,v[0]&&v[1]&&/Exterminator/.test(v[2]),v);await q.screenshot({path:`ach-news-${w}.png`})}
console.log(bad.length?'BAD '+bad.join('\n BAD '):'all ok','errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
