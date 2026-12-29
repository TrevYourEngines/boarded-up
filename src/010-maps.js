/* ===== 1a. Maps. Tiles: # wall, . floor, o furniture (stops people, not bullets), W window, a-k doors, s stairs,
   P start, , outside, 1-6 wall guns, H Q D F R perks, G power, U upgrades, A attachments, X mystery box.
   rooms: name, x, y, w, h. links: stair tiles x, y, how many, where they lead x, y, and which way is off them (1 down, -1 up).
   floors: first and last+1 row of each storey, when a map has more than one. ===== */
const isDoor=c=>c>='a'&&c<='k';
const MAPS={
 hospital:{name:'Hospital',sfx:'',power:'in the Armory, top right',loop:'Once the doors are open the four rooms make a loop, and you are faster than anything in it.',
  rows:`,,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,###W###4##Q#X#6#G##W##U#,,
,,#..........#...........#,,
,,#..........#...........#,,
,,3..........#...........#,,
,,#...oooo...#...ooooo...W,,
,,#...oooo...c...ooooo...#,,
,,#..........c...ooooo...#,,
,,W..........#...........#,,
,,#..........#...........H,,
,,D..........#...........#,,
,,#####aa##########dd#####,,
,,#..........#...........#,,
,,#..P.......#...........X,,
,,W..........#...........#,,
,,#...oooo...b...oooo....#,,
,,#...oooo...b...oooo....#,,
,,1..........#...........W,,
,,#..........#...........#,,
,,#..........#...........#,,
,,###2###W##R####W###5##F#,,
,,,,,,,,,,,,,,,,,,,,,,,,,,,,
,,,,,,,,,,,,,,,,,,,,,,,,,,,,`.split('\n'),
  rooms:[['Lobby',3,13,10,8],['Ward',3,3,10,9],['Armory',14,3,11,9],['Garage',14,13,11,8]],lit:[0],
  cost:{a:750,b:750,c:1000,d:1000},box:'garage',floors:[[0,24]],links:[],
  lamps:[[7.5,15],[7.5,18.5],[7.5,4.5],[7.5,10.5,1],[19.5,4.5],[19.5,10.5],[19.5,14.5,1],[19.5,19]],
  tree:[9.45,17.35],term:[6,16],glows:[['#57d8a8',7,16.33,26,.2]],mini:['#5a4434','#5f7270','#50545a','#4a4644'],
  types:['office','nurse','mech','soldier','patient','punk']},
 hotel:{name:'Hotel',sfx:'_hotel',power:'upstairs, in the Suite',loop:'The big loop goes up one staircase and down the other. Zombies follow you on the stairs.',
  rows:`@@hotel.txt@@`.split('\n'),
  rooms:[['Lobby',3,12,14,11],['Bar',3,3,9,8],['Kitchen',13,3,7,8],['Ballroom',21,3,14,15],['Service hall',18,19,17,4],
   ['Room 201',3,29,10,8],['Room 202',14,29,7,10],['Suite',22,29,13,10],['Landing',3,38,10,9],['Corridor',14,40,21,4]],lit:[0,8],
  cost:{a:750,b:1000,c:1250,d:1250,e:750,f:1000,g:1000,h:1250,i:1000,j:1250,k:750},floors:[[0,26],[26,50]],
  links:[[13,12,3,9,44,1],[9,46,3,13,14,-1],[32,19,3,32,41,1],[32,43,3,32,21,-1]],
  lamps:[[8.5,6.5],[16.5,8.8],[24,5.6],[32,5.6],[24,14.6],[32,14.6],[6,14.5],[13,19],[22,21,1],[30.5,21],[7.5,33.5],[17.5,35.6],[24.5,31],[31.5,36],[7.5,41.5],[17,42],[24,42,1],[31,41.6]],
  tree:[11.4,17.3],glows:[['#ffd98a',8.6,16.1,30,.3],['#ffd98a',26.5,32.2,34,.3],['#ffd98a',29.5,32.2,34,.3],['#ffd98a',9.5,31.2,26,.25],['#ffd98a',18.5,31.2,26,.25]],
  mini:['#7a5a4a','#4a3226','#7f8a88','#8a6238','#5b5f5c','#4a6a56','#46587a','#6a4a6c','#7a3a3e','#8a4a2c'],
  types:['office','bell','maid','chef','punk']}};
const $=id=>document.getElementById(id);
const TS=24,PI=Math.PI,TAU=PI*2;
/* everything below belongs to the map in play and is filled in by loadMap */
let MP,MAP,COLS,ROWS,MW,MH,START,WINS,ITEMS,DOORS,BOXES,LINKS,ROOM,JOIN,LINK,BACK,WALK,SHOT,FLOW,QUEUE,BULBS,TREEAT,LAMPS,PINS=[],BGS=[],LIGHTS=[];
const at=(x,y)=>y<0||x<0||y>=ROWS||x>=COLS?'#':MAP[y][x];
const roomOf=(x,y)=>x<0||y<0||x>=COLS||y>=ROWS?0:ROOM[y*COLS+x];
const isFloor=c=>c==='.'||c===':'||c==='P'||c==='s'||isDoor(c);
const floorAt=y=>{const f=y/TS;return MP.floors.findIndex(q=>f<q[1])};
function loadMap(k,wide){
 MP=wide?wideOf(k):MAPS[k]||MAPS.hospital;MAP=MP.rows;COLS=MAP[0].length;ROWS=MAP.length;MW=COLS*TS;MH=ROWS*TS;WINS=[];ITEMS=[];DOORS={};BULBS=[];LAMPS=MP.lamps;BGS=[];LIGHTS=[];
 const n=COLS*ROWS;ROOM=new Uint8Array(n);WALK=new Uint8Array(n);SHOT=new Uint8Array(n);FLOW=new Int16Array(n);QUEUE=new Int16Array(n);LINK=new Int16Array(n).fill(-1);BACK={};
 /* walls and doors count as part of the room beside them */
 const AREAS=MP.areas||MP.rooms.map((q,i)=>[i,q[1],q[2],q[3],q[4]]);for(let p=1;p>=0;p--)AREAS.forEach(q=>{const i=q[0];for(let y=q[2]-p;y<q[2]+q[4]+p;y++)for(let x=q[1]-p;x<q[1]+q[3]+p;x++)ROOM[y*COLS+x]=i});
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){
  const c=at(x,y),cx=x*TS+12,cy=y*TS+12;
  if(c==='P')START={x:cx,y:cy,room:roomOf(x,y)};
  else if(isDoor(c))(DOORS[c]=DOORS[c]||{k:c,t:[],cost:MP.cost[c]}).t.push({x,y,cx,cy});
  else if(c==='W'){const n=isFloor(at(x+1,y))?[1,0]:isFloor(at(x-1,y))?[-1,0]:isFloor(at(x,y+1))?[0,1]:[0,-1];
   WINS.push({x,y,cx,cy,nx:n[0],ny:n[1],room:roomOf(x+n[0],y+n[1])})}
  else if(!'#.,osO:'.includes(c))ITEMS.push({c,x,y,cx,cy});
  if(c!=='W'&&c!=='o'&&c!=='O'&&!isFloor(c)&&isFloor(at(x,y+1)))for(let i=0;i<3;i++)BULBS.push([x*TS+4+i*8,y*TS+[10,12,11][i],(x*3+i)%5]);
 }
 BOXES=ITEMS.filter(i=>i.c==='X').sort((a,b)=>MP.box?b.y-a.y:a.y-b.y);
 /* which rooms each door and each staircase joins */
 JOIN=Object.values(DOORS).map(d=>{const s=new Set();for(const t of d.t)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const c=at(t.x+a,t.y+b);if(isFloor(c)&&!isDoor(c))s.add(roomOf(t.x+a,t.y+b))}return[d.k,...s]});
 LINKS=MP.links.map(([x,y,w,X,Y,d])=>{for(let i=0;i<w;i++){const a=y*COLS+x+i,b=Y*COLS+X+i;LINK[a]=b;(BACK[b]=BACK[b]||[]).push(a)}JOIN.push(['',roomOf(x,y),roomOf(X,Y)]);return{x:(x+w/2)*TS,y:y*TS+12,X:(X+w/2)*TS,Y:Y*TS+12,d,f:floorAt(y*TS)}});
 TREEAT={x:MP.tree[0]*TS,y:MP.tree[1]*TS,tree:1};rackPins();
}
/* where to look for something: the thing itself, or the best stairs when it is on another floor */
function via(x,y){const f=floorAt(S.p.y);if(floorAt(y)===f)return[x,y];let b=1e9,q=[x,y];for(const l of LINKS)if(l.f===f){const d=hyp(l.x-S.p.x,l.y-S.p.y)+hyp(l.X-x,l.Y-y);if(d<b){b=d;q=[l.x,l.y]}}return q}
/* carry someone across the stairs, keeping their place across the width */
function travel(e,i){const j=LINK[i];e.x+=(j%COLS-i%COLS)*TS;e.y=(j/COLS|0)*TS+12}
/* where chance comes from. The daily run swaps it for a moment, see dealt */
let luck=Math.random;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, rnd=()=>luck(), ri=n=>rnd()*n|0, hyp=Math.hypot;
const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* steady marks an accurate gun that a grip makes faster, noext one that can't hold a longer magazine, and nodub one without a magazine to double */
/* crit adds to the chance of a headshot, limp is how many seconds a hit slows a zombie, and a gun with nodice is left out of Loaded dice, so that card's odds stay as good as they were */
/* sights marks a long gun: it can take two, and the second replaces the first. The Bolt Rifle comes with a small scope, so it gets bigger ones */
/* wild is the share of auto aim's shots that go wide at the end of the gun's range: little for a gun that fires slowly and true, a lot for one that sprays. The shotguns have none, because they only reach as far as auto aim is exact */
/* say is what a card tells you about the gun */
/* every upgrade is 2.2 times the damage and half again the magazine. upRate and upPierce are what one gun's upgrade adds to that, and upSay is how it says so */
const HOLO=['Holo sight','ACOG'],GUNS={
 pistol:{n:'Pistol',up:'Judge and Jury',dmg:30,rate:4,mag:12,rel:1.2,rng:6,steady:1,wild:.2,snd:0},
 bolt:{n:'Bolt Rifle',say:'Slow, strong and long range. One shot goes through three zombies.',up:'The Long Goodbye',cost:500,dmg:280,rate:.9,mag:5,rel:2.2,rng:10,sights:['Scope','Long scope'],pierce:3,steady:1,wild:.05,snd:2,upRate:1.8,upPierce:99,upSay:'Fires twice as fast and shoots through everything.'},
 semi:{n:'Semi-Auto Rifle',say:'Steady and long range. One shot goes through two zombies.',up:'Paper Puncher',cost:600,dmg:85,rate:3.2,mag:10,rel:1.8,rng:9,sights:HOLO,pierce:2,steady:1,wild:.1,snd:1},
 pump:{n:'Pump Shotgun',say:'Very strong up close. Short range.',up:'Door Knocker',cost:1000,dmg:45,pel:8,rate:1.1,mag:6,rel:2.4,rng:4,spread:.18,kb:150,nodub:1,snd:3},
 smg:{n:'SMG',say:'Fires very fast, with weaker shots.',up:'Hornet Nest',cost:1200,dmg:38,rate:12,mag:30,rel:1.7,rng:6,spread:.05,wild:.35,snd:0},
 ar:{n:'Assault Rifle',say:'Fires fast, with long range.',up:'Night Shift',cost:1600,dmg:48,rate:9,mag:30,rel:2,rng:8,sights:HOLO,spread:.03,wild:.25,snd:1},
 auto:{n:'Auto Shotgun',say:'A fast shotgun with short range. You walk 10% slower.',up:'Crowd Pleaser',cost:2500,dmg:30,pel:8,rate:3.5,mag:10,rel:2.8,rng:4,spread:.26,kb:90,slow:.9,snd:3},
 lmg:{n:'Light Machine Gun',say:'80 bullets before a reload, but you walk 15% slower.',up:'The Lawn Mower',dmg:48,rate:11,mag:80,rel:3.2,rng:8,sights:HOLO,spread:.05,slow:.85,wild:.35,snd:1},
 arc:{n:'Arc Blaster',say:'Every shot explodes. The strongest gun there is.',up:'Storm Drain',dmg:300,rate:2,mag:16,rel:2.5,rng:8,splash:1.2,wild:.12,snd:4},
 magnum:{n:'Magnum',say:'Six strong shots. One in four is a headshot.',up:'Last Word',dmg:140,rate:1.5,mag:6,rel:1.7,rng:7,pierce:2,kb:110,crit:.2,noext:1,nodub:1,steady:1,wild:.06,snd:5,nodice:1},
 nail:{n:'Nail Gun',say:'Each hit slows a zombie for 1.5 seconds.',up:'Finish Carpenter',dmg:55,rate:7,mag:24,rel:1.8,rng:6,spread:.04,limp:1.5,wild:.3,snd:6,nodice:1}};
const PERK={
 H:{n:'Thick Skin',d:'Adds 100 to your full health',cost:2500,c:'#c8402f'},
 Q:{n:'Quick Hands',d:'Reload and board up twice as fast',cost:3000,c:'#2f9e58'},
 D:{n:'Double Trouble',d:'Guns fire 33% faster',cost:2000,c:'#d08a22'},
 F:{n:'Fleet Feet',d:'You move 15% faster',cost:2000,c:'#c9a93a'},
 R:{n:'Second Wind',d:'Brings you back once, but takes your other perks',cost:500,c:'#3a86c8'}};
const PUPS={atom:['Atom Bomb','#ffe36b'],insta:['Insta-Kill','#ff6b5e'],dbl:['Double Points','#ffd257'],
 carp:['Windows boarded','#e0a05a'],med:['Full health','#7dffa0'],gren:['Grenades refilled','#9fd0ff']};
const WALLGUN={1:'bolt',2:'semi',3:'pump',4:'smg',5:'ar',6:'auto'};


