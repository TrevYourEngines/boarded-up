const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];const U=GAME;
const mk=async(cfg,vp={width:393,height:739})=>{const c=await b.newContext({viewport:vp,hasTouch:true});await c.addInitScript(x=>localStorage.getItem('bu_cfg')||localStorage.setItem('bu_cfg',x),JSON.stringify(cfg));const p=await c.newPage();p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.goto(U);await p.waitForTimeout(500);return p};
// each card in a small controlled scene
const p=await mk({mode:'night',map:'hospital'});
console.log(await p.evaluate(()=>{const G=__game,o={};window.FW=null;G.manual(true);
 const fresh=(...cs)=>{G.play();G.loadMap('hospital');const S=G.S;S.rooms=[true,true,true,true];window.FW=G.WINS.find(q=>q.room===0);for(const w of G.WINS){w.boards=6;w.fix=0;w.trap=0}G.grid();G.flow(true);S.round=5;S.phase='fight';S.left=0;S.p.x=8*24;S.p.y=20*24;S.guns=[{id:'semi',mag:10,up:false},{id:'smg',mag:3,up:false}];S.p.ang=0;for(const c of cs)G.takeCard(c);S.keepZ=1;return S};
 const zed=(S,dx,dy,hp=1e5)=>{S.left=0;S.phase='fight';G.spawnZ();const z=S.z[S.z.length-1];Object.assign(z,{st:'hunt',w:null,x:S.p.x+dx,y:S.p.y+dy,hp,max:hp,sp:30});return z};
 const run=(n,dx=0,dy=0)=>{G.joy.on=true;G.joy.dx=dx;G.joy.dy=dy;for(let i=0;i<n&&G.mode==='play';i++){G.S.phase='fight';G.step()}G.joy.on=false};
 const hit=(...c)=>{const S=fresh(...c),z=zed(S,80,0);if(c.includes('mark')===false)z.hp-=1;S.p.hp=1e3;run(3);return Math.round(1e5-(c.includes('mark')?0:1)-z.hp)};
 o.shot={plain:hit(),glass:hit('glass'),mark:hit('mark')};{const S=fresh('point'),z=zed(S,40,0);z.hp--;run(3);o.shot.point=Math.round(1e5-1-z.hp)}
 {const S=fresh('last'),z=zed(S,80,0);z.hp--;S.guns[0].mag=1;run(2);o.shot.last=Math.round(1e5-1-z.hp)}
 {const S=fresh('slip'),z=zed(S,-90,0);z.hp--;S.run=5;run(3,-.01,-1);o.shot.slip=Math.round(1e5-1-z.hp)}
 {const S=fresh('swap');G.swap();G.swap();o.swap=S.guns.map(g=>g.mag).join()}
 {const S=fresh('swap','last'),z=zed(S,80,0);z.hp--;S.cur=1;G.swap();S.cd=0;run(2);o.pairSwap=Math.round(1e5-1-z.hp)}
 {const S=fresh('oil');run(60,1,0);const z=zed(S,-30,0);const a=fresh();o.oil=S.oil.length}
 {const sp=c=>{const S=fresh(...c);S.oil=c.length?[...Array(20)].map((_,i)=>({x:S.p.x+40+i*10,y:S.p.y,t:9,f:0})):[];const z=zed(S,100,0);z.sp=60;const x=z.x;S.guns[0].mag=0;S.guns[1].mag=0;S.reload=9;run(40);return Math.round(x-z.x)};o.pace=[sp([]),sp(['oil'])]}
 {const S=fresh('oil','arc');S.oil=[{x:S.p.x+80,y:S.p.y,t:5,f:0}];const z=zed(S,80,0,10),q=zed(S,95,0,1000);S.p.hp=1e3;run(4);const a=q.hp;run(60);o.arc=[a,Math.round(q.hp)]}
 {const S=fresh('shove');G.loadMap('d1');S.open={};G.grid();S.p.x=13.6*24;S.p.y=6*24;G.flow(true);const z=zed(S,-30,0),x=z.x;S.reload=9;run(12,1,0);o.shove=[Math.round(x-z.x),z.stun>0]}
 {const S=fresh('miss');const z=zed(S,20,0);S.reload=9;z.atk=.02;z.cd=0;z.x+=30;run(3);o.miss=z.stun>0}
 {const S=fresh('fresh');S.p.hp=50;run(2);o.fresh=S.p.hp}
 {const v=c=>{const S=fresh(...c);S.p.hp=30;S.p.x=4*24;const x=S.p.x;run(30,1,0);return Math.round(S.p.x-x)};o.adren=[v([]),v(['adren'])]}
 {const S=fresh('pins');S.pinT=11.99;run(2,1,0);const n=S.nades.length;run(60);o.pins=[n,S.nades.length]}
 Object.defineProperty(window,'w',{get:()=>FW});const tear=(c,bd)=>{const S=fresh(...c);for(const q of G.WINS)q.boards=bd;const z=zed(S,0,0,1000);Object.assign(z,{st:'tear',w,slot:0,t:.01,x:w.cx-w.nx*13,y:w.cy-w.ny*6});S.p.x=20*24;S.p.y=18*24;run(3);const r=[z.hp,w.boards];return r};
 o.wire=tear(['wire'],6);o.nail=tear(['nail'],1);o.nailwire=tear(['nail','wire'],1);
 {const S=fresh('reach');w.boards=2;S.p.x=w.cx+w.nx*60;S.p.y=w.cy+w.ny*60;run(50);o.reach=w.boards}
 {const S=fresh('nurse');w.boards=2;S.p.hp=50;S.p.hurtT=0;S.p.x=w.cx+w.nx*24;S.p.y=w.cy+w.ny*24;run(50);o.nurse=S.p.hp}
 {const f=(...c)=>{const S=fresh(...c);w.boards=2;S.p.x=w.cx+w.nx*24;S.p.y=w.cy+w.ny*24;run(90);return w.boards};o.quick=[f(),f('quick')]}
 {const S=fresh('pad','pad');S.p.inv=0;G.hurtP(40,0);o.pad=S.p.hp}
 {const S=fresh('pack','pack');o.pack=S.gren}
 {const S=fresh('hunt');S.p.hp=50;S.guns[0].mag=1;G.killZ({k:'hound',x:S.p.x+90,y:S.p.y,face:2});o.huntKill=[S.p.hp,S.guns[0].mag]}
 {fresh('keys');let n=0,d=0;for(let i=0;i<200;i++){const h=G.dealCards();n+=h.length;d+=new Set(h).size}o.greedy=[n/200,d/200]}
 {const S=fresh('dice');const a=S.guns[0].id;G.descend();o.dice=[S.guns.length,S.guns[0].up,S.guns[0].id!==a,S.guns[0].id!=='pistol']}
 {const S=fresh('cut');const z=zed(S,0,0);Object.assign(z,{st:'climb',w,t:.01,ox:w.cx,oy:w.cy});run(2);o.cut=z.limp>0}
 {const heal=c=>{const S=fresh(...c);for(const q of G.WINS)q.boards=6;S.p.hp=20;S.p.hurtT=0;run(180);return Math.round(S.p.hp)};o.heal3s={none:heal([]),dress:heal(['dress']),safe:heal(['safe'])}}
 {const S=fresh('mag');S.guns[0].mag=0;S.reload=.01;const z=zed(S,80,0);run(60);o.mag=10-S.guns[0].mag;const T=fresh();T.guns[0].mag=0;T.reload=.01;zed(T,80,0);run(60);o.magPlain=10-T.guns[0].mag}
 {const S=fresh('bang');S.gren=1;for(let i=0;i<5;i++)zed(S,60+i*3,-60,5);G.explode(S.p.x+66,S.p.y-60);o.bang=S.gren}
 {const S=fresh('hearty','hearty');o.hearty=S.p.maxHp;G.takeCard('glass');o.glass=S.p.maxHp}
 {const S=fresh('drain');S.p.hp=10;S.kills=7;G.killZ(zed(S,200,0));o.drain=S.p.hp}
 {const S=fresh('wind');S.p.inv=0;G.hurtP(999,0);o.wind=[G.mode,S.p.hp]}
 {const S=fresh('hunt');S.packs=2;S.packT=.1;S.open={a:1,b:1,c:1,d:1};G.grid();G.flow(true);run(400);o.hunt=[S.packs,S.z.filter(z=>z.k==='hound').length]}
 return JSON.stringify(o)}));
// deck: 300 random runs of picks to round 60
console.log('deck',await p.evaluate(()=>{const G=__game;let bad=0,noGun=0,curse=0,n=0,types={},seen=new Set();for(let t=0;t<200;t++){G.play();const S=G.S;for(let r=1;r<=60;r++){S.round=r;const h=G.dealCards();n++;const L=S.c.keys?4:3;if(h.length!==L||new Set(h).size!==L)bad++;if(S.guns.every(g=>g.id==='pistol')&&r<3&&!h.includes('gun'))noGun++;const f=h.map(k=>G.CARDS[k][0]);if(f.includes('x')){curse++;if(r<3)bad++}types[f.sort().join('')]=(types[f.sort().join('')]||0)+1;const k=h[Math.random()*h.length|0];h.forEach(k=>{const c=G.card(k);if(!c[1]||!c[2])bad++});seen.add(k);G.takeCard(k)}}return JSON.stringify({hands:n,bad,noGun,curse,types,distinct:seen.size,of:Object.keys(G.CARDS).length})}));
// real taps: play, finish a round, see cards, take one
const s=await mk({mode:'night',map:'hotel'},{width:360,height:640});await s.screenshot({path:'n4.png'});await s.evaluate(()=>{const S=__game;});const l=await mk({mode:'night',map:'hotel'},{width:844,height:390});await l.screenshot({path:'n5.png'});
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
