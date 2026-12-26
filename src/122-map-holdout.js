/* ===== Holdout's maps, one for each place Night shift goes through. =====
   The hotel is MAPS.hotel. The tiles, rooms, doors, stairs and furniture of the other four come from tools/gen_holdout.py.
   Each of the four has one hazard, and turning on the power tames it: rising water, fog, a loose wagon, elevators. What they do is in 305-play-holdout.js.
   sfx: the end of the name its best round is saved under. on: what floats up when the power comes on. hazard: its line in How to play. */
const HELD=@@holdout.json@@;
Object.assign(FURN,{
 pump({R},X,Y,w,h){R(X+3,Y+h-3,w-2,7,'#0006');R(X,Y-6,w,h+4,'#0d0b10');R(X+2,Y+h-14,w-4,10,'#4a4f55');R(X+2,Y+h-14,w-4,1,'#7a8088');R(X+4,Y-4,w-8,h-10,'#2f6a5c');R(X+4,Y-4,w-8,3,'#5a9a88');for(let i=0;i<5;i++)R(X+8,Y+3+i*5,15,2,'#1f4a40');
  R(X+26,Y+1,17,17,'#0d0b10');R(X+27,Y+2,15,15,'#a83a34');R(X+31,Y+6,7,7,'#2f6a5c');R(X+34,Y+2,1,15,'#d86a5a');R(X+27,Y+9,15,1,'#d86a5a');R(X+28,Y+22,12,10,'#0d0b10');R(X+29,Y+23,10,8,'#e8e2cf');R(X+33,Y+24,1,5,'#c8302c');R(X+6,Y+h-11,w-12,3,'#c8902c')},
 pew({R},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');R(X,Y-6,w,h+4,'#0d0b10');R(X+1,Y-5,w-2,11,'#7a4e30');for(let i=0;i<2;i++)R(X+1,Y-5+i*6,w-2,1,'#a87444');R(X+1,Y+7,w-2,8,'#93623e');R(X+1,Y+7,w-2,1,'#c08a58');R(X+1,Y+16,w-2,3,'#4a2f1e');for(let i=0;i<=w/48;i++)R(X+2+i*(w-8)/(w/48),Y-6,4,24,'#3a3a40')},
 pew2({R},X,Y,w,h){R(X+4,Y+h-3,w-4,6,'#0006');R(X+2,Y-4,20,h+3,'#0d0b10');R(X+3,Y-3,6,h+1,'#7a4e30');R(X+3,Y-3,1,h+1,'#a87444');R(X+10,Y-3,11,h+1,'#93623e');R(X+15,Y-3,1,h+1,'#4a2f1e');for(let i=0;i<=h/36;i++)R(X+2,Y-3+i*(h-6)/(h/36),20,3,'#3a3a40')},
 /* the ticket booth: a tiled roof seen from above, two lit windows on the near side */
 kiosk({R},X,Y,w,h){R(X+3,Y+h-2,w,6,'#0006');R(X,Y-10,w,h+9,'#0d0b10');R(X+1,Y-9,w-2,h-28,'#5a2f2a');for(let i=0;i<(h-28)/7;i++)R(X+1,Y-9+i*7,w-2,1,'#7f463c');R(X+1,Y+h-37,w-2,3,'#c9a04e');R(X+1,Y+h-34,w-2,32,'#8a6240');for(let i=0;i<w/12;i++)R(X+1+i*12,Y+h-14,1,12,'#6b4630');R(X+1,Y+h-15,w-2,2,'#c9a04e');
  for(const a of[8,w/2+4]){R(X+a,Y+h-31,w/2-12,15,'#0d0b10');R(X+a+1,Y+h-30,w/2-14,13,'#ffd98a');for(let i=0;i<4;i++)R(X+a+6+i*8,Y+h-30,1,13,'#8a6a34')}R(X+w/2-3,Y+h-28,6,9,'#e8e2cf')},
 /* a table for one in the dining car */
 cafe({R},X,Y,w,h){R(X+3,Y+h-3,w-2,6,'#0006');R(X+1,Y-3,22,24,'#0d0b10');R(X+2,Y-2,20,17,'#ece6d6');R(X+2,Y+13,20,7,'#bdb49c');for(let i=0;i<4;i++)R(X+3+i*5,Y+16,3,4,'#d8d0bc');R(X+5,Y+4,9,7,'#9aa8b0');R(X+6,Y+5,7,5,'#fff');R(X+8,Y+6,3,2,'#a8402f');R(X+16,Y+1,4,7,'#0d0b10');R(X+17,Y+2,2,5,'#ffd98a')},
 /* a signal box's row of levers */
 levers({R},X,Y,w,h){R(X+3,Y+h-2,w-2,6,'#0006');R(X,Y+8,w,h-9,'#0d0b10');R(X+1,Y+9,w-2,h-20,'#4a5058');R(X+1,Y+9,w-2,2,'#7a828a');R(X+1,Y+h-12,w-2,10,'#33383f');for(let i=0;i<8;i++){const u=i%3===1?6:0,q=['#c8302c','#2f5f9c','#d8a82e','#c8302c'][i%4];R(X+5+i*8,Y-9+u,5,26-u,'#0d0b10');R(X+6+i*8,Y-3+u,3,20-u,'#b0b8c0');R(X+6+i*8,Y-8+u,3,7,q);R(X+4+i*8,Y+h-10,7,5,'#e8e2cf')}}});
/* a flight of three-wide stairs, up into the light or down into the dark */
const flight=({R},x,y,up,q='#6a7078')=>{const X=x*TS,Y=y*TS;for(let i=0;i<8;i++){const l=up?1.3-i*.03:1.1-i*.13,k=up?7-i:i;R(X,Y+k*6,72,6,shade(q,l));R(X,Y+k*6,72,1,shade(q,l*1.4));R(X+4,Y+k*6+1,64,1,'#d8a82e55');R(X,Y+k*6+5,72,1,'#0006')}for(const a of[0,68]){R(X+a,Y,4,48,'#0d0b10');R(X+a+1,Y,2,48,'#a8b0b8')}};
const gravel=({R,r},X,Y,a,b)=>{R(X,Y,TS,TS,a);for(let i=0;i<10;i++)R(X+(r()*21|0),Y+(r()*21|0),2+(r()*2|0),2,b[r()*3|0])};
/* the ground around a building in town: paving, with a kerb line now and then */
const street=(K,X,Y,x,y)=>{const{R,r,X_}=K;if(X_)return false;R(X,Y,TS,TS,'#23262d');R(X,Y+23,TS,1,'#1b1d23');if(x%2===0)R(X+23,Y,1,TS,'#1b1d23');for(let i=0;i<5;i++)R(X+(r()*22|0),Y+(r()*22|0),2,1,r()<.5?'#2c3038':'#1a1c22');return true};
const GRIT=['#5c564c','#3a3631','#6a6358'];
const HOLD={
 water:{name:'Waterworks',sfx:'_water',under:true,wet:true,on:'THE PUMPS ARE RUNNING',power:'on the north wall of the Long tunnel',
  loop:'Three doors lead off the Long tunnel, and the Cistern in the middle joins both sides.',hazard:['Water','rises during a round and slows you and the zombies. Power runs the pumps and keeps it low.'],
  types:['drown','mech','drown','office','punk'],dark:.54,tree:[5.5,28.8],pipe:'#7a6a5a',ground:dirt,
  walls:['#5a4a42','#6a8a86','#5f5048','#4a6058','#7f8f92','#56504c'],mini:['#5f5048','#5f8480','#66584e','#4a6a62','#74868a','#5a5a5c'],
  pins:[['~','grate'],['gauge','notice'],['~','grate','moss'],['moss'],['gauge','towel'],['~','shovel']],glows:[['#ff9a3a',20,26.4,30,.1]],
  floor(K,rm,X,Y){rm===1?tiles(K,X,Y,12,'#8fa8a2','#6f8a86','#4f6662'):rm===4?slab(K,X,Y,['#6a767a','#657074','#707c80'],'#4a5458'):rm===3?flag(K,X,Y,['#46584f','#415249','#4d6056'],'#28352f'):rm===2?flag(K,X,Y,['#5a5048','#544a43','#61564d'],'#2f2924'):slab(K,X,Y,['#524c48','#4d4743','#58524d'],'#35302d')},
  wall(K,rb,X,Y,W){rb===1||rb===4?wtile(K,X,Y,W):brick(K,X,Y,W)},
  flat(K){const{R}=K;/* a drain down the whole tunnel, fed from the hole in its east wall, walkways round the basins and paint round the pumps */
   gutter(K,3,5.5,31,[9,24]);
   /* the pumps lift water out of the drain, and the filter beds pass it on to the sluice */
   pipeRun(K,[[4.6,5.7],[4.6,21],[6,21]],'#4f7a6c',12);for(const y of[12,17])pipeRun(K,[[4.6,y],[6,y]],'#4f7a6c',10);pipeRun(K,[[31,5.7],[31,10]],'#5f7f8a',12);pipeRun(K,[[31,14],[31,16]],'#5f7f8a',12);pipeRun(K,[[31,20],[31,30]],'#5f7f8a',12);
   for(const y of[11,16,20]){R(6*TS-6,y*TS-6,60,3,'#c79a2c');R(6*TS-6,y*TS+51,60,3,'#c79a2c')}
   for(const y of[10,16])for(let i=0;i<9;i++)R(28.4*TS+i*10,y*TS-9,6,3,'#c8c4b0');for(let i=0;i<10;i++)R(16.2*TS+i*14,12*TS+14,8,3,'#8a9a80');
   hatch(K,9,28);puddle(K,20,21,30,'#2f4a48');puddle(K,12.4,26.2,22,'#2f3f42');puddle(K,30,24.6,22,'#4a5c60')}},
 woods:{...WILD,name:'Woods',sfx:'_woods',on:'FLOODLIGHTS ON',power:'in the Ranger cabin',
  loop:'The Campfire clearing joins every path, so circle it.',hazard:['Fog','hides anything more than a few steps away. Power turns on the floodlights and thins it.'],
  dark:.6,tree:[14,20.8],path:[1],creek:[[29,2,0,99]],hut:[2,6],
  walls:['#4a4a3c','#4a4a3c','#6b4a30','#4a4a3c','#4a4a3c','#4a4a3c','#5f5238'],mini:['#3f5a3a','#5a4a34','#7a5a3c','#46603a','#4a5a34','#2f5560','#6a5a3c'],
  pins:[0,0,['coat','notice','shovel'],0,0,0,['rope','shovel']],glows:[['#ff9a3a',18,16.8,110,.4],['#ff9a3a',10.5,4.6,60,.34],['#ffd98a',15,5.6,70,.18],['#ffd98a',20.5,28,80,.18]],
  hang(K){BASE.hang.call({...this,runs:this.runs.filter(q=>this.hut.includes(q[0])),pins:this.pins},K)},
  flat(K){const{R,r}=K;mouth(K);
   /* planks where the trail crosses the creek */
   for(const y of[13,29])for(let i=0;i<13;i++){R(28.2*TS+i*6,(y+.6)*TS,6,40,i&1?'#6f5238':'#7a5a3e');R(28.2*TS+i*6,(y+.6)*TS,1,40,'#3a2a1c')}
   for(let i=0;i<70;i++){const u=r()*TAU,d=30+r()*34;R(18*TS+Math.cos(u)*d|0,17*TS+Math.sin(u)*d|0,4,2,'#4a3b2a')}
   R(12.6*TS,6.9*TS,3.2*TS,2*TS,'#5a2f28');R(12.6*TS+4,6.9*TS+4,3.2*TS-8,2*TS-8,'#7a463a')}},
 yard:{name:'Rail yard',front:[9,38],sfx:'_yard',on:'SIGNALS ARE WORKING',power:'on the north wall of the Freight yard',
  loop:'Go out along the Platform and back through the carriages.',hazard:['A loose wagon','runs down the Freight yard track. It hits you and the zombies. Power gives you twice the warning.'],
  types:['mech','office','bell','punk','maid'],dark:.5,tree:[8,22.8],bulb:'#ffe0a0',
  walls:['#7a5648','#8a6a4a','#6a5a4a','#6a4438','#8a5e3c','#7a3f3a','#6a4438','#5f6a58','#6a4438'],mini:['#7a6250','#8a7256','#6f5c48','#6a665e','#7a5a3c','#7a4040','#5a5048','#66705c','#544c44'],
  pins:[['photo','notice'],['notice'],['coat'],['notice'],['photo'],['mirror'],['~','gauge'],['notice','keys'],['shovel']],glows:[['#ffd98a',8,22.8,60,.2],['#ffd98a',20.5,24.4,30,.2],['#ffd98a',24.5,24.4,30,.2]],
  ground(K,X,Y){if(K.X_)return false;gravel(K,X,Y,'#2b2927',['#39352f','#211f1e','#454039']);return true},
  outside(K){trackUp(K,30*TS,0,3,16,24)},
  floor(K,rm,X,Y,x,y){
   rm===0?tiles(K,X,Y,12,'#a89a80','#8a6a54','#5f4a3c'):rm===1?tiles(K,X,Y,24,'#a49a88','#94897a','#6a6256'):rm===2||rm===7?plank(K,X,Y,['#6b4a34','#664630','#724f38'],'#3a281c'):rm===3?flag(K,X,Y,['#77736a','#716d64','#7e7a70'],'#4c4943'):rm===4?carpet(K,X,Y,'#3a4a5c','#56687c','#2c3a4a'):rm===5?carpet(K,X,Y,'#6a2a30','#a8803c','#54202a'):gravel(K,X,Y,rm===8?'#413c36':'#4a453e',GRIT)},
  wall(K,rb,X,Y,W){rb===4||rb===5||rb===7?wood(K,X,Y,W):rb<2?wallpaper(K,X,Y,W):brick(K,X,Y,W)},
  flat(K){const{R}=K;trackUp(K,this.track[0]*TS,this.track[1],this.track[2],16,24);/* the platform's edge */R(17.6*TS,3*TS,3,37*TS,'#d8b04a');
   for(const x of[19,25])for(let y=8;y<36;y++)if(at(x,y)==='.')R(x*TS,y*TS,3,TS,'#0003');
   R(5*TS,29*TS,96,40,'#54202a');R(5*TS+4,29*TS+4,88,32,'#7a323a');for(let i=0;i<14;i++)R(27*TS+i*12,38*TS,6,8,i&1?'#26282e':'#c8902c');puddle(K,28,8,18,'#2a2624');puddle(K,32,17,14,'#2a2624')},
  /* nothing hangs where the shed doors are */
  hang(K){const[c]=this.track,l=this.runs.flatMap(([m,x,y,n])=>c>x-1&&c<=x+n+1?[[m,x,y,c-2-x],[m,c+2,y,x+n-c-2]].filter(q=>q[3]>0):[[m,x,y,n]]);BASE.hang.call({...this,runs:l,pins:this.pins},K)},
  furn(K){const{R}=K,[c,a,b]=this.track;BASE.furn.call(this,K);/* the shed doors the wagon comes and goes through */
   for(const y of[a-1,b])for(const Y of[y*TS]){R(c*TS-28,Y-8,56,32,'#0d0b10');for(let i=0;i<9;i++)R(c*TS-26+i*6,Y-6,Math.min(6,52-i*6),24,i&1?'#26282e':'#c8902c');R(c*TS-26,Y+6,52,3,'#0d0b10');R(c*TS-28,Y+18,56,5,'#8a9298')}}},
 tower:{name:'Tower',front:[6,16,1],sfx:'_tower',tower:true,sky:[8,9],on:'ELEVATORS LOCKED',power:'on the roof, at the Antenna deck',
  loop:'Two staircases join every floor, so go up one and down the other.',hazard:['Elevators','bring up to four zombies at a time and ring first. Power locks them. Glass breaks after four shots.'],
  types:['office','bell','cop','office'],dark:.5,tree:[7.2,10.4],bulb:'#dff0ff',
  walls:['#8f8a84','#8a7a64','#5f6c7a','#6a6e74','#8a94a0','#7a6a5a','#5a6a7a','#8a94a0','#5a6068','#5a6068','#6a6660'],mini:['#7f7a72','#7a6c58','#54606c','#5a5e64','#5f6c7a','#6f5c4a','#4a5a6a','#647282','#4a525c','#424a54','#5a5650'],
  pins:[['photo','notice'],['notice'],['keys','locker'],['~'],['notice'],['photo','mirror'],['~'],['photo','notice'],0,0,['~','gauge']],glows:[['#8fd4ff',21,26.4,46,.2],['#ff5a4a',25.5,45,40,.2]],
  ground(K,X,Y,x,y){return y<19?street(K,X,Y,x,y):CITY(K,X,Y,x,y)},
  floor(K,rm,X,Y){rm===0?tiles(K,X,Y,24,'#b8b4aa','#a8a49a','#7f7c74'):rm===1?tiles(K,X,Y,12,'#a89a80','#94866c','#6a5e4a'):rm===2?tiles(K,X,Y,12,'#7a858f','#6a757f','#4f5963'):rm===3?slab(K,X,Y,['#5a5d62','#55585d','#606368'],'#3c3f44'):rm===4?carpet(K,X,Y,'#3f4a58','#46525f','#39434f'):rm===5?carpet(K,X,Y,'#4f3a34','#6a5244','#43302b'):rm===6?slab(K,X,Y,['#3c424c','#39404a','#404650'],'#2a2f38'):rm===7?tiles(K,X,Y,24,'#8f979e','#838b92','#626a72'):rm===10?slab(K,X,Y,['#4f4c48','#4a4743','#55524d'],'#33312e'):slab(K,X,Y,['#4a4f57','#474c54','#4d525a'],'#3a3f47')},
  wall(K,rb,X,Y,W){rb===3||rb>7?brick(K,X,Y,W):rb===1||rb===5?wood(K,X,Y,W):HIGH.wall(K,rb,X,Y,W)},
  hang(K){BASE.hang.call({...this,runs:this.runs.filter(q=>q[0]!==8&&q[0]!==9&&!this.lifts.some(l=>l[1]===q[2]&&l[0]>=q[1]-1&&l[0]<=q[1]+q[3])),pins:this.pins},K)},
  flat(K){const{R}=K;R(7*TS,11*TS+12,5*TS,4*TS,'#4a5a6a');R(7*TS+4,11*TS+16,5*TS-8,4*TS-8,'#5f7284');for(let i=0;i<13;i++)R(25*TS+6+i*11,8*TS,6,5,i&1?'#26282e':'#c8902c');
   for(const x of[6.5,12.5])wires(K,[[x,22],[x,24]]);wires(K,[[3,31.5],[5.3,31.5]]);wires(K,[[21,26],[21,24.6],[24,24.6]]);duct(K,[[23.5,51],[23.5,53]]);
   cable(K,[[25.5,46.8],[25.5,48.2],[22.5,48.2],[22.5,50]]);puddle(K,28.6,48,16,'#2c3a48');
   /* the helipad: a ring and an H */
   for(let i=0;i<150;i++){const u=i*TAU/150;for(const d of[126,130])R(11.5*TS+Math.cos(u)*d-2|0,50.5*TS+Math.sin(u)*d-2|0,5,5,'#c8b45a')}for(const a of[-46,30])R(11.5*TS+a,50.5*TS-54,16,108,'#d8d4c4');R(11.5*TS-34,50.5*TS-8,68,16,'#d8d4c4');
   for(const[x,y,w,X,Y,d]of this.links)flight(K,x,d>0?y:y-1,d>0)}}};
for(const k in HOLD){const D=HELD[k];MAPS[k]={...BASE,...HOLD[k],deep:false,lit:[0],...D,rooms:D.rooms.map((n,i)=>[n,...biggest(D.areas,i)])}}
/* the start screen offers these. The hospital still loads for the tests, and its best round stays saved */
for(const k of['hotel','water','woods','yard','tower'])MAPS[k].pick=true;
if(MAPS[CFG.map0]&&MAPS[CFG.map0].pick)CFG.map=CFG.map0;delete CFG.map0;
loadMap(CFG.map);
