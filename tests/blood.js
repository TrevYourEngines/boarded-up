// blood: what a shot, a kill, a wall, a pool and a puddle do, that Blood off draws none of it, and that it never touches the run's dice
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],p=await b.newPage({viewport:{width:393,height:739}});p.on('pageerror',e=>er.push(e.message));await p.goto(GAME);await p.waitForTimeout(300);
const ok=(k,v,x='')=>console.log(v?'ok ':'BAD',k,v?'':JSON.stringify(x));
const r=await p.evaluate(()=>{const G=__game,F=G.FXP,o={};G.manual(true);
 const kinds=()=>F.bl.filter(m=>m.on).map(m=>m.kind),n=k=>kinds().filter(q=>q===k).length,air=()=>F.dr.filter(d=>d.on);
 const start=(blood,r=1)=>{G.CFG.blood=blood;G.play();const S=G.S;S.phase='fight';S.left=5;S.spawnT=1e9;S.calm=0;if(S.job)S.job=null;return S},
 put=(S,x,y,hp=100,k='casual')=>{const z=Object.assign(G.mkZ(),{k,st:'hunt',x:S.p.x+x,y:S.p.y+y,hp,max:100,sp:0,cd:1e9,kx:0,ky:0,stuck:0,unseen:0,spit:false});S.z.push(z);return z},run=(S,n)=>{for(let i=0;i<n;i++){S.guns[0].mag=0;S.reload=9;S.p.inv=9;S.left=5;S.spawnT=1e9;G.step()}};
 let S=start(true),z=put(S,60,-40);G.hurtZ(z,40,{a:0});o.away=air().length>3&&air().every(d=>d.vx>-20);G.hurtZ(z,10,{arc:9});const a0=air().length;o.streak=n('streak');run(S,60);o.spots=n('spot');o.landed=air().length;
 G.hurtZ(z,99,{a:0,kb:35});run(S,60);o.pool=n('pool');o.drawn=(()=>{try{G.render();return true}catch(e){return e.message}})();
 /* walk back and forth over the pool */const m=F.bl.find(m=>m.on&&m.kind==='pool');S.p.x=m.x-4;S.p.y=m.y;G.joy.on=true;G.joy.dx=0;G.joy.dy=1;run(S,40);G.joy.on=false;o.steps=n('step');
 /* a zombie in armor, and fire */S=start(true);z=put(S,60,-40);z.plate=60;G.hurtZ(z,30,{a:0});o.armor=air().length;z.plate=0;G.hurtZ(z,10,{arc:9});o.fire=air().length;
 /* one shot upward right under a wall */const W=G.MP.rows[0].length;let at=null;for(let y=2;y<G.MP.rows.length-1&&!at;y++)for(let x=2;x<W-2&&!at;x++)if(G.MP.rows[y][x]==='.'&&G.MP.rows[y-1][x]==='#'&&G.MP.rows[y-1][x-1]==='#'&&G.MP.rows[y-1][x+1]==='#')at=[x,y];z.x=at[0]*24+12;z.y=at[1]*24+8;for(let i=0;i<6;i++)G.hurtZ(z,8,{a:-Math.PI/2});run(S,40);const w=F.bl.filter(m=>m.on&&m.kind==='run');o.wall=[w.length,w.every(m=>G.MP.rows[m.y/24|0][m.x/24|0]==='#')];
 /* the ring never grows */for(let i=0;i<400;i++)G.hurtZ(put(S,40,-40,1),99,{a:i,kb:200});run(S,2);o.cap=[F.bl.length,F.dr.length];run(S,60*27);o.gone=kinds().length;
 /* the same dice with and without */const R=Math.random,dice=b=>{S=start(b);const z=put(S,60,-40);let c=0;Math.random=()=>{c++;return .5};G.hurtZ(z,40,{a:0});G.hurtZ(z,99,{a:0});for(let i=0;i<30;i++)G.step();Math.random=R;return c};o.dice=[dice(true),dice(false)];o.off=[kinds().length,air().length];G.CFG.blood=true;return o});
/* what acid, brine and coal leave, with Blood off */
const m=await p.evaluate(()=>{const G=__game;G.CFG.blood=false;G.play();const S=G.S,W=G.MP.rows[0].length,run=n=>{for(let i=0;i<n;i++){S.p.inv=9;S.left=5;S.spawnT=1e9;S.z.length=0;G.step()}};S.phase='fight';S.calm=0;if(S.job)S.job=null;const X=S.p.x,Y=S.p.y,put=(k,x,y)=>S.pud.push({k,x,y,t:.2});
 put('acid',X+20,Y);put('steam',X-30,Y);put('acid',12,12);const wet=(S.etch||[]).length;run(30);const o={wet,one:S.etch.map(q=>q.k)};for(let i=0;i<9;i++)put('acid',X+20,Y);run(30);o.same=S.etch.length;const hp=S.p.hp;S.p.x=S.etch[0].x;S.p.y=S.etch[0].y;run(60);o.safe=S.p.hp>=hp;run(60*40);o.stays=S.etch.length;G.render();
 const spots=[];for(let y=1;y<G.MP.rows.length-1;y++)for(let x=1;x<W-1;x++)spots.push([x*24+12,y*24+12]);for(const q of spots)put('acid',...q);run(30);o.most=S.etch.length;o.on=S.etch.filter(q=>G.MP.rows[q.y/24|0][q.x/24|0]==='#').map(q=>[q.x/24|0,q.y/24|0].join());return o});
ok('acid leaves a spot once it is gone, steam and walls none',m.wet===0&&m.one.join()==='acid',m);ok('one spot in one place',m.same===1,m.same);ok('it hurts nobody',m.safe);ok('it stays',m.stays===1,m.stays);ok('never more than 40, none on a wall',m.most===40&&!m.on.length,m);
ok('drops fly away from the shot',r.away);ok('a hard hit leaves a streak',r.streak===1,r.streak);ok('drops land',r.spots>0&&!r.landed,r);ok('a pool under the dead',r.pool===1,r.pool);ok('draws',r.drawn===true,r.drawn);ok('boots leave prints after a pool',r.steps>1&&r.steps<=9,r.steps);
ok('none through armor',r.armor===0,r.armor);ok('none from fire',r.fire===0,r.fire);ok('runs down a wall, and only on it',r.wall[0]>0&&r.wall[1],r.wall);ok('never more than the lists hold',r.cap.join()==='170,140',r.cap);ok('all dry and gone after 27 seconds',!r.gone,r.gone);
ok('Blood off draws none',r.off.join()==='0,0',r.off);ok('the same dice with and without',r.dice[0]===r.dice[1],r.dice);
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
