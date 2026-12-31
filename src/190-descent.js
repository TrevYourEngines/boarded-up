/* ===== 5c. The descent: how one floor follows another ===== */
function nextFloor(n){
 if(n<ROUTE.length)return ROUTE[n];
 /* a later night opens in the full-size kitchen, where the way up from the labs comes out. The lobby is too small for it */
 if(n%NIGHT===0)return'd2';
 /* later nights walk the same road, each place with its own floors in a new order. The stoker waits by his boilers */
 const q=(n%NIGHT)/5|0;if(q===3)return BIOMES[q].floors[n%5]; // the train only makes sense in order: board, ride, get off
 const odd=nightOf(n+1)&1;if(n%5===4)return q===1&&odd?'d4':(q?BIOMES[q].floors[4]:'d9s')+(q<2&&rnd()<.5?'m':'');
 if(n%5===0||!S.bag.length||S.bagOf!==q){S.bagOf=q;const l=q===0?['d1','d2','d3']:q===1?['d5','d6','d8']:BIOMES[q].floors.slice(0,4);S.bag=[];for(const k of l)S.bag.push(k);if(q<2)for(const k of l)S.bag.push(k+'m');for(let i=S.bag.length-1;i>0;i--){const j=ri(i+1);[S.bag[i],S.bag[j]]=[S.bag[j],S.bag[i]]}}
 const i=S.bag.findIndex(k=>k.slice(0,2)!==S.at.slice(0,2));return S.bag.splice(Math.max(0,i),1)[0]; // never the same place twice in a row
}
/* from the second night on the doors are torn off: a doorway two steps wide gets a third where the wall has room for it.
   Only a plain piece of wall goes, with open floor on both sides and more wall beyond it. The train is wide enough already */
const WIDER={};
function wideOf(k){
 const m=MAPS[k]||MAPS.hospital;if(WIDER[k]||m.push||!m.deep)return WIDER[k]||m;const turn=s=>[...s].reverse().join(''),G=(m.flip?m.rows.map(turn):m.rows).map(s=>[...s]),is=(x,y,c)=>!!G[y]&&G[y][x]===c;
 const runs=m.runs.map(q=>[...q]),out=[];
 for(let y=1;y<G.length-1;y++)for(let x=1;x<G[0].length-1;x++){if(!is(x,y,':'))continue;const up=is(x-1,y,'.')&&is(x+1,y,'.');
  const a=up?0:1,b=up?1:0;if(!up&&!(is(x,y-1,'.')&&is(x,y+1,'.'))||is(x-a,y-b,':'))continue;
  let n=1;while(is(x+a*n,y+b*n,':'))n++;if(n>2)continue;
  /* the tile at i steps from the first one */
  const ok=i=>{const X=x+a*i,Y=y+b*i,j=i<0?i-1:i+1;return is(X,Y,'#')&&is(x+a*j,y+b*j,'#')&&(up?is(X-1,Y,'.')&&is(X+1,Y,'.'):is(X,Y-1,'.')&&is(X,Y+1,'.'))},i=ok(n)?n:ok(-1)?-1:null;
  if(i!==null)out.push([x+a*i,y+b*i])}
 for(const[x,y]of out){G[y][x]=':';
  /* a wall that lost its end carries one thing less */
  for(const q of runs){if(q[2]!==y||x<q[1]||x>=q[1]+q[3])continue;if(x===q[1]){q[1]++;q[3]--}else if(x===q[1]+q[3]-1)q[3]--;else{runs.push([q[0],x+1,y,q[1]+q[3]-x-1]);q[3]=x-q[1]}}}
 const rows=G.map(s=>s.join(''));return WIDER[k]={...m,rows:m.flip?rows.map(turn):rows,runs:runs.filter(q=>q[3]>0),widened:out.length};
}
const bare=()=>{for(const w of WINS){w.boards=6;w.fix=0;w.trap=0}};
function descend(){
 S.at=nextFloor(S.round);hideKey();saveRun();settleFloor();sfx('step');
}
/* everything a floor needs before you can walk on it. A saved run starts again from here */
function settleFloor(){
 const p=S.p;loadMap(S.at,nightOf(S.round+1)>0);bare();for(const k in FXP)for(const o of FXP[k])o.on=false;
 S.z.length=S.nades.length=S.pu.length=S.oil.length=S.warn.length=S.boom.length=S.haz.length=S.pud.length=S.fire.length=0;S.etch=[];S.boss=null;S.still=0;S.open={};S.seen={};S.inDoor=false;S.target=null;S.shake=0;S.rooms=MP.rooms.map(()=>true);
 S.pair=null;if(S.round%NIGHT===0)S.met='';p.x=START.x;p.y=START.y;S.phase='calm';S.calm=S.M.calm;S.warp=.55;if(has('dice'))rollDice();grid();flow(true);S.power=true;if(S.risk)S.job=null;else planJob();settleRisk();placeVault();placeMachine();placeLocker();placeBench();placeSmith();startFlood();startPush();startTower();startLabs();placeHolders();placeKey();speak();S.clear=0;readyBoss(S.round+1);if(S.camp)campLaid();camera();hud();
}
function openExit(){if(theEnd()&&!(S.mic&&S.mic.done)){if(!S.mic)putMic();return}if(dark()){S.job.wait=true;float(S.p.x,S.p.y-34,'STAIRS NEED POWER','#ffd257',1);return}S.open.a=true;grid();flow(true);sfx('rip');S.shake=5;float(S.p.x,S.p.y-34,MP.woods?'THE TRAIL IS OPEN':MP.yard?'THE WAY OUT IS OPEN':MP.station?'ALL ABOARD':MP.rail?'LAST DOOR IS OPEN':MP.lift?'SERVICE ELEVATOR IS OPEN':MP.lab&&MP.mic?'THE WAY UP IS OPEN':MP.tower?'STAIRS UP ARE OPEN':'STAIRS OPEN','#7dffa0',1)}
function rollDice(){const old=S.guns[S.cur]||S.guns[0],own=old.id,l=Object.keys(GUNS).filter(k=>k!=='pistol'&&k!==own&&!GUNS[k].nodice),w=mkGun(l[ri(l.length)]);w.m=old.m;w.up=true;w.mag=maxMag(w);S.guns=[w];S.cur=0;S.reload=0}
/* how much of a floor's zombie count comes. From the second night on the hotel and the flooded under send 30% fewer, or the way
   out of the labs would meet twice as many as the floor before, each of them tougher */
const crowdOf=()=>MP.crowd*(nightOf(S.round)>0&&MP.crowd>.7?.7:1);
/* how much health zombies gain on each floor past the tower. No better gun comes after it, so 17% as before would only make them spongier */
const LATE=1.1;
MODES.night={...MODES.classic,name:'Night shift',save:'bu_deep',start:{...MODES.classic.start,points:0},
 /* hits: share of a hit's damage that lands, since lost health stays lost. aid: what the machine asks for its first heal */
 hits:.8,aid:r=>30+20*r,cards:true,deep:true,maxDrops:0,calm:2.5,
 /* a gentler start than Holdout, because one card a floor is all you get; past floor 10 it climbs faster */
 hounds:()=>false,alive:()=>28,count:r=>r%5===0?4+r:5+(2.5*r|0),hp:r=>r<=10?85+46*(r-1):499*Math.pow(1.17,Math.min(r,25)-10)*Math.pow(LATE,Math.max(0,r-25)),speed:(r,q)=>MODES.classic.speed(Math.max(1,r-1),q),roundEnd(S){payRisk();S.phase='exit';endPair();metRadio();S.deal=1.2;if(has('dress'))heal(15)}};
if(MODES[CFG.mode0])CFG.mode=CFG.mode0;delete CFG.mode0;
