// zombies on Holdout's stairs: they walk every flight, both ways, are never seen to jump, and never get stuck there. SHOTS=1 takes pictures
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),er=[],bad=[];const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
for(const map of['hotel','tower']){const p=await b.newPage({viewport:{width:393,height:739}});p.on('pageerror',e=>er.push(e.stack.slice(0,300)));
 await p.addInitScript(m=>localStorage.setItem('bu_cfg',JSON.stringify({mode:'classic',map:m})),map);await p.goto(GAME);await p.waitForTimeout(300);
 await p.evaluate(()=>{const G=__game;G.manual(true);
  window.ready=()=>{G.play();const S=G.S;for(const k in G.DOORS)S.open[k]=true;S.rooms=S.rooms.map(()=>true);G.grid();S.phase='fight';S.round=5;S.left=0;S.power=true;S.roundN=0;S.guns=[{id:'pistol',mag:0}];S.reload=1e9;S.p.inv=1e9;return S};
  window.zed=(x,y,sp=45)=>{const z={k:G.MP.types[0],v:0,hat:0,hp:90,max:90,r:8,sp,run:1,face:0,anim:0,hit:0,atk:0,cd:0,st:'hunt',x,y,kx:0,ky:0,stuck:0,unseen:0};G.S.z.push(z);return z}});
 const n=await p.evaluate(()=>__game.LINKS.length);
 for(let i=0;i<n;i++){
  /* you stand past the landing on the other side, and three zombies come after you */
  const r=await p.evaluate(i=>{const G=__game,S=ready(),l=G.LINKS[i];S.p.x=l.X;S.p.y=l.Y-l.d*50;G.flow(true);const Z=[-24,0,24].map(d=>zed(l.x+d,l.top+(l.d>0?70:-22)));
   const o={jump:0,first:null,sec:0};let was=new Map();for(let t=0;t<900;t++){G.step();S.p.x=l.X;S.p.y=l.Y-l.d*50;for(const z of Z){const f=G.floorAt(z.y),w=was.get(z),y=z.y-(z.hop||0);if(f!==G.floorAt(S.p.y))continue;if(!w){if(!o.first)o.first=[+(z.hop).toFixed(1),Math.abs(z.y-l.Y)]}else o.jump=Math.max(o.jump,Math.hypot(z.x-w[0],y-w[1]));was.set(z,[z.x,y])}if(Z.every(z=>was.has(z)&&!z.dip&&!z.out)){o.sec=t/60;break}}
   o.in=Z.every(z=>was.has(z)&&!z.dip&&Math.hypot(z.x-S.p.x,z.y-S.p.y)<90);return o},i);
  console.log(map,'flight',i,JSON.stringify(r));ok(`${map} ${i} all arrive`,r.in,r);ok(`${map} ${i} starts at the far end`,r.first&&r.first[1]>50,r);ok(`${map} ${i} moves smoothly`,r.jump<5,r);
  /* watched from the same floor, it walks to the end of the flight before it is gone */
  const w=await p.evaluate(i=>{const G=__game,S=ready(),l=G.LINKS[i];S.p.x=l.X;S.p.y=l.Y;G.flow(true);const F=G.FLOW.slice(),z=zed(l.x,l.top+(l.d>0?22:26));let last=0;for(let t=0;t<400;t++){S.p.x=l.x;S.p.y=l.top+24+l.d*130;S.flow=G.tile(S.p.x,S.p.y);G.FLOW.set(F);G.step();if(G.floorAt(z.y)!==l.f)return[last,t/60];last=l.d>0?z.y-l.top:l.top+48-z.y}return null},i);
  ok(`${map} ${i} leaves at the far end`,w&&w[0]<10,w)}
 /* you run up and down while eight are after you */
 const c=await p.evaluate(()=>{const G=__game,S=ready();let worst=0,lost=0;S.p.x=G.LINKS[0].x;S.p.y=G.LINKS[0].top+60;for(let k=0;k<8;k++)zed(G.LINKS[0].x+(k%3-1)*20,G.LINKS[0].top+80+(k/3|0)*16,40+k*5);
  for(let t=0;t<60*60;t++){if(t%150===0){const l=G.LINKS[t/150%G.LINKS.length];S.p.x=l.X;S.p.y=l.Y}G.step();for(const z of S.z){worst=Math.max(worst,z.stuck);if(!Number.isFinite(z.x+z.y+(z.hop||0))||z.st==='hunt'&&G.WALK[G.tile(z.x,z.y)])lost++}}return{worst,lost,n:S.z.length}});
 ok(map+' running up and down',c.worst<3&&!c.lost&&c.n===8,c);
 if(process.env.SHOTS)for(const i of[0,1]){await p.evaluate(i=>{const G=__game,S=ready(),l=G.LINKS[i];window.L=l;S.p.x=l.X;S.p.y=l.Y-l.d*60;G.flow(true);[-22,4,24].forEach((d,k)=>zed(l.x+d,l.top+(l.d>0?34:14)+l.d*k*22))},i);
  for(let f=0;f<6;f++){await p.evaluate(()=>{const G=__game;for(let t=0;t<18;t++){G.step();G.S.p.x=L.X;G.S.p.y=L.Y-L.d*60}G.render()});await p.screenshot({path:`stairs-${map}${i}-${f}.png`,clip:{x:60,y:i?60:300,width:273,height:340}})}}
 await p.close()}
for(const m of bad)console.log('BAD',m);console.log('errors',er);await b.close();if(bad.length||er.length)process.exit(1)})().catch(e=>{console.error(e);process.exit(1)})
