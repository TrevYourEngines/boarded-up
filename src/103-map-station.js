/* ===== The station, floor 16: through the ticket hall, through the gate, and onto the platform where the last train waits.
   The train stands with its tail to you, and its rear door is the way out. It is drawn over the wall tiles from TAIL on ===== */
const TAIL={x:7,y:10,w:11};
/* the floor right under the train's tail. Nothing stands or hangs there, because the train leaves */
const onTail=(x,y)=>!!MP.station&&y===TAIL.y+1&&x>=TAIL.x&&x<TAIL.x+TAIL.w;
Object.assign(FURN,{
 /* the ticket office: a counter with three glass windows, seen from the hall */
 tickets({R},X,Y,w,h){R(X+2,Y+h-2,w,6,'#0006');R(X,Y-20,w,h+20,'#0d0b10');R(X+1,Y-19,w-2,h-2,'#6a4228');R(X+1,Y-19,w-2,3,'#9c6a40');R(X+6,Y-13,w-12,8,'#1f3a34');for(let i=0;i<14;i++)R(X+16+i*8,Y-11,i%5===4?2:5,4,'#e8d8a0');
  for(let i=0;i<3;i++){const x=X+8+i*46;R(x,Y-2,36,23,'#0d0b10');R(x+1,Y-1,34,21,'#2a4652');R(x+1,Y-1,34,2,'#4a6a78');for(let j=0;j<7;j++)R(x+5+j,Y+15-j*2,4,2,'#5f8494');for(let j=1;j<4;j++)R(x+j*9,Y-1,1,21,'#8f7a44');R(x+11,Y+15,14,6,'#0d0b10');if(i===1){R(x+3,Y+4,30,9,'#0d0b10');R(x+4,Y+5,28,7,'#e8e2cf');R(x+8,Y+8,20,2,'#a33327')}}
  R(X-2,Y+21,w+4,8,'#0d0b10');R(X-1,Y+22,w+2,6,'#a8744a');R(X-1,Y+22,w+2,1,'#d8a878');R(X+1,Y+29,w-2,h-30,'#4f301c');for(let i=0;i<w-8;i+=20)R(X+5+i,Y+31,15,h-35,'#5f3c24')},
 /* a long bench with slats, seen from the front */
 longbench({R},X,Y,w,h){R(X+2,Y+h-3,w,5,'#0006');R(X,Y-9,w,h+6,'#0d0b10');for(let i=0;i<3;i++){R(X+1,Y-8+i*5,w-2,4,'#7a4e30');R(X+1,Y-8+i*5,w-2,1,'#a8744a')}R(X+1,Y+8,w-2,8,'#8f5f3a');R(X+1,Y+8,w-2,1,'#c08a5a');R(X+1,Y+12,w-2,1,'#5a3820');for(const a of[0,(w>>1)-2,w-5]){R(X+a,Y-10,5,31,'#0d0b10');R(X+a+1,Y-9,3,29,'#4a525c');R(X+a+1,Y-9,1,29,'#7a848f')}},
 /* the same bench along a platform wall, seen from its end */
 sidebench({R},X,Y,w,h){const s=X<9*TS,M=(a,b,l,t,q)=>R(s?X+a:X+w-a-l,Y+b,l,t,q);M(2,h-2,20,5,'#0006');M(0,-6,20,h+4,'#0d0b10');M(1,-5,5,h+2,'#7a4e30');M(1,-5,2,h+2,'#a8744a');M(7,0,12,h-4,'#8f5f3a');for(const a of[10,14])M(a,0,1,h-4,'#5a3820');for(const b of[-3,(h>>1)-3,h-8])M(1,b,18,3,'#4a525c')},
 /* a newsstand with its front to the gate */
 newsstand({R},X,Y,w,h){R(X+3,Y+h-2,w,7,'#0007');R(X,Y-22,w,h+21,'#0d0b10');R(X+1,Y-21,w-2,19,'#2f5a48');R(X+1,Y-21,w-2,3,'#4f8268');for(let i=0;i<6;i++)R(X+1+i*12,Y-4,6,7,'#e4d8b4'),R(X+7+i*12,Y-4,Math.min(6,w-8-i*12),7,'#a33a30');R(X+1,Y+3,w-2,1,'#0d0b10');R(X+1,Y+4,w-2,22,'#241a14');
  for(let j=0;j<2;j++)for(let i=0;i<6;i++){const q=['#c8902c','#5f98ac','#a83a34','#d8d0b8','#4f7a4a','#8a5a7a'][(i*5+j*3)%6];R(X+5+i*11,Y+6+j*10,8,8,q);R(X+6+i*11,Y+7+j*10,6,2,'#f0ece0')}
  R(X-1,Y+25,w+2,7,'#0d0b10');R(X,Y+26,w,5,'#a8744a');R(X,Y+26,w,1,'#d8a878');R(X+1,Y+32,w-2,h-34,'#254a3b');for(let i=0;i<3;i++){R(X+5+i*22,Y+34,18,h-39,'#1b372c')}R(X+18,Y-17,w-36,10,'#0d0b10');R(X+19,Y-16,w-38,8,'#e4d8b4');for(let i=0;i<4;i++)R(X+23+i*7,Y-14,5,4,'#254a3b')},
 /* a porter's trolley with cases on it */
 porter({R},X,Y,w,h){R(X+2,Y+h-1,w,5,'#0006');for(const a of[4,w-12]){R(X+a,Y+h-6,9,9,'#0d0b10');R(X+a+2,Y+h-4,5,5,'#7a848f')}R(X,Y+8,w,12,'#0d0b10');R(X+1,Y+9,w-2,8,'#a8842c');R(X+1,Y+9,w-2,1,'#e0b850');R(X+w-3,Y-10,3,26,'#0d0b10');R(X+w-2,Y-9,1,24,'#a3abb0');
  for(const[a,b,l,t,q]of[[3,-4,22,15,'#7a4a2c'],[25,-1,17,12,'#3f5f4a'],[7,-14,17,11,'#5a3a5e']]){R(X+a,Y+b,l,t,'#0d0b10');R(X+a+1,Y+b+1,l-2,t-2,q);R(X+a+1,Y+b+1,l-2,1,shade(q,1.45));R(X+a+(l>>1)-2,Y+b+1,4,2,'#d8b04a')}},
 vending({R},X,Y,w,h){for(let i=0;i<3;i++){const x=X+i*TS+1,q=['#a83a34','#2f5a78','#8a6a34'][i];R(x+2,Y+h-2,20,5,'#0006');R(x,Y-20,22,h+18,'#0d0b10');R(x+1,Y-19,20,h+15,q);R(x+1,Y-19,20,2,shade(q,1.5));R(x+3,Y-14,12,17,'#15202a');for(let j=0;j<3;j++)for(let k=0;k<3;k++)R(x+4+k*4,Y-12+j*5,2,3,['#e8d8a0','#7fb0a8','#d86a5a'][(j+k+i)%3]);R(x+17,Y-10,3,5,'#d8dcde');R(x+4,Y+7,12,5,'#0d0b10')}}});
TRAIN.unshift({...RAIL,key:'t1',name:'Train station',station:1,crowd:.85,way:'train',types:['office','bell','maid','office','punk'],walls:['#8f7a58','#7a4a3c'],mini:['#7a6a50','#5a5650'],brick:'#6a3f34',front:[12,28],
 f:[['tickets',4,19,6,2],['vending',18,19,3,1],['longbench',6,24,4,1],['longbench',15,24,4,1],['newsstand',11,13,3,2],['bags',5,14,2,2],['porter',18,14,2,1],['sidebench',4,8,1,2],['sidebench',20,8,1,2]],
 /* ballast beside the train, paving in front of the station */
 ground(K,X,Y,x,y){const{R,r}=K;if(y>29){R(X,Y,TS,TS,'#2c2d32');for(let i=0;i<7;i++)R(X+r()*21|0,Y+6+r()*16|0,3,1,r()<.5?'#26272b':'#393a40');R(X,Y,TS,5,'#0d0b10');R(X,Y,TS,4,'#77736a');R(X,Y,TS,1,'#a09c90');return true}
  if(y>28){R(X,Y,TS,TS,'#26272c');for(let j=0;j<2;j++)for(let i=0;i<2;i++)R(X+i*12,Y+j*12,11,11,shade('#3b3c42',.86+r()*.24));return true}if(y>18)return false;return ballast(K,X,Y)},
 floor(K,rm,X,Y){if(rm===0)return tiles(K,X,Y,12,'#b8a684','#7d5a48','#4a3a30');const{R,r}=K,q=shade('#6d6c70',.92+r()*.16);R(X,Y,TS,TS,'#3c3b40');R(X,Y,23,23,q);R(X,Y,23,1,shade(q,1.2));R(X,Y,1,23,shade(q,1.12))},
 /* the yellow line you wait behind, and the worn path from the front doors to the gate */
 flat({R}){for(const[x,y,w,h]of[[TAIL.x*TS-9,5*TS,4,6*TS+9],[(TAIL.x+TAIL.w)*TS+5,5*TS,4,6*TS+9],[TAIL.x*TS-9,11*TS+5,4*TS+9,4],[14*TS,11*TS+5,4*TS+9,4]])R(x,y,w,h,'#c8a030');
  R(11*TS+4,19*TS,64,9*TS,'#4a2024');R(11*TS+6,19*TS,60,9*TS,'#6f2f34');for(const a of[9,61])R(11*TS+a,19*TS,2,9*TS,'#b8924e');R(12*TS+3,16*TS+8,18,3,'#d8d0b8');R(12*TS+8,16*TS+3,8,3,'#d8d0b8');R(12*TS+10,16*TS+1,4,14,'#d8d0b8')},
 wall(K,rb,X,Y,W){rb?brick(K,X,Y,W):wood(K,X,Y,W)},outside(K){stationSide(K)},
 hang(K){const{on,R}=K;for(const[m,x,y,n]of this.runs)if(n>1&&y!==TAIL.y)lamp(K,x+(n>>1),y,this.bulb);
  /* the departures board has one train left on it, and the clock has stopped */
  on(15,18,(X,Y)=>{R(X,Y-9,66,21,'#0d0b10');R(X+1,Y-8,64,19,'#1b1e24');R(X+1,Y-8,64,1,'#4a525c');for(let j=0;j<3;j++){R(X+4,Y-5+j*5,10,3,j?'#4a4430':'#ffc84a');R(X+18,Y-5+j*5,[30,22,26][j],3,j?'#4a4430':'#ffc84a');R(X+54,Y-5+j*5,7,3,j?'#5a2a26':'#7dffa0')}});
  on(10,18,(X,Y)=>{R(X+4,Y-9,17,17,'#0d0b10');R(X+5,Y-8,15,15,'#c9a04e');R(X+6,Y-7,13,13,'#f0ece0');R(X+12,Y-5,1,6,'#1a181e');R(X+12,Y,4,1,'#1a181e')})},
 furn(K){const{R}=K,x=TAIL.x*TS,y=TAIL.y*TS,w=TAIL.w*TS,c='#2f5a48';
  carRoof(K,x+1,-20,w-2,y+10,c);
  /* the end of the last carriage: two windows, two red lamps, buffers. The door itself is drawn with the other doors */
  R(x+1,y-11,w-2,36,'#0d0b10');R(x+2,y-10,w-4,33,c);R(x+2,y-10,w-4,2,shade(c,1.5));R(x+2,y+9,w-4,3,'#e4d8b4');R(x+2,y+19,w-4,4,shade(c,.6));
  for(const a of[18,w-62]){R(x+a,y-6,44,13,'#0d0b10');R(x+a+1,y-5,42,11,'#ffd98a');R(x+a+1,y-5,42,3,'#fff0c4');R(x+a+21,y-5,2,11,'#0d0b10')}
  for(const a of[7,w-14]){R(x+a,y+11,8,8,'#0d0b10');R(x+a+1,y+12,6,6,'#ff4a3a');R(x+a+2,y+13,2,2,'#ffc0b0')}
  for(const a of[42,w-60]){R(x+a,y+20,18,8,'#0d0b10');R(x+a+1,y+21,16,5,'#8d969f');R(x+a+1,y+21,16,1,'#c2c9d0')}
  R(x+4*TS-2,y+22,76,7,'#0d0b10');R(x+4*TS-1,y+23,74,4,'#8a9298');R(x+4*TS-1,y+23,74,1,'#c8d0d4');
  for(const[k,a,b,l,h]of this.f)FURN[k](K,a*TS,b*TS,l*TS,h*TS)},
 glows:[['#ff4a3a',7.6,10.7,26,.3],['#ff4a3a',17.4,10.7,26,.3],['#ffd98a',8.8,10.4,46,.2],['#ffd98a',16.4,10.4,46,.2]]});
