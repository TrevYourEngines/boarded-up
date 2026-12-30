/* ===== The old hospital by day: a home. A small house around a hall: garage and kitchen on one side, living room and bedroom on the other, the ward and the workshop at the end.
   Every room has two ways out, so nobody is cornered in an attack and there is always a shorter way round.
   fires holds the lamps that burn right now, amb and tone the light in the room, and notorch leaves your torch off by day. campLight in 306 sets them.
   Rooms 2 and 3 stay shut until there is light for them: door c, then doors b and d. a is the shutter you leave by. LIKE says which room of the hospital each floor and wall looks like. ===== */
MAPS.hide=(()=>{
 const H=MAPS.hospital,LIKE=[0,3,1,2,1,0,0],rows=[
  ',,,,,,,,,,,,,,,,,,,,,,,,,,,,',
  ',,,,,,,,,,,,,,,,,,,,,,,,,,,,',
  ',,######aaa##,,,,,####W###,,',
  ',,#.........##W####......#,,',
  ',,#.........#...oo#......#,,',
  ',,#.oooo....#.....#......#,,',
  ',,#.oooo....:.....#.oooo.#,,',
  ',,W.........:.....#.oooo.#,,',
  ',,#.........#.....#......#,,',
  ',,#####::#####::###......W,,',
  ',,#...............c......#,,',
  ',,#...............c......#,,',
  ',,#####::######::####dd###,,',
  ',,#oo......oo#o...o#.....#,,',
  ',,#..P.......#o...o#.....#,,',
  ',,W..........#.....b.....W,,',
  ',,#...oooo...:.....b.ooo.#,,',
  ',,#...oooo...:.....#.ooo.#,,',
  ',,#..........:.....#.....#,,',
  ',,#..........###W###.....#,,',
  ',,#..........#,,,,,###W###,,',
  ',,#######W####,,,,,,,,,,,,,,',
  ',,,,,,,,,,,,,,,,,,,,,,,,,,,,',
  ',,,,,,,,,,,,,,,,,,,,,,,,,,,,'];
 const box=R=>(x,y,w,h,c)=>{R(x,y,w,h,'#0d0b10');R(x+1,y+1,w-2,h-2,c);R(x+1,y+1,w-2,1,shade(c,1.3));R(x+1,y+h-3,w-2,2,shade(c,.6))};
 const candle=(R,x,y)=>{R(x-3,y+5,8,2,'#0d0b10');R(x-1,y-2,4,8,'#e8e2cf');R(x-1,y+3,4,3,'#c9b48a')};
 const can=(R,x,y,c)=>{R(x+1,y+17,13,3,'#0006');R(x,y,13,18,'#0d0b10');R(x+1,y+1,11,16,c);R(x+1,y+1,2,16,shade(c,1.3));R(x+3,y-3,6,4,'#0d0b10');R(x+4,y-2,4,3,shade(c,.7));R(x+3,y+6,7,4,'#f0dc9a')};
 return{...H,name:'Old hospital',deep:true,hide:true,crowd:1,rows,cost:{},links:[],lamps:[],glows:[],fires:[],term:null,tree:[-9,-9],lit:[],front:[9,21],
  rooms:[['Living room',3,13,10,8],['Garage',3,3,9,6],['Ward',19,3,6,9],['Workshop',20,13,5,7],['Kitchen',13,4,5,5],['Hall',3,10,15,2],['Bedroom',14,13,5,6]],walls:['#80664a','#7d5f50','#6f8682','#6a6e74','#8a7a5c','#75604c','#6a5a70'],mini:['#5a4434','#4a4644','#5f7270','#50545a','#6e6a58','#5a4434','#54465a'],
  floor(K,rm,...a){H.floor(K,LIKE[rm],...a)},wall(K,rb,...a){H.wall(K,LIKE[rb],...a)},
  flat({R}){R(5*TS,13*TS+16,100,30,'#4a2430');R(5*TS+2,13*TS+18,96,26,'#6a3a44');
   for(const[i,c]of[[0,'#4a5a78'],[1,'#7a4a3a']]){const X=14*TS+2+i*96,Y=13*TS+4;R(X,Y,20,42,'#0d0b10');R(X+1,Y+1,18,40,c);R(X+1,Y+1,18,8,'#e8e2cf');R(X+1,Y+12,18,2,shade(c,1.3))}
   for(const x of[7.9,11])for(let i=0;i<9;i++)R(x*TS,3.3*TS+i*14,3,8,'#8f8a78');R(3*TS+8,10*TS+14,14*TS,20,'#33402f');R(3*TS+10,10*TS+16,14*TS-4,16,'#46563f');for(let i=0;i<27;i++)R(3*TS+14+i*12,10*TS+23,6,2,'#6b7a58');R(15.6*TS,16*TS,60,34,'#3a3450');R(15.6*TS+2,16*TS+2,56,30,'#544a70')},
  furn({g,R}){const B=box(R);
   {const X=6*TS,Y=16*TS;R(X+2,Y+44,94,5,'#0005');B(X,Y+2,96,43,'#8a5a34');R(X+4,Y+6,88,22,'#9c6a40');R(X+10,Y+9,30,16,'#d8d0b8');R(X+13,Y+12,10,1,'#8a8577');R(X+18,Y+16,16,1,'#a33327');R(X+30,Y+12,3,3,'#c23b2c');R(X+54,Y+10,8,6,'#e8e2cf');R(X+70,Y+14,12,5,'#c9cfd8');candle(R,X+46,Y+10)}
   {const X=17*TS,Y=4*TS-14;R(X+2,Y+36,24,4,'#0005');B(X-1,Y+4,26,32,'#3a3d44');R(X+3,Y+14,18,11,'#ff8a2a');R(X+6,Y+17,12,5,'#ffd86b');R(X+8,Y-10,8,15,'#0d0b10');R(X+9,Y-10,6,15,'#2a2c32')}
   {const X=3*TS+2,Y=13*TS-6;B(X,Y,44,28,'#6b4a2c');R(X+3,Y+13,38,2,'#3f2a18');/* the tins on it come from drawStores in 306 */}
   {const X=16*TS-2,Y=4*TS-2;R(X,Y+24,26,4,'#0005');B(X,Y,24,26,'#7a6a50');R(X+3,Y+3,18,8,'#aab4b4');R(X+6,Y+5,12,4,'#5f6a6c')}
   {const X=11*TS+2,Y=13*TS+2;R(X+1,Y+24,44,4,'#0005');B(X,Y-8,44,14,'#4a5a48');B(X,Y+4,44,20,'#5f7358');R(X+22,Y+5,1,16,'#43523f');B(X-2,Y-2,6,24,'#4a5a48');B(X+40,Y-2,6,24,'#4a5a48')}
   {const X=4*TS,Y=5*TS;R(X+2,Y+44,92,5,'#0006');B(X,Y+2,62,42,'#b88a2c');R(X+6,Y+8,26,22,'#22252c');for(let i=0;i<5;i++)R(X+8,Y+10+i*4,22,2,'#5a636e');B(X+38,Y+8,18,18,'#5a636e');R(X+42,Y+12,5,5,'#0d0b10');R(X+50,Y-10,5,14,'#22252c');}
   for(let i=0;i<3;i++){const X=20*TS+2+i*34,Y=6*TS-2;R(X+1,Y+48,23,5,'#0005');B(X,Y,24,50,'#aab4b4');R(X+2,Y+3,20,42,'#e4e8e2');R(X+4,Y+4,16,9,'#f8faf4');R(X+2,Y+18,20,27,['#7fae9c','#6f9aa8','#a88a7c','#8a8fae'][i])}
   {const X=21*TS,Y=16*TS;R(X+2,Y+44,68,5,'#0005');B(X,Y+2,72,43,'#6d5a40');R(X+4,Y+6,64,16,'#8a7250');g.drawImage(gunS.semi,X+5,Y+6);B(X+50,Y+6,16,14,'#5f6a3c');for(let i=0;i<5;i++)R(X+8+i*8,Y+30,5,5,'#c7a24a')}},
  hang({on,R}){on(4,2,(X,Y)=>{R(X+3,Y-2,18,14,'#0d0b10');R(X+4,Y-1,16,12,'#c9b98c');R(X+6,Y+2,9,1,'#a33327');R(X+12,Y+5,5,3,'#8aa4b8')});
   on(20,2,(X,Y)=>{R(X,Y,46,1,'#c9cfd8');for(let i=0;i<9;i++)R(X+1+i*5,Y+1,5,14,i&1?'#7fb0a8':'#93c2ba')});
   on(23,12,(X,Y)=>{R(X+2,Y-3,42,17,'#0d0b10');R(X+3,Y-2,40,15,'#8a7a5c');R(X+7,Y,2,9,'#6b7280');R(X+15,Y,7,2,'#aab2bd');R(X+18,Y+2,2,8,'#8a5a30');R(X+27,Y,2,11,'#c23b2c')})},
  festive(){}};
})();
/* what burns at each stage of light, and by day */
const HIDELIGHT={
 candle:[[7.9,16.7,110,.8,'#ffb05a'],[17.5,5,115,.8,'#ff9a4a'],[6,8,80,.5,'#ffb05a'],[11.6,10.8,100,.5,'#ffb05a'],[16.4,14.6,90,.55,'#ffb05a']],
 bulb:[[7.9,16.7,200,1,'#ffe2a8'],[7.5,6,170,.8,'#ffe2a8'],[11,10.8,170,.7,'#ffe2a8'],[15.4,6.4,130,.8,'#ffe2a8'],[16.4,15.6,140,.75,'#ffe2a8'],[17.5,5,90,.6,'#ff9a4a']],
 ward:[[21.8,7.4,200,1,'#e8f2ff']],
 shop:[[22.4,16.2,180,1,'#ffe2a8']],
 day:[[3,15.4,220,.7,'#ffd9a0'],[9,20.6,200,.7,'#ffd9a0'],[3.2,7.4,200,.65,'#ffe6c0'],[14.5,4.2,190,.65,'#ffe6c0'],[16.5,18.4,180,.65,'#ffd9a0'],[11,10.8,160,.45,'#ffe6c0'],[22.4,3.4,200,.6,'#ffe6c0'],[24.6,9.4,180,.55,'#ffe6c0'],[24.6,15.4,180,.55,'#ffd9a0'],[22.4,19.4,170,.55,'#ffd9a0'],[17.5,5,90,.5,'#ff9a4a']]};
