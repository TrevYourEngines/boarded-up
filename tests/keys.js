// hidden keys: one for each place, on a hook off the direct way and never covered, the door on the boss's floor, and taking its prize by hand. Pictures key-*.png
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(w=393,h=739)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(()=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg','{"mode":"night","shake":false}'));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));p.setDefaultTimeout(4000);await p.goto(GAME);await p.waitForTimeout(250);
 /* a floor with its key, or a boss's floor, as you arrive */
 await p.evaluate(()=>{const G=__game;G.manual(true);window.floor=(f,key=true)=>{G.play();const S=G.S;S.keyFor=(f-1)/5|0;S.hid=f%5&&key?f:0;S.round=f-1;if(f>1)G.descend();else G.placeKey();S.p.inv=1e9;S.calm=99;S.sayT=S.roundN=S.warp=0;return S}});return p};
let p=await open(),v;
/* one key a place, on any of its four floors, over two nights */
v=await p.evaluate(()=>{const G=__game,o={per:{},on:{},none:[]};for(let t=0;t<40;t++){G.play();const S=G.S;let n=0;for(let f=1;f<=60;f++){if(f>1){S.round=f-1;G.descend()}if(S.hid===f&&!S.lost)o.none.push(S.at);if(S.lost){n++;const k=f%5;o.on[k]=(o.on[k]||0)+1}if(f%5===0){o.per[n]=(o.per[n]||0)+1;n=0}}}return o});
ok('one key a place',JSON.stringify(v.per)==='{"1":480}',v);ok('on any of the four floors',[1,2,3,4].every(k=>v.on[k]>50)&&!v.on[0],v);
/* every spot on every floor: a tile you can stand on under a far wall, off the direct way, and the key shows there */
v=await p.evaluate(()=>{const G=__game,o={few:[],wall:[],unseen:[],n:0};for(const[i,k]of G.ROUTE.entries()){if(i%5===4)continue;const had=new Set();for(let t=0;t<8;t++){const S=floor(i+1),l=G.keySpots(),W=G.MP.rows[0].length;S.job=null;S.lost=null;if(!l.length)o.few.push(k);for(const q of l)had.add(q.x+','+q.y);if(t===7&&had.size<3)o.few.push(k+' '+had.size);if(!t)for(const q of l){o.n++;if(G.WALK[(q.y/24|0)*W+(q.x/24|0)]||G.MP.rows[q.y/24|0][q.x/24|0]!=='.'||G.MP.rows[(q.y/24|0)-1][q.x/24|0]!=='#')o.wall.push(k);
  S.p.x=q.x;S.p.y=q.y+50;S.t=5;const cv=document.getElementById('cv'),shot=()=>{G.render();const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(cv,0,0);return g.getImageData(0,0,c.width,c.height).data};
  /* the same picture twice, with the key and without */
  S.hook={x:q.x/24|0,y:(q.y/24|0)-1};const a=shot();S.lost={x:q.x,y:q.y};const e=shot();S.lost=null;let d=0;for(let j=0;j<a.length;j+=4)if(Math.abs(a[j]-e[j])+Math.abs(a[j+1]-e[j+1])>12)d++;if(d<60)o.unseen.push([k,q.x/24|0,q.y/24|0,d])}}}return o});
ok('several spots on every floor',!v.few.length,v.few);ok('all on the floor',!v.wall.length,v.wall);ok('never covered',!v.unseen.length,v.unseen);const spots=v.n;
/* it is there to be seen, and the hook stays when it is gone */
v=await p.evaluate(()=>{const G=__game,S=floor(2),k=S.lost,cv=document.getElementById('cv');S.job=null;const pic=(t,y,on)=>{S.t=t;S.p.x=k.x;S.p.y=k.y+y;S.lost=on?k:null;G.render();return cv.toDataURL()};
 return{shows:pic(9,30,1)!==pic(9,30,0),hook:!!S.hook}});ok('the key itself shows',v.shows&&v.hook,v);
/* the door: always there on a boss's floor and nowhere else, clear of the stalls */
v=await p.evaluate(()=>{const G=__game,o={none:[],extra:[],near:[],far:[]};for(let t=0;t<25;t++)for(let f=1;f<=30;f++){const S=floor(f),e=S.vault;if(f%5){if(e)o.extra.push(f);continue}if(!e){o.none.push(f);continue}const m=S.mach;if(!m||!S.bench)o.none.push('stall '+f);for(const q of[S.bench,m,m&&m.ax&&{x:m.ax,y:m.y}])if(q&&Math.abs(q.x-e.x)<30&&Math.abs(q.y-e.y)<40)o.near.push(S.at);const W=G.MP.rows[0].length;if(G.FLOW[(e.y/24|0)*W+(e.x/24|0)]<0)o.far.push(f)}return o});
ok('a door on each boss floor, with the stalls',!v.none.length,v.none);ok('and on no other',!v.extra.length,v.extra);ok('clear of the stalls',!v.near.length,v.near);ok('within reach',!v.far.length,v.far);
/* picking it up, carrying it, a saved run, and losing it when the place is over */
v=await p.evaluate(()=>{const G=__game,o={};let S=floor(3);S.job=null;o.map=G.S.lost&&!document.body.textContent.includes('key');S.p.x=S.lost.x;S.p.y=S.lost.y+4;G.step();G.hud();o.got=[S.key,S.lost,S.log.key.join()].join();o.hud=!!document.querySelector('#perks .key');S.round=3;G.descend();o.keep=S.key&&!S.lost;G.loadRun('night');S=G.S;o.saved=S.key&&!S.lost&&S.hid===3;S.round=4;G.descend();o.boss=S.key&&!!S.vault;S.round=5;G.descend();o.next=[S.key,S.hid>5&&S.hid<10,S.vault].join();
 S=floor(2);G.saveRun();S.round=1;const k=S.hid;G.saveRun();G.loadRun('night');o.again=G.S.hid===k&&!G.S.key&&!!G.S.lost;return o});
ok('pick up, carry, save, lose',v.got==='true,,1,0,0'&&v.hud&&v.keep&&v.saved&&v.boss&&v.next==='false,true,'&&v.again,v);
/* a save from before there were keys */
v=await p.evaluate(()=>{const G=__game;floor(5);G.saveRun();const s=G.SAVES.night.s;delete s.key;delete s.hid;delete s.keyFor;delete s.log.key;G.loadRun('night');const S=G.S;return[S.key,!!S.vault,S.log.key.join(),S.round].join()});ok('an older save',v==='false,true,0,0,0,4',v);
/* the daily run hides it in the same place for everyone */
v=await p.evaluate(()=>{const G=__game,run=()=>{G.startDaily();const S=G.S,o=[S.hid,S.lost&&[S.lost.x,S.lost.y]];for(let f=2;f<=10;f++){S.round=f-1;G.descend();o.push(S.hid,S.lost&&[S.lost.x,S.lost.y],S.vault&&S.vault.x)}return JSON.stringify(o)};return[run(),run()]});ok('the same every time on one day',v[0]===v[1],v);
/* the door by hand */
const stand=(key,phase,guns,c={})=>p.evaluate(([key,phase,guns,c])=>{const G=__game,S=floor(5);S.guns=guns;S.cur=0;S.c=c;S.key=key;S.phase=phase;S.z.length=0;S.p.x=S.vault.x;S.p.y=S.vault.y+8;S.deal=0;G.render();G.hud()},[key,phase,guns,c]);
const use=()=>p.$eval('#use',e=>e.hidden?'':e.innerText.replace(/\s+/g,' ')+'|'+e.className),two=[{id:'smg',mag:3},{id:'bolt',mag:5,m:{ext:1}}];
const at=()=>p.evaluate(()=>{const G=__game,S=G.S;return[G.mode,S.p.hp+'/'+S.p.maxHp,S.guns.map(w=>w.id+Object.keys(w.m||{})).join(' '),S.key,S.vault.used,S.log.key.slice(1)].join()});
await stand(false,'exit',two);ok('locked without the key',/^Locked door.*earlier floor\|no$/.test(await use()),await use());await p.screenshot({path:'key-door.png'});await p.tap('#use');ok('and stays shut',(await at()).startsWith('play'));
await stand(true,'fight',two);ok('not during the fight',/Clear the floor first\|no$/.test(await use()),await use());
await stand(true,'exit',two);await p.tap('#use');await p.waitForTimeout(400);ok('opens',(await at()).startsWith('shop'));ok('has no prices',!/\$/.test(await p.textContent('#ov')));await p.screenshot({path:'key-prize.png'});
await p.tap('[data-a=leave]');ok('Leave keeps the key',await at()==='play,100/100,smg boltext,true,false,0,0',await at());
await p.tap('#use');await p.waitForTimeout(400);await p.tap('[data-w="1"]');ok('no second Extended mag',await p.$eval('[data-c=ext]',e=>e.disabled));await p.tap('[data-c=sight]');await p.tap('[data-a=take]');ok('an attachment on the gun you chose',await at()==='play,100/100,smg boltext,sight,false,true,1,0',await at());
await p.evaluate(()=>{__game.render();__game.hud()});ok('one prize',/^Open door.*\|no$/.test(await use()),await use());await p.screenshot({path:'key-open.png'});
await stand(true,'exit',two);await p.tap('#use');await p.waitForTimeout(400);await p.tap('[data-c=hearty]');await p.tap('[data-a=take]');ok('or 25 more full health',await at()==='play,125/125,smg boltext,false,true,0,1',await at());
await stand(true,'exit',two,{glass:1});await p.tap('#use');await p.waitForTimeout(400);ok('Glass jaw caps it',await p.$eval('[data-c=hearty]',e=>e.disabled&&/Glass jaw/.test(e.textContent)));await p.keyboard.press('KeyP');
v=await p.evaluate(()=>{const S=floor(8);S.points=9e3;__game.openShop();const t=document.querySelector('#ov').textContent;__game.closeShop();return/\$/.test(t)&&!/Behind/.test(t)});ok('the shop is itself afterwards',v);
/* fits every size, with two guns that hold a lot */
for(const[w,h]of[[320,568],[375,553],[393,739],[667,331],[844,390]]){p=await open(w,h);await stand(true,'exit',[{id:'lmg',mag:3,m:{grip:1,ext:1}},{id:'semi',mag:5,m:{ext:1,crit:2}}]);await p.evaluate(()=>__game.openVault());await p.waitForTimeout(100);
 const o=await p.evaluate(()=>{const f=[...document.querySelectorAll('#ov .card,#ov button')],t=document.getElementById('take').getBoundingClientRect(),o=f.filter(e=>{const r=e.getBoundingClientRect();return r.left<0||r.right>innerWidth||e.scrollWidth>e.clientWidth+1}).map(e=>e.textContent);const l=document.querySelectorAll('#ov .card')[4].getBoundingClientRect();return{o,over:Math.round(l.bottom-t.top)}});ok(`fits ${w}x${h}`,!o.o.length&&o.over<=(4),o);console.log(w+'x'+h,'last card below the bar by',o.over);await p.screenshot({path:`key-${w}x${h}.png`});await p.context().close()}
for(const m of bad)console.log('BAD',m);console.log(bad.length?'':'all ok, '+spots+' spots','errors',er);await b.close();if(bad.length||er.length)process.exit(1)})().catch(e=>{console.error(e.stack);process.exit(1)})
