/* ===== 5q. Daybreak: a long first night, then a home to keep. =====
   S.camp holds everything that lasts, as plain data, so a save is a copy of it. step says where you are:
   n1 the first night, four floors and then the hideout (leg 0 to 4). day: nothing hunts you. trip: out for supplies. raid: they come to the hideout.
   The rest of the game asks S.camp only where the mode differs. There is no cash. From the first floor on, what counts is what you search for and carry.
   S.round is only how hard a fight is here. The day, the floor of a place and the number on the screen come from S.camp. */
const LEGS=['d0','d2s','w1','w2'];
/* what the first night's floors hold, in all. Together with the start stores it is a little more than a day needs */
const FIRST=[{food:1},{food:2},{scrap:4},{ammo:2,fuel:1}];
/* what each place mostly holds, its floors, and the Night shift floor its first one is as hard as on the second day. boss is the one that waits on the fifth floor. Every trip starts on the first floor */
const PLACES={hotel:{n:'The hotel',pin:'Hotel',s:'the hotel',get:'food',say:'The easiest place.',haul:[3,3,3,3,4],floors:['d0','d1s','d2s','d3s','d9'],at:2,boss:0},cellars:{n:'The flooded under',pin:'Pipes',s:'the flooded under',get:'scrap',say:'Harder than the hotel.',floors:['d4s','d5s','d6s','d8','d7'],at:4,boss:3},
 woods:{n:'The woods',pin:'Woods',s:'the woods',get:'fuel',say:'Dark and foggy.',floors:['w1','w2','w3','w4','w5'],at:3,boss:4},train:{n:'The night train',pin:'Train',s:'the train',get:'ammo',say:'Fight through the station, then ride. The hardest place.',floors:['t1','t2','t3','t4','t5'],at:4,boss:5},
 /* closed until ENDING.day, see 308-ending.js */tower:{n:'The tower',pin:'Tower',s:'the tower',get:'scrap',say:'Zombies ride the elevators.',floors:['x1','x2','x3','x4','x5'],at:4,boss:6}};
const GOODS={food:['Food','#e0703a'],scrap:['Scrap','#a9b6c4'],ammo:['Ammo','#e0c04a'],fuel:['Fuel','#e0483a']},GOODKEYS=Object.keys(GOODS);
/* haul: what a floor's search spots hold in all, first floor to fifth, where a place has no haul of its own. main: how much of it is what the place is for. food: how often the hotel has a second container of food on a floor. rare: how often a side find that is food, or that the house has lots of, becomes something else. first: how much more its boss guards, once. back: days until a cleared floor holds 1 more again, up to what it held at first. harder: days until every place is one floor harder. scan: seconds beside one. quiet: after the last zombie, before more come.
   down: seconds to help somebody up. per: full magazines in one ammo, about the same damage from each gun. cap: what a pack holds */
const CAMP={haul:[3,3,4,4,5],main:.6,food:.45,rare:.75,lots:8,first:3,back:4,harder:3,scan:2,quiet:20,down:20,help:2,cap:12,risk:3,night:2,near:18,fire:2,side:.65,crew:10,grow:2.5,tough:1.5,pace:2.4,sunup:7,loot:{ammo:2,scrap:2},jobs:3,house:6,sign:.6,signs:3,per:{pump:4,magnum:10,smg:7,nail:7,bolt:7,semi:10,auto:4,ar:6,arc:1,lmg:2}};
/* the attack risk. noise grows by night each night and by 1 for each floor of a trip, and each noise is risk percent. loot: what an attack leaves behind. side: how much of a wave comes through its two rooms. crew: zombies for each person in the house, grow and tough: how many more and how many levels stronger they are after each attack, and pace: they also come faster the more people there are. sunup: seconds a sunrise takes. near: a miss by less than this many percent is told the next morning */
/* light: the rooms the generator can open, and what each step costs, once. Light stays on */
const LIGHTSAT=[{fuel:0},{n:'One bulb',fuel:1,cost:4,d:'Two bright rooms, so everyone aims farther at home.'},
 {n:'Ward lit',fuel:2,cost:8,d:'Opens the ward for good, from nightfall. Resting heals twice as much.'},{n:'Full light',fuel:3,cost:12,d:'Opens the workshop for good, from nightfall. Pressing makes twice as much ammo.'}];
/* what you can build once. light is a job of its own above */
const FIXUPS={stove:{n:'Second stove',cost:4,d:'One food feeds three people instead of two.'},pack:{n:'Bigger packs',cost:4,d:'A pack carries 16 instead of 12.'},muffler:{n:'Quiet exhaust',cost:4,d:'The attack risk grows 6% less every night.'}};
/* cards that make no sense without cash and stairs that lock, or that would heal you on a trip. Healing is what home is for */
const CAMPOUT=new Set('dice keys free wind swap fresh safe dress drain nurse up'.split(' '));
/* everybody in the building. v is their look, -1 for yours */
/* gun is what the others own when you meet them, t what they are good at. hi is what they call out on the floor where you find them, in what they say as they arrive. The first three start in the house */
const FOLK=[{n:'You',v:-1,t:''},{n:'Marta',v:1,gun:'smg',t:'Boards cost no scrap.'},{n:'Owen',v:2,gun:'pump',t:'Everything you build costs 1 scrap less.'},
 {n:'Priya',v:3,gun:'smg',t:'Resting heals everyone 15 more.',hi:'In here! I have this window.',in:'I was a doctor. Show me who\'s hurt.'},
 {n:'Theo',v:4,gun:'pump',t:'Cooks, so one person eats for free.',hi:'Help me! I can\'t hold this alone!',in:'I can cook. It makes the food go further.'},
 {n:'Nell',v:5,gun:'bolt',t:'Shoots half as hard again in an attack.',hi:'I have this side. Take the other!',in:'I\'m a good shot. Give me a window with a view.'},
 {n:'Reed',v:6,gun:'semi',t:'Carries 4 more.',hi:'Hey! Over here!',in:'I moved furniture for ten years. I can carry.'},
 {n:'Joan',v:7,gun:'auto',t:'Moves 10% faster.',hi:'Don\'t shoot! I\'m not one of them!',in:'I\'ve been running for a week. I\'m tired.'},
 {n:'Wes',v:8,gun:'magnum',t:'Pressing makes 1 more ammo.',hi:'I\'m nearly out! Help me!',in:'Keep your empty cases. I can load them again.'},
 {n:'Tamsin',v:9,gun:'nail',t:'Finds 1 more on each floor.',hi:'Up here! Watch the windows!',in:'I\'ve been living out of other people\'s cupboards. I know where to look.'},
 {n:'Sol',v:10,gun:'ar',t:'Has 25 more health.',hi:'I thought I was the last one.',in:'It\'s warm in here. I forgot what that\'s like.'}];
const MARTA=1,OWEN=2,PRIYA=3,THEO=4,NELL=5,REED=6,JOAN=7,WES=8,TAMSIN=9,SOL=10;
/* where people stand or sit at home: tile, and the window they hold in an attack. The rest take a window of their own, see homeFolk.
   IDLE is where they wander to by day, away from the table */
const SPOTS=[[3,15,[2,15]],[9,20,[9,21]]],CORNER=[4,19],IDLE=[[3,15],[9,20],[11,15],[4,15],[4,19],[15,6],[13,10],[16,16],[5,4],[10,7]];
MODES.dawn={...MODES.night,name:'Daybreak',save:'bu_dawn_best',camp:true,grenades:1,hp:r=>MODES.night.hp(Math.min(r,13)),count:r=>raiding()?raidSize():MODES.night.count(r%5?r:r+1)-(campBoss()?3:0),
 /* an attack comes in three waves, with a breath between them */
 gap:(r,h)=>raiding()&&S.left>0&&S.left%Math.ceil(S.total/waves())===0?7:MODES.classic.gap(r,h)*(raiding()&&S.camp.day>1?CAMP.pace/aliveFolk().length:1),roundEnd(){campClear()}};
/* which way each wave comes: most of it through two rooms, never the same two twice in a row, so there is somewhere to run to */
const SIDES=['LIVING ROOM','GARAGE','WARD','WORKSHOP','KITCHEN','HALL','BEDROOM'],waveNo=()=>clamp(waves()+1-Math.ceil(S.left/Math.ceil(S.total/waves())),1,waves());
function waveWindow(){
 const P=S.pair,n=waveNo();if(lastNight()){if(P.wave!==n){P.wave=n;const q=P.folk.find(q=>!q.dead);if(q&&n>1)tell(q.n,n===ENDING.waves?'Last of them. Hold on!':`That was ${numLow(n-1)}. ${numUp(ENDING.waves+1-n)} more until sunrise.`,4)}return null}if(P.wave!==n){const o=P.sides||[],l=[...new Set(WINS.filter(w=>S.rooms[w.room]).map(w=>w.room))].map(r=>[rnd()+(o.includes(r)?1:0),r]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(q=>q[1]);P.wave=n;P.sides=l;const q=P.folk.find(q=>!q.dead);if(q&&n>1)tell(q.n,`Now the ${list(l.map(r=>SIDES[r].toLowerCase()))}!`,4)}
 if(rnd()>CAMP.side)return null;const l=WINS.filter(w=>P.sides.includes(w.room)&&S.z.filter(z=>z.w===w&&z.st!=='hunt').length<4);return l.length?l[ri(l.length)]:null;
}
const raiding=()=>!!S.camp&&(S.camp.step==='raid'||S.camp.step==='n1'&&S.camp.leg===4),athome=()=>!!S.camp&&S.camp.step==='day';
const campBoss=()=>{const T=S.camp.trip;return S.camp.step==='trip'&&!!T&&T.f===4&&S.camp.places[T.k]<5};
const raidSize=()=>{const C=S.camp;const n=CAMP.crew*aliveFolk().length;return C.step==='n1'?16:(C.raids<2?20:n+CAMP.grow*C.raids+2*C.light+swarm())*(lastNight()?ENDING.last:1)|0},raidHard=()=>{const C=S.camp;return C.step==='n1'?5:C.raids<2?4:Math.min(20,3+Math.floor(CAMP.tough*C.raids))};
const aliveFolk=()=>S.camp.folk.map((f,i)=>({f,i,...FOLK[i]})).filter(q=>q.f.alive),me=()=>S.camp.folk[S.camp.me],myName=i=>FOLK[i].n;
/* Owen's leg needs one night */
const canWalk=i=>i!==OWEN||S.camp.day>0||aliveFolk().length<2,inHouse=i=>!!S.camp.folk[i]&&S.camp.folk[i].alive;
/* out on a floor with a pack: a trip, or one of the first night's four floors */
const onTrip=()=>!!S.camp&&(S.camp.step==='trip'||S.camp.step==='n1'&&S.camp.leg<4),firstPack=()=>({k:'first',f:0,pack:{},gain:[],guns:[],from:0});
const packCap=()=>(S.camp.built.pack?16:CAMP.cap)+(S.camp.me===REED?4:0),packed=()=>S.camp.trip?GOODKEYS.reduce((n,k)=>n+(S.camp.trip.pack[k]||0),0):0,packRoom=()=>packCap()-packed();
const nightNo=()=>S.camp.day+1;
/* how many times each floor of each place was cleared lately. Each time leaves 1 less to find */
const noTook=o=>Object.fromEntries(Object.keys(PLACES).map(k=>[k,[0,1,2,3,4].map(i=>o&&o[k]&&isNum(o[k][i])?Math.max(0,o[k][i]):0)]));
const haulAt=k=>PLACES[k].haul||CAMP.haul,haulOf=(k,f)=>{const C=S.camp;return Math.max(1,haulAt(k)[f]-C.took[k][f])+(f===4&&C.places[k]<5?CAMP.first:0)},stock=k=>haulAt(k).reduce((n,h,f)=>n+Math.max(1,h-S.camp.took[k][f]),0)/haulAt(k).reduce((a,b)=>a+b,0);
function startCamp(){
 CFG.mode='night';newGame(MODES.dawn);
 S.camp={v:1,step:'n1',leg:0,day:0,me:0,points:0,food:1,scrap:4,ammo:3,fuel:1,noise:0,light:0,luck:1,fire:0,built:{},rack:[],boards:[],call:0,due:0,folk:FOLK.map((q,i)=>({alive:i<3,met:i<3,hp:100,c:{},guns:[mkGun('pistol'),...q.gun?[mkGun(q.gun)]:[]],armor:0,job:'rest'})),places:Object.fromEntries(Object.keys(PLACES).map(k=>[k,0])),took:noTook(),trip:firstPack(),lost:null,sign:null,came:[],gone:[],raids:0,kills:0,trips:0,told:{}};
 S.hid=0;S.key=false;S.amm=1e9;S.rolls=2;wear(0);toFloor();playScene('intro');
}
/* ----- one body, several people: what you carry belongs to the person you are ----- */
function wear(i){
 const C=S.camp,f=C.folk[i],p=S.p;C.me=i;S.c={...f.c};if(C.trip)for(const k of C.trip.gain)S.c[k]=(S.c[k]||0)+1;
 S.guns=f.guns;S.cur=f.guns.length-1;S.reload=0;S.armor=f.armor||0;S.perks={};p.maxHp=full();p.hp=clamp(f.hp,1,p.maxHp);S.lock={z:null,t:0,lost:0,on:false};
}
function putAway(){const f=me(),C=S.camp;f.hp=Math.max(0,S.p.hp);f.guns=S.guns;f.armor=S.armor;if(C.step==='n1')f.c={...S.c};C.points=S.points;C.kills=S.kills}
/* ----- saving: at the start of every floor, day and attack ----- */
let CAMPHELD=null;
const goodCamp=q=>!!q&&q.v===1&&['n1','day','trip','raid'].includes(q.step)&&Array.isArray(q.folk)&&q.folk.length>2&&q.folk.length<=FOLK.length&&q.folk.every(f=>f&&Array.isArray(f.guns)&&f.guns.length>0&&f.guns.length<3&&f.guns.every(w=>w&&Object.hasOwn(GUNS,w.id))&&isNum(f.hp)&&!!f.c)&&!!q.folk[q.me]&&q.folk[q.me].alive===true&&[...GOODKEYS,'day','noise','light','raids','leg'].every(k=>isNum(q[k]))&&!!LIGHTSAT[q.light]&&Array.isArray(q.boards)&&!!q.built&&!!q.told&&!!q.places&&typeof q.places==='object'&&(q.step!=='trip'||!!q.trip&&!!PLACES[q.trip.k]&&!!PLACES[q.trip.k].floors[q.trip.f]&&!!q.trip.pack&&Array.isArray(q.trip.gain));
try{const q=JSON.parse(localStorage.getItem('bu_dawn'));if(goodCamp(q))CAMPHELD=q}catch(e){}
function campSave(){putAway();S.camp.gren=S.gren;S.camp.rolls=S.rolls;S.camp.amm=S.amm;try{CAMPHELD=JSON.parse(JSON.stringify(S.camp));localStorage.setItem('bu_dawn',JSON.stringify(CAMPHELD))}catch(e){}}
function campDrop(){CAMPHELD=null;try{localStorage.removeItem('bu_dawn')}catch(e){}}
function campLoad(){
 const q=JSON.parse(JSON.stringify(CAMPHELD));CFG.mode='night';newGame(MODES.dawn);S.hid=0;S.key=false;S.camp=q;const guns=l=>(Array.isArray(l)?l:[]).filter(w=>w&&Object.hasOwn(GUNS,w.id)).map(w=>({id:w.id,up:!!w.up,mag:clamp(isNum(w.mag)?w.mag:0,0,300),m:counts(w.m,k=>MODS.includes(k))}));/* saves from before the rack have none */q.rack=guns(q.rack);/* nor has one from before the others could be found */while(q.folk.length<FOLK.length)q.folk.push({alive:false,met:false,hp:100,c:{},guns:[mkGun('pistol'),mkGun(FOLK[q.folk.length].gun)],armor:0,job:'rest'});q.folk.forEach((f,i)=>{if(i<3)f.met=true});q.came=(Array.isArray(q.came)?q.came:[]).filter(i=>FOLK[i]);q.gone=(Array.isArray(q.gone)?q.gone:[]).filter(i=>FOLK[i]);if(q.sign&&!(PLACES[q.sign.k]&&FOLK[q.sign.i]&&isNum(q.sign.f)))q.sign=null;q.points=0;q.luck=isNum(q.luck)?q.luck:rnd();q.fire=isNum(q.fire)?clamp(q.fire,0,9):0;q.call=isNum(q.call)?q.call:0;q.due=q.call&&isNum(q.due)?q.due:0;/* two places became four */for(const k in PLACES)q.places[k]=isNum(q.places[k])?clamp(q.places[k]|0,0,5):0;q.took=noTook(q.took);if(q.lost)q.lost.f=isNum(q.lost.f)?q.lost.f:0;if(q.sign&&q.sign.f>3)q.sign.f=1;if(q.step==='n1'&&q.leg<4&&!(q.trip&&q.trip.pack))q.trip=firstPack();if(q.trip)q.trip.guns=guns(q.trip.guns);if(q.lost)q.lost.guns=guns(q.lost.guns);
 for(const f of q.folk){f.c=counts(f.c,k=>Object.hasOwn(CARDS,k)&&!CAMPOUT.has(k));f.guns=guns(f.guns)}
 if(q.trip)q.trip.gain=q.trip.gain.filter(k=>Object.hasOwn(CARDS,k)&&!CAMPOUT.has(k));S.kills=q.kills|0;S.points=q.points|0;S.gren=isNum(q.gren)?q.gren:2;S.rolls=isNum(q.rolls)?q.rolls:0;S.amm=isNum(q.amm)?q.amm:q.ammo;wear(q.me);
 q.step==='day'?toDay():raiding()?toRaid():toFloor();
}
const campBest=()=>{try{return+localStorage.getItem('bu_dawn_best')||0}catch(e){return 0}};
const campSaid=q=>q.step==='n1'?'Night 1':q.step==='day'?'Day '+q.day:'Night '+(q.day+1);
const campWhere=()=>{const C=S.camp;return campSaid(C)+(C.step==='trip'?', floor '+(C.trip.f+1):'')};
/* the big number as a fight begins, and the words under it */
const campTitle=()=>{const C=S.camp;return C.step==='trip'?[C.trip.f+1,MP.name.toUpperCase()+(campBoss()?': BOSS':'')]:raiding()?[nightNo(),C.step==='n1'?MP.name.toUpperCase():lastNight()?'THE LAST NIGHT':'THEY ARE COMING']:[C.leg+1,MP.name.toUpperCase()]};
/* ----- places ----- */
/* the next floor of the first night or of a trip, laid out like any Night shift floor */
function toFloor(){
 const C=S.camp;if(C.step==='n1'){S.at=LEGS[C.leg];S.round=C.leg}else{const P=PLACES[C.trip.k];S.at=P.floors[C.trip.f];S.round=P.at+C.trip.f-1+Math.min(9,Math.max(0,C.day-2)/CAMP.harder|0)}
 campSave();S.sun=0;settleFloor();sfx('step');
}
/* the last thing settleFloor does */
function campLaid(){
 const C=S.camp;S.cans=null;S.loose=[];S.relic=null;S.heap={};S.heapAt=null;S.scan=null;S.lag=0;S.quiet=CAMP.quiet;if(MP.hide)return homeLaid();
 if(onTrip())placeCans();placeStray();
}
/* a room that was opened stays open and lit, and its windows need holding in an attack */
function homeLaid(){
 const n=S.camp.light,C=S.camp;S.open={c:n>1,b:n>2,d:n>2};S.rooms=MP.rooms.map((_,i)=>i===2?n>1:i===3?n>2:true);S.power=true;WINS.forEach((w,i)=>{w.boards=clamp(isNum(C.boards[i])?C.boards[i]:6,0,6)});campLight();grid();flow(true);
}
/* the morning after an attack is golden */
const DUSK=[.86,.92,1.2],DAWN=[1.45,1.07,.82],morning=()=>athome()||!!S.camp.won,goldDay=()=>S.camp.day<2||!S.camp.noise||!!S.camp.won;
/* the room goes from night to gold while S.sun runs down. The lamps and your torch fade as the daylight comes in.
   Everything here ends at exactly what campLight, sunUp and drawBeams use on a golden day, so nothing jumps when the day begins */
function sunrise(){const k=clamp(1-S.sun/CAMP.sunup,0,1),a=S.camp.light?.2:.15,q=Math.min(1,k*1.5);MP.amb=a+(.62-a)*k;MP.tone=DUSK.map((v,i)=>v+(DAWN[i]-v)*q);MP.mix=clamp((k-.2)/.6,0,1);MP.notorch=MP.mix>=1}
/* the low sun. It stands in one place, so its light only comes straight in through the windows that face it, and always the same way.
   Each of those puts the shape of its panes on the floor nearby, or thin slits when it is boarded up, with a faint shaft in the air between. The other windows only glow */
const SUNWAY=[.74,-.67],PANE={from:24,to:66,soft:3};
function drawBeams(ox,oy){
 if(!S.camp||!MP.hide)return;const k=S.sun>0?Math.min(1,(1-S.sun/CAMP.sunup)*1.4):morning()?goldDay()?1:.4:0,[u,v]=SUNWAY;sunAir(ox,oy);
 for(const w of WINS){if(!S.rooms[w.room])continue;const X=w.cx+w.nx*13-ox,Y=w.cy+w.ny*13-oy;if(X<-110||X>VW+110||Y<-110||Y>VH+110)continue;
  if(k<1&&!morning()){/* the moon, until the sun is up */const G=g.createLinearGradient(X,Y,X+w.nx*46,Y+w.ny*46);G.addColorStop(0,'#28374a');G.addColorStop(1,'#000');g.globalAlpha=(1-k)*.6;g.fillStyle=G;const a=w.nx*46,b=w.ny*46,c=w.ny?1:0,d=w.nx?1:0;g.beginPath();g.moveTo(X-c*9,Y-d*9);g.lineTo(X+c*9,Y+d*9);g.lineTo(X+a+c*23,Y+b+d*23);g.lineTo(X+a-c*23,Y+b-d*23);g.fill()}
  if(k<=0)continue;spot('#ffc070',X,Y,26,.3*k);const face=u*w.nx+v*w.ny;if(face<.2)continue;
  const far=Math.min(PANE.to,ray(X+ox,Y+oy,Math.atan2(v,u),PANE.to)-4),near=PANE.from;if(far<near+10)continue;
  /* a point on the floor: a along the light, c across the window */
  const lx=w.ny?1:0,ly=w.nx?1:0,to=(a,c)=>g.lineTo(X+u*a+lx*c,Y+v*a+ly*c),quad=(a,b,c,d)=>{g.beginPath();to(a,c);to(b,c);to(b,d);to(a,d);g.closePath();g.fill()};
  g.fillStyle='#ffb868';g.globalAlpha=.05*k;quad(0,far,-8,8);quad(0,near+8,-7,7);
  /* an open front door is one plain opening down to the floor, so its light starts at the step and is as wide as the gap between the two doors. Boards across it leave bands of light */
  if(MP.front&&w.x===MP.front[0]&&w.y===MP.front[1]){const bands=w.boards>0?[[0,far*.16],[far*.34,far*.48],[far*.66,far*.8]]:[[0,far]];
   g.fillStyle='#ffc983';for(let i=0;i<PANE.soft;i++){g.globalAlpha=.1*k;const e=i*1.4;for(const[a,b]of bands){if(w.boards>0)quad(a-13*(a>0),b-13,-11-e*.6,11+e*.6);else quad(-13,b-13-9*i,-11-e*.6,11+e*.6)}}continue}
  const mid=(near+far)/2,panes=w.boards>0?[[near,far,-8,-6],[near,far,-1,1.5],[near,far,6,7.5]]:[[near,mid-2.5,-9.5,-1.8],[near,mid-2.5,1.8,9.5],[mid+2.5,far,-9.5,-1.8],[mid+2.5,far,1.8,9.5]];
  g.fillStyle='#ffc983';for(let i=0;i<PANE.soft;i++){g.globalAlpha=(w.boards>0?.13:.14)*k;const e=i*1.1-.6;for(const[a,b,c,d]of panes)quad(a-e*1.6,b+e*1.6,c-e,d+e)}
  if(CFG.fx)for(let i=0;i<4;i++){const q=(i*.27+w.x*.13+S.t*(.01+i*.003))%1;g.globalAlpha=k*.45*Math.sin(q*PI);g.fillStyle='#ffe6b0';g.fillRect(X+u*far*q+lx*Math.sin(S.t*.6+i*2.1)*7|0,Y+v*far*q+ly*Math.sin(S.t*.6+i*2.1)*7|0,1,1)}}
 g.globalAlpha=1;if(S.sun>0||morning()&&goldDay()){g.globalAlpha=.07*k;g.fillStyle='#ff9440';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
}
function campLight(){
 const C=S.camp,L=HIDELIGHT,n=C.light,day=morning(),lamps=d=>{MP.fires=d?L.day:[...n?L.bulb:L.candle,...n>1?L.ward:[],...n>2?L.shop:[]];MP.glows=d?[]:[['#ff8a2a',17.5,4.9,34,.3],...n?[]:[['#ffa84a',7.9,16.6,28,.3]]];LIGHTS=[]};
 MP.notorch=day;MP.mix=day?1:0;MP.amb=day?.62:n?.2:.15;MP.tone=day&&goldDay()?DAWN:day?[1.12,1.04,.94]:DUSK;DAYMAP=null;
 if(S.sun>0){lamps(true);DAYMAP=light(1)}lamps(day);if(S.sun>0)sunrise();
}
/* the lamps on the light map. While the sun comes up, those of the night fade into the daylight */
let DAYMAP=null;
function lampLight(p,ox,oy){const m=S.camp&&MP.hide&&DAYMAP&&S.sun>0?MP.mix:0;lg.globalAlpha=1-m;lg.drawImage(light(p),-ox/4,-oy/4);if(m>0){lg.globalAlpha=m;lg.drawImage(DAYMAP,-ox/4,-oy/4)}lg.globalAlpha=1}
const homePerson=(i,x,y,w,sit)=>{const f=S.camp.folk[i],W=w||{nx:0,ny:-1},q=person(sit?1:0,FOLK[i].n,FOLK[i].v,y*COLS+x,W,0);q.id=i;q.max=fullOf(f);q.hp=clamp(f.hp,1,q.max);q.w=w;q.down=0;q.up=0;return q};
const fullOf=f=>f.c.glass?60:100+25*(f.c.hearty||0)+(f===S.camp.folk[SOL]?25:0);
/* the others, at their places. In an attack everybody who can stand holds a window: the two by the lobby first, then one each in the rooms with light */
function homeFolk(fight){
 const l=aliveFolk().filter(q=>q.i!==S.camp.me),out=[],win=([x,y])=>WINS.find(w=>w.x===x&&w.y===y),used=new Set(SPOTS.map(s=>win(s[2])));let n=0;
 for(const q of l){if(!canWalk(q.i)){out.push(homePerson(q.i,...CORNER,null,true));continue}
  if(n<SPOTS.length){const s=SPOTS[n++];out.push(homePerson(q.i,s[0],s[1],win(s[2]),false));continue}
  const w=fight?WINS.find(w=>S.rooms[w.room]&&!used.has(w)&&!WALK[tile(w.cx+w.nx*TS,w.cy+w.ny*TS)]):null;
  if(w){used.add(w);const t=tile(w.cx+w.nx*TS,w.cy+w.ny*TS);out.push(homePerson(q.i,t%COLS,t/COLS|0,w,false))}else{const s=IDLE[2+n++%(IDLE.length-2)];out.push(homePerson(q.i,s[0],s[1],null,false))}}
 if(!fight)for(const q of out)q.calm=true;return out;
}
/* ----- walking. One step towards e.to, by the shortest way. True when there */
const sendTo=(e,x,y,v=62)=>{const t=y*COLS+x;e.to={x:X_(t),y:Y_(t),F:wayTo(t),v,t:0}};
function stroll(e,dt){
 const q=e.to;if(!q)return true;q.t+=dt;let x=q.x,y=q.y;if(!clearWalk(e.x,e.y,x,y)&&hyp(x-e.x,y-e.y)>8){const i=tile(e.x,e.y);let n=i,b=q.F[i]<0?999:q.F[i];for(const d of[1,-1,COLS,-COLS])if(q.F[i+d]>=0&&q.F[i+d]<b){b=q.F[i+d];n=i+d}x=X_(n);y=Y_(n)}
 const m=hyp(x-e.x,y-e.y),k=q.v*dt;/* never stuck for good */if(hyp(q.x-e.x,q.y-e.y)<=k||q.t>14){e.x=q.x;e.y=q.y;e.to=null;e.moving=false;return true}
 if(m>0){const s=Math.min(1,k/m);e.x+=(x-e.x)*s;e.y+=(y-e.y)*s;e.moving=true;e.anim=(e.anim||0)+dt*8;if(Math.abs(x-e.x)>1||Math.abs(y-e.y)>1){face(e,x-e.x,y-e.y);e.ang=Math.atan2(y-e.y,x-e.x)}}return false;
}
/* ----- the others in an attack. They hold a window, go where zombies are, step back from claws and help each other up. The gun they own counts ----- */
const FIGHT={v:74,near:50,wait:.8,base:.1,gun:.11,help:.5};
/* part of a zombie's health one of their shots takes */
const theirHit=q=>{const w=S.camp.folk[q.id].guns.at(-1),G=GUNS[w.id];return FIGHT.wait*(FIGHT.base+FIGHT.gun*Math.min(1.5,G.dmg*(G.pel||1)*G.rate/420)*(w.up?1.4:1))*(q.id===NELL?1.5:1)};
function fightMove(q,dt){
 const P=S.pair,t=tile(q.x,q.y);if(q.at!==t&&!WALK[t]){q.at=t;q.F=wayTo(t)}if(q.i)return false;const going=q.to?!stroll(q,dt):false;
 if((q.plan=(q.plan??rnd())-dt)>0)return going;q.plan=.35+rnd()*.3;const go=i=>{const x=i%COLS,y=i/COLS|0;if(hyp(X_(i)-q.x,Y_(i)-q.y)<10){q.to=null;return false}if(!q.to||q.goal!==i){q.goal=i;sendTo(q,x,y,FIGHT.v*(q.id===JOAN?1.1:1));q.to.t=0}return true};
 const Z=S.z.filter(z=>!z.dead&&z.st==='hunt'),d=z=>hyp(z.x-q.x,z.y-q.y),close=Z.filter(z=>d(z)<FIGHT.near);
 /* too close: the free tile nearby that is farthest from all of them */
 if(close.length){let b=-1,bs=0;for(let y=-3;y<4;y++)for(let x=-3;x<4;x++){const i=t+y*COLS+x;if(q.F[i]<1||q.F[i]>4||!clearWalk(q.x,q.y,X_(i),Y_(i)))continue;const v=Math.min(...Z.map(z=>hyp(z.x-X_(i),z.y-Y_(i))))-q.F[i]*2;if(v>bs){bs=v;b=i}}if(b>=0&&bs>30)return go(b);return false}
 /* somebody is down: whoever is nearest goes */
 const down=P.folk.find(o=>o.dead&&!o.gone);if(down&&P.folk.filter(o=>!o.dead&&!o.i).sort((a,b)=>hyp(a.x-down.x,a.y-down.y)-hyp(b.x-down.x,b.y-down.y))[0]===q)return go(tile(down.x,down.y));
 const far=z=>q.F[tile(z.x,z.y)],others=(f)=>P.folk.filter(o=>o!==q&&!o.dead&&f(o)).length;
 if(Z.some(z=>d(z)<PAIR.range*TS*.8&&sees(q.x,q.y,z.x,z.y))){q.to=null;return false}
 const z=Z.filter(z=>far(z)>=0&&far(z)<22&&others(o=>o.on===z)<2).sort((a,b)=>far(a)-far(b))[0];q.on=z||null;if(z)return go(tile(z.x,z.y));
 /* nothing inside: to a window they are tearing at that nobody has, or back to their own */
 const load=w=>S.z.filter(z=>!z.dead&&z.w===w&&z.st!=='hunt').length,post=w=>tile(w.cx+w.nx*TS,w.cy+w.ny*TS),own=q.w||P.w;if(!q.w0)q.w0=own;
 const w=load(q.w0)?q.w0:WINS.filter(w=>S.rooms[w.room]&&load(w)&&!others(o=>o.w===w)&&!WALK[post(w)]).sort((a,b)=>q.F[post(a)]-q.F[post(b)])[0]||q.w0;q.w=w;return go(post(w));
}
/* by day everybody finds something to do every now and then */
function wander(dt){
 for(const q of S.pair.folk){if(q.i||q.dead)continue;if(q.to){stroll(q,dt);continue}if((q.idle=(q.idle===undefined?2+rnd()*8:q.idle)-dt)>0||hyp(q.x-S.p.x,q.y-S.p.y)<44)continue;q.idle=7+rnd()*9;
  const l=IDLE.filter(([x,y])=>S.rooms[roomOf(x,y)]&&!WALK[y*COLS+x]&&!S.pair.folk.some(o=>hyp((o.to||o).x-x*TS-12,(o.to||o).y-y*TS-12)<30));if(l.length)sendTo(q,...l[ri(l.length)],46)}
}
/* ----- somebody else alive. A light on one floor of a place tells you by day. They hold a window there and come home if you ask them to ----- */
function lookOut(){
 const C=S.camp;if(C.sign&&(C.day>C.sign.until||C.folk[C.sign.i].met)){if(!C.folk[C.sign.i].met&&C.day>C.sign.until)C.report.push(`The light at ${PLACES[C.sign.k].s} has gone out.`);C.sign=null}
 const l=C.folk.map((f,i)=>i).filter(i=>i>2&&!C.folk[i].met&&!C.folk[i].lost);if(C.sign||C.day<2||!l.length||aliveFolk().length>=CAMP.house||C.day>2&&rnd()>CAMP.sign)return;
 /* nobody holds out on the train: its carriages shut behind you */const k=C.day===2?'hotel':['hotel','cellars','woods'][ri(3)];C.sign={k,i:l[ri(l.length)],f:C.day===2?1:1+ri(3),until:C.day+CAMP.signs};
}
const signHere=()=>{const C=S.camp,T=C.trip,s=C.sign;return C.step==='trip'&&!!s&&s.k===T.k&&s.f===T.f&&!C.folk[s.i].met&&!C.folk[s.i].lost};
function placeStray(){
 if(!signHere())return;const i=S.camp.sign.i,l=pairSpots(),w=l.length?WINS[l[0].w]:WINS[0],t=l.length?l[0].g:tile(w.cx+w.nx*TS,w.cy+w.ny*TS);if(!l.length&&WALK[t])return;
 const q=person(0,FOLK[i].n,FOLK[i].v,t,w,0);q.hp=q.max=120+14*S.round;w.boards=3;S.pair={w,stray:i,hello:FOLK[i].hi,sent:0,came:0,theirs:0,t:0,over:false,gift:false,folk:[q]};
}
const stray=()=>S.pair&&S.pair.stray>0&&!S.pair.asked?S.pair.folk.find(q=>!q.dead):null;
/* where they are, from the first second until they leave or die: a sign with their name over them, or at the edge of the screen on the way to them, clear of the readouts.
   It flashes red while they are being hurt */
/* they leave the gun they would have brought home, for whoever walks over it. Nobody finds them alive a second time */
function strayDied(q){const C=S.camp,i=S.pair.stray;C.folk[i].lost=true;C.sign=null;S.relic={x:q.x,y:q.y,id:FOLK[i].gun,n:q.n}}
function takeLeft(){const q=S.relic;S.relic=null;S.camp.trip.guns.push(mkGun(q.id));sfx('buy');float(S.p.x,S.p.y-46,GUNS[q.id].n.toUpperCase()+' FOR THE RACK','#8fd0ff',1)}
let MARK=null;
function strayMark(ox,oy){
 const q=stray()||S.relic;MARK=null;if(!q)return;const c=!q.who?'#c9cfd8':q.hurt>0?'#ff5a4a':'#8fd0ff',X=(q.x-ox)*Z,Y=(q.y-oy-(q.who?44:16))*Z,L=26,T=CH_<460?64:Math.min(190,CH_*.36),B=CH_-104,on=X>L&&X<CW-L&&Y>18&&(q.y-oy)*Z<CH_-6;let x=X,y=Y+Math.sin(S.t*4)*2,a=PI/2;
 if(!on){const[vx,vy]=via(q.x,q.y),mx=CW/2,my=(T+B)/2,dx=(vx-ox)*Z-mx,dy=(vy-oy)*Z-my,m=Math.min((mx-L)/Math.abs(dx||1e-6),(B-T)/2/Math.abs(dy||1e-6));a=Math.atan2(dy,dx);x=mx+dx*m;y=my+dy*m}
 MARK={x,y,on};ctx.save();ctx.lineJoin='round';ctx.translate(x,y);ctx.save();ctx.rotate(a);for(const[k,o]of[['#000',3],[c,0]]){ctx.fillStyle=k;ctx.beginPath();ctx.arc(0,0,13+o,0,TAU);ctx.fill();ctx.beginPath();ctx.moveTo(21+o*1.4,0);ctx.lineTo(9,-9-o);ctx.lineTo(9,9+o);ctx.fill()}ctx.restore();
 if(q.who){ctx.fillStyle='#0d1a26';ctx.beginPath();ctx.arc(0,-4,3.6,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(0,7,6.5,PI,TAU);ctx.fill();}else ctx.drawImage(gunS[q.id],-14,-8,28,16);
 ctx.font='700 13px ui-monospace,Menlo,Consolas,monospace';ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.fillStyle=c;const n=q.n.toUpperCase()+(q.who?'':'\'S GUN'),w=ctx.measureText(n).width/2+4,tx=clamp(x,w,CW-w)-x,ty=on||y>CH_/2?-20:32;ctx.strokeText(n,tx,ty);ctx.fillText(n,tx,ty);ctx.restore();
}
/* they go ahead, and stand in the door the next morning. From now on they count as one of the house, also if you don't make it back */
function bringHome(){const C=S.camp,q=stray();if(!q)return;const i=S.pair.stray,f=C.folk[i];S.pair.asked=true;f.met=f.alive=true;f.hp=Math.round(clamp(100*q.hp/q.max,40,100));f.job='rest';C.came.push(i);C.sign=null;tell(q.n,'I know the place. I\'ll be there by sunrise.',6);sfx('up');const E=DOORS.a.t[1];sendTo(q,E.x,E.y+1,80);q.leave=true}
/* ----- the days ----- */
function toDay(){
 const C=S.camp;C.step='day';C.trip=null;S.sayT=0;S.at='hide';S.round=1;S.sun=0;S.gren=2;S.points=0;S.amm=C.ammo;const news=armUp();wear(C.me);settleFloor();S.phase='day';S.calm=0;S.p.x=6.5*TS;S.p.y=15.2*TS;
 if(C.day===1&&!C.told.boards){/* the first morning shows what boards are for */C.told.boards=1;let n=0;for(const w of WINS)if(S.rooms[w.room]&&n<3){w.boards=0;n++}C.boards=WINS.map(w=>w.boards)}
 S.pair={safe:true,home:true,ws:[],folk:homeFolk(false),hello:'',theirs:0,t:0};if(C.report)for(const i in news)C.report.push(`${+i?FOLK[i].n:'Your friend'} took the ${news[i]} from the rack.`);campSave();flow(true);camera();hud();
}
const say=(i,t,s=7)=>{S.who=FOLK[i].n;S.said=S.line=t;S.sayT=s;S.pa=S.own=S.crackle=false;sfx('step')};
const talker=(...l)=>l.find(i=>S.camp.folk[i].alive&&i!==S.camp.me);
/* sunrise: eat, sleep. slept says whether everybody was at home */
function toMorning(){
 const C=S.camp,l=()=>aliveFolk(),came=C.came.filter(i=>i!==C.me),gone=C.gone;gone.home=C.raided;C.report=[];
 if(C.raided){C.noise=0;C.raided=false;C.near='';if(C.day>1){for(const k in CAMP.loot)C[k]+=CAMP.loot[k];C.report.push(`The house held. You found ${CAMP.loot.ammo} ammo and ${CAMP.loot.scrap} scrap.`)}}C.luck=rnd();
 C.day++;if(C.day%CAMP.back===0)for(const k in C.took)C.took[k]=C.took[k].map(n=>Math.max(0,n-1));
 if(C.day>2){const need=foodNeed();if(C.food>=need){C.food-=need;C.hungry=false;C.report.push(`Everyone ate ${need} food and healed 15.`)}else{C.food=0;C.hungry=true;C.report.push('Not enough to eat, so nobody healed.')}}
 for(const q of l())if(!C.hungry)q.f.hp=Math.min(fullOf(q.f),q.f.hp+15);else q.f.hp=Math.max(1,q.f.hp);
 for(const q of l())q.f.job='rest';if(C.day>campBest()){C.record=true;try{localStorage.setItem('bu_dawn_best',C.day)}catch(e){}}
 lookOut();C.came=[];C.gone=[];toDay();if(C.day<3)return playScene(C.day<2?'sunrise':'day2',C.day<2?null:()=>openCamp('dawn'));
 const open=()=>openCamp('dawn'),next=C.near?()=>playScene('passed',open):open,news=newsScene(gone.length),out=news?()=>playScene(news,next):next,then=came.length?()=>playScene('came',out,came):out;C.near='';gone.length?playScene('gone',then,gone):then();
}
/* ----- jobs: one a day for each person. Scrap for them is set aside at once, and they are done as night falls ----- */
const damaged=()=>WINS.some((w,i)=>S.rooms[w.room]&&(S.camp.boards[i]??6)<6),/* Marta and Owen make things cheaper for the whole house, whoever does the work, so two builds cost what the cards say */jobCost=k=>k==='board'?inHouse(MARTA)?0:1:k==='press'?2:k==='light'?LIGHTSAT[S.camp.light+1].cost-(inHouse(OWEN)?1:0):FIXUPS[k]?FIXUPS[k].cost-(inHouse(OWEN)?1:0):0;
const setAside=(but=-1)=>aliveFolk().reduce((n,q)=>n+(q.i===but?0:jobCost(q.f.job)),0),spare=(but)=>S.camp.scrap-setAside(but);
/* fuel is spent like scrap: set aside at once, gone by dark */
const jobFuel=k=>k==='light'?LIGHTSAT[S.camp.light+1].fuel:k==='fire'?1:0,fuelAside=()=>aliveFolk().reduce((n,q)=>n+jobFuel(q.f.job),0),paid=()=>spare()>=0&&S.camp.fuel>=fuelAside();
const jobPrice=k=>{const a=jobCost(k),b=jobFuel(k);return[a&&a+' scrap',b&&b+' fuel'].filter(Boolean).join(', ')||'free'};
/* the same price as a list: what it takes, how much, and what is left to spend */
const jobBill=k=>[['Scrap',jobCost(k),spare()],['Fuel',jobFuel(k),S.camp.fuel-fuelAside()]].filter(q=>q[1]).map(([n,need,have])=>[n,need,Math.max(0,plainN(have))]);
const pressed=()=>(S.camp.light>2?2:1)+(inHouse(WES)?1:0),rested=()=>(S.camp.light>1?50:25)+(inHouse(PRIYA)?15:0),handsUp=()=>Math.min(CAMP.jobs,aliveFolk().length);
const jobSay=(i,k)=>k==='rest'?['Rest',`Heals ${rested()}.`]:k==='board'?['Board up','Every window gets all its boards back.']:k==='press'?['Press ammo',`Makes ${pressed()} ammo.`]:k==='light'?[['Fix the generator','Light the ward','Light the workshop'][S.camp.light],LIGHTSAT[S.camp.light+1].d]:k==='fire'?['Make grenades',`${CAMP.fire} more for the next trip or attack. What you don't throw, you keep.`]:[FIXUPS[k].n,FIXUPS[k].d];
/* what this person could do today. One is enough for a job that is done once */
const jobsToday=()=>['board','press','light','fire',...Object.keys(FIXUPS)].filter(k=>(k!=='board'||damaged())&&(k!=='light'||S.camp.light<3)&&(!FIXUPS[k]||!S.camp.built[k]));
const jobList=()=>aliveFolk().map(q=>q.f.job).filter(k=>k!=='rest');
/* the day is one list of jobs, as many as there are people, three at most. The game picks who does what: Marta boards, Owen builds, and of the others the healthiest works, so whoever is hurt rests */
function assign(l){
 const f=aliveFolk().sort((a,b)=>(a.i===S.camp.me?S.p.hp:a.f.hp)-(b.i===S.camp.me?S.p.hp:b.f.hp)).reverse();for(const q of f)q.f.job='rest';
 for(const k of['board','light',...Object.keys(FIXUPS),'press','fire'])for(const j of l){if(j!==k)continue;const o=f.filter(q=>q.f.job==='rest'),later=q=>q.i===1&&k!=='board'&&l.includes('board')||q.i===2&&k==='press';const q=o.find(q=>q.i===(k==='board'?1:k==='press'?WES:2))||o.find(q=>!later(q))||o[0];if(q)q.f.job=k}
}
/* one tap on a job: on, or off again. Ammo can be pressed more than once. False when there are no hands or no scrap for it */
function toggleJob(k,dry){
 const l=jobList(),n=l.filter(j=>j===k).length,more=[...l,k],was=aliveFolk().map(q=>[q.f,q.f.job]),back=()=>was.forEach(([f,j])=>f.job=j);
 if(!n||k==='press'){if(more.length<=handsUp()){assign(more);if(paid()){if(dry)back();return true}back()}if(!n)return false}
 if(!dry)assign(l.filter(j=>j!==k));return true;
}
/* how many mornings the food lasts */
const foodNeed=()=>Math.max(1,Math.ceil((aliveFolk().length-(inHouse(THEO)&&aliveFolk().length>1?1:0))/(S.camp.built.stove?3:2))),foodDays=n=>Math.floor(n/foodNeed());
function doJobs(){
 const C=S.camp;C.scrap-=setAside();C.fuel-=fuelAside();for(const q of aliveFolk()){const k=q.f.job;if(k==='rest')q.f.hp=Math.min(fullOf(q.f),q.f.hp+(C.hungry?0:rested()));else if(k==='board')C.boards=C.boards.map(()=>6);else if(k==='press')C.ammo+=pressed();else if(k==='light')C.light++;else if(k==='fire')C.fire+=CAMP.fire;else if(FIXUPS[k])C.built[k]=true}
}
/* ----- the evening ----- */
/* the attack risk tonight, in percent, after a trip of so many floors. The night after an attack is always quiet.
   luck is drawn in the morning and saved, so starting the night again changes nothing */
const tonight=()=>S.camp.built.muffler?0:CAMP.night,riskAt=(floors=0)=>S.camp.noise>0?Math.min(90,CAMP.risk*(S.camp.noise+tonight()+floors)):0;
/* everybody who is still alive is home. Either they come now, or it is morning */
function nightEnds(k,floors){
 const C=S.camp,r=riskAt(floors),q=C.luck*100;C.noise+=tonight()+floors;C.near=q>=r&&q<r+CAMP.near&&r>0?'near':'';if(q>=r)return toMorning();
 mode='play';screen();acc=0;C.step='raid';C.trip=null;toRaid();playScene('siege',null,k);
}
function goOut(k,who,ammo){
 const C=S.camp;putAway();doJobs();C.me=who;C.ammo-=ammo;S.amm=ammo;const oil=k==='tower'?radioFuel():0;C.fuel-=oil;C.trip={k,f:0,pack:oil?{fuel:oil}:{},gain:[],guns:[],from:C.places[k]};C.trips++;C.step='trip';S.gren=2+C.fire;C.fire=0;S.rolls=1;wear(who);toFloor();
}
function stayIn(){const C=S.camp;putAway();doJobs();if(!C.hungry)for(const q of aliveFolk())q.f.hp=Math.min(fullOf(q.f),q.f.hp+25);nightEnds('stay',0)}
function toRaid(first){
 const C=S.camp;if(first&&C.trip){for(const k of GOODKEYS)C[k]+=C.trip.pack[k]||0;C.brought={...C.trip.pack};C.trip=null}if(!first&&C.step==='day'){putAway();doJobs();C.step='raid'}if(C.step==='raid')armUp();S.at='hide';S.round=raidHard()-1;S.sun=0;S.amm=C.step==='n1'||C.day<2?1e9:C.ammo;if(C.step!=='n1'){S.gren=2+C.fire;wear(C.me)}campSave();settleFloor();S.calm=C.step==='n1'?3.5:4.5;
 const folk=homeFolk(true),w=(folk.find(q=>q.w)||{}).w||WINS[0];S.p.x=7.5*TS;S.p.y=14.6*TS;if(C.step==='n1'){w.boards=3;S.p.x=9.5*TS;S.p.y=3.6*TS}
 S.pair={home:true,safe:false,w,folk,hello:C.step==='n1'?'I have this window. Take the others.':lastNight()?'Everybody take a window.':C.raids<2?'If somebody goes down, stand still beside them. You have 20 seconds.':'Here they come. Same windows as last time.',sent:0,came:0,theirs:0,t:0,over:false,gift:false};flow(true);camera();hud();if(first)playScene('arrive');
}
/* ----- the last zombie of a fight has fallen ----- */
function campClear(){
 const C=S.camp;S.phase='exit';S.quiet=CAMP.quiet;S.lag=0;if(S.pair&&S.pair.stray){S.pair.over=true;if(stray())tell(S.pair.folk[0].n,'That was the last one. Have you got somewhere to go?',8)}
 if(raiding()){S.pair.over=true;S.sun=CAMP.sunup;campLight();say(talker(1,2,0)??C.me,lastNight()?'It\'s getting light. Do you hear that?':C.step==='n1'?'They\'ve stopped. It\'s getting light.':'That was the last one. It\'s getting light.',5);return}
 if(C.step==='n1'){if(C.leg<3)S.deal=1.2;else openExit();return}
 /* a floor gives its card the first time only */const T=C.trip,fresh=T.f>=C.places[T.k];if(MP.push)placeCans();C.took[T.k][T.f]++;if(fresh){C.places[T.k]=T.f+1;S.deal=1.2}else openExit();
}
/* the sun is up after an attack */
function raidOver(){
 const C=S.camp;putAway();for(const q of S.pair.folk){const f=C.folk[q.id];if(q.gone){f.alive=false;C.gone.push(q.id);C.rack.push(...f.guns.splice(1))}else f.hp=q.dead?25:q.hp;if(q.dead&&!q.gone&&f.guns)f.job='rest'}if(me().hp<1)me().hp=25;
 C.boards=WINS.map(w=>w.boards);if(C.step!=='n1'&&C.day>1)C.ammo=Math.max(0,Math.floor(S.amm*10)/10);if(C.day>1)C.fire=Math.max(0,S.gren-2);C.raids++;if(lastNight())return rescued();C.raided=true;toMorning();
}
/* ----- searching. A few containers hold what the place is for, and each has a small light that blinks until it is empty ----- */
function placeCans(){
 if(S.camp.step==='n1')return firstCans();const C=S.camp,T=C.trip,P=PLACES[T.k];/* the carriages of the train shut behind you, so what it holds is in the last one, once that is clear */if(MP.push&&S.phase!=='exit'){S.cans=[];return}
 const all=haulOf(T.k,T.f)+(C.me===TAMSIN?1:0),o=GOODKEYS.filter(k=>k!==P.get);let n=Math.min(all,3+ri(2)),at=[];while(n&&!(at=wallSpots(n)).length)n--;const m=n===2?1+ri(2):P.get==='food'?1+(rnd()<CAMP.food):Math.ceil(n*CAMP.main),odd=ri(3),/* side finds are seldom food, or what the house already has plenty of */lots=k=>k==='food'||C[k]>=CAMP.lots,other=i=>{const k=o[(odd+i)%3],l=o.filter(q=>!lots(q));return lots(k)&&l.length&&rnd()<CAMP.rare?l[ri(l.length)]:k};
 S.cans=at.map(([x,y],i)=>({x:x*TS+12,y:y*TS+12,k:i<m?P.get:other(i),n:Math.floor(all/n)+(i<all%n?1:0),t:0,full:0,v:i}));
 /* one food in a container at most. The rest of what the floor holds is something else */
 const rest=S.cans.filter(q=>q.k!=='food');if(rest.length)for(const q of S.cans)if(q.k==='food')while(q.n>1){q.n--;rest[ri(rest.length)].n++}
 /* sometimes one loose thing of another kind, to walk over */
 const free=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>5&&at_(i)==='.'&&!WINS.some(w=>hyp(w.x-i%COLS,w.y-(i/COLS|0))<2.2))free.push(i);
 for(let i=ri(2);i--&&free.length;){const q=free[ri(free.length)];S.loose.push({x:X_(q),y:Y_(q),k:C.fuel<3&&rnd()<.5?'fuel':other(ri(3)),n:1})}
 /* whoever died here still has their pack */
 if(C.lost&&C.lost.k===T.k&&(C.lost.f||0)===T.f&&free.length){const far=free.filter(i=>FLOW[i]>8),q=(far.length?far:free)[ri((far.length?far:free).length)];S.cans.push({x:X_(q),y:Y_(q),lost:C.lost,k:'food',n:1,t:0,full:0,v:9})}
}
/* the first night: two or three containers a floor, one of each kind it holds at least */
function firstCans(){
 const F=FIRST[S.camp.leg],l=[];for(const k in F)for(let n=F[k];n>0;n-=2)l.push([k,Math.min(2,n)]);S.cans=wallSpots(l.length).map(([x,y],i)=>({x:x*TS+12,y:y*TS+12,k:l[i][0],n:l[i][1],t:0,full:0,v:i}));
 if(S.camp.leg&1){const f=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>3&&at_(i)==='.')f.push(i);if(f.length){const q=f[ri(f.length)];S.loose.push({x:X_(q),y:Y_(q),k:'aid',n:1})}}
}
const at_=i=>at(i%COLS,i/COLS|0);
/* puts things in the pack and gives back what doesn't fit */
function stow(k,n,x,y){if(k==='aid'){if(heal(35)){sfx('up');return 0}if(!(S.fullT>S.t)){S.fullT=S.t+2;float(S.p.x,S.p.y-46,'YOUR HEALTH IS FULL','#ff8a5a',1)}return n}
 const T=S.camp.trip,a=Math.min(n,Math.floor(packRoom()+1e-6));if(a>0){T.pack[k]=(T.pack[k]||0)+a;sfx('buy');float(x,y-30,'+'+a+' '+GOODS[k][0].toUpperCase(),GOODS[k][1],1)}if(a<n&&!(S.fullT>S.t)){S.fullT=S.t+2;float(S.p.x,S.p.y-46,`PACK FULL, ${n-a} ${GOODS[k][0].toUpperCase()} LEFT`,'#ff8a5a',1)}return n-Math.max(0,a)}
/* a full pack: one thing stays here, and one of what lies here comes along */
function swapOne(out,k){if(out===k||!(S.camp.trip.pack[out]>0)||!here(k))return;dropOne(out);takeOne(k)}
/* one thing out of the pack or back in. What you drop lies on this floor until you leave it */
const nearCan=k=>(S.cans||[]).find(q=>q.seen&&q.n>0&&!q.lost&&q.k===k&&hyp(q.x-S.p.x,q.y-S.p.y)<44),nearLoose=k=>(S.loose||[]).find(q=>q.k===k&&q.n>0&&hyp(q.x-S.p.x,q.y-S.p.y)<44),here=k=>(S.heap[k]||0)+((nearCan(k)||{n:0}).n)+((nearLoose(k)||{n:0}).n);
/* the kinds that lie next to you: in a searched container, loose on the floor, or in the heap of what was put down */
const atFeet=()=>GOODKEYS.filter(k=>nearCan(k)||nearLoose(k)||S.heap[k]>0&&S.heapAt&&hyp(S.heapAt.x-S.p.x,S.heapAt.y-S.p.y)<44);
function dropOne(k){const T=S.camp.trip;if(!(T.pack[k]>0))return;T.pack[k]--;S.heap[k]=(S.heap[k]||0)+1;S.heapAt=S.heapAt||{x:S.p.x,y:S.p.y+4}}
function takeOne(k){const T=S.camp.trip;if(packRoom()<1||!here(k))return;const q=nearCan(k)||nearLoose(k);if(q)q.n--;else S.heap[k]--;T.pack[k]=(T.pack[k]||0)+1}
function searched(q){
 q.t=CAMP.scan;q.seen=true;if(q.lost){const L=q.lost;let left=0;for(const k of GOODKEYS){const n=L.pack[k]||0;if(n){left=stow(k,n,q.x+ri(30)-15,q.y-ri(20));if(left>0){S.heap[k]=(S.heap[k]||0)+left;S.heapAt=S.heapAt||{x:q.x+16,y:q.y+6}}}}S.camp.trip.guns.push(...L.guns||[]);S.camp.lost=null;q.n=0;float(q.x,q.y-50,L.n.toUpperCase()+'\'S PACK','#8fd0ff',1);return}
 q.n=stow(q.k,q.n,q.x,q.y);if(q.n>0)q.t=CAMP.scan-.6;else burst(q.x,q.y-10,10,5,['#ffd86b','#fff6c8'],40,1);
}
/* ----- once a step. True when a screen has opened ----- */
function stepCamp(dt){
 const C=S.camp,p=S.p;S.scan=null;const by=q=>hyp(q.x-p.x,q.y-p.y);
 if(S.sun>0){if((S.sun-=dt)<=0){raidOver();return true}sunrise()}
 if(S.pair&&S.pair.stray)for(const q of S.pair.folk)if(q.leave&&!q.gone&&stroll(q,dt))q.gone=true;
 if(onTrip()){
  if(!p.moving&&S.phase!=='calm')for(const q of S.cans)if(q.n>0&&by(q)<30&&(packRoom()>=1||!q.seen)){S.scan=q;q.t+=dt;sfx('tick',200);if(q.t>=CAMP.scan){searched(q);/* no room for all of it: the pack opens, once it is quiet */if(packRoom()<1&&(q.n>0||q.lost)&&S.phase==='exit'&&!(S.deal>0)&&GOODKEYS.some(here)){openCamp('pack',nearCan(q.k)?q.k:GOODKEYS.find(here));return true}}break}
  for(const q of S.loose)if(q.n&&by(q)<18)q.n=stow(q.k,q.n,q.x,q.y);keep(S.loose,q=>q.n>0);if(S.relic&&by(S.relic)<20)takeLeft();
  /* a cleared floor stays quiet for a while. Then they climb back in, two at a time */
  if(C.step==='trip'&&S.phase==='exit'&&!(S.deal>0)&&(S.quiet-=dt)<=0&&alive()<2&&(S.lag-=dt)<=0){if(!S.told){S.told=true;float(p.x,p.y-34,'MORE ARE COMING IN','#ff8a5a',1)}S.lag=3;spawnZ()}
 }
 if(raiding()&&S.pair&&!(S.sun>0))for(const q of S.pair.folk){if(!q.dead||q.gone)continue;q.down-=dt;if(C.day<2)q.down=Math.max(q.down,8);
  const pal=S.pair.folk.some(o=>!o.dead&&!o.i&&hyp(o.x-q.x,o.y-q.y)<30);if(!p.moving&&by(q)<30||pal){if(!pal||by(q)<30)S.scan=q;q.up+=dt*(by(q)<30&&!p.moving?1:FIGHT.help);sfx('step',300);if(q.up>=CAMP.help){q.dead=false;q.down=q.up=0;q.hp=q.max/2;sfx('up');float(q.x,q.y-34,q.n.toUpperCase()+' IS UP','#7dffa0',1);continue}}
  if(q.down<=0){q.gone=true;C.folk[q.id].alive=false;sfx('no');float(q.x,q.y-34,(q.id?q.n.toUpperCase():'YOUR FRIEND')+' IS DEAD','#ff5a4a',1)}}
 if(athome()&&S.pair){S.pair.t+=dt;wander(dt);if(C.day===1&&!C.told.ready&&!WINS.some(w=>S.rooms[w.room]&&w.boards<6)){C.told.ready=1;C.boards=WINS.map(w=>w.boards);campSave();const i=talker(1,2)??0;say(i,'That\'ll hold. They\'ll be back tonight. Tell me when you\'re ready.',9)}}
 return false;
}
/* somebody at home went down */
function campFallen(q){q.dead=true;q.hp=0;q.down=CAMP.down;q.up=0;sfx('no');S.shake=Math.max(S.shake,4);stain(q.x,q.y,8);float(q.x,q.y-34,q.n.toUpperCase()+' IS DOWN','#ff5a4a',1);const o=livePair()[0];if(o)tell(o.n,q.n+' is down! Stand still beside '+q.n+' to help.',4)}
/* you ran out of health. True when somebody else can carry on */
function campDown(){
 const C=S.camp,p=S.p;
 if(raiding()){const q=S.pair.folk.find(q=>!q.dead);if(!q)return false;const was=C.me;p.hp=0;putAway();const o=homePerson(was,p.x/TS|0,p.y/TS|0,null,false);o.x=p.x;o.y=p.y;o.n=myName(was)==='You'?'Your friend':myName(was);o.dead=true;o.hp=0;o.down=CAMP.down;S.pair.folk=S.pair.folk.filter(e=>e!==q).concat(o);
  C.folk[q.id].hp=q.hp;wear(q.id);p.x=q.x;p.y=q.y;p.inv=2.5;S.warp=.3;resolve(p);flow(true);sfx('dead');float(p.x,p.y-40,'YOU ARE '+q.n.toUpperCase()+' NOW','#8fd0ff',1);hud();return true}
 if(C.step!=='trip')return false;
 C.gone.push(C.me);const f=me(),n=myName(C.me),guns=[...C.trip.guns,...f.guns.splice(1)];f.alive=false;f.hp=0;C.kills=S.kills;const o=aliveFolk();C.lost=packed()||guns.length?{k:C.trip.k,f:C.trip.f,pack:C.trip.pack,guns,n:n==='You'?'Your friend':n}:C.lost;sfx('dead');if(!o.length)return false;
 C.fell={i:C.me,k:C.trip.k,f:C.trip.f,pack:packed()||guns.length};C.me=o[0].i;C.trip=null;C.step='day';openCamp('lost');return true;
}
/* ----- guns. Everybody carries the pistol and one more. The others hang on the rack at home, and attachments go along to whichever gun is taken up, as far as they fit ----- */
function moveMods(from,to){to.m=to.m||{};for(const k of MODS)while(mod(from,k)&&takes(to,k)){to.m[k]=mod(to,k)+1;from.m[k]--;if(!from.m[k])delete from.m[k]}to.mag=maxMag(to);from.mag=Math.min(from.mag,maxMag(from))}
/* a gun card. i 0 leaves your gun in your hands and carries the new one home */
function campGun(id,i=1){const T=S.camp.trip,g=mkGun(id),old=S.guns[1];if(!old)return give(id);if(T&&i===0){g.m={};T.guns.push(g);return}moveMods(old,g);S.guns[1]=g;S.cur=1;S.reload=0;S.cd=.25;(T?T.guns:S.camp.rack).push(old)}
/* how good a gun is in the hands of the others, who never run out of bullets */
const gunWorth=w=>{const G=GUNS[w.id];return G.dmg*(G.pel||1)*G.rate*(w.up?1.4:1)};
/* everybody but you takes the best gun on the rack if it beats their own, worst armed first. Attachments stay on the gun, because only you use them.
   keep: somebody whose gun you picked just now. Gives back who took what */
function armUp(keep=-1){
 const C=S.camp,news={},worth=q=>q.f.guns[1]?gunWorth(q.f.guns[1]):0;
 for(let n=0;n<40&&C.rack.length;n++){const b=C.rack.reduce((a,w,i)=>gunWorth(w)>gunWorth(C.rack[a])?i:a,0),q=aliveFolk().filter(q=>q.i!==keep&&(q.i!==C.me||!q.f.guns[1])).sort((a,b)=>worth(a)-worth(b))[0];if(!q||worth(q)>=gunWorth(C.rack[b]))break;
  const[w]=C.rack.splice(b,1);w.mag=maxMag(w);if(q.f.guns[1])C.rack.push(q.f.guns[1]);q.f.guns[1]=w;news[q.i]=gname(w);if(q.i===C.me)S.cur=1}
 return news;
}
/* every gun in the house this person could take, the best first: from the rack, or out of somebody's hands. who is -1 on the rack */
const houseGuns=i=>[...S.camp.rack.map((w,n)=>({w,n,who:-1})),...aliveFolk().filter(q=>q.i!==i&&q.f.guns[1]).map(q=>({w:q.f.guns[1],n:1,who:q.i}))].sort((a,b)=>gunWorth(b.w)-gunWorth(a.w)||a.who-b.who);
/* the n-th of them for this person. Attachments move over, their old gun goes on the rack, and whoever lost one takes the next best */
function takeRack(i,n){
 const C=S.camp,f=C.folk[i],o=houseGuns(i)[n];if(!o)return;const old=f.guns[1],g=o.w;(o.who<0?C.rack:C.folk[o.who].guns).splice(o.n,1);if(o.who===C.me)S.cur=0;
 if(old){moveMods(old,g);C.rack.push(old)}else g.mag=maxMag(g);f.guns[1]=g;if(i===C.me){S.guns=f.guns;S.cur=1;S.reload=0}armUp(i);
}
/* ----- ammo. The pistol never needs any. A reload pays for the bullets it puts in ----- */
const freeAmmo=w=>w.id==='pistol'||S.amm>1e6,ammoFor=w=>(1-w.mag/maxMag(w))/CAMP.per[w.id],magsLeft=()=>{const w=S.guns.find(q=>q.id!=='pistol');return w&&S.amm<1e6?Math.floor(ammoOut()*CAMP.per[w.id]+1e-6):-1};
/* ammo in the pack can be used at once. It leaves the pack one by one as a reload needs it, so what is left still goes home */
const ammoOut=()=>S.amm+(S.camp.trip&&S.camp.trip.pack.ammo||0);
function fromPack(need){const T=S.camp.trip;while(T&&S.amm<1e6&&S.amm<need-1e-6&&T.pack.ammo>0){T.pack.ammo--;S.amm++}}
function canLoad(w){
 if(freeAmmo(w)||ammoOut()>1e-6)return true;
 if(w.mag<=0&&S.guns.length>1){S.cur=0;S.reload=0;S.cd=Math.max(S.cd,.2);float(S.p.x,S.p.y-34,'OUT OF AMMO','#ff8a5a',1);hud()}return false;
}
/* the magazine after a reload: full, or as full as the ammo left allows */
function loaded(w){if(freeAmmo(w))return maxMag(w);const need=ammoFor(w);fromPack(need);if(S.amm>=need){S.amm-=need;return maxMag(w)}const n=Math.floor(S.amm*CAMP.per[w.id]*maxMag(w));S.amm=0;return Math.min(maxMag(w),w.mag+n)}
/* ----- the things in the house that jobs are done at. at: the middle of the thing in tiles and how near you stand to use it. top: where its sign floats. stand: the tile somebody works from.
   A job on a sign can be picked there and then, and the plan of the house shows the same ones ----- */
const SITES={fire:{at:[7.9,7,36],top:[7.9,3.9],stand:[8,7]},light:{at:[5.6,6.4,60],top:[5.6,4.1],stand:[5,7]},muffler:{at:[5,3.6,34],top:[5,2.2],stand:[5,3]},pack:{at:[10.7,10.6,34],top:[10.7,9.2],stand:[10,10]},stove:{at:[16.6,5.4,40],top:[16.7,2.6],stand:[15,5]},press:{at:[6.4,13.6,32],top:[6.4,12],stand:[6,14]},board:{at:null,top:null,stand:[3,16]}};
const DESK=[8,15.3];
const brokenWin=near=>{let b=null,bd=near||1e9;WINS.forEach((w,i)=>{if(!S.rooms[w.room]||(S.camp.boards[i]??6)>5)return;const d=near?hyp(w.cx-S.p.x,w.cy-S.p.y):i;if(d<bd){bd=d;b=w}});return b};
const siteTop=k=>{if(k!=='board')return SITES[k].top.map(v=>v*TS);const w=brokenWin();return w&&[w.cx,w.cy-22]};
/* pick a job or take it back. Whoever got it walks over there. False when nobody is free or the scrap is short */
function pickJob(k){
 const was=jobList().filter(j=>j===k).length;if(!jobsToday().includes(k)||!toggleJob(k))return false;const on=jobList().filter(j=>j===k).length>was;sfx(on?'board':'step');if(on)for(const q of S.pair.folk)if(S.camp.folk[q.id].job===k&&!q.i){sendTo(q,...SITES[k].stand,64);q.idle=14}return true;
}
const noHands=k=>jobList().length>=handsUp()?'Everybody has a job already':jobCost(k)>spare()?'Not enough scrap':'Not enough fuel',doing=k=>aliveFolk().filter(q=>q.f.job===k);
function siteInfo(){
 const p=S.p,C=S.camp,l=jobsToday();let b='',bd=1e9;for(const k of l){const q=SITES[k].at,d=q?hyp(q[0]*TS-p.x,q[1]*TS-p.y):brokenWin(36)?0:1e9;if(d<(q?q[2]:1)&&d<bd){bd=d;b=k}}
 if(b){const w=doing(b),[t]=jobSay(0,b),more=b==='press'&&w.length&&jobList().length<handsUp()&&spare()>=jobCost(b);if(w.length&&!more)return{t:t+': picked',sub:'Tap to take it back',ok:true,go(){pickJob(b)}};
  const can=toggleJob(b,true);const bill=jobBill(b);return{t:t+(more?' x'+(w.length+1):'')+(bill.length?'':', free'),bill,sub:can||jobList().length<handsUp()?SITESAY[b]():noHands(b),ok:can,go(){pickJob(b);const n=doing(b).at(-1);if(n)float(p.x,p.y-34,(n.i===C.me?'YOU DO':n.i?n.n.toUpperCase()+' DOES':'YOUR FRIEND DOES')+' IT BY DARK','#7dffa0',1)}}}
 for(const[x,y,n,o]of[[18.5,11,'The ward',2],[19.5,16,'The workshop',3]])if(C.light<o&&hyp(x*TS-p.x,y*TS-p.y)<42)return{t:n+' is dark',sub:'The generator opens it',ok:false};
 return null;
}
const SITESAY={light:()=>['Two bright rooms, better aim','Opens the ward','Opens the workshop'][S.camp.light],muffler:()=>'Attack risk grows 6% less a night',fire:()=>CAMP.fire+' more to throw',pack:()=>'Packs carry 4 more',stove:()=>'1 food feeds three',press:()=>`Makes ${pressed()} ammo`,board:()=>'Every window, all boards'};
/* the things themselves, as far as the room's picture doesn't have them, and the signs */
function drawSites(ox,oy){
 const C=S.camp,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x-ox|0,y-oy|0,w,h)};
 const cyl=[.6,1.2,1.55,1.25,1.05,.9,.75,.55],I=CANINK,done=C.built;
 /* the generator's flue, and the muffler: a drum around it with two straps */
 {const X=5*TS-12,Y=3*TS-24;R(X+6,Y,12,31,I);cyl.forEach((k,i)=>R(X+8+i,Y,1,30,shade('#66707a',k)));R(X+7,Y,1,30,'#3a424a');R(X+17,Y+4,3,26,'#0004');
  if(done.muffler){R(X+1,Y+24,25,3,'#0006');R(X-1,Y+6,26,18,I);R(X-2,Y+8,28,14,I);for(let i=0;i<16;i++){const u=Math.sqrt(1-((i-6)/11)**2);R(X,Y+7+i,24,1,shade('#8a939c',.35+u*1.05))}for(const a of[-1,23])R(X+a,Y+9,2,12,shade('#8a939c',a<0?1.3:.6));for(const a of[4,17]){R(X+a,Y+7,3,16,'#3a3d44');R(X+a,Y+8,3,2,'#7a828a')}R(X+9,Y+13,6,4,I);R(X+10,Y+14,4,2,'#d8a82e')}
  else{R(X+4,Y+17,16,5,I);R(X+5,Y+18,14,3,'#a8402c');R(X+5,Y+18,14,1,'#d86a50');R(X+17,Y+16,3,7,'#8a939c')}}
 /* packs on their hooks: a bag with a flap, a pocket and straps. With the big ones comes a bedroll on top */
 {const X=10.7*TS-18|0,Y=10*TS-20;R(X-1,Y-1,38,6,I);R(X,Y,36,4,'#8a5a34');R(X,Y,36,1,'#c08a58');R(X,Y+3,36,1,'#4a2f1c');R(X+3,Y+5,34,2,'#0004');
  for(let i=0;i<2;i++){const b=done.pack?3:0,x=X+3+i*17-(b>>1),y=Y+4,w=13+b,h=16+b,c=i?'#6a5a38':'#5f6a3c';R(x+3,y+3,w,h,'#0005');R(x+w/2-2|0,y-3,4,5,I);R(x+w/2-1|0,y-3,2,4,'#c9ccd2');R(x+1,y,w-2,h,I);R(x,y+2,w,h-3,I);R(x+2,y+1,w-4,h-2,c);R(x+1,y+3,w-2,h-5,c);R(x+1,y+3,2,h-6,shade(c,1.35));R(x+w-3,y+3,2,h-5,shade(c,.62));R(x+2,y+1,w-4,6,shade(c,1.2));R(x+2,y+1,w-5,1,shade(c,1.6));R(x+2,y+7,w-4,1,shade(c,.45));
   for(const a of[3,w-5]){R(x+a,y+1,2,9,'#4a3420');R(x+a,y+9,2,2,'#d8b860')}R(x+3,y+h-7,w-6,5,I);R(x+4,y+h-6,w-8,3,shade(c,1.1));R(x+4,y+h-6,w-8,1,shade(c,1.5));
   if(b){R(x+1,y-3,w-2,6,I);[1.4,1.1,.85,.6].forEach((k,j)=>R(x+2,y-2+j,w-4,1,shade('#8a4038',k)));R(x+5,y-3,1,6,'#2a1a14');R(x+w-6,y-3,1,6,'#2a1a14')}}}
 /* the ammo press on its own small table: a red frame, a ram, a long lever, and rounds in a tray */
 {const X=6.4*TS-13|0,Y=13*TS-8;R(X+2,Y+21,27,4,'#0006');R(X-1,Y+1,28,13,I);R(X,Y+2,26,9,'#a8764a');for(const b of[5,8])R(X,Y+b,26,1,'#86592f');R(X,Y+2,1,9,'#c89868');R(X,Y+11,26,1,'#c89868');R(X,Y+12,26,2,'#6b4a2c');for(const a of[1,21]){R(X+a-1,Y+13,5,10,I);R(X+a,Y+13,3,9,'#7a5432');R(X+a,Y+13,1,9,'#a07448')}R(X+5,Y+14,15,5,'#0007');
  R(X+11,Y+6,12,4,'#0005');R(X+8,Y-10,11,19,I);R(X+9,Y-9,9,3,'#c8483a');R(X+9,Y-9,9,1,'#f08a78');for(const a of[9,16]){R(X+a,Y-6,2,12,'#a33327');R(X+a,Y-6,1,12,'#d0584a')}R(X+11,Y-6,5,12,'#1c1014');R(X+12,Y-6,3,6,'#c9d0d6');R(X+12,Y-6,1,6,'#fff');R(X+12,Y+1,2,4,'#e0b84a');R(X+9,Y+5,9,3,'#7a241b');R(X+9,Y+5,9,1,'#c8483a');
  R(X+17,Y-9,8,4,I);R(X+18,Y-8,6,2,'#c9cfd8');R(X+18,Y-8,6,1,'#fff');knob((a,b,w,h,c)=>R(X+a,Y+b,w,h,c),23,-9,'#2c3038',3);R(X+1,Y+2,7,8,I);R(X+2,Y+3,5,6,'#3a3428');for(let j=0;j<2;j++)for(let i=0;i<2;i++){R(X+2+i*3,Y+3+j*3,2,2,'#e8c050');R(X+2+i*3,Y+3+j*3,1,1,'#fff0b0')}}
 /* the second stove: two rings and a pot you look down into, a fire behind the door */
 if(done.stove){const X=16*TS-2,Y=4*TS-1;R(X+3,Y+23,24,4,'#0006');R(X,Y-6,24,31,I);R(X+1,Y-5,22,13,'#5a5e68');R(X+1,Y-5,22,1,'#4a4e58');R(X+1,Y-5,1,13,'#7a7e88');R(X+1,Y+8,22,1,'#9aa0aa');R(X+1,Y+9,22,14,'#3a3d45');R(X+1,Y+9,1,14,'#5a5e68');R(X+21,Y+9,2,14,'#26282e');
  R(X+5,Y+11,13,10,I);R(X+6,Y+12,11,8,'#7a2a14');R(X+7,Y+14,9,5,(S.t*6|0)&1?'#ff8a2a':'#f07a22');R(X+9,Y+15,5,3,'#ffd86b');for(const a of[6,9,12])R(X+a+2,Y+12,1,8,I);R(X+17,Y+14,1,4,'#d8dee2');
  R(X+15,Y-3,5,8,I);R(X+16,Y-2,3,6,'#d8602a');R(X+17,Y-1,1,4,'#2a2c32');R(X+4,Y-7,11,13,I);R(X+3,Y-5,13,8,I);R(X+5,Y-6,9,11,'#8a939c');R(X+4,Y-4,11,6,'#8a939c');R(X+5,Y-5,9,6,'#3a2014');R(X+6,Y-5,7,5,'#a8602c');R(X+7,Y-4,2,1,'#d89a58');R(X+10,Y-3,2,1,'#d8b060');R(X+5,Y+3,9,2,'#5a626a');R(X+4,Y-3,1,4,'#d8dee2')}
}
/* a sign over the desk, where the day is planned (green once every job is picked), and over everything that can be done today: gold when there is enough scrap for it, green with a tick once it is picked, grey otherwise. Drawn over the dark */
function drawSigns(ox,oy){
 if(!athome()||S.camp.day<2||mode==='scene')return;g.globalCompositeOperation='source-over';g.globalAlpha=1;for(const k of['desk',...jobsToday()]){const desk=k==='desk',q=desk?DESK.map(v=>v*TS):siteTop(k);if(!q)continue;const on=desk?jobList().length>=handsUp():doing(k).length>0,can=desk||on||toggleJob(k,true),x=Math.round(q[0]-ox)-10,y=Math.round(q[1]-oy-8+Math.sin(S.t*2.4+q[0])*1.5),R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
  R(0,0,20,20,'#0d0b10');R(1,1,18,18,on?'#7dde8a':can?'#ffc14a':'#6b7078');R(8,20,4,3,'#0d0b10');if(on){for(const[a,b]of[[4,9],[6,11],[8,13],[10,11],[12,9],[14,7]])R(a,b,3,3,'#0d0b10')}else for(let r=0;r<8;r++){const v=parseInt(JOBGLYPH[k].substr(r*2,2),16);for(let c=0;c<8;c++)if(v>>7-c&1)R(2+c*2,2+r*2,2,2,'#15110f')}}
 g.globalCompositeOperation='lighter';
}
/* ----- the pack: a button of its own at the top right on a trip. It opens once the floor is clear. The use key or button of a keyboard or controller opens it too, when there is nothing else to use ----- */
const packQuiet=()=>onTrip()&&S.phase==='exit'&&!(S.deal>0);
function openPack(){if(mode!=='play'||!onTrip())return;if(packQuiet())return openCamp('pack');sfx('no',150);if(!(S.shutT>S.t)){S.shutT=S.t+2;float(S.p.x,S.p.y-46,'CLEAR THE FLOOR FIRST','#ff8a5a',1)}}
/* one dot is 2 screen pixels, as on the menu buttons */
function packIcon(){
 const c=mkc(34,34),K=c.getContext('2d'),R=(x,y,w,h,q)=>{K.fillStyle=q;K.fillRect(x*2,y*2,w*2,h*2)},O='#0d0b10',A='#6f7f42',L='#9dae62',D='#4d5a2c',B='#8a5a34',G='#ffd257';
 R(6,0,5,1,O);R(5,1,2,2,O);R(10,1,2,2,O);R(7,1,3,1,B);/* the handle */
 R(4,2,9,15,O);R(3,3,11,14,O);R(0,8,3,8,O);R(14,8,3,8,O);R(1,9,2,6,D);R(14,9,2,6,D);R(1,9,2,1,A);R(14,9,2,1,A);/* the body and its side pockets */
 R(4,4,9,12,A);R(5,3,7,1,L);R(4,4,1,11,L);R(12,4,1,12,D);R(4,15,9,1,D);
 R(4,8,9,1,D);R(5,9,7,6,O);R(6,10,5,4,A);R(6,10,5,1,L);R(6,13,5,1,D);/* the lid's edge, and the front pocket */
 R(6,4,1,5,B);R(10,4,1,5,B);R(6,8,1,1,G);R(10,8,1,1,G);R(8,11,1,2,G);
 return c.toDataURL();
}
function packHud(u){
 const e=$('bpack'),on=!!S.camp&&onTrip();if(e.hidden===on)e.hidden=!on;if(!on)return;const n=packed(),m=packCap();
 set('bpack',`<i></i>${n}/${m}`);e.classList.toggle('full',packRoom()<1);e.classList.toggle('idle',!packQuiet());e.classList.toggle('cap',!u&&packQuiet());
 const l=`Pack, ${n} of ${m}`;if(e.ariaLabel!==l)e.setAttribute('aria-label',l);
}
/* ----- what you can use at home ----- */
function campInfo(){
 if(onTrip()&&S.phase==='exit'&&!(S.deal>0)){const w=stray(),r=radioInfo();if(r)return r;if(w&&hyp(w.x-S.p.x,w.y-S.p.y)<46)return aliveFolk().length>=CAMP.house?{t:'The house is full',sub:`${CAMP.house} people is all it holds`,ok:false}:{t:'Bring '+w.n+' home',sub:FOLK[S.pair.stray].t,ok:true,go:bringHome};const l=atFeet();if(l.length)return{t:packRoom()<1?'Swap items':'Pick up',sub:l.map(k=>here(k)+' '+k).join(', ')+' here',ok:true,go(){openCamp('pack',l[0])}};return null}
 if(!athome()||!S.pair)return null;const p=S.p,d=(x,y)=>hyp(x*TS-p.x,y*TS-p.y),C=S.camp,set=WINS.every(w=>!S.rooms[w.room]||w.boards>5);
 const q=S.pair.folk.map(q=>[hyp(q.x-p.x,q.y-p.y),q]).sort((a,b)=>a[0]-b[0])[0];
 if(C.day===1)return q&&q[0]<40||d(8,17)<62||d(9.5,3.4)<44?set?{t:'Wait for dark',sub:'Night 2 begins',ok:true,go(){toRaid()}}:{t:'Not yet',sub:'Board up the windows first',ok:false}:null;
 const site=siteInfo();if(site)return site;
 if(q&&q[0]<38)return{t:'Talk to '+q[1].n,ok:true,go(){chat(q[1].id)}};
 if(d(8,17)<66)return{t:'Plan the day',sub:'Jobs and tonight',ok:true,go(){openCamp('plan')}};
 if(d(9.5,3.4)<44)return{t:lastNight()?'The last night':'Go out tonight',ok:true,go(){openCamp('night')}};
 return null;
}
const CHAT={3:['Show me that arm. The other one.','Get some sleep. I can\'t fix tired.'],4:['It\'s beans again. Sorry.','If you see salt, bring it.'],5:['Third window from the stove. I want that one.','You hold your breath when you shoot. Don\'t.'],6:['Give me something to do. I don\'t like sitting.','Everything here is lighter than a piano.'],7:['I still wake up running.','Don\'t look back out there. It slows you down.'],8:['Bring me brass. I can use all of it.','Don\'t smoke near my bench.'],9:['Check behind things. People hide the good stuff.','Somebody lived here before us. They left in a hurry.'],10:['It was just me for a while. This is better.','Quiet night. I don\'t like it.'],0:['I keep thinking about the bus.','Go careful. I\'ll watch the door.'],1:['I was a nurse here. This was my floor.','I count the boards at night. Then I count them again.','If you see a red scarf out there, leave it.','If somebody knocks, wake me.'],2:['I fixed elevators. Nobody needs one now.','The leg\'s better. Don\'t tell Marta I walked on it.','The generator runs rough. It\'ll last.','Forty of us at that hotel. I knew three names.']};
function chat(i){const C=S.camp,l=CHAT[i],n=C.told['c'+i]|0,low=C.food<foodNeed();C.told['c'+i]=n+1;say(i,low&&n%2===0?'There\'s no food for tomorrow. Somebody has to go.':l[n%l.length],6)}
/* ----- in the room: containers, loose things, who is down, and the shut doors ----- */
const DOORSET='bcd';
function drawCamp(ox,oy){
 if(!S.camp)return;drawRadio(ox,oy);if(MP.hide){drawStores(ox,oy);drawSites(ox,oy);drawDoors(DOORSET,ox,oy)}
 const ring=(x,y,q,c)=>{g.strokeStyle='#0009';g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,0,TAU);g.stroke();g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,-PI/2,-PI/2+TAU*Math.min(1,q));g.stroke()};
 for(const q of S.cans||[]){const X=q.x-ox|0,Y=q.y-oy|0;if(X<-30||X>VW+30||Y<-12||Y>VH+60)continue;
  if(q.lost||q.v===9)drawBody(q,X,Y,q.n<=0);else drawCan(q,ox,oy);
  if(S.scan===q)ring(q.x-ox,q.y-oy,q.t/CAMP.scan,GOODS[q.k][1])}
 if(S.heapAt){let i=0;for(const k of GOODKEYS)if(S.heap[k]>0){const x=S.heapAt.x-ox+(i++*15)-12|0,y=S.heapAt.y-oy|0;g.fillStyle='#0006';g.fillRect(x-7,y+2,14,3);drawGood(k,x,y)}}
 if(S.relic){const x=S.relic.x-ox|0,y=S.relic.y-oy|0;g.fillStyle='#0006';g.fillRect(x-12,y+3,24,3);g.drawImage(gunS[S.relic.id],x-14,y-8)}
 for(const q of S.loose||[]){const x=q.x-ox|0,y=q.y-oy-4+Math.sin(S.t*4+q.x)*2|0;g.fillStyle='#0006';g.fillRect(x-6,(q.y-oy|0)+3,12,3);drawGood(q.k,x,y)}
 if(raiding()&&S.pair)for(const q of S.pair.folk)if(q.dead&&!q.gone){const x=q.x-ox,y=q.y-oy;ring(x,y,q.up>0?q.up/CAMP.help:q.down/CAMP.down,q.up>0?'#7dffa0':(S.t*4|0)&1?'#ff5a4a':'#ff9a8a')}
}
/* the light that says there is something in it. Drawn over the dark, on for half of every second */
function campGlow(ox,oy){radioGlow(ox,oy);drawBeams(ox,oy);drawSigns(ox,oy);for(const q of S.cans||[])if(q.n>0&&(S.t*2+q.v*.35|0)%2===0){const x=q.x-ox|0,y=q.y-oy-canLamp(q)|0,c='#ffd257';spot(c,x,y,13,.38);g.globalAlpha=1;g.fillStyle='#fff3b8';g.fillRect(x-1,y-1,3,3)}g.globalAlpha=1}
/* what is left of the food and the fuel, where you can see it: one tin on the shelf for each food, and a can by the generator for each fuel */
/* a fuel can, 11 wide and 21 high: a handle of three bars and a spout on the top, then the front with its pressed cross */
function jerrycan(R,x,y,c){const I='#0d0b10';R(x+2,y+18,12,4,'#0007');R(x,y+3,11,18,I);R(x-1,y+5,13,15,I);
 R(x,y+4,11,4,shade(c,1.35));R(x,y+4,11,1,shade(c,1.7));R(x,y+8,11,12,c);R(x,y+8,1,12,shade(c,1.4));R(x+9,y+8,2,12,shade(c,.6));R(x,y+18,11,2,shade(c,.5));R(x,y+8,11,1,shade(c,.7));
 for(let i=0;i<7;i++){for(const a of[2+i,8-i]){R(x+a,y+10+i,1,1,shade(c,1.5));if(i<6)R(x+a,y+11+i,1,1,shade(c,.55))}}
 R(x+1,y,7,5,I);R(x+2,y+1,5,1,shade(c,1.6));R(x+2,y+3,5,1,shade(c,.8));R(x+2,y+1,1,3,shade(c,1.3));R(x+6,y+1,1,3,shade(c,.8));
 R(x+7,y+1,5,5,I);R(x+8,y+2,3,2,'#e0c060');R(x+8,y+2,3,1,'#fff0b0');R(x+8,y+4,3,1,'#8a6a20')}
function drawStores(ox,oy){
 const C=S.camp,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x-ox|0,y-oy|0,w,h)},X=3*TS+2,Y=13*TS-6,n=Math.min(18,plainN(C.food));
 for(let i=n-1;i>=0;i--){const x=X+3+i%6*6.6|0,y=Y+3-(i/6|0)*6;R(x,y,6,9,'#0d0b10');R(x,y+1,5,7,['#c8402c','#d8a83a','#5f8a4a','#8fa0b0'][(i*3+(i/6|0))%4]);R(x,y+3,5,2,'#f0ead8')}
 for(let i=0,m=Math.min(5,plainN(C.fuel));i<m;i++){const x=4*TS+61+i%3*11,y=5*TS+7+(i/3|0)*17;jerrycan(R,x,y,i&1?'#a8402c':'#c23b2c')}
}
function drawBody(q,x,y,open){g.fillStyle='#0007';g.fillRect(x-14,y-3,28,8);g.save();g.translate(x,y);g.rotate(PI/2);g.drawImage(chr('lost',4,0,0,{pose:'lie'}).c,-PX,-PY+15);g.restore();g.fillStyle='#0d0b10';g.fillRect(x-6,y-9,13,12);g.fillStyle=open?'#2a2016':'#6b7a3c';g.fillRect(x-5,y-8,11,10)}
function drawGood(k,x,y,K=g){
 const R=(a,b,w,h,c)=>{K.fillStyle=c;K.fillRect(x+a,y+b,w,h)};
 if(k==='aid'){R(-8,-10,16,13,'#0d0b10');R(-7,-9,14,11,'#e8e2cf');R(-2,-8,4,9,'#c23b2c');R(-5,-5,10,3,'#c23b2c')}
 else if(k==='food'){R(-6,-10,12,13,'#0d0b10');R(-5,-9,10,11,'#c8402c');R(-5,-9,10,2,'#d8dcde');R(-5,-4,10,3,'#f0ead8')}
 else if(k==='scrap'){R(-8,-7,16,10,'#0d0b10');R(-7,-6,14,8,'#8a939c');R(-7,-6,14,2,'#c9d2da');R(-3,-3,5,4,'#4a525a')}
 else if(k==='ammo'){R(-8,-8,16,11,'#0d0b10');R(-7,-7,14,9,'#5f6a3c');R(-7,-7,14,2,'#8a9858');R(-4,-3,8,3,'#e0c04a')}
 else{R(-6,-12,12,15,'#0d0b10');R(-5,-9,10,11,'#c23b2c');R(-5,-9,2,11,'#e8705c');R(-3,-11,5,3,'#7a241b');R(-2,-5,6,3,'#f0dc9a')}
}
/* ----- the readouts ----- */
const campNo=()=>{const C=S.camp;return C.step==='n1'?C.leg<4?C.leg+1:1:C.step==='trip'?C.trip.f+1:C.step==='day'?C.day:nightNo()};
const plainN=n=>Math.floor(n+1e-6),campBar=()=>{const C=S.camp;return C.step==='day'&&C.day>1?lastNight()?leftText():`Risk ${riskAt()}%`:''};
function campChips(){
 const C=S.camp,b=(t,c)=>`<b style="background:${c}">${t}</b>`;
 if(onTrip()){const n=S.cans?S.cans.length:0,e=S.cans?S.cans.filter(q=>q.n<=0).length:0,m=magsLeft();return b(`SEARCHED ${e}/${n}`,'#5a4a1c')+(m>=0?b(m+(m===1?' MAG':' MAGS'),'#4a4a2a'):'')+(S.pair&&S.pair.stray&&!S.pair.asked?b(S.pair.folk[0].n.toUpperCase()+(stray()?S.phase==='exit'?' IS WAITING':' ALIVE':' IS DEAD'),stray()?'#24506a':'#6a2420'):'')}
 if(raiding())return S.phase==='fight'&&S.total?b(`WAVE ${waveNo()} OF ${waves()}`,'#6a2420')+(S.pair&&S.pair.sides?b(S.pair.sides.map(r=>SIDES[r]).join(', '),'#6a4a20'):lastNight()?b('EVERY WINDOW','#6a4a20'):'')+(magsLeft()>=0?b(magsLeft()+' MAGS','#4a4a2a'):''):'';
 if(C.step==='day')return C.day===1?b(C.told.ready?'WAIT FOR DARK':`WINDOWS ${WINS.filter(w=>S.rooms[w.room]&&w.boards>5).length}/${WINS.filter(w=>S.rooms[w.room]).length}`,'#5a4a1c'):'<div class="stock">'+GOODKEYS.map(k=>b(GOODS[k][0].toUpperCase()+' '+plainN(k==='scrap'?spare():k==='fuel'?C[k]-fuelAside():C[k]),'#1c212c')).join('')+'</div>'+(nightsLeft()>1?b(leftText().toUpperCase(),'#6a4a20'):'');
 return'';
}
