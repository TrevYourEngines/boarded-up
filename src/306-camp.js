/* ===== 5q. Daybreak: a long first night, then a home to keep. =====
   S.camp holds everything that lasts, as plain data, so a save is a copy of it. step says where you are:
   n1 the first night, four floors and then the hideout (leg 0 to 4). day: nothing hunts you. trip: out for supplies. raid: they come to the hideout.
   The rest of the game asks S.camp only where the mode differs. Cash exists on the first night and never again.
   S.round is only how hard a fight is here. The day, the floor of a place and the number on the screen come from S.camp. */
const LEGS=['d0','d2s','w1','w2'];
/* what each place is for, its floors, and the Night shift floor its first one is as hard as. boss is the one that waits on the fifth floor */
const PLACES={hotel:{n:'The hotel',s:'the hotel',get:'food',floors:['d0','d1s','d2s','d3s','d9'],at:2,boss:0},cellars:{n:'The flooded under',s:'the flooded under',get:'scrap',floors:['d4s','d5s','d6s','d8','d7'],at:4,boss:3}};
const GOODS={food:['Food','#e0703a'],scrap:['Scrap','#a9b6c4'],ammo:['Ammo','#e0c04a'],fuel:['Fuel','#e0483a']},GOODKEYS=Object.keys(GOODS);
/* haul: what a floor's search spots hold in all, first floor to fifth. quick: what an emptied place still gives. scan: seconds beside one. quiet: after the last zombie, before more come.
   down: seconds to help somebody up. per: full magazines in one ammo, about the same damage from each gun. cap: what a pack holds */
const CAMP={haul:[3,3,4,4,5],quick:3,scan:2,quiet:20,down:20,help:2,cap:12,noise:10,per:{pump:4,magnum:10,smg:7,nail:7,bolt:7,semi:10,auto:4,ar:6,arc:1,lmg:2}};
/* light: which rooms are open, how loud a night is, and the fuel it burns */
const LIGHTSAT=[{n:'Candles',noise:2,fuel:0,d:'Two rooms, and you can\'t aim far.'},{n:'One bulb',noise:3,fuel:1,cost:4,d:'Two bright rooms, so everyone aims farther at home.'},
 {n:'Ward lit',noise:4,fuel:1,cost:8,d:'Opens the ward. Resting heals twice as much.'},{n:'Full light',noise:5,fuel:2,cost:12,d:'Opens the workshop. Pressing makes twice as much ammo.'}];
/* what you can build once. light is a job of its own above */
const FIXUPS={stove:{n:'Second stove',cost:4,d:'One food feeds three people instead of two.'},pack:{n:'Bigger packs',cost:4,d:'A pack carries 16 instead of 12.'},muffler:{n:'Quiet exhaust',cost:4,d:'Every night makes 1 less noise.'}};
/* cards that make no sense without cash and stairs that lock, or that would heal you on a trip. Healing is what home is for */
const CAMPOUT=new Set('dice keys free wind swap fresh safe dress drain nurse up'.split(' '));
/* everybody in the building. v is their look, -1 for yours */
/* gun is what the others own when you meet them */
const FOLK=[{n:'You',v:-1,t:''},{n:'Marta',v:1,gun:'smg',t:'Marta boards up the windows for no scrap.'},{n:'Owen',v:2,gun:'pump',t:'Owen builds everything for 1 scrap less.'}];
/* where people stand or sit at home: tile, and the window they hold in an attack */
const SPOTS=[[3,15,[2,15]],[9,20,[9,21]]],CORNER=[4,19];
MODES.dawn={...MODES.night,name:'Daybreak',save:'bu_dawn_best',camp:true,grenades:1,hp:r=>MODES.night.hp(Math.min(r,13)),count:r=>raiding()?raidSize():MODES.night.count(r%5?r:r+1)-(campBoss()?3:0),
 /* an attack comes in three waves, with a breath between them */
 gap:(r,h)=>raiding()&&S.left>0&&S.left%Math.ceil(S.total/3)===0?7:MODES.classic.gap(r,h),roundEnd(){campClear()}};
const raiding=()=>!!S.camp&&(S.camp.step==='raid'||S.camp.step==='n1'&&S.camp.leg===4),athome=()=>!!S.camp&&S.camp.step==='day';
const campBoss=()=>{const T=S.camp.trip;return S.camp.step==='trip'&&!!T&&!T.quick&&T.f===4};
const raidSize=()=>{const C=S.camp;return C.step==='n1'?14:C.raids<2?14:14+4*(C.raids-1)+2*C.lit},raidHard=()=>{const C=S.camp;return C.step==='n1'?5:C.raids<2?4:Math.min(20,3+2*C.raids)};
const aliveFolk=()=>S.camp.folk.map((f,i)=>({f,i,...FOLK[i]})).filter(q=>q.f.alive),me=()=>S.camp.folk[S.camp.me],myName=i=>FOLK[i].n;
/* Owen's leg needs until day 6, unless there is nobody else to go */
const canWalk=i=>i!==2||S.camp.day>5||aliveFolk().length<2;
const packCap=()=>S.camp.built.pack?16:CAMP.cap,packed=()=>S.camp.trip?GOODKEYS.reduce((n,k)=>n+(S.camp.trip.pack[k]||0),0):0,packRoom=()=>packCap()-packed();
const nightNo=()=>S.camp.day+1;
function startCamp(){
 CFG.mode='night';newGame(MODES.dawn);
 S.camp={v:1,step:'n1',leg:0,day:0,me:0,points:0,food:2,scrap:6,ammo:5,fuel:1,noise:0,light:0,lit:0,built:{},rack:[],boards:[],folk:FOLK.map(q=>({alive:true,hp:100,c:{},guns:[mkGun('pistol'),...q.gun?[mkGun(q.gun)]:[]],armor:0,job:'rest'})),places:{hotel:0,cellars:0},trip:null,lost:null,raids:0,kills:0,trips:0,told:{}};
 S.hid=0;S.key=false;S.amm=1e9;wear(0);toFloor();
}
/* ----- one body, several people: what you carry belongs to the person you are ----- */
function wear(i){
 const C=S.camp,f=C.folk[i],p=S.p;C.me=i;S.c={...f.c};if(C.trip)for(const k of C.trip.gain)S.c[k]=(S.c[k]||0)+1;
 S.guns=f.guns;S.cur=f.guns.length-1;S.reload=0;S.armor=f.armor||0;S.perks={};p.maxHp=full();p.hp=clamp(f.hp,1,p.maxHp);S.lock={z:null,t:0,lost:0,on:false};
}
function putAway(){const f=me(),C=S.camp;f.hp=Math.max(0,S.p.hp);f.guns=S.guns;f.armor=S.armor;if(C.step==='n1')f.c={...S.c};C.points=S.points;C.kills=S.kills}
/* ----- saving: at the start of every floor, day and attack ----- */
let CAMPHELD=null;
const goodCamp=q=>!!q&&q.v===1&&['n1','day','trip','raid'].includes(q.step)&&Array.isArray(q.folk)&&q.folk.length===FOLK.length&&q.folk.every(f=>f&&Array.isArray(f.guns)&&f.guns.length>0&&f.guns.length<3&&f.guns.every(w=>w&&Object.hasOwn(GUNS,w.id))&&isNum(f.hp)&&!!f.c)&&!!q.folk[q.me]&&q.folk[q.me].alive===true&&[...GOODKEYS,'day','noise','light','lit','raids','leg'].every(k=>isNum(q[k]))&&!!LIGHTSAT[q.lit]&&!!LIGHTSAT[q.light]&&Array.isArray(q.boards)&&!!q.built&&!!q.told&&!!q.places&&Object.keys(PLACES).every(k=>isNum(q.places[k]))&&(q.step!=='trip'||!!q.trip&&!!PLACES[q.trip.k]&&!!PLACES[q.trip.k].floors[q.trip.f]&&!!q.trip.pack&&Array.isArray(q.trip.gain));
try{const q=JSON.parse(localStorage.getItem('bu_dawn'));if(goodCamp(q))CAMPHELD=q}catch(e){}
function campSave(){putAway();S.camp.gren=S.gren;S.camp.rolls=S.rolls;S.camp.amm=S.amm;try{CAMPHELD=JSON.parse(JSON.stringify(S.camp));localStorage.setItem('bu_dawn',JSON.stringify(CAMPHELD))}catch(e){}}
function campDrop(){CAMPHELD=null;try{localStorage.removeItem('bu_dawn')}catch(e){}}
function campLoad(){
 const q=JSON.parse(JSON.stringify(CAMPHELD));CFG.mode='night';newGame(MODES.dawn);S.hid=0;S.key=false;S.camp=q;const guns=l=>(Array.isArray(l)?l:[]).filter(w=>w&&Object.hasOwn(GUNS,w.id)).map(w=>({id:w.id,up:!!w.up,mag:clamp(isNum(w.mag)?w.mag:0,0,300),m:counts(w.m,k=>MODS.includes(k))}));/* saves from before the rack have none */q.rack=guns(q.rack);if(q.trip)q.trip.guns=guns(q.trip.guns);if(q.lost)q.lost.guns=guns(q.lost.guns);
 for(const f of q.folk){f.c=counts(f.c,k=>Object.hasOwn(CARDS,k)&&!CAMPOUT.has(k));f.guns=guns(f.guns)}
 if(q.trip)q.trip.gain=q.trip.gain.filter(k=>Object.hasOwn(CARDS,k)&&!CAMPOUT.has(k));S.kills=q.kills|0;S.points=q.points|0;S.gren=isNum(q.gren)?q.gren:2;S.rolls=isNum(q.rolls)?q.rolls:0;S.amm=isNum(q.amm)?q.amm:q.ammo;wear(q.me);
 q.step==='day'?toDay():raiding()?toRaid():toFloor();
}
const campBest=()=>{try{return+localStorage.getItem('bu_dawn_best')||0}catch(e){return 0}};
const campSaid=q=>q.step==='n1'?'Night 1':q.step==='day'?'Day '+q.day:'Night '+(q.day+1);
const campWhere=()=>{const C=S.camp;return campSaid(C)+(C.step==='trip'?', floor '+(C.trip.f+1):'')};
/* the big number as a fight begins, and the words under it */
const campTitle=()=>{const C=S.camp;return C.step==='trip'?[C.trip.f+1,MP.name.toUpperCase()+(campBoss()?': BOSS':'')]:raiding()?[nightNo(),C.step==='n1'?MP.name.toUpperCase():'THEY ARE COMING']:[C.leg+1,MP.name.toUpperCase()]};
/* ----- places ----- */
/* the next floor of the first night or of a trip, laid out like any Night shift floor */
function toFloor(){
 const C=S.camp;if(C.step==='n1'){S.at=LEGS[C.leg];S.round=C.leg}else{const P=PLACES[C.trip.k];S.at=P.floors[C.trip.f];S.round=P.at+C.trip.f-1+(C.trip.quick?Math.min(8,C.day/3|0):0)}
 campSave();S.sun=0;settleFloor();sfx('step');
}
/* the last thing layFloor does */
function campLaid(){
 const C=S.camp;S.cans=null;S.loose=[];S.heap={};S.heapAt=null;S.scan=null;S.lag=0;S.quiet=CAMP.quiet;if(MP.hide)return homeLaid();
 if(C.step==='trip')placeCans();
}
/* the rooms that have light are the rooms you have */
function homeLaid(){
 const C=S.camp,n=C.lit;S.open={c:n>1,b:n>2,d:n>2};S.rooms=[true,true,n>1,n>2];S.power=true;WINS.forEach((w,i)=>{w.boards=clamp(isNum(C.boards[i])?C.boards[i]:6,0,6)});campLight();grid();flow(true);
}
function campLight(){
 const C=S.camp,L=HIDELIGHT,n=C.lit,day=athome()||S.sun>0;MP.notorch=day;MP.amb=day?.62:n?.2:.15;MP.tone=S.sun>0||day&&C.day<2?[1.35,1.02,.82]:day?[1.12,1.04,.94]:[.86,.92,1.2];
 MP.fires=day?L.day:[...n?L.bulb:L.candle,...n>1?L.ward:[],...n>2?L.shop:[]];MP.glows=day?[]:[['#ff8a2a',11.5,13.9,34,.3],...n?[]:[['#ffa84a',7.9,16.6,28,.3],['#ffa84a',4.5,9.5,20,.25]]];LIGHTS=[];
}
const homePerson=(i,x,y,w,sit)=>{const f=S.camp.folk[i],W=w||{nx:0,ny:-1},q=person(sit?1:0,FOLK[i].n,FOLK[i].v,y*COLS+x,W,0);q.id=i;q.max=fullOf(f);q.hp=clamp(f.hp,1,q.max);q.w=w;q.down=0;q.up=0;return q};
const fullOf=f=>(f.c.glass?60:100)+25*(f.c.hearty||0);
/* the others, at their places. In an attack the first one on their feet takes the window by the lobby's door */
function homeFolk(fight){
 const l=aliveFolk().filter(q=>q.i!==S.camp.me),out=[];let n=0;
 for(const q of l){const sit=!canWalk(q.i);if(sit&&(!fight||l.length>1)){out.push(homePerson(q.i,...CORNER,null,true));continue}const s=SPOTS[n++%2],w=WINS.find(w=>w.x===s[2][0]&&w.y===s[2][1]);out.push(homePerson(q.i,s[0],s[1],w,false))}
 return out;
}
/* ----- the days ----- */
function toDay(){
 const C=S.camp;C.step='day';C.trip=null;S.at='hide';S.round=1;S.sun=0;S.gren=2;S.points=0;S.amm=C.ammo;wear(C.me);settleFloor();S.phase='day';S.calm=0;S.p.x=6.5*TS;S.p.y=15.2*TS;
 if(C.day===1&&!C.told.boards){/* the first morning shows what boards are for */C.told.boards=1;let n=0;for(const w of WINS)if(S.rooms[w.room]&&n<3){w.boards=0;n++}C.boards=WINS.map(w=>w.boards)}
 S.pair={safe:true,home:true,ws:[],folk:homeFolk(false),hello:'',theirs:0,t:0};campSave();flow(true);camera();hud();
}
const say=(i,t,s=7)=>{S.who=FOLK[i].n;S.said=S.line=t;S.sayT=s;S.pa=S.own=S.crackle=false;sfx('step')};
const talker=(...l)=>l.find(i=>S.camp.folk[i].alive&&i!==S.camp.me);
/* sunrise: eat, sleep, count the noise. slept says whether everybody was at home */
function toMorning(){
 const C=S.camp,L=LIGHTSAT[C.lit],l=()=>aliveFolk();C.report=[];
 if(C.day>1){C.fuel=Math.max(0,C.fuel-L.fuel);C.noise+=Math.max(1,L.noise-(C.built.muffler?1:0))}if(C.raided){C.noise=0;C.raided=false}
 C.day++;
 if(C.day>2){const need=Math.ceil(l().length/(C.built.stove?3:2));if(C.food>=need){C.food-=need;C.hungry=false;C.report.push(`Everyone ate, for ${need} food, and slept off 15 damage.`)}else{C.food=0;C.hungry=true;C.report.push('There was not enough to eat, so nobody healed.')}}
 for(const q of l())if(!C.hungry)q.f.hp=Math.min(fullOf(q.f),q.f.hp+15);else q.f.hp=Math.max(1,q.f.hp);
 if(C.lit&&C.fuel<LIGHTSAT[C.lit].fuel){while(C.lit&&C.fuel<LIGHTSAT[C.lit].fuel)C.lit--;C.report.push('The fuel is too low for that much light, so it is '+LIGHTSAT[C.lit].n.toLowerCase()+' again.')}
 for(const q of l())q.f.job='rest';if(C.day>campBest()){C.record=true;try{localStorage.setItem('bu_dawn_best',C.day)}catch(e){}}
 toDay();openCamp('dawn');
}
/* ----- jobs: one a day for each person. Scrap for them is set aside at once, and they are done as night falls ----- */
const damaged=()=>WINS.some((w,i)=>S.rooms[w.room]&&(S.camp.boards[i]??6)<6),jobCost=(i,k)=>k==='board'?i===1?0:1:k==='press'?2:k==='light'?LIGHTSAT[S.camp.light+1].cost-(i===2?1:0):FIXUPS[k]?FIXUPS[k].cost-(i===2?1:0):0;
const setAside=(but=-1)=>aliveFolk().reduce((n,q)=>n+(q.i===but?0:jobCost(q.i,q.f.job)),0),spare=(but)=>S.camp.scrap-setAside(but);
const pressed=()=>S.camp.lit>2?2:1,rested=()=>S.camp.lit>1?50:25;
const jobSay=(i,k)=>k==='rest'?['Rest',`Heals ${rested()}.`]:k==='board'?['Board up','Every window gets all its boards back.']:k==='press'?['Press ammo',`Makes ${pressed()} ammo.`]:k==='light'?[S.camp.light?LIGHTSAT[S.camp.light+1].n:'Fix the generator',LIGHTSAT[S.camp.light+1].d]:[FIXUPS[k].n,FIXUPS[k].d];
/* what this person could do today. One is enough for a job that is done once */
const jobsToday=()=>['board','press','light',...Object.keys(FIXUPS)].filter(k=>(k!=='board'||damaged())&&(k!=='light'||S.camp.light<3)&&(!FIXUPS[k]||!S.camp.built[k]));
const jobList=()=>aliveFolk().map(q=>q.f.job).filter(k=>k!=='rest');
/* the day is one list of jobs, as many as there are people. The game picks who does what: Marta boards, Owen builds, and of the others the healthiest works, so whoever is hurt rests */
function assign(l){
 const f=aliveFolk().sort((a,b)=>(a.i===S.camp.me?S.p.hp:a.f.hp)-(b.i===S.camp.me?S.p.hp:b.f.hp)).reverse();for(const q of f)q.f.job='rest';
 for(const k of['board','light',...Object.keys(FIXUPS),'press'])for(const j of l){if(j!==k)continue;const o=f.filter(q=>q.f.job==='rest'),later=q=>q.i===1&&k!=='board'&&l.includes('board')||q.i===2&&k==='press';const q=o.find(q=>q.i===(k==='board'?1:k==='press'?-1:2))||o.find(q=>!later(q))||o[0];if(q)q.f.job=k}
}
/* one tap on a job: on, or off again. Ammo can be pressed more than once. False when there are no hands or no scrap for it */
function toggleJob(k,dry){
 const l=jobList(),n=l.filter(j=>j===k).length,more=[...l,k],was=aliveFolk().map(q=>[q.f,q.f.job]),back=()=>was.forEach(([f,j])=>f.job=j);
 if(!n||k==='press'){if(more.length<=aliveFolk().length){assign(more);if(spare()>=0){if(dry)back();return true}back()}if(!n)return false}
 if(!dry)assign(l.filter(j=>j!==k));return true;
}
/* how many mornings the food lasts */
const foodNeed=()=>Math.ceil(aliveFolk().length/(S.camp.built.stove?3:2)),foodDays=n=>Math.floor(n/foodNeed());
function doJobs(){
 const C=S.camp;C.scrap-=setAside();for(const q of aliveFolk()){const k=q.f.job;if(k==='rest')q.f.hp=Math.min(fullOf(q.f),q.f.hp+(C.hungry?0:rested()));else if(k==='board')C.boards=C.boards.map(()=>6);else if(k==='press')C.ammo+=pressed();else if(k==='light'){C.light++;C.lit=C.fuel>=LIGHTSAT[C.light].fuel?C.light:C.lit}else if(FIXUPS[k])C.built[k]=true}
}
/* ----- the evening ----- */
const attacked=()=>S.camp.day===1||S.camp.noise>=CAMP.noise;
function goOut(k,who,ammo,look){
 const C=S.camp;putAway();doJobs();C.me=who;const n=C.places[k],quick=n>4||!!look&&n>0;C.ammo-=ammo;S.amm=ammo;C.trip={k,f:quick?ri(Math.min(4,n)):n,quick,pack:{},gain:[],guns:[],from:n};C.trips++;C.step='trip';S.gren=2;S.rolls=1;wear(who);toFloor();
}
function stayIn(){const C=S.camp;putAway();doJobs();if(!C.hungry)for(const q of aliveFolk())q.f.hp=Math.min(fullOf(q.f),q.f.hp+25);C.quietNight=true;toMorning()}
function toRaid(first){
 const C=S.camp;if(!first&&C.step==='day'){putAway();doJobs();C.step='raid'}S.at='hide';S.round=raidHard()-1;S.sun=0;S.amm=C.step==='n1'||C.day<2?1e9:C.ammo;if(C.step!=='n1'){S.gren=2;wear(C.me)}campSave();settleFloor();S.calm=C.step==='n1'?3.5:4.5;
 const folk=homeFolk(true),w=(folk.find(q=>q.w)||{}).w||WINS[0];S.p.x=7.5*TS;S.p.y=14.6*TS;if(C.step==='n1'){w.boards=3;S.p.x=9.5*TS;S.p.y=3.6*TS}
 S.pair={home:true,safe:false,w,folk,hello:C.step==='n1'?'In here, quick. I have this window. Owen can\'t walk, so nobody gets past us.':C.raids<2?'They saw the light. Of course they did.':'Here they come. Same windows as last time.',sent:0,came:0,theirs:0,t:0,over:false,gift:false};flow(true);camera();hud();
}
/* ----- the last zombie of a fight has fallen ----- */
function campClear(){
 const C=S.camp;S.phase='exit';S.quiet=CAMP.quiet;S.lag=0;
 if(raiding()){S.pair.over=true;S.sun=5;campLight();say(talker(1,2,0)??C.me,C.step==='n1'?'Listen. Nothing. Is that the sun?':'That was all of them. Look, it\'s getting light.',5);return}
 if(C.step==='n1'){if(C.leg<3)S.deal=1.2;else openExit();return}
 if(!C.trip.quick)C.places[C.trip.k]=Math.max(C.places[C.trip.k],C.trip.f+1);S.deal=1.2;
}
/* the sun is up after an attack */
function raidOver(){
 const C=S.camp;putAway();if(C.step==='n1')C.cash=S.points;for(const q of S.pair.folk){const f=C.folk[q.id];if(q.gone){f.alive=false;C.rack.push(...f.guns.splice(1))}else f.hp=q.dead?25:q.hp;if(q.dead&&!q.gone&&f.guns)f.job='rest'}if(me().hp<1)me().hp=25;
 C.boards=WINS.map(w=>w.boards);if(C.step!=='n1'&&C.day>1)C.ammo=Math.max(0,Math.floor(S.amm*10)/10);C.raids++;C.raided=true;toMorning();
}
/* ----- searching. A few containers hold what the place is for, and each has a small light that blinks until it is empty ----- */
function placeCans(){
 const C=S.camp,T=C.trip,P=PLACES[T.k];let n=3+ri(2),at=[];while(n&&!(at=wallSpots(n)).length)n--;
 const all=T.quick?CAMP.quick:CAMP.haul[T.f];S.cans=at.map(([x,y],i)=>({x:x*TS+12,y:y*TS+12,k:P.get,n:Math.floor(all/n)+(i<all%n?1:0),t:0,full:0,v:i}));
 /* one or two loose things of the other kinds, to walk over */
 const free=[];for(let i=0;i<FLOW.length;i++)if(FLOW[i]>5&&at_(i)==='.'&&!WINS.some(w=>hyp(w.x-i%COLS,w.y-(i/COLS|0))<2.2))free.push(i);
 for(let i=1+ri(2);i--&&free.length;){const q=free[ri(free.length)],o=GOODKEYS.filter(k=>k!==P.get);S.loose.push({x:X_(q),y:Y_(q),k:C.fuel<3&&rnd()<.5?'fuel':o[ri(o.length)],n:1})}
 /* whoever died here still has their pack */
 if(C.lost&&C.lost.k===T.k&&free.length){const far=free.filter(i=>FLOW[i]>8),q=(far.length?far:free)[ri((far.length?far:free).length)];S.cans.push({x:X_(q),y:Y_(q),lost:C.lost,k:'food',n:1,t:0,full:0,v:9})}
}
const at_=i=>at(i%COLS,i/COLS|0);
/* puts things in the pack and gives back what doesn't fit */
function stow(k,n,x,y){const T=S.camp.trip,a=Math.min(n,Math.floor(packRoom()+1e-6));if(a>0){T.pack[k]=(T.pack[k]||0)+a;sfx('buy');float(x,y-30,'+'+a+' '+GOODS[k][0].toUpperCase(),GOODS[k][1],1)}if(a<n&&!(S.fullT>S.t)){S.fullT=S.t+2;float(S.p.x,S.p.y-46,'YOUR PACK IS FULL','#ff8a5a',1)}return n-Math.max(0,a)}
/* one thing out of the pack or back in. What you drop lies on this floor until you leave it */
const nearCan=k=>(S.cans||[]).find(q=>q.seen&&q.n>0&&!q.lost&&q.k===k&&hyp(q.x-S.p.x,q.y-S.p.y)<44),here=k=>(S.heap[k]||0)+((nearCan(k)||{n:0}).n);
function dropOne(k){const T=S.camp.trip;if(!(T.pack[k]>0))return;T.pack[k]--;S.heap[k]=(S.heap[k]||0)+1;S.heapAt=S.heapAt||{x:S.p.x,y:S.p.y+4}}
function takeOne(k){const T=S.camp.trip;if(packRoom()<1||!here(k))return;const q=nearCan(k);if(q)q.n--;else S.heap[k]--;T.pack[k]=(T.pack[k]||0)+1}
function searched(q){
 q.t=CAMP.scan;q.seen=true;if(q.lost){const L=q.lost;let left=0;for(const k of GOODKEYS){const n=L.pack[k]||0;if(n){left=stow(k,n,q.x+ri(30)-15,q.y-ri(20));if(left>0){S.heap[k]=(S.heap[k]||0)+left;S.heapAt=S.heapAt||{x:q.x+16,y:q.y+6}}}}S.camp.trip.guns.push(...L.guns||[]);S.camp.lost=null;q.n=0;float(q.x,q.y-50,L.n.toUpperCase()+'\'S PACK','#8fd0ff',1);return}
 q.n=stow(q.k,q.n,q.x,q.y);if(q.n>0)q.t=CAMP.scan-.6;else burst(q.x,q.y-10,10,5,['#ffd86b','#fff6c8'],40,1);
}
/* ----- once a step. True when a screen has opened ----- */
function stepCamp(dt){
 const C=S.camp,p=S.p;S.scan=null;const by=q=>hyp(q.x-p.x,q.y-p.y);
 if(S.sun>0&&(S.sun-=dt)<=0){raidOver();return true}
 if(C.step==='trip'){
  if(!p.moving&&S.phase!=='calm')for(const q of S.cans)if(q.n>0&&by(q)<30&&(packRoom()>=1||!q.seen)){S.scan=q;q.t+=dt;sfx('tick',200);if(q.t>=CAMP.scan){searched(q);/* no room for all of it: the pack opens, once it is quiet */if(packRoom()<1&&(q.n>0||q.lost)&&S.phase==='exit'&&!(S.deal>0)&&GOODKEYS.some(here)){openCamp('pack');return true}}break}
  for(const q of S.loose)if(q.n&&by(q)<18)q.n=stow(q.k,q.n,q.x,q.y);keep(S.loose,q=>q.n>0);
  /* a cleared floor stays quiet for a while. Then they climb back in, two at a time */
  if(S.phase==='exit'&&!(S.deal>0)&&(S.quiet-=dt)<=0&&alive()<2&&(S.lag-=dt)<=0){if(!S.told){S.told=true;float(p.x,p.y-34,'MORE ARE COMING IN','#ff8a5a',1)}S.lag=3;spawnZ()}
 }
 if(raiding()&&S.pair&&!(S.sun>0))for(const q of S.pair.folk){if(!q.dead||q.gone)continue;q.down-=dt;if(C.day<2)q.down=Math.max(q.down,8);
  if(!p.moving&&by(q)<30){S.scan=q;q.up+=dt;sfx('step',300);if(q.up>=CAMP.help){q.dead=false;q.down=q.up=0;q.hp=q.max/2;sfx('up');float(q.x,q.y-34,q.n.toUpperCase()+' IS UP','#7dffa0',1);continue}}
  if(q.down<=0){q.gone=true;C.folk[q.id].alive=false;sfx('no');float(q.x,q.y-34,(q.id?q.n.toUpperCase():'YOUR FRIEND')+' IS DEAD','#ff5a4a',1)}}
 if(athome()&&S.pair){S.pair.t+=dt;if(C.day===1&&!C.told.ready&&!WINS.some(w=>S.rooms[w.room]&&w.boards<6)){C.told.ready=1;C.boards=WINS.map(w=>w.boards);campSave();const i=talker(1,2)??0;say(i,'That will hold for now. They will come back tonight. Tell me when you are ready.',9)}}
 return false;
}
/* somebody at home went down */
function campFallen(q){q.dead=true;q.hp=0;q.down=CAMP.down;q.up=0;sfx('no');S.shake=Math.max(S.shake,4);stain(q.x,q.y,8);float(q.x,q.y-34,q.n.toUpperCase()+' IS DOWN','#ff5a4a',1);const o=livePair()[0];if(o)tell(o.n,q.n+' is down! Stand still beside '+(q.i?'Owen':q.n)+' to help.',4)}
/* you ran out of health. True when somebody else can carry on */
function campDown(){
 const C=S.camp,p=S.p;
 if(raiding()){const q=S.pair.folk.find(q=>!q.dead);if(!q)return false;const was=C.me;p.hp=0;putAway();const o=homePerson(was,p.x/TS|0,p.y/TS|0,null,false);o.x=p.x;o.y=p.y;o.n=myName(was)==='You'?'Your friend':myName(was);o.dead=true;o.hp=0;o.down=CAMP.down;S.pair.folk=S.pair.folk.filter(e=>e!==q).concat(o);
  C.folk[q.id].hp=q.hp;wear(q.id);p.x=q.x;p.y=q.y;p.inv=2.5;S.warp=.3;resolve(p);flow(true);sfx('dead');float(p.x,p.y-40,'YOU ARE '+q.n.toUpperCase()+' NOW','#8fd0ff',1);hud();return true}
 if(C.step!=='trip')return false;
 const f=me(),n=myName(C.me),guns=[...C.trip.guns,...f.guns.splice(1)];f.alive=false;f.hp=0;C.kills=S.kills;const o=aliveFolk();C.lost=packed()||guns.length?{k:C.trip.k,pack:C.trip.pack,guns,n:n==='You'?'Your friend':n}:C.lost;sfx('dead');if(!o.length)return false;
 C.gone={i:C.me,k:C.trip.k,f:C.trip.f,pack:packed()||guns.length};C.me=o[0].i;C.trip=null;C.step='day';openCamp('lost');return true;
}
/* ----- guns. Everybody carries the pistol and one more. The others hang on the rack at home, and attachments go along to whichever gun is taken up, as far as they fit ----- */
function moveMods(from,to){to.m=to.m||{};for(const k of MODS)while(mod(from,k)&&takes(to,k)){to.m[k]=mod(to,k)+1;from.m[k]--;if(!from.m[k])delete from.m[k]}to.mag=maxMag(to);from.mag=Math.min(from.mag,maxMag(from))}
/* a gun card. i 0 leaves your gun in your hands and carries the new one home */
function campGun(id,i=1){const T=S.camp.trip,g=mkGun(id),old=S.guns[1];if(!old)return give(id);if(T&&i===0){g.m={};T.guns.push(g);return}moveMods(old,g);S.guns[1]=g;S.cur=1;S.reload=0;S.cd=.25;(T?T.guns:S.camp.rack).push(old)}
/* the n-th gun on the rack for this person. Theirs takes its place */
function takeRack(i,n){const C=S.camp,f=C.folk[i],[g]=C.rack.splice(n,1),old=f.guns[1];if(!g)return;if(old){moveMods(old,g);C.rack.splice(n,0,old)}else g.mag=maxMag(g);f.guns[1]=g;if(i===C.me){S.guns=f.guns;S.cur=1;S.reload=0}}
/* ----- ammo. The pistol never needs any. A reload pays for the bullets it puts in ----- */
const freeAmmo=w=>w.id==='pistol'||S.amm>1e6,ammoFor=w=>(1-w.mag/maxMag(w))/CAMP.per[w.id],magsLeft=()=>{const w=S.guns.find(q=>q.id!=='pistol');return w&&S.amm<1e6?Math.floor(S.amm*CAMP.per[w.id]+1e-6):-1};
function canLoad(w){
 if(freeAmmo(w)||S.amm>=ammoFor(w)-1e-6)return true;if(S.amm>1e-6)return true;
 if(w.mag<=0&&S.guns.length>1){S.cur=0;S.reload=0;S.cd=Math.max(S.cd,.2);float(S.p.x,S.p.y-34,'OUT OF AMMO','#ff8a5a',1);hud()}return false;
}
/* the magazine after a reload: full, or as full as the ammo left allows */
function loaded(w){if(freeAmmo(w))return maxMag(w);const need=ammoFor(w);if(S.amm>=need){S.amm-=need;return maxMag(w)}const n=Math.floor(S.amm*CAMP.per[w.id]*maxMag(w));S.amm=0;return Math.min(maxMag(w),w.mag+n)}
/* ----- what you can use at home ----- */
function campInfo(){
 if(S.camp.step==='trip'&&S.phase==='exit'&&!(S.deal>0)){const o=GOODKEYS.filter(here);return{t:'Open pack',sub:packRoom()<1?o.length?'Full, more is here':'Full':'Room for '+packRoom(),ok:true,go(){openCamp('pack')}}}
 if(!athome()||!S.pair)return null;const p=S.p,d=(x,y)=>hyp(x*TS-p.x,y*TS-p.y),C=S.camp,set=WINS.every(w=>!S.rooms[w.room]||w.boards>5);
 const q=S.pair.folk.map(q=>[hyp(q.x-p.x,q.y-p.y),q]).sort((a,b)=>a[0]-b[0])[0];
 if(C.day===1)return q&&q[0]<40||d(8,17)<62||d(9.5,3.4)<44?set?{t:'Wait for dark',sub:'Night 2 begins',ok:true,go(){toRaid()}}:{t:'Not yet',sub:'Board up the windows first',ok:false}:null;
 if(q&&q[0]<38)return{t:'Talk to '+q[1].n,ok:true,go(){chat(q[1].id)}};
 if(d(8,17)<66)return{t:'Plan the day',sub:'Jobs, light and tonight',ok:true,go(){openCamp('plan')}};
 if(d(9.5,3.4)<44)return{t:attacked()?'Wait for them':'Go out tonight',ok:true,go(){openCamp('night')}};
 return null;
}
const CHAT={0:['I had a better chair at the front desk.','Bring back something that isn\'t beans.'],1:['I was a nurse on this floor. The coffee was worse then.','I count the boards at night. It helps.','If you see a red scarf out there, leave it where it is.','The ward still smells the same.'],2:['I used to fix elevators. Nobody has asked me about elevators in a while.','The leg is better. Don\'t tell Marta I walked on it.','A generator is just an engine that stays home.','Forty of us went to that hotel. I only came for the bar.']};
function chat(i){const C=S.camp,l=CHAT[i],n=C.told['c'+i]|0,low=C.food<Math.ceil(aliveFolk().length/2);C.told['c'+i]=n+1;say(i,low&&n%2===0?'We don\'t have enough food for tomorrow. Somebody has to go out.':l[n%l.length],6)}
/* ----- in the room: containers, loose things, who is down, and the shut doors ----- */
const DOORSET='bcd';
function drawCamp(ox,oy){
 if(!S.camp)return;if(MP.hide)for(const k of DOORSET)if(!S.open[k]&&DOORS[k])drawDoor(g,DOORS[k],ox,oy);
 const ring=(x,y,q,c)=>{g.strokeStyle='#0009';g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,0,TAU);g.stroke();g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.ellipse(x,y,17,12,0,-PI/2,-PI/2+TAU*Math.min(1,q));g.stroke()};
 for(const q of S.cans||[]){const X=q.x-12-ox|0,Y=q.y-38-oy|0,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)},open=q.n<=0;if(X<-40||X>VW+20||Y<-50||Y>VH+20)continue;
  if(q.lost||q.v===9)drawBody(q,q.x-ox|0,q.y-oy|0,open);else(S.camp.trip&&S.camp.trip.k==='hotel'?q.v&1?drawCupboard:drawFridge:q.v&1?drawLocker2:drawToolbox)(R,open);
  if(S.scan===q)ring(q.x-ox,q.y-oy,q.t/CAMP.scan,GOODS[q.k][1])}
 if(S.heapAt){let i=0;for(const k of GOODKEYS)if(S.heap[k]>0){const x=S.heapAt.x-ox+(i++*15)-12|0,y=S.heapAt.y-oy|0;g.fillStyle='#0006';g.fillRect(x-7,y+2,14,3);drawGood(k,x,y)}}
 for(const q of S.loose||[]){const x=q.x-ox|0,y=q.y-oy-4+Math.sin(S.t*4+q.x)*2|0;g.fillStyle='#0006';g.fillRect(x-6,(q.y-oy|0)+3,12,3);drawGood(q.k,x,y)}
 if(raiding()&&S.pair)for(const q of S.pair.folk)if(q.dead&&!q.gone){const x=q.x-ox,y=q.y-oy;ring(x,y,q.up>0?q.up/CAMP.help:q.down/CAMP.down,q.up>0?'#7dffa0':(S.t*4|0)&1?'#ff5a4a':'#ff9a8a')}
}
/* the light that says there is something in it. Drawn over the dark, on for half of every second */
function campGlow(ox,oy){for(const q of S.cans||[])if(q.n>0&&(S.t*2+q.v*.35|0)%2===0){const x=q.x-ox|0,y=q.y-oy-(q.v===9?14:q.v&1?33:27)|0,c='#ffd257';spot(c,x,y,13,.38);g.globalAlpha=1;g.fillStyle='#fff3b8';g.fillRect(x-1,y-1,3,3)}g.globalAlpha=1}
function drawFridge(R,o){R(-1,33,27,5,'#0006');R(0,0,24,36,'#0d0b10');R(1,1,22,34,'#c3ccca');R(1,1,22,2,'#eef4f2');R(21,2,2,33,'#8f9b9a');if(o){R(3,5,17,28,'#171a1e');for(const y of[12,20,28])R(3,y,17,1,'#5f6a6c');R(-6,3,7,32,'#0d0b10');R(-5,4,5,30,'#aab4b4')}else{R(1,13,22,1,'#6b7675');R(4,6,2,5,'#5f6a6c');R(4,17,2,8,'#5f6a6c');R(12,18,6,5,'#e0b83a')}}
function drawCupboard(R,o){R(-1,33,27,5,'#0006');R(0,6,24,30,'#0d0b10');R(1,7,22,28,'#8a5a34');R(1,7,22,2,'#b98050');if(o){R(4,11,16,21,'#1c120a');R(4,21,16,1,'#5a3c22');R(-5,10,6,24,'#0d0b10');R(-4,11,4,22,'#6f482a')}else{R(3,11,8,21,'#6f482a');R(13,11,8,21,'#6f482a');R(9,20,2,3,'#ffd257');R(13,20,2,3,'#ffd257')}}
function drawToolbox(R,o){R(-1,33,27,5,'#0006');R(0,12,24,24,'#0d0b10');R(1,13,22,22,'#a33327');R(1,13,22,2,'#d0584a');if(o){R(2,5,20,9,'#0d0b10');R(3,6,18,6,'#7a241b');R(3,14,18,6,'#15110f')}else{R(8,8,8,5,'#0d0b10');R(9,9,6,2,'#c9cfd8')}for(const y of[21,28])R(2,y,20,1,'#6a1d15'),R(9,y+2,6,2,'#c9cfd8')}
function drawLocker2(R,o){R(-1,33,27,5,'#0006');R(1,0,22,36,'#0d0b10');R(2,1,20,34,'#4f6a6e');R(2,1,20,2,'#7f9da0');if(o){R(4,4,16,29,'#10161a');R(4,14,16,1,'#6b7f82');R(-5,2,7,33,'#0d0b10');R(-4,3,5,31,'#3c5256')}else{for(let i=0;i<3;i++)R(6,5+i*3,12,1,'#2c3f42');R(17,18,2,5,'#d8dcde')}}
function drawBody(q,x,y,open){g.fillStyle='#0007';g.fillRect(x-14,y-3,28,8);g.save();g.translate(x,y);g.rotate(PI/2);g.drawImage(chr('lost',4,0,0).c,-15,-22);g.restore();g.fillStyle='#0d0b10';g.fillRect(x-6,y-9,13,12);g.fillStyle=open?'#2a2016':'#6b7a3c';g.fillRect(x-5,y-8,11,10)}
function drawGood(k,x,y){
 const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 if(k==='food'){R(-6,-10,12,13,'#0d0b10');R(-5,-9,10,11,'#c8402c');R(-5,-9,10,2,'#d8dcde');R(-5,-4,10,3,'#f0ead8')}
 else if(k==='scrap'){R(-8,-7,16,10,'#0d0b10');R(-7,-6,14,8,'#8a939c');R(-7,-6,14,2,'#c9d2da');R(-3,-3,5,4,'#4a525a')}
 else if(k==='ammo'){R(-8,-8,16,11,'#0d0b10');R(-7,-7,14,9,'#5f6a3c');R(-7,-7,14,2,'#8a9858');R(-4,-3,8,3,'#e0c04a')}
 else{R(-6,-12,12,15,'#0d0b10');R(-5,-9,10,11,'#c23b2c');R(-5,-9,2,11,'#e8705c');R(-3,-11,5,3,'#7a241b');R(-2,-5,6,3,'#f0dc9a')}
}
/* ----- the readouts ----- */
const campNo=()=>{const C=S.camp;return C.step==='n1'?C.leg<4?C.leg+1:1:C.step==='trip'?C.trip.f+1:C.step==='day'?C.day:nightNo()};
const plainN=n=>Math.floor(n+1e-6),campBar=()=>{const C=S.camp;return C.step==='trip'?`Pack ${packed()}/${packCap()}`:C.step==='day'&&C.day>1?`Noise ${Math.min(C.noise,CAMP.noise)}/${CAMP.noise}`:C.step==='n1'&&C.leg<4?'$'+S.points:''};
function campChips(){
 const C=S.camp,b=(t,c)=>`<b style="background:${c}">${t}</b>`;
 if(C.step==='trip'){const n=S.cans?S.cans.length:0,e=S.cans?S.cans.filter(q=>q.n<=0).length:0,m=magsLeft();return b(`SEARCHED ${e}/${n}`,'#5a4a1c')+(m>=0?b(m+(m===1?' MAG':' MAGS'),'#4a4a2a'):'')}
 if(raiding())return S.phase==='fight'&&S.total?b(`WAVE ${clamp(4-Math.ceil(S.left/Math.ceil(S.total/3)),1,3)} OF 3`,'#6a2420')+(magsLeft()>=0?b(magsLeft()+' MAGS','#4a4a2a'):''):'';
 if(C.step==='day')return C.day===1?b(C.told.ready?'WAIT FOR DARK':`WINDOWS ${WINS.filter(w=>S.rooms[w.room]&&w.boards>5).length}/${WINS.filter(w=>S.rooms[w.room]).length}`,'#5a4a1c'):GOODKEYS.map(k=>b(GOODS[k][0].toUpperCase()+' '+plainN(C[k]),'#1c212c')).join('');
 return'';
}
