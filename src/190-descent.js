/* ===== 5c. The descent: how one floor follows another ===== */
function nextFloor(n){
 if(n<ROUTE.length)return S.daily?dailyFloor(n):ROUTE[n];
 /* later nights walk the same road, each place with its own floors in a new order. The stoker waits by his boilers */
 const q=(n%25)/5|0,odd=nightOf(n+1)&1;if(n%5===4)return q===1&&odd?'d4':q<2&&rnd()<.5?BIOMES[q].floors[4]+'m':BIOMES[q].floors[4];
 if(n%5===0||!S.bag.length||S.bagOf!==q){S.bagOf=q;const l=q===0?['d1','d2','d3']:q===1?['d5','d6','d8']:BIOMES[q].floors.slice(0,4);S.bag=[];for(const k of l)S.bag.push(k);if(q<2)for(const k of l)S.bag.push(k+'m');for(let i=S.bag.length-1;i>0;i--){const j=ri(i+1);[S.bag[i],S.bag[j]]=[S.bag[j],S.bag[i]]}}
 const i=S.bag.findIndex(k=>k.slice(0,2)!==S.at.slice(0,2));return S.bag.splice(Math.max(0,i),1)[0]; // never the same place twice in a row
}
const bare=()=>{for(const w of WINS){w.boards=6;w.fix=0;w.trap=0}};
function descend(){
 S.at=dealt('floor'+S.round,()=>nextFloor(S.round));hideKey();saveRun();settleFloor();sfx('step');
}
/* everything a floor needs before you can walk on it. A saved run starts again from here */
function settleFloor(){dealt('place'+S.round,layFloor)}
function layFloor(){
 const p=S.p;loadMap(S.at);bare();for(const k in FXP)for(const o of FXP[k])o.on=false;
 S.z.length=S.nades.length=S.pu.length=S.oil.length=S.warn.length=S.boom.length=S.haz.length=S.pud.length=S.fire.length=0;S.boss=null;S.still=0;S.open={};S.seen={};S.inDoor=false;S.target=null;S.shake=0;S.rooms=MP.rooms.map(()=>true);
 p.x=START.x;p.y=START.y;S.phase='calm';S.calm=S.M.calm;S.warp=.55;if(has('dice'))dealt('dice'+S.round,rollDice);grid();flow(true);S.power=true;if(S.risk)S.job=null;else planJob();settleRisk();placeVault();placeMachine();placeLocker();placeBench();placeSmith();startFlood();startPush();startTower();placeKey();speak();S.clear=0;camera();hud();
}
function openExit(){if(theEnd()&&!(S.mic&&S.mic.done)){if(!S.mic)putMic();return}if(dark()){S.job.wait=true;float(S.p.x,S.p.y-34,'STAIRS NEED POWER','#ffd257',1);return}S.open.a=true;grid();flow(true);sfx('rip');S.shake=5;float(S.p.x,S.p.y-34,MP.woods?'THE TRAIL IS OPEN':MP.yard?'THE WAY OUT IS OPEN':MP.rail?'LAST DOOR IS OPEN':MP.roof?'STAIRS DOWN ARE OPEN':MP.tower?'STAIRS UP ARE OPEN':'STAIRS OPEN','#7dffa0',1)}
function rollDice(){const old=S.guns[S.cur]||S.guns[0],own=old.id,l=Object.keys(GUNS).filter(k=>k!=='pistol'&&k!==own&&!GUNS[k].nodice),w=mkGun(l[ri(l.length)]);w.m=old.m;w.up=true;w.mag=maxMag(w);S.guns=[w];S.cur=0;S.reload=0}
MODES.night={...MODES.classic,name:'Night shift',save:'bu_deep',start:{...MODES.classic.start,points:0},
 /* hits: share of a hit's damage that lands, since lost health stays lost. aid: what the machine asks for its first heal */
 hits:.8,aid:r=>30+20*r,cards:true,deep:true,maxDrops:0,calm:2.5,
 /* a gentler start than Holdout, because one card a floor is all you get; past floor 10 it climbs faster */
 hounds:r=>r>5&&r%5===2,alive:h=>h?5:28,count:(r,h)=>h?3+r:r%5===0?4+r:5+(2.5*r|0),hp:r=>r<=10?85+46*(r-1):499*Math.pow(1.17,r-10),speed:(r,q)=>MODES.classic.speed(Math.max(1,r-1),q),roundEnd(S){payRisk();S.phase='exit';S.deal=1.2;if(has('dress'))heal(15)}};
if(MODES[CFG.mode0])CFG.mode=CFG.mode0;delete CFG.mode0;
