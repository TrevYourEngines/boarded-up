/* ===== The old hospital by day: a home. Holdout's first map with its walls cleared, a stove, a generator, beds and a workbench.
   fires holds the lamps that burn right now, amb and tone the light in the room, and notorch leaves your torch off by day. campLight in 306 sets them.
   Rooms 2 and 3 stay shut until there is light for them: door c, then doors b and d. a is the shutter you leave by. ===== */
MAPS.hide=(()=>{
 const H=MAPS.hospital,ROOM4=[0,3,1,2],put=(s,x,q)=>s.slice(0,x)+q+s.slice(x+q.length),rows=H.rows.map(r=>r.replace(/a/g,':').replace(/[1-6HQDFRGUXA]/g,'#'));
 rows[2]=put(rows[2],8,'aaa');rows[13]=put(put(rows[13],3,'oo'),11,'o');
 const box=R=>(x,y,w,h,c)=>{R(x,y,w,h,'#0d0b10');R(x+1,y+1,w-2,h-2,c);R(x+1,y+1,w-2,1,shade(c,1.3));R(x+1,y+h-3,w-2,2,shade(c,.6))};
 const candle=(R,x,y)=>{R(x-3,y+5,8,2,'#0d0b10');R(x-1,y-2,4,8,'#e8e2cf');R(x-1,y+3,4,3,'#c9b48a')};
 const can=(R,x,y,c)=>{R(x+1,y+17,13,3,'#0006');R(x,y,13,18,'#0d0b10');R(x+1,y+1,11,16,c);R(x+1,y+1,2,16,shade(c,1.3));R(x+3,y-3,6,4,'#0d0b10');R(x+4,y-2,4,3,shade(c,.7));R(x+3,y+6,7,4,'#f0dc9a')};
 return{...H,name:'Old hospital',deep:true,hide:true,crowd:1,rows,cost:{},links:[],lamps:[],glows:[],fires:[],term:null,tree:[-9,-9],lit:[],front:[9,21],
  rooms:[['Lobby',3,13,10,8],['Garage',3,3,10,9],['Ward',14,3,11,9],['Workshop',14,13,11,8]],walls:['#80664a','#7d5f50','#6f8682','#6a6e74'],mini:['#5a4434','#4a4644','#5f7270','#50545a'],
  floor(K,rm,...a){H.floor(K,ROOM4[rm],...a)},wall(K,rb,...a){H.wall(K,ROOM4[rb],...a)},
  flat({R}){R(5*TS,13*TS+16,100,30,'#4a2430');R(5*TS+2,13*TS+18,96,26,'#6a3a44');
   for(const[i,c]of[[0,'#4a5a78'],[1,'#7a4a3a']]){const X=10*TS+4+i*26,Y=18*TS+2;R(X,Y,20,42,'#0d0b10');R(X+1,Y+1,18,40,c);R(X+1,Y+1,18,8,'#e8e2cf');R(X+1,Y+12,18,2,shade(c,1.3))}
   for(const x of[4.2,8.6])for(let i=0;i<7;i++)R(x*TS,9.3*TS+i*8,3,5,'#8f8a78')},
  furn({g,R}){const B=box(R);
   {const X=6*TS,Y=16*TS;R(X+2,Y+44,94,5,'#0005');B(X,Y+2,96,43,'#8a5a34');R(X+4,Y+6,88,22,'#9c6a40');R(X+10,Y+9,30,16,'#d8d0b8');R(X+13,Y+12,10,1,'#8a8577');R(X+18,Y+16,16,1,'#a33327');R(X+30,Y+12,3,3,'#c23b2c');R(X+54,Y+10,8,6,'#e8e2cf');R(X+70,Y+14,12,5,'#c9cfd8');candle(R,X+46,Y+10)}
   {const X=11*TS,Y=13*TS-14;R(X+2,Y+36,24,4,'#0005');B(X-1,Y+4,26,32,'#3a3d44');R(X+3,Y+14,18,11,'#ff8a2a');R(X+6,Y+17,12,5,'#ffd86b');R(X+8,Y-10,8,15,'#0d0b10');R(X+9,Y-10,6,15,'#2a2c32')}
   {const X=3*TS+2,Y=13*TS-6;B(X,Y,44,28,'#6b4a2c');R(X+3,Y+13,38,2,'#3f2a18');for(let i=0;i<5;i++)for(let j=0;j<2;j++)if((i*3+j)%4){R(X+4+i*8,Y+3+j*12,6,9,'#0d0b10');R(X+4+i*8,Y+4+j*12,5,7,['#c8402c','#d8a83a','#5f8a4a','#8fa0b0'][(i+j)%4]);R(X+4+i*8,Y+6+j*12,5,2,'#f0ead8')}}
   {const X=6*TS,Y=6*TS;R(X+2,Y+44,92,5,'#0006');B(X,Y+2,62,42,'#b88a2c');R(X+6,Y+8,26,22,'#22252c');for(let i=0;i<5;i++)R(X+8,Y+10+i*4,22,2,'#5a636e');B(X+38,Y+8,18,18,'#5a636e');R(X+42,Y+12,5,5,'#0d0b10');R(X+50,Y-10,5,14,'#22252c');can(R,X+66,Y+20,'#c23b2c');can(R,X+81,Y+24,'#a8402c')}
   for(let i=0;i<4;i++){const X=17*TS+2+i*30,Y=6*TS+8;R(X+1,Y+48,23,5,'#0005');B(X,Y,24,50,'#aab4b4');R(X+2,Y+3,20,42,'#e4e8e2');R(X+4,Y+4,16,9,'#f8faf4');R(X+2,Y+18,20,27,['#7fae9c','#6f9aa8','#a88a7c','#8a8fae'][i])}
   {const X=17*TS,Y=16*TS;R(X+2,Y+44,92,5,'#0005');B(X,Y+2,96,43,'#6d5a40');R(X+4,Y+6,88,16,'#8a7250');g.drawImage(gunS.semi,X+8,Y+6);g.drawImage(gunS.pump,X+42,Y+8);B(X+74,Y+6,16,14,'#5f6a3c');for(let i=0;i<5;i++)R(X+8+i*8,Y+30,5,5,'#c7a24a')}},
  hang({on,R}){on(4,2,(X,Y)=>{R(X+3,Y-2,18,14,'#0d0b10');R(X+4,Y-1,16,12,'#c9b98c');R(X+6,Y+2,9,1,'#a33327');R(X+12,Y+5,5,3,'#8aa4b8')});
   on(16,2,(X,Y)=>{R(X,Y,46,1,'#c9cfd8');for(let i=0;i<9;i++)R(X+1+i*5,Y+1,5,14,i&1?'#7fb0a8':'#93c2ba')});
   on(15,12,(X,Y)=>{R(X+2,Y-3,42,17,'#0d0b10');R(X+3,Y-2,40,15,'#8a7a5c');R(X+7,Y,2,9,'#6b7280');R(X+15,Y,7,2,'#aab2bd');R(X+18,Y+2,2,8,'#8a5a30');R(X+27,Y,2,11,'#c23b2c')})},
  festive(){}};
})();
/* what burns at each stage of light, and by day */
const HIDELIGHT={
 candle:[[7.9,16.7,110,.8,'#ffb05a'],[11.5,13.8,115,.8,'#ff9a4a'],[4.5,9.6,70,.55,'#ffb05a']],
 bulb:[[7.9,16.7,200,1,'#ffe2a8'],[7.5,7.4,170,.8,'#ffe2a8'],[11.5,13.8,90,.6,'#ff9a4a']],
 ward:[[19.5,7.4,210,1,'#e8f2ff']],
 shop:[[19.5,17,210,1,'#ffe2a8']],
 day:[[3,15.4,220,.7,'#ffd9a0'],[9,20.6,200,.7,'#ffd9a0'],[5,3.2,200,.65,'#ffe6c0'],[3.2,9.4,190,.6,'#ffe6c0'],[21,3.4,200,.6,'#ffe6c0'],[24.6,6.4,180,.55,'#ffe6c0'],[17.4,20.6,200,.6,'#ffd9a0'],[24.6,18.4,180,.55,'#ffd9a0'],[11.5,13.8,90,.5,'#ff9a4a']]};
