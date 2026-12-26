// the magnum and the nail gun: where they are offered, what makes each different, and that Loaded dice never deals them
const {GAME,chromium}=require('./lib');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:393,height:739}}),er=[],bad=[];p.on('pageerror',e=>er.push(e.message));const ok=(n,v,x='')=>{if(!v)bad.push(n+' '+JSON.stringify(x))};
await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"night"}'));await p.goto(GAME);await p.waitForTimeout(250);
let v=await p.evaluate(()=>{const G=__game,o={};G.manual(true);for(const r of[1,4,9]){const s=o[r]=[];for(let i=0;i<400;i++){G.play();G.S.round=r;G.dealCards();if(!s.includes(G.S.roll.gun))s.push(G.S.roll.gun)}}return o});
ok('magnum early only',v[1].includes('magnum')&&!v[4].includes('magnum')&&!v[9].includes('magnum'),v);ok('nail gun in the middle only',!v[1].includes('nail')&&v[4].includes('nail')&&!v[9].includes('nail'),v);
v=await p.evaluate(()=>{const G=__game,s=new Set();G.play();G.takeCard('dice');for(let i=0;i<120;i++){G.S.round=1+i%4;G.S.phase='exit';G.descend();s.add(G.S.guns[0].id)}return[...s]});
ok('dice deals the other eight',v.length===8&&!v.includes('magnum')&&!v.includes('nail'),v);
/* headshots: 25% for the magnum, 5% for others, counted over many rolls */
v=await p.evaluate(()=>{const G=__game;return['magnum','semi'].map(id=>{G.play();G.S.guns=[{id,mag:5}];G.S.cur=0;let n=0;for(let i=0;i<8000;i++)if(G.headshot({x:0,y:0})>1)n++;return n/8000})});
ok('headshot chances',Math.abs(v[0]-.25)<.03&&Math.abs(v[1]-.05)<.015,v);
/* a nail slows a zombie, never a boss */
v=await p.evaluate(()=>{const G=__game;return['x','boss'].map(k=>{G.play();const S=G.S;S.round=5;S.phase='calm';S.calm=99;S.left=0;S.guns=[{id:'nail',mag:24}];S.cur=0;const z=G.mkZ();Object.assign(z,{st:'hunt',x:S.p.x+50,y:S.p.y,hp:1e6,max:1e6,kx:0,ky:0,stuck:0,unseen:0});if(k==='boss')z.k=k;z.w=G.WINS[0];S.z.push(z);G.grid();G.flow(true);for(let i=0;i<40;i++){try{G.step()}catch(e){return'threw '+e.message}}return[S.guns[0].mag<24,z.hp<1e6,z.limp>0]})});
ok('nails slow a zombie',v[0][0]&&v[0][1]&&v[0][2]===true,v);ok('nails never slow a boss',v[1][1]&&!v[1][2],v);
/* Holdout's mystery box deals both */
v=await p.evaluate(()=>{const G=__game;G.CFG.mode='classic';const s=new Set();for(let i=0;i<250;i++){G.play();const S=G.S,x=G.BOXES[S.box.spot];S.power=true;S.points=5000;S.p.x=x.cx;S.p.y=x.cy+24;const u=G.useInfo();if(u&&u.go&&u.cost)u.go();for(let k=0;k<400&&S.box.state!=='offer'&&S.box.state!=='idle';k++)G.step();if(S.box.gun)s.add(S.box.gun)}return[...s]});
ok('box deals both',v.includes('magnum')&&v.includes('nail'),v);
console.log(bad.length?'BAD '+bad.join(' | '):'guns fine','errors',JSON.stringify(er));await b.close();process.exit(bad.length||er.length?1:0)})();
