// damage per second of every gun at 1 to 13 steps, measured by firing in the game. seconds: how long each cell fires
// one: a target that never dies. next: 550-health zombies (Holdout round 10) one after another. crowd: six zombies close together
// To try other numbers before you change them: TRY='{"pump":{"spread":0.18}}' node guide/dps.js
const GUNS=['pistol','magnum','bolt','semi','pump','smg','ar','auto','lmg','arc','nail'],SET={bare:[0,{}],sure:[0,{sight:1,grip:1}],up:[1,{}],all:[1,{sight:1,grip:1,ext:1}]},AT=['one','next','crowd'];
const measure=async(b,URL,SEC=240,TRY={})=>{const D={},jobs=[],L=Object.keys(TRY).length?GUNS.filter(g=>TRY[g]):GUNS;for(const s in SET){D[s]={};for(const g of L)jobs.push([s,g])}
 await Promise.all([1,2,3,4].map(async()=>{const p=await b.newPage({viewport:{width:800,height:1500}});await p.addInitScript(()=>localStorage.setItem('bu_cfg','{"mode":"classic","map":"hotel"}'));await p.goto(URL);await p.waitForTimeout(300);
 while(jobs.length){const[s,g]=jobs.shift();D[s][g]=await p.evaluate(([g,[up,m],AT,SEC,TRY])=>{const G=__game,out={};for(const k in TRY)Object.assign(G.GUNS[k],TRY[k]);G.manual(true);G.loadMap('hotel');
  for(const at of AT){out[at]=[];for(let d=1;d<=13;d++){G.play();const S=G.S;S.phase='calm';S.calm=1e9;S.round=10;S.drops=1e9;S.power=true;for(const k in G.DOORS)S.open[k]=true;G.grid();S.p.x=540;S.p.y=420;G.flow(true);
   const w={id:g,mag:1,up:!!up,m:{}};for(const k in m)if(G.takes(w,k))w.m[k]=1;S.guns=[w];S.cur=0;if(d*24-2>=G.rangeOf(G.GUNS[g])){out[at].push(null);continue}
   const spots=at==='crowd'?[[0,0],[-15,-6],[14,-8],[2,-20],[-13,-26],[15,-30]]:[[0,0]],hp=at==='next'?550:1e9,Z=[];
   const mk=i=>{const z=G.mkZ();Object.assign(z,{st:'hunt',hp,max:hp,sp:0,kx:0,ky:0,stuck:0,unseen:0,w:G.WINS[0]});Z[i]=z;S.z.push(z)};spots.forEach((_,i)=>mk(i));
   let dmg=0,kills=0;const N=SEC*60;for(let i=0;i<N;i++){S.p.inv=1e9;S.p.x=540;S.p.y=420;for(let k=0;k<Z.length;k++){if(Z[k].dead){kills++;mk(k)}const z=Z[k];z.x=540+spots[k][0];z.y=420-(d*24-2)+spots[k][1];z.kx=z.ky=0;z.sp=0;z.st='hunt';z.atk=0;z.cd=9}G.step()}
   for(const z of Z)dmg+=hp-z.hp;out[at].push(Math.round((at==='next'?kills*550+Math.min(550,550-Z[0].hp):dmg)/SEC))}}return out},[g,SET[s],AT,SEC,TRY])}await p.close()}));
 const o={};for(const s in SET){o[s]={};for(const g of L)o[s][g]=D[s][g]}return o};
module.exports=measure;
if(require.main===module)(async()=>{const{URL,chromium}=require('./game'),b=await chromium.launch(),o=await measure(b,URL,+process.argv[2]||240,JSON.parse(process.env.TRY||'{}'));await b.close();
 for(const s in o)for(const a of AT){console.log(s,a);for(const g in o[s])console.log(g.padEnd(7),o[s][g][a].map(v=>String(v??'-').padStart(5)).join(''))}})().catch(e=>{console.error(e);process.exit(1)});
