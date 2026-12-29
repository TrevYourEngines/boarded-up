// keys: what each does, their screen in Settings, changing one, trading a taken one, and what can't be used. Pictures binds-*.png
const {serve,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),U=await serve(),er=[],bad=[],ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(w,h,cfg={})=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await c.addInitScript(m=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',JSON.stringify(m)),{mode:'classic',map:'hotel',...cfg});await p.goto(U);await p.waitForTimeout(300);return p};
const play=p=>p.evaluate(()=>{const G=__game;G.manual(true);G.play();const S=G.S;S.calm=1e9;S.p.inv=1e9;S.gren=4;S.points=0;S.guns=[{id:'pistol',mag:3,m:{}},{id:'semi',mag:3,m:{}}];S.cur=0;G.step()});
const at=p=>p.evaluate(()=>{const S=__game.S;return[S.cur,S.gren,S.reload>0]});
const p=await open(1280,800);await play(p);const seq=async k=>{await p.keyboard.press(k);return(await at(p)).join()};
let v=[await seq('2'),await seq('2'),await seq('1'),await seq('x'),await seq('q'),await seq('g'),await seq('r')];ok('2, 2, 1, X, Q, G, R',v.join(' ')==='1,4,false 1,4,false 0,4,false 1,4,false 1,3,false 1,3,false 1,3,true',v);
await p.mouse.move(600,400);await p.mouse.wheel(0,100);await p.waitForTimeout(50);v=[await at(p)];await p.mouse.wheel(0,100);await p.waitForTimeout(50);v.push(await at(p));await p.waitForTimeout(300);await p.mouse.wheel(0,-100);await p.waitForTimeout(50);v.push(await at(p));ok('wheel swaps, once a turn',v.map(q=>q[0]).join()==='0,0,1',v);
await p.evaluate(()=>{__game.S.guns.length=1;__game.S.cur=0});ok('no second gun, no swap',(await seq('2'))[0]==='0');
v=await p.evaluate(()=>__game.S.p.x);await p.keyboard.down('d');await p.evaluate(()=>{for(let i=0;i<9;i++)__game.step()});await p.keyboard.up('d');ok('D walks',await p.evaluate(()=>__game.S.p.x)>v+5);
/* the caps on the corner buttons */
await p.mouse.click(600,400);await p.evaluate(()=>{__game.hud();__game.render()});ok('caps',await p.evaluate(()=>['bgren','bswap','use'].map(i=>document.getElementById(i).dataset.k).join())==='Q,X,E');await p.screenshot({path:'binds-play.png'});
/* the screen, from the pause menu */
const row=k=>p.$eval(`[data-key=${k}] kbd`,e=>e.textContent);await p.keyboard.press('p');await p.click('[data-a=settings]');await p.click('[data-a=keys]');ok('opens from pause',await p.evaluate(()=>__game.scr)==='keys'&&(await p.$$('[data-key]')).length===12);await p.screenshot({path:'binds-1280.png'});
await p.click('[data-key=nade]');await p.keyboard.press('Space');ok('grenade on Space',await row('nade')==='Space');
await p.click('[data-key=use]');await p.keyboard.press('r');ok('a taken key trades places',await row('use')==='R'&&await row('reload')==='E');
await p.click('[data-key=swap]');await p.keyboard.press('F8');await p.keyboard.press('ControlLeft');ok('F8 and Ctrl are refused',/can't be used/.test(await p.$eval('#keysay',e=>e.textContent)));await p.keyboard.press('Escape');ok('Esc keeps the old one and stays',await row('swap')==='X'&&await p.evaluate(()=>__game.scr)==='keys');
await p.click('[data-a=back]');ok('Done goes to Settings',await p.evaluate(()=>__game.scr)==='settings');await p.click('[data-a=back]');await p.click('[data-a=resume]');await play(p);v=[await seq('q'),await seq('Space'),await seq('r'),await seq('e')];ok('new keys play',v.join(' ')==='0,4,false 0,3,false 0,3,false 0,3,true',v);
await p.reload();await p.waitForTimeout(300);ok('kept',await p.evaluate(()=>[__game.CFG.keys.nade,__game.CFG.keys.use].join())==='Space,KeyR');
await p.click('[data-a=settings]');await p.click('[data-a=keys]');await p.click('[data-a=defkeys]');ok('standard keys',await p.evaluate(()=>JSON.stringify(__game.CFG.keys)===JSON.stringify(__game.DEFKEYS)));await p.click('[data-key=up]');await p.click('[data-a=back]');await p.keyboard.press('t');ok('leaving stops asking',await p.evaluate(()=>__game.CFG.keys.up)==='KeyW');
/* a broken save falls back, and small windows fit */
for(const[w,h]of[[375,553],[667,331]]){const q=await open(w,h,{keys:{up:'KeyZ',nade:'KeyZ',use:7}});ok(w+' two actions on one key: standard keys',await q.evaluate(()=>__game.CFG.keys.up)==='KeyW');await q.click('[data-a=settings]');await q.click('[data-a=keys]');v=await q.$$eval('#ov *',e=>e.filter(x=>x.scrollWidth>x.clientWidth+1&&x.clientWidth||x.getBoundingClientRect().right>innerWidth).map(x=>x.outerHTML.slice(0,80)));ok(w+' fits',!v.length,v);await q.screenshot({path:`binds-${w}.png`})}
console.log(bad.length?'BAD '+bad.join(' | '):'keys fine','errors',JSON.stringify(er));await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
