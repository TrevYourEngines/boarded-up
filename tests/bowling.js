// the bowling alley: a full rack behind every lane, pins that fall when someone walks into them, and pins that never get in the way
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[];let bad=0;const ok=(k,v,x='')=>{if(!v)bad++;console.log(v?'ok ':'BAD',k,JSON.stringify(x))};
const p=await b.newPage({viewport:{width:393,height:739}});p.on('pageerror',e=>er.push(e.stack.slice(0,300)));await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));await p.goto(GAME);await p.waitForFunction(()=>window.__game);
for(const[k,n]of[['d6',3],['d6m',3],['d6s',2]]){const r=await p.evaluate(k=>{const G=__game;G.manual(true);const set=()=>{G.play();const S=G.S;S.at=k;G.loadMap(k);S.open={};S.rooms=G.MP.rooms.map(()=>true);S.job=null;S.flood=null;G.grid();S.phase='fight';S.round=8;S.left=1;S.spawnT=1e9;return S};
 const down=()=>G.PINS.filter(q=>q.down).length,o={};let S=set();const w=G.WINS.filter(q=>q.ny>0&&q.room===0);o.lanes=w.length;o.pins=G.PINS.length;
 S.p.x=w[0].cx;S.p.y=w[0].cy+90;G.flow(true);for(let i=0;i<30;i++)G.step();o.still=down();
 G.joy.on=true;G.joy.dx=0;G.joy.dy=-1;let t=0;for(;t<120&&S.p.y>w[0].cy+24;t++)G.step();G.joy.on=false;o.walked=down();o.t=t;
 for(let i=0;i<120;i++)G.step();o.rest=G.PINS.every(q=>!q.vx&&!q.vy);o.inLane=G.PINS.every(q=>Math.abs(q.x-q.l)<=30&&q.y>w[0].cy+12);G.render();
 S=set();o.again=down();S.p.x=w[1].cx;S.p.y=w[1].cy+260;S.p.hp=S.p.maxHp=1e9;S.guns[0].mag=0;S.reload=1e9;G.flow(true);G.spawnZ();const z=S.z[0];Object.assign(z,{st:'climb',w:w[1],t:.01,ox:w[1].cx,oy:w[1].cy,hp:1e9,max:1e9,spit:false,sp:60});for(let i=0;i<120;i++)G.step();o.zombie=down();o.past=z.y-w[1].cy;G.render();return o},k);
 ok(k+' ten pins behind each lane',r.lanes===n&&r.pins===n*10,[r.lanes,r.pins]);ok(k+' they stand until touched, and again on the next visit',!r.still&&!r.again);
 ok(k+' walking in knocks some over and never slows you',r.walked>0&&r.t<60,[r.walked,r.t]);ok(k+' they come to rest in their lane',r.rest&&r.inLane);ok(k+' a zombie knocks them too and walks on',r.zombie>0&&r.past>80,[r.zombie,r.past|0])}
console.log('errors',er);await b.close();process.exit(bad||er.length?1:0)})().catch(e=>{console.error(e);process.exit(1)})
