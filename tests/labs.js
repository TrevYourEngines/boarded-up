// the labs, floors 26 to 30: test tubes, Subject Forty and its trials, the tape on the roof, the microphone, and the way into the second night. Pictures labs-*.png
const {GAME,chromium}=require('./lib'),BOT=require('./bot.js');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
const open=async(w=393,h=739,store={})=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true});await c.addInitScript(s=>{localStorage.setItem('bu_cfg','{"mode":"night","shake":false}');for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]))},store);const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));p.setDefaultTimeout(4000);await p.goto(GAME);await p.waitForTimeout(250);
 await p.evaluate(()=>{const G=__game;G.manual(true);
  /* on floor f, just arrived, and nothing can hurt you */
  window.floor=f=>{G.play();const S=G.S;S.round=f-1;G.descend();S.calm=0;S.job=null;S.p.inv=1e9;return S};
  window.run=(n,f)=>{const S=G.S;for(let i=0;i<n*60;i++){S.p.inv=9;S.p.hp=S.p.maxHp;G.step();if(f&&f(S,i))return i/60}return-1};
  window.quiet=()=>{for(const z of G.S.z)if(z.k!=='boss')z.dead=true}});return p};
const p=await open();let v;

/* the way there */
v=await p.evaluate(()=>{const o=[];for(let t=0;t<12;t++){__game.play();const S=__game.S,l=[];for(let r=25;r<32;r++){S.round=r;__game.descend();l.push(S.at)}o.push(l)}return o});
ok('five lab floors, the test chamber last, then the kitchen',v.every(l=>new Set(l.slice(0,5)).size===5&&l.slice(0,5).every(k=>k[0]==='l')&&l[4]==='l5'&&l[5]==='d2'&&/^d/.test(l[6])),v);
/* every open tile can be reached with all tubes standing, and nothing for sale stands behind glass */
v=await p.evaluate(()=>{const G=__game,o=[];for(let t=0;t<8;t++)for(let f=26;f<=30;f++){const S=floor(f),W=G.MP.rows[0].length;G.flow(true);const cut=[...G.WALK].filter((w,i)=>!w&&G.FLOW[i]<0&&G.MP.rows[i/W|0][i%W]==='.').length;if(cut)o.push([S.at,'cut off',cut]);for(const q of[S.mach,S.bench,S.vault,S.lost])if(q)for(const u of S.tubes||[])if(Math.abs(q.x-u.x)<u.w*12+4&&q.y<u.y&&q.y>u.y-60)o.push([S.at,'hidden',q.x/24|0,q.y/24|0])}return o});
ok('all of it can be reached',!v.length,v.slice(0,4));
/* a tube: solid, lights up, lets shots in, bursts after two seconds. Its zombie is one of the floor's, not an extra */
v=await p.evaluate(()=>{const G=__game,S=floor(27),W=G.MP.rows[0].length,at=q=>q.ty*W+q.tx,all=S.tubes.filter(q=>q.st===0),solid=all.every(q=>G.WALK[at(q)]);run(3,()=>S.phase==='fight');S.spawnT=1e9;S.guns=[{id:'pistol',mag:0}];const left=S.left;const t0=run(20,()=>S.tubes.some(q=>q.st===1));const q=S.tubes.find(q=>q.st===1),o={solid,left:left-S.left,z:q.z&&q.z.st,shut:!!G.WALK[at(q)]};S.guns=[];S.guns=[{id:'pistol',mag:0}];S.reload=99;o.t=run(5,()=>{S.reload=99;return q.st===2});o.open=!G.WALK[at(q)];o.hunt=S.z.some(z=>z.st==='hunt');G.render();return o});
ok('a tube bubbles, then bursts',v.solid&&v.left===1&&v.z==='tube'&&v.shut&&v.t>1.8&&v.t<2.2&&v.open&&v.hunt,v);
/* shot early: your gun goes for it by itself, and the glass counts double */
v=await p.evaluate(()=>{const G=__game,o={};const go=hp=>{const S=floor(27),q=S.tubes.find(q=>q.st===0);run(3,()=>S.phase==='fight');S.spawnT=1e9;for(const u of S.tubes)if(u!==q)u.st=3;run(20,()=>q.st===1);const z=q.z;S.tubeT=1e9;S.p.x=q.x;for(const d of[60,72,84,96]){S.p.y=q.y+d;if(!G.WALK[G.tile(S.p.x,S.p.y)])break}z.hp=z.max=hp;S.guns=[{id:'ar',mag:30}];S.reload=0;S.p.ang=-Math.PI/2;q.t=q.T=9;let first=0;const X=S.p.x,Y=S.p.y;const t=run(4,()=>{S.p.x=X;S.p.y=Y;if(!first&&z.hp<hp)first=hp-z.hp;return z.dead});run(.1);return[t,first,q.st,S.z.filter(z=>!z.dead).length]};o.kill=go(100);o.hit=go(1e5)[1];o.ar=G.GUNS.ar.dmg;return o});
ok('killed in the glass',v.kill[0]>=0&&v.kill[2]===2&&v.kill[3]===0,v);ok('double damage',v.hit===v.ar*2||v.hit>v.ar*1.9,v);
await p.evaluate(()=>{const S=floor(29);run(20,()=>S.tubes.some(q=>q.st===1));S.sayT=0;__game.hud();__game.render()});await p.screenshot({path:'labs-tubes.png'});

/* Subject Forty: three trials in order, two tubes kept for the last one, and the leap lands where the ring was */
v=await p.evaluate(()=>{const G=__game,S=floor(30),o={line:[],modes:{},left:[],off:0};run(30,()=>!!S.boss);const z=S.boss;o.b=z.b;S.guns=[{id:'pistol',mag:0}];const see=()=>{quiet();S.reload=99;if(z.mode)o.modes[z.mode]=1;if(S.pa&&S.sayT>0&&!o.line.includes(S.line))o.line.push(S.line);if(z.mode==='leap'){o.to=[z.mx,z.my];o.fly=1}else if(o.fly){o.fly=0;o.off=Math.max(o.off,Math.hypot(z.x-o.to[0],z.y-o.to[1]))}};
 for(const f of[1,.6,.3]){z.hp=z.max*f;run(25,see);o.left.push(S.tubes.filter(q=>q.st===0).length)}o.wall=!!G.WALK[G.tile(z.x,z.y)];G.render();return o});
ok('three trials',v.b===7&&v.line.length===3&&/one/.test(v.line[0])&&/two/.test(v.line[1])&&/three/.test(v.line[2]),v);ok('it throws, heaves and leaps',['rip','heave','leap'].every(k=>v.modes[k]),v);ok('two tubes kept for the last',v.left[0]===2&&v.left[1]===2&&v.left[2]===0,v);ok('lands on its ring',v.off<30&&!v.wall,v);
/* walking in a circle doesn't dodge it: the leap aims ahead */
v=await p.evaluate(()=>{const G=__game,S=floor(30);run(30,()=>!!S.boss);const z=S.boss;z.hp=z.max*.6;S.guns=[{id:'pistol',mag:0}];let n=0,near=0,was='';run(25,(S,i)=>{quiet();S.reload=99;G.joy.on=true;const a=i/60*1.2;G.joy.dx=Math.cos(a);G.joy.dy=Math.sin(a);if(was==='leap'&&z.mode==='land'){n++;if(Math.hypot(S.p.x-z.x,S.p.y-z.y)<60)near++}was=z.mode});G.joy.on=false;return[n,near]});
ok('leaps ahead of you',v[0]>=3&&v[1]>=v[0]*.5,v);
/* it dies, the microphone keeps the way up shut, and what you say is heard on floor 31 and by the next run */
v=await p.evaluate(()=>{const G=__game,S=floor(30),o=[];run(30,()=>!!S.boss);run(2);S.boss.hp=1;G.killZ(S.boss);run(60,()=>{quiet();return G.mode==='cards'});G.pickCard();o.push(S.phase,!!S.open.a,!!S.mic);S.p.x=S.mic.x;S.p.y=S.mic.y+20;G.step();o.push(G.mode,document.querySelectorAll('[data-r]').length);G.record(3);o.push(G.mode,!!S.open.a);S.round=30;G.descend();o.push(S.at,/forty/.test(S.line));G.play();o.push(/forty/.test(G.S.line));return o});
ok('the microphone',JSON.stringify(v)===JSON.stringify(['exit',false,true,'end',4,'play',true,'d2',true,true]),v);

/* the second night: doorways three wide, some gowns, slower growth */
v=await p.evaluate(()=>{const G=__game,open=()=>[...G.WALK].filter(x=>!x).length;const o={};G.loadMap('d2');G.play();G.S.at='d2';const n=f=>{const S=floor(f);S.at='d2';G.loadMap('d2',f>30);G.grid();return open()};o.wide=[n(5),n(31)];floor(31);o.gown=0;for(let i=0;i<300;i++){G.S.round=31;if(G.mkZ().k==='patient')o.gown++}G.S.round=3;o.early=0;for(let i=0;i<300;i++)if(G.mkZ().k==='patient')o.early++;const h=r=>G.MODES.night.hp(r);o.grow=[h(25)/h(24),h(27)/h(26),h(40)/h(39)];return o});
ok('wider doorways',v.wide[1]>v.wide[0]+3,v);ok('gowns',v.gown>50&&v.gown<130&&!v.early,v);ok('10% a floor past the tower',Math.abs(v.grow[1]-1.1)<.02&&Math.abs(v.grow[2]-1.1)<.02&&v.grow[0]>1.12,v);

/* a run saved on floor 28 by an older version, when that was the hotel again, goes on in the labs */
v=await p.evaluate(()=>{const G=__game;G.play();const S=G.S;for(const r of[20,26]){S.round=r;S.phase='exit';G.descend()}G.saveRun();return JSON.parse(localStorage.bu_save)});v.night.s.at='d6';
{const q=await open(393,739,{bu_save:v});const o=await q.evaluate(()=>{const G=__game;G.loadRun('night');for(let i=0;i<300;i++){G.S.p.inv=9;G.step()}return[G.S.round,G.S.at,!!G.S.tubes]});ok('an old save',(o[0]===27||o[0]===26)&&/^l[1-4]/.test(o[1])&&o[2],o)}

/* a bot goes from the roof's elevator to the second night without getting stuck */
await p.evaluate(BOT);v=await p.evaluate(()=>{const G=__game,S=floor(26),o=[];S.guns=[{id:'lmg',up:true,mag:100}];let t=0;for(let i=0;i<60*900&&S.round<31;i++){if(G.mode==='cards'){G.pickCard(S.hand[0]);continue}if(G.mode==='end'){G.record(0);continue}if(G.mode==='risk'){document.querySelector('[data-k=""]')?.click();if(G.mode==='risk')G.takeRisk('');continue}if(G.mode!=='play'){o.push(G.mode);break}/* it would never put the fuse down to shoot, and here it can't die */if(S.job&&S.job.k==='fuse')S.job=null;const[a,b]=BOT.move(i);G.joy.on=true;G.joy.dx=a;G.joy.dy=b;S.p.inv=9;S.p.hp=S.p.maxHp;S.guns[0].id='lmg';for(const z of S.z)if(z.st==='hunt'&&z.hp>400&&i%30===0)z.hp-=200;G.step();if(i%600===0){G.render();G.hud()}t=i/60}return[S.round,S.at,t|0,...o]});
ok('a bot walks through',v[0]===31&&v[1]==='d2',v);

/* the three screens fit, and ask for one tap each */
for(const[w,h]of[[320,568],[393,739],[667,331],[1280,800]]){const q=await open(w,h);for(const f of[25,30]){await q.evaluate(f=>{const S=floor(f);S.phase='exit';S.mic=null;S.left=0;__game.S.z.length=0;const M=__game.MP;S.mic={x:M.mic[0]*24,y:M.mic[1]*24,t:0,done:false,side:0};S.p.x=S.mic.x;S.p.y=S.mic.y+20;__game.step()},f);
 for(const s of f===25?[0,1]:[0]){if(s)await q.evaluate(()=>__game.record(0));await q.waitForTimeout(60);const o=await q.evaluate(()=>[__game.mode,[...document.querySelectorAll('#ov h1,#ov p,#ov button')].filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>innerWidth+1}).length]);ok(`screen ${f}.${s} at ${w}`,o[0]==='end'&&!o[1],o);await q.screenshot({path:`labs-end-${f}-${s}-${w}.png`})}}await q.context().close()}
console.log(bad.length?'BAD '+bad.join('\n BAD '):'all ok','errors',er);await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
