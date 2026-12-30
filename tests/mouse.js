// mouse aiming with real mouse events: click a zombie, hold, right click, the buttons, and what turns it on and off. Picture mouse.png
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[],ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(cfg={},w=1280,h=800)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await c.addInitScript(m=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',JSON.stringify(m)),{mode:'classic',map:'hotel',...cfg});await p.goto(GAME);await p.waitForTimeout(300);
 await p.evaluate(()=>{const G=__game;G.manual(true);window.steps=n=>{for(let i=0;i<n;i++){for(const z of G.S.z)if(z.at)Object.assign(z,{x:z.at[0],y:z.at[1],kx:0,ky:0});G.step()}};
 window.field=(id='semi')=>{G.play();const S=G.S;S.round=5;S.phase='calm';S.calm=1e9;S.p.inv=1e9;S.guns=[{id,mag:8,m:{}}];for(const k in G.DOORS)S.open[k]=true;G.grid();S.p.x=156;S.p.y=540;G.flow(true);steps(1);G.hud()};
 window.put=(x,y)=>{const S=G.S,z=G.mkZ();Object.assign(z,{st:'hunt',at:[S.p.x+x,S.p.y+y],x:S.p.x+x,y:S.p.y+y,hp:1e9,max:1e9,sp:0,kx:0,ky:0,stuck:0,unseen:0,spit:false,w:G.WINS[0]});S.z.push(z);return S.z.length-1};
 /* where a spot in the world is on the page */
 window.at=(x,y)=>{const r=document.getElementById('cv').getBoundingClientRect(),Z=r.width>900?3:2,S=G.S;return[r.left+(x-S.cam.x)*Z,r.top+(y-S.cam.y)*Z]};window.zAt=(i,up=20)=>at(G.S.z[i].x,G.S.z[i].y-up)});
 return p};
const mag=p=>p.evaluate(()=>__game.S.guns[0].mag),steps=(p,n)=>p.evaluate(n=>steps(n),n);
for(const[w,h,cfg]of[[1280,800,{}],[1280,800,{twin:true}],[760,700,{wide:false}]]){const n=w+(cfg.twin?' twin ':' '),p=await open(cfg,w,h);
 await p.evaluate(()=>{field();put(0,-60);put(50,-90)});await p.waitForTimeout(150); // the top bar appears and the room gets its size
 /* the first click turns it on */
 let q=await p.evaluate(()=>zAt(1));await p.mouse.move(...q);ok(n+'off until a click',!await p.evaluate(()=>__game.mouse.on));
 await p.mouse.down();await p.mouse.up();await steps(p,1);let v=await p.evaluate(()=>{const S=__game.S;return[__game.mouse.on,S.z[0].hp<1e9,S.z[1].hp<1e9,S.guns[0].mag,__game.joy.on,__game.aim.on]});ok(n+'one click on the far zombie, one shot at it',v.join()==='true,false,true,7,false,false',v);
 await steps(p,60);ok(n+'holds fire with zombies in sight',await mag(p)===7,await mag(p));
 /* pointing at a head counts as pointing at that zombie */
 v=await p.evaluate(()=>{const S=__game.S;return[S.p.ang,Math.atan2(S.z[1].y-S.p.y,S.z[1].x-S.p.x)]});ok(n+'points at the feet, not the head',Math.abs(v[0]-v[1])<.01,v);
 /* a click between two shots is kept for a moment, at the spot that was clicked */
 q=await p.evaluate(()=>zAt(0));await p.evaluate(()=>{__game.S.cd=.15});const hp=await p.evaluate(()=>__game.S.z[0].hp);await p.mouse.move(...q);await p.mouse.down();await p.mouse.up();await p.mouse.move(q[0]+200,q[1]+200);await steps(p,30);v=await p.evaluate(()=>[__game.S.z[0].hp,__game.S.guns[0].mag]);ok(n+'early click still counts once',v[0]<hp&&v[1]===6,v);
 /* holding keeps firing, letting go stops */
 await p.mouse.move(...q);await p.mouse.down();await steps(p,60);const m1=await mag(p);await p.mouse.up();await steps(p,60);ok(n+'hold to keep firing',m1<5&&m1>0&&await mag(p)===m1,[m1,await mag(p)]);
 /* turns with the cursor while walking the other way */
 v=await p.evaluate(()=>at(__game.S.p.x-60,__game.S.p.y-12));await p.mouse.move(...v);await p.keyboard.down('d');await steps(p,10);await p.keyboard.up('d');v=await p.evaluate(()=>[Math.abs(__game.S.p.ang),__game.S.p.x]);ok(n+'aims left, walks right',v[0]>3&&v[1]>165,v);
 /* right click throws at the cursor, also while the left button is held */
 q=await p.evaluate(()=>{__game.S.gren=4;return at(__game.S.p.x,__game.S.p.y-72)});await p.mouse.move(...q);await p.mouse.down({button:'right'});await p.mouse.up({button:'right'});v=await p.evaluate(()=>{const S=__game.S,n=S.nades[0];return[S.gren,S.nades.length,n&&n.tx-S.p.x,n&&n.ty-S.p.y]});ok(n+'grenade lands at the cursor',v[0]===3&&v[1]===1&&Math.abs(v[2])<14&&v[3]<-45&&v[3]>-85,v);
 await p.mouse.down();await p.mouse.down({button:'right'});await p.mouse.up({button:'right'});ok(n+'both buttons',await p.evaluate(()=>__game.S.gren===2&&__game.mouse.down));await p.mouse.up();ok(n+'let go',!await p.evaluate(()=>__game.mouse.down));
 if(w===1280&&!cfg.twin){await p.evaluate(()=>{const S=__game.S;S.roundN=0;S.nades.length=0;S.boom.length=0});q=await p.evaluate(()=>zAt(1));await p.mouse.move(...q);await p.mouse.down();await steps(p,2);await p.evaluate(()=>{__game.render();__game.hud()});await p.screenshot({path:'mouse.png'});await p.mouse.up()}
 /* the game's own buttons don't shoot */
 await steps(p,30);await p.evaluate(()=>{const S=__game.S;S.reload=0;S.cd=0;S.guns[0].mag=8});await p.click('#bgren');await steps(p,20);v=[await mag(p),await p.evaluate(()=>__game.S.gren)];ok(n+'NADE button throws, no shot',v.join()==='8,1',v);
 /* R reloads, but not a full magazine, and not twice */
 await p.evaluate(()=>{__game.S.guns[0].mag=99});await p.keyboard.press('r');v=[await p.evaluate(()=>__game.S.reload)];await p.evaluate(()=>{__game.S.guns[0].mag=3});await p.keyboard.press('r');v.push(await p.evaluate(()=>__game.S.reload>0));await steps(p,20);const left=await p.evaluate(()=>__game.S.reload);await p.keyboard.press('r');v.push(await p.evaluate(()=>__game.S.reload)===left);await steps(p,300);v.push(await mag(p)>3);ok(n+'R reloads',v.join()==='0,true,true,true',v);
 /* auto reload off: a quiet moment waits for R, an empty gun doesn't, and a finger still gets both */
 v=await p.evaluate(()=>{const G=__game,S=G.S,m=G.mouse,w=S.guns[0],o=[];G.CFG.reload=false;S.z.length=0;w.mag=3;S.reload=0;steps(200);o.push(w.mag===3&&!(S.reload>0));w.mag=1;m.down=true;for(let i=0;i<90&&w.mag>0;i++)steps(1);o.push(w.mag===0&&S.reload>0);m.down=false;S.reload=0;w.mag=3;steps(1);o.push(!(S.reload>0));return o});await p.keyboard.press('r');v.push(await p.evaluate(()=>__game.S.reload>0));
 v.push(await p.evaluate(()=>{const G=__game,S=G.S;S.reload=0;S.guns[0].mag=3;G.mouse.touch=true;steps(60);const r=S.reload>0;G.mouse.touch=false;G.CFG.reload=true;return r}));ok(n+'auto reload off',v.join()==='true,true,true,true,true',v);await steps(p,300);
 /* pausing while holding doesn't leave the gun firing */
 await p.mouse.move(...q);await p.mouse.down();await steps(p,1);await p.keyboard.press('p');await p.mouse.up();const m2=await mag(p);await p.keyboard.press('p');await steps(p,40);ok(n+'pause lets go',await p.evaluate(()=>__game.mode)==='play'&&await mag(p)===m2,[m2,await mag(p)]);
 ok(n+'corner buttons stay in the corner',await p.evaluate(()=>!document.body.classList.contains('twin')&&document.body.classList.contains('mouse')));
 /* a finger takes over again */
 await p.touchscreen.tap(w/4,h/2);ok(n+'touch turns it off',await p.evaluate(t=>!__game.mouse.on&&document.body.classList.contains('twin')===t,!!cfg.twin));await p.context().close()}
/* the menus: Play with the mouse starts with it on, and the setting turns it off for good */
{const p=await open({mode:'night'});await p.evaluate(()=>__game.manual(false));await p.click('[data-a=settings]');await p.click('[data-a=keys]');ok('setting shown, on',await p.getAttribute('[data-t=mouse]','aria-checked')==='true');await p.click('[data-a=back]');await p.click('[data-a=back]');await p.click('[data-a=night]');await p.click('[data-a=start]');await p.waitForTimeout(300);let v=await p.evaluate(()=>[__game.mode,__game.mouse.on,__game.S.guns[0].mag===__game.S.guns[0].mag&&__game.mouse.down]);ok('Play with the mouse',v.join()==='play,true,false',v);
 await p.evaluate(()=>__game.manual(true));await p.reload();await p.waitForTimeout(300);await p.click('[data-a=settings]');await p.click('[data-a=keys]');await p.click('[data-t=mouse]');await p.click('[data-a=back]');await p.click('[data-a=back]');await p.click('[data-a=night]');await p.click('[data-a=start]');await p.waitForTimeout(300);await p.mouse.move(640,500);await p.mouse.down();v=await p.evaluate(()=>[__game.mode,__game.mouse.on,__game.joy.on,JSON.parse(localStorage.bu_cfg).mouse]);await p.mouse.up();ok('off means auto aim and a stick',v.join()==='play,false,true,false',v)}
/* a phone has no such setting */
{const c=await b.newContext({viewport:{width:393,height:739},hasTouch:true,isMobile:true}),p=await c.newPage();await p.goto(GAME);await p.waitForTimeout(300);await p.tap('[data-a=settings]');ok('no such settings on a phone',await p.$('[data-a=keys]')===null)}
console.log(bad.length?'BAD '+bad.join(' | '):'mouse fine','errors',JSON.stringify(er));await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
