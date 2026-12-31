// zombies: every outfit a map asks for exists, fits its picture and draws without dice. Armor: who wears it, what it stops and what goes through
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],p=await b.newPage({viewport:{width:393,height:739}});p.on('pageerror',e=>er.push(e.message));await p.goto(GAME);await p.waitForTimeout(300);
const ok=(k,v,x='')=>console.log(v?'ok ':'BAD',k,v?'':JSON.stringify(x));
const r=await p.evaluate(()=>{const{MAPS,LOOKS,DRESS,chr}=__game,o={miss:[],cut:[],eyes:[],dice:0,kinds:0,poses:0},K=new Set(['patient','soldier']),R=Math.random;
 for(const m in MAPS)for(const k of MAPS[m].types){if(!LOOKS[k]||!DRESS[k])o.miss.push(m+' '+k);K.add(k)}o.kinds=K.size;Math.random=()=>{o.dice++;return R()};
 for(const k of K)for(let n=0;n<30;n++)for(let f=0;f<3;f++)for(const[fr,q]of[[0,{}],[3,{}],[6,{}],[2,{pose:'hit'}],[2,{pose:'lie'}],[1,{plate:true}],[0,{run:2}],[5,{run:2}]]){const e=chr(k,n%3+(n%7?0:3),f,fr,{n,...q}),c=e.c,W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,on=i=>d[i*4+3]&&d[i*4]+d[i*4+1]+d[i*4+2]>150;o.poses++;let bad=0;
  for(let x=0;x<W;x++)if(on(x)||on((H-1)*W+x))bad=1;for(let y=0;y<H;y++)if(on(y*W)||on(y*W+W-1))bad=1;if(bad)o.cut.push([k,n,f,fr,q.pose||''].join());if(f===1?e.eyes:e.eyes&&(Math.abs(e.eyes[0])>14||e.eyes[1]>-18||e.eyes[1]<-44))o.eyes.push([k,n,f].join())}
 Math.random=R;return o});
ok(r.kinds+' outfits, all drawn',r.kinds>25&&!r.miss.length,r.miss);ok(r.poses+' poses, none cut off',!r.cut.length,r.cut.slice(0,9));ok('eyes sit in the face',!r.eyes.length,r.eyes.slice(0,9));ok('no dice',!r.dice,r.dice);
const a=await p.evaluate(()=>{const G=__game,{plateUp,PLATE}=G,o={};G.manual(true);G.play();const S=G.S,mk=(k,hat)=>{const z=Object.assign(G.mkZ(),{k,hat,hp:100,max:100,st:'hunt',x:S.p.x+90,y:S.p.y,kx:0,ky:0,stuck:0,unseen:0});plateUp(z);S.z.push(z);return z};
 const share=k=>{let n=0;for(let i=0;i<4000;i++)if(mk(k,Math.random()).plate>0)n++;S.z.length=0;return n/4000};
 S.round=PLATE.from-1;o.early=share('soldier');S.round=20;o.soldier=share('soldier');o.cop=share('cop');o.others=Object.keys(G.DRESS).filter(k=>!PLATE.odds[k]).map(share).reduce((a,b)=>a+b);
 o.most=Math.max(...Object.values(G.MAPS).map(m=>m.types.reduce((a,k)=>a+(PLATE.odds[k]||0),0)/m.types.length));
 const z=mk('soldier',0);z.plate=60;G.hurtZ(z,50,{});o.held=[z.hp,Math.round(z.plate)];G.hurtZ(z,50,{});o.broke=[z.hp,z.plate];const y=mk('cop',0);y.plate=60;G.hurtZ(y,30,{arc:9});o.fire=[y.hp,y.plate];
 S.guns=[{id:'magnum',mag:6}];S.cur=0;const R=Math.random;Math.random=()=>0;o.head=[G.headshot(y),G.headshot(z)];Math.random=R;S.insta=5;G.hurtZ(y,1,{});o.insta=y.dead;S.insta=0;
 /* sprinters */const{SPRINT,sprintUp}=G,go=(r,hat)=>{S.round=r;const q=Object.assign(G.mkZ(),{k:'casual',hat,hp:100,max:100,plate:0,st:'hunt',x:S.p.x+90,y:S.p.y,kx:0,ky:0,stuck:0,unseen:0});sprintUp(q);return q};
 S.z.length=0;let n=0;for(let i=0;i<9000;i++)if(go(20,Math.random()).fast)n++;o.fast=n/9000;let e=0;for(let i=0;i<900;i++)if(go(SPRINT.from-1,Math.random()).fast)e++;o.soon=e;for(let i=0;i<4000;i++){const q=go(20,Math.random());if(q.fast)S.z.push(q)}o.pack=S.z.length;o.q=[S.z[0].hp,S.z[0].sp>3.6*24*1.1];return o});
ok('no armor on the first floors',a.early===0,a);ok('a quarter of soldiers and guards wear it',Math.abs(a.soldier-.25)<.04&&Math.abs(a.cop-.25)<.04,a);ok('nobody else does',a.others===0,a.others);ok('8% at most in any place',a.most<=.08,a.most);
ok('armor takes the damage first',a.held.join()==='100,10',a.held);ok('then breaks, and the rest goes through',a.broke.join()==='60,0',a.broke);ok('fire goes through it',a.fire.join()==='70,60',a.fire);ok('no headshots until it breaks',a.head.join()==='1,2',a.head);ok('Insta-Kill kills through it',a.insta);
ok('about 6% sprint',Math.abs(a.fast-.06)<.015,a.fast);ok('none on the first floors',!a.soon,a.soon);ok('two at once at most',a.pack===2,a.pack);ok('half the health, faster than you',a.q[0]===50&&a.q[1],a.q);
/* the arm is what a picture without a gun has and one with a gun hasn't. Its middle has to lie behind the line from shoulder to hand from the side, and outside of it from the back */
const l=await p.evaluate(()=>{const G=__game,px=c=>c.getContext('2d').getImageData(0,0,c.width,c.height),bow=(k,f,left)=>{const o={still:true,n:7},a=px(G.chr(k,0,f,0,o).c),b=px(G.chr(k,0,f,0,{...o,gun:true}).c),rows=[];for(let y=22;y<44;y++){let s=0,n=0;for(let x=left?0:f===1?24:0;x<(left?24:48);x++){const i=(y*48+x)*4;if(a.data[i]!==b.data[i]||a.data[i+1]!==b.data[i+1]||a.data[i+3]!==b.data[i+3]){s+=x;n++}}if(n)rows.push(s/n)}
 const n=rows.length;return n<6?99:+(rows[n>>1]-(rows[0]+rows[n-1])/2).toFixed(2)};return[bow('player',2),bow('player',1,true),-bow('player',1)]});
ok('elbows bend back, and out',l.every(v=>v<0),l);
console.log('errors',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
