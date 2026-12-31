// auto aim: the turn to a zombie outside the beam, the wait to lock on, misses from afar, what attachments take away, and that twin sticks have neither
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:739}}),er=[],bad=[];p.on('pageerror',e=>er.push(e.message));const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))},near=(a,c,e=.03)=>Math.abs(a-c)<=e;
await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"classic","map":"hotel"}'));await p.goto(GAME);await p.waitForTimeout(250);
/* a long straight hall with every door open, no spawns, and zombies that stand still where they are put */
await p.evaluate(()=>{const G=__game;G.manual(true);window.field=(m,id='semi')=>{G.play();const S=G.S;S.round=5;S.phase='calm';S.calm=1e9;S.p.inv=1e9;S.guns=[{id,mag:999,m}];for(const k in G.DOORS)S.open[k]=true;G.grid();S.p.x=156;S.p.y=540;G.flow(true);return S};
window.put=(S,x,y)=>{const z=G.mkZ();Object.assign(z,{st:'hunt',x:S.p.x+x,y:S.p.y+y,hp:1e9,max:1e9,sp:0,kx:0,ky:0,stuck:0,unseen:0,w:G.WINS[0]});S.z.push(z);return z}});
let v=await p.evaluate(()=>{const G=__game,f=(m,d)=>[G.lockTime({id:'ar',m},d*24),G.missChance({id:'ar',m},d*24)];return[f(0,2),f(0,5),f(0,8),f(0,12),f({sight:1},8),f({grip:1},8),f({crit:1},8),f({sight:1,grip:1},8),f({sight:2,grip:1},8)]});
ok('close is instant and exact',v[0][0]===0&&v[0][1]===0,v);ok('grows with distance, to a limit',v[1][0]>0&&v[1][0]<v[2][0]&&v[2][0]===v[3][0]&&v[1][1]<v[2][1]&&v[2][1]===v[3][1],v);
ok('a sight takes half, a second one all, grip and Headhunter nothing',[0,1].every(i=>near(v[4][i],v[2][i]/2,1e-9)&&v[5][i]===v[2][i]&&v[6][i]===v[2][i]&&v[7][i]===v[4][i]&&v[8][i]===0),v);
/* played out: steps until the first shot at a zombie straight above, then at a second one after the first is gone */
const first=(m,d,twin,turn=0)=>p.evaluate(([m,d,twin,turn])=>{const G=__game,S=field(m);G.CFG.twin=twin;if(twin){G.aim.on=true;G.aim.dx=0;G.aim.dy=-1}S.p.ang=-Math.PI/2+turn;const z=put(S,0,-d*24),n0=S.guns[0].mag,f=()=>{const n=S.guns[0].mag;let i=0;while(S.guns[0].mag===n&&i<200){z.x=S.p.x;z.y=S.p.y-d*24;G.step();i++}return i};const a=f();const o=[a,S.target===z,S.p.ang];G.CFG.twin=false;G.aim.on=false;return o},[m,d,twin,turn]);
v=[await first(null,2,false),await first(null,6,false),await first({sight:1},6,false),await first({sight:2,grip:1},6,false),await first(null,6,true)];
ok('fires at once up close',v[0][0]===1,v);ok('waits from afar',near(v[1][0]/60,.4*4/6,.04),v);ok('half with a sight',near(v[2][0]/60,.2*4/6,.04),v);ok('at once with both',v[3][0]===1,v);ok('twin sticks never wait',v[4][0]===1,v);ok('ends up on target',v.every(q=>q[1]&&near(q[2],-Math.PI/2,.001)),v);
/* the turn: a full one takes two thirds of a second, the wait starts after it, a grip makes it half as fast again and a sight doesn't, and the gun never jumps */
const H=Math.PI/2,both={sight:2,grip:1};v=[await first(null,2,false,H),await first(null,2,false,-2*H*.99),await first({grip:1},2,false,H),await first({sight:2},2,false,H),await first(null,6,false,2*H*.99),await first(both,6,true,H)].map(q=>q[0]/60);
ok('turns first',near(v[0],1/6)&&near(v[1],1/3)&&near(v[2],1/9)&&near(v[3],1/6)&&near(v[4],145/540+.4*4/6,.05)&&v[5]<.02,v);
v=await p.evaluate(()=>{const G=__game,S=field();S.p.ang=Math.PI/2;put(S,0,-100);let m=0;for(let i=0;i<90;i++){const a=S.p.ang;G.step();m=Math.max(m,Math.abs(Math.atan2(Math.sin(S.p.ang-a),Math.cos(S.p.ang-a))))}return[m,S.p.ang]});ok('never jumps',v[0]<3*Math.PI/60+.001&&near(v[1],-H,.03),v);
/* stays on its zombie until another is clearly closer */
v=await p.evaluate(()=>{const G=__game,S=field({sight:2}),a=put(S,0,-100),o=[],go=()=>{G.step();o.push(S.target===a?'a':S.target?'b':'')};go();const b2=put(S,0,-80);const hold=()=>{a.x=S.p.x;a.y=S.p.y-100};hold();go();b2.x=S.p.x;b2.y=S.p.y-50;hold();go();return o});ok('stays, then switches',v.join('')==='aab',v);
/* counted over many shots at eight steps */
const wides=(m,twin)=>p.evaluate(([m,twin])=>{const G=__game,S=field(m,'ar');G.CFG.twin=twin;if(twin){G.aim.on=true;G.aim.dx=0;G.aim.dy=-1}const z=put(S,0,-190);let n=0,hit=0;for(let i=0;i<60000&&n<900;i++){z.x=S.p.x;z.y=S.p.y-190;z.kx=z.ky=0;const g=S.guns[0].mag,h=z.hp;G.step();if(S.guns[0].mag<g){n++;if(z.hp<h)hit++}}G.CFG.twin=false;G.aim.on=false;return[n,1-hit/n]},[m,twin]);
v=[await wides(null,false),await wides({sight:1},false),await wides({sight:2,grip:1},false),await wides(null,true)];ok('misses',v[0][0]===900&&near(v[0][1],.25,.06)&&near(v[1][1],.125,.05)&&v[2][1]===0&&v[3][1]===0,v);
/* each gun misses in its own way: slow and true ones least, and the shotguns never */
v=await p.evaluate(()=>{const G=__game,o={};for(const id in G.GUNS)o[id]=G.missChance({id},G.GUNS[id].rng*24);return o});
ok('guns differ',v.bolt<=v.magnum&&v.magnum<v.semi&&v.semi<v.pistol&&v.pistol<v.ar&&v.ar<v.smg&&v.magnum<v.pistol/3&&v.pump===0&&v.auto===0,v);
/* a save in the middle of a lock holds no zombie, and the cards only speak of auto aim to those who use it */
v=await p.evaluate(()=>{const G=__game,S=field();put(S,0,-190);G.step();G.saveRun();const s=JSON.stringify(G.SAVES);const a=G.card('sight')[2],c=(G.CFG.twin=true,G.card('sight')[2]);G.CFG.twin=false;return[!!S.lock.z,s.includes('"lock"'),/auto aim/i.test(a),/auto aim/i.test(c),/auto aim/i.test(G.card('ext')[2])]});
/* a grip helps those who aim by hand with pace instead, and says so */
let h=await p.evaluate(()=>{const G=__game,f=()=>[G.steadied({id:'semi',m:{grip:1}}),G.steadied({id:'smg',m:{grip:1}}),G.steadied({id:'smg'}),G.card('grip')[2]],a=f();G.CFG.twin=true;const b=f();G.CFG.twin=false;return[a,b]});
ok('grip by hand',near(h[0][0],1.15,1e-9)&&h[0][1]===1&&near(h[1][0],1.25,1e-9)&&near(h[1][1],1.1,1e-9)&&h[1][2]===1&&/turns 50% faster/.test(h[0][3])&&/10% faster/.test(h[1][3])&&!/auto aim/i.test(h[1][3]),h);
ok('save and cards',v.join()==='true,false,true,false,false',v);
console.log(bad.length?'BAD '+bad.join(' | '):'lock-on fine','errors',JSON.stringify(er));await b.close();process.exit(bad.length||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
