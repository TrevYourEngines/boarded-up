/* ===== The train, floors 16 to 20: a station (103-map-station.js), three stretches of a moving train, and the yard where it stops.
   push: rooms are cleared one after another. moving: the ground outside rolls by (292-moving-train.js). depart: it stands at the platform first. brake: it stops once the floor is clear =====
   A door (tiles b, c, d) unlocks when a carriage is clear and you lock it behind you. Zombies break in through the windows from the trackside */
Object.assign(FURN,{
 seats({R},X,Y,w,h,k){const c=k||['#8a2f38','#2f5f7a'][Y/TS/13&1];for(const a of[0,TS]){R(X+1,Y+a+20,w-2,5,'#0006');R(X,Y+a-3,w,24,'#0d0b10');for(let i=0;i<w/TS;i++){const x=X+i*TS+1;R(x,Y+a-2,TS-2,a?11:8,shade(c,a?1.12:.95));R(x,Y+a-2,TS-2,2,shade(c,1.45));R(x+4,Y+a-1,TS-10,5,'#e4dcc8');R(x,Y+a+(a?9:6),TS-2,a?10:13,shade(c,.78));R(x,Y+a+(a?9:6),TS-2,1,shade(c,1.2))}}},
 bags({R,r},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');for(let j=0;j<h/TS;j++)for(let i=0;i<w/TS;i++){const x=X+i*TS,y=Y+j*TS,q=['#7a4a2c','#3f5f4a','#8a6a34','#5a3a5e'][(i*3+j*5+X/TS)%4],t=(i+j)%3===1?6:0;R(x+1,y-4+t,22,25-t,'#0d0b10');R(x+2,y-3+t,20,22-t,q);R(x+2,y-3+t,20,2,shade(q,1.45));R(x+2,y+8,20,2,shade(q,.6));R(x+5,y-3+t,2,22-t,shade(q,.65));R(x+17,y-3+t,2,22-t,shade(q,.65));R(x+10,y+7,4,4,'#d8b04a')}},
 table({R},X,Y,w,h){R(X+2,Y+h-3,w-2,6,'#0006');R(X,Y-1,w,h-1,'#0d0b10');R(X+1,Y,w-2,h-8,'#ece6d6');R(X+1,Y+h-8,w-2,5,'#bdb49c');R(X+w/2-3,Y+1,6,8,'#0d0b10');R(X+w/2-2,Y+2,4,5,'#ffd98a');for(const a of[5,w-14]){R(X+a,Y+4,9,7,'#9aa8b0');R(X+a+1,Y+5,7,5,'#fff');R(X+a+3,Y+6,3,2,'#a8402f')}},
 galley({R},X,Y,w,h){R(X+3,Y+h-2,w-1,6,'#0006');R(X,Y-4,w,h+3,'#0d0b10');R(X+1,Y-3,w-2,h-6,'#a8b2b6');R(X+1,Y-3,w-2,2,'#dfe6ea');R(X+1,Y+h-9,w-2,7,'#6a757a');for(let j=0;j*TS<h;j++){const y=Y+j*TS+3;if(j%2){R(X+5,y,w-12,12,'#2a2f36');for(const a of[8,w-16]){R(X+a,y+3,7,6,'#0d0b10');R(X+a+2,y+4,3,3,'#ff7a2a')}}else{R(X+6,y,12,9,'#7a4a2c');R(X+9,y+2,8,2,'#d8dcde');R(X+w-14,y+1,7,8,'#c8d0d4')}}},
 /* a counter along the carriage: polished top with a brass rail, glasses and bottles down its length, stools on the aisle side */
 bar({R},X,Y,w,h){R(X+2,Y+h-3,w,6,'#0006');R(X,Y-5,w,h+4,'#0d0b10');R(X+1,Y-4,w-2,h-6,'#7a4424');R(X+1,Y-4,w-2,2,'#a86a3c');R(X+4,Y-1,w-14,h-12,'#8f5430');for(let i=0;i<h/20-1;i++)R(X+8+i%2*9,Y+8+i*20,1,12,'#7f4829');R(X+w-8,Y-4,3,h-6,'#c9a04e');R(X+w-8,Y-4,1,h-6,'#f0cf84');
  R(X+1,Y+h-10,w-2,8,'#4a2814');for(let i=0;i<2;i++){R(X+4+i*(w-6)/2,Y+h-8,(w-14)/2,5,'#5f3620');R(X+4+i*(w-6)/2,Y+h-8,(w-14)/2,1,'#8a5632')}
  for(let i=0;i<h/24;i++){const y=Y+2+i*22,q=['#3f8a5a','#c8902c','#8a2f38','#5f98ac'][i%4];for(const a of[6,14]){R(X+a-1,y-1,7,13,'#0d0b10');R(X+a,y+2,5,9,a>6?shade(q,.8):q);R(X+a+1,y-1,3,4,shade(q,1.4));R(X+a,y+5,5,2,'#e8dcc0')}if(i%2){R(X+26,y+3,7,7,'#cfe0e8');R(X+27,y+5,5,4,'#c98a3a')}else{R(X+24,y+4,10,6,'#c9c4b4');R(X+25,y+5,8,1,'#8a8577')}}
  for(let i=0;i<h/36-1;i++){const y=Y+12+i*36;R(X+w+3,y,13,13,'#0d0b10');R(X+w+4,y+1,11,10,'#8a2f33');R(X+w+5,y+2,7,2,'#b85a55')}},
 /* a single bed, its head against the side of the carriage, and a trunk at its foot. Some are left unmade */
 berth({R},X,Y,w,h){const s=X<8*TS,v=(X/TS+Y/TS*3|0)%4,M=(a,b,l,t,q)=>R(s?X+a:X+w-a-l,Y+b,l,t,q),I='#0d0b10',c=['#7a5230','#3f5a4a','#6a3a34','#7a5230'][v];
  M(2,22,69,5,'#0006');M(5,-6,45,29,I);M(6,-5,42,22,'#cfc6b0');M(6,-5,42,1,'#f4efe0');M(6,17,42,5,'#5f3820');M(6,17,42,1,'#94603c');
  M(7,-2,12,16,'#9c9482');M(8,-1,10,13,'#f6f1e2');M(8,10,10,2,'#d8cfb8');M(11,3,4,5,'#e6dec9');
  if(v===1){M(22,-5,26,10,'#2f5570');M(26,5,22,12,'#2f5570');M(22,-5,26,2,'#4f7f9c');M(20,-3,3,9,'#f4efe0');M(23,5,4,8,'#f4efe0');M(30,0,1,12,'#24465d');M(37,2,1,11,'#24465d')}
  else{M(20,-5,5,22,'#f4efe0');M(25,-5,23,22,'#2f5570');M(25,-5,23,2,'#4f7f9c');M(25,-3,1,20,'#1f3f56');M(39,-5,2,22,'#c09a54');M(43,-5,1,22,'#c09a54')}
  M(24,14,24,4,'#24465d');M(0,-13,6,36,I);M(1,-12,4,34,'#7a4a2c');M(1,-12,4,2,'#b0744a');M(4,-10,1,31,'#5a3420');M(47,-8,4,31,I);M(48,-7,2,29,'#8a5632');M(48,-7,2,1,'#b0744a');
  /* the trunk stands across the foot of the bed, so you look down on its lid. Its locks face the aisle */
  M(52,16,17,7,'#0006');M(51,-5,17,26,I);M(52,-4,15,18,c);M(52,-4,4,18,shade(c,.82));M(57,-4,5,18,shade(c,1.22));M(64,-4,3,18,shade(c,.7));M(52,-4,15,1,shade(c,1.5));M(52,14,15,1,I);M(52,15,15,5,shade(c,.6));M(57,16,5,2,'#2a1c14');
  for(const b of[-1,9]){M(52,b,15,2,shade(c,.45));M(58,b,3,2,shade(c,.62))}for(const b of[-4,12])for(const a of[52,65])M(a,b,2,2,'#c9a04e');M(66,4,3,4,I);M(66,5,2,2,'#e0b850')},
 loco({R},X,Y,w,h){R(X+4,Y+h-3,w,8,'#0007');R(X,Y-16,w,h+14,'#0d0b10');R(X+2,Y-14,w-4,h+4,'#1f3a34');R(X+2,Y-14,w-4,3,'#3f6a5e');R(X+w/2-9,Y-20,18,18,'#0d0b10');R(X+w/2-7,Y-18,14,14,'#2a2f36');R(X+w/2-4,Y-15,8,8,'#0a090d');for(let i=0;i<3;i++)R(X+3,Y+6+i*18,w-6,3,'#c8902c');R(X+4,Y+h-26,w-8,14,'#15202a');R(X+6,Y+h-24,9,5,'#5f7a86');R(X+2,Y+h-9,w-4,6,'#a83038');R(X+5,Y+h-8,6,4,'#ffe9a0');R(X+w-11,Y+h-8,6,4,'#ffe9a0')},
 hut({R},X,Y,w,h){R(X+2,Y+h-2,w,6,'#0006');R(X,Y-18,w,h+17,'#0d0b10');R(X+1,Y-17,w-2,13,'#6a2f28');R(X+1,Y-17,w-2,2,'#94483c');R(X+1,Y-4,w-2,h,'#8a7a5c');R(X+6,Y,w-20,11,'#ffe0a0');R(X+8+(w-20)/2,Y,2,11,'#5a4a34');R(X+w-12,Y+2,8,h-8,'#4a3422')},
 drums({R},X,Y){for(const[a,b,q]of[[0,-3,'#3f6a8a'],[11,3,'#a8602c']]){R(X+a,Y+b,12,18,'#0d0b10');R(X+a+1,Y+b+1,10,16,q);R(X+a+1,Y+b+1,10,4,shade(q,1.4));R(X+a+1,Y+b+9,10,1,shade(q,.6))}}});
const hold=y=>[['seats',5,y+1,2,2],['seats',12,y+1,2,2],['seats',5,y+6,2,2],['seats',12,y+6,2,2]];
const RAIL={...BASE,rail:true,way:'front door',push:1,crowd:.9,dark:.5,pins:[],types:['office','bell','maid','office','punk'],bulb:'#ffe0a0',mini:['#7a5a3c','#6a4a34','#7a5a3c','#6a4a34'],
 ground({R,r},X,Y,x,y){
  const d=Math.abs(x-9);if(d<8){R(X,Y,TS,TS,'#34312e');for(let i=0;i<11;i++)R(X+(r()*21|0),Y+(r()*21|0),2+(r()*2|0),2,['#45413c','#28262a','#524d46'][r()*3|0]);return true}return false},
 floor(K,rm,X,Y,x,y){if(this.gang&&this.gang.some(g=>y===g||y===g+1)){const{R}=K;R(X,Y,TS,TS,'#4a4f57');for(let i=0;i<4;i++)R(X,Y+i*6,TS,1,'#6a717c');R(X,Y,1,TS,'#33373e');return}
  const c=this.cars_[rm];if(c==='galley')tiles(K,X,Y,8,'#c4c4b4','#8a9290','#7a7e78');else if(c==='bags')plank(K,X,Y,['#6a4c30','#64472c','#705234'],'#38281a',true);else{plank(K,X,Y,['#5e3f2a','#593b27','#64442e'],'#35241a',true);if(x>7&&x<11){const q=c==='berth'?'#33506a':c==='table'?'#5a2430':'#6a2a30';K.R(X,Y,TS,TS,q);if(K.r()<.5)K.R(X+(K.r()*20|0),Y+(K.r()*20|0),2,1,shade(q,1.2));if(x===8)K.R(X+2,Y,2,TS,'#c09a54');if(x===10)K.R(X+20,Y,2,TS,'#c09a54')}}},
 wall(K,rb,X,Y,W){wood(K,X,Y,W)},hang(K){const{R}=K;for(const[m,x,y,n]of this.runs)if(n>1)lamp(K,x<8?x+1:x+n-2,y,this.bulb)},festive(){},
 /* buffers and a coupling at the tail. The line under them moves, so it is drawn with the ground */
 outside(K){const{R}=K,c=9.5*TS,Y=(ROWS-2)*TS;
  for(const x of[c-46,c+46]){R(x-4,Y-1,8,9,'#0d0b10');R(x-3,Y-1,6,8,'#5b636c');R(x-9,Y+7,18,8,'#0d0b10');R(x-8,Y+8,16,5,'#8d969f');R(x-8,Y+8,16,1,'#c2c9d0')}
  R(c-6,Y-1,12,15,'#0d0b10');R(c-5,Y-1,10,13,'#4d555e');R(c-3,Y+4,6,12,'#0d0b10');R(c-2,Y+5,4,9,'#8d969f');for(const x of[c-94,c+88]){R(x-1,Y-7,9,9,'#0d0b10');R(x,Y-6,7,7,'#ff4a3a');R(x+1,Y-5,2,2,'#ffc0b0')}
  /* between two carriages the buffers touch, and a brake hose hangs beside them */
  for(const q of this.gang||[])for(const x of[c-62,c+62]){const y=(q+1)*TS;R(x-4,y-1,8,26,'#0d0b10');R(x-3,y-1,6,26,'#5b636c');for(const k of[6,12]){R(x-9,y+k,18,6,'#0d0b10');R(x-8,y+k+1,16,4,'#8d969f')}const h=x<c?x-16:x+13;R(h-1,y-1,5,26,'#0d0b10');R(h,y-1,3,26,'#2a2c33');R(h-1,y+10,5,4,'#a83038')}},
 /* the painted outside of the carriage, and the concertina between two of them */
 furn(K){const{R}=K,c=this.paint;for(let y=1;y<ROWS-1;y++)for(const[x,s]of[[4,0],[14,1]]){if(at(x,y)!=='#')continue;const X=x*TS+(s?14:0),Y=y*TS;R(X,Y,10,TS,'#0d0b10');R(X+1,Y,8,TS,c);R(X+(s?6:2),Y,2,TS,'#e4d8b4');R(X+(s?8:1),Y,1,TS,shade(c,1.5))}
  for(const g of this.gang||[])for(const x of[7,11]){const X=x*TS+(x<9?12:0);for(let i=0;i<4;i++){R(X,(g+1)*TS+i*6,12,6,'#0d0b10');R(X+1,(g+1)*TS+i*6+1,10,4,i&1?'#2c2f36':'#3f434c')}}
  for(const[k,x,y,w,h,q]of this.f)FURN[k](K,x*TS,y*TS,w*TS,h*TS,q)}};
/* a carriage from above, its long sides running up the map: painted sides, a gray roof with ribs, and vents along the middle */
function carRoof({R},x,y,w,h,c){
 R(x+4,y,w+5,h+5,'#0006');R(x,y,w,h,'#0d0b10');R(x+1,y+1,w-2,h-2,c);R(x+1,y+1,1,h-2,shade(c,1.5));for(const a of[4,w-6])R(x+a,y+1,2,h-2,'#e4d8b4');
 R(x+8,y+3,w-16,h-6,'#0d0b10');R(x+9,y+4,w-18,h-8,'#4b5058');R(x+9,y+4,4,h-8,'#656b74');R(x+w-15,y+4,6,h-8,'#3b3f47');for(let i=16;i<h-10;i+=22){R(x+9,y+i,w-18,1,'#343840');R(x+9,y+i+1,w-18,1,'#5a606a')}
 const m=x+(w>>1);R(m-15,y+4,30,h-8,'#0d0b10');R(m-14,y+4,28,h-8,'#565c66');R(m-14,y+4,3,h-8,'#737a85');for(let i=26;i<h-30;i+=66){R(m-8,y+i,16,20,'#0d0b10');R(m-7,y+i+1,14,18,'#2c3037');for(let j=0;j<4;j++)R(m-6,y+i+3+j*4,12,2,'#6d747e')}
}
const TRAIN=[
 {...RAIL,key:'t2',moving:1,depart:1,name:'Coach class',paint:'#2f5a48',walls:['#8a5e3c','#8a5e3c','#8a5e3c'],cars_:['seats','seats','seats'],gang:[15,28],f:[...hold(31),...hold(18),...hold(5)]},
 {...RAIL,key:'t3',moving:1,name:'Dining car',types:['chef','maid','bell','office'],paint:'#6a2430',walls:['#7a4a34','#7a4a34','#8f988e'],cars_:['bar','table','galley'],gang:[15,28],
  f:[['bar',5,33,2,5],['table',12,33,2,1],['table',12,37,2,1],['table',5,19,2,1],['table',12,19,2,1],['table',5,23,2,1],['table',12,23,2,1],['table',5,26,2,1],['galley',5,7,2,2],['galley',12,6,2,2],['galley',12,11,2,2]],more:1,flat({R}){R(12*TS+3,24*TS+8,13,4,'#c8302c');R(12*TS+3,24*TS+12,4,8,'#c8302c');R(12*TS+12,24*TS+11,3,5,'#e85a4c')}},
 {...RAIL,key:'t4',moving:1,brake:1,name:'Sleeper',crowd:.85,paint:'#26415f',walls:['#6a4a34','#6a4a34','#6a4a34','#6a4a34'],cars_:['berth','berth','berth','berth'],gang:[14,26,38],f:[40,28,16,5].flatMap(y=>[['berth',5,y+2,3,1],['berth',11,y+2,3,1],['berth',5,y+6,3,1],['berth',11,y+6,3,1]])},
 {...RAIL,key:'t5',name:'The switchyard',hull:1,way:'way out',push:0,yard:[7,12,17],roomy:1,crowd:.6,types:['mech','bell','office','punk'],walls:['#6a4438'],mini:['#5a5048'],cars_:['yard'],f:[['hut',9,13,2,2],['hut',14,8,2,2],['drums',9,7,1,1],['drums',15,16,1,1]],
  ground({R,r},X,Y){R(X,Y,TS,TS,'#34312e');for(let i=0;i<11;i++)R(X+(r()*21|0),Y+(r()*21|0),2+(r()*2|0),2,['#45413c','#28262a','#524d46'][r()*3|0]);return true},
  outside(K){for(const x of this.yard)trackUp(K,x*TS,0,ROWS,14,22)},flat(K){this.outside(K);puddle(K,10,17.6,16,'#2a2624');puddle(K,14.6,11.6,14,'#2a2624')},
  floor({R,r},rm,X,Y){R(X,Y,TS,TS,'#4a453e');for(let i=0;i<9;i++)R(X+(r()*21|0),Y+(r()*21|0),2+(r()*2|0),2,['#5c564c','#3a3631','#6a6358'][r()*3|0])},
  wall(K,rb,X,Y,W){brick(K,X,Y,W)},
  /* your train has stopped along the yard, in place of its left wall. You stepped down from its lit door, and the ones on its roof jump after you */
  furn(K){const{R}=K,e=5*TS-1,d=16*TS-10;for(const[y,h]of[[-20,9.5*TS+20],[9.5*TS+14,ROWS*TS]]){carRoof(K,e-11*TS,y,11*TS,h,'#26415f');R(e-1,y+2,1,h-4,shade('#26415f',1.5))}R(e-40,9.5*TS,36,14,'#2c2f36');for(let i=0;i<3;i++)R(e-40,9.5*TS+1+i*5,36,2,'#3f434c');
   R(e-9,d,12,40,'#0d0b10');R(e-8,d+1,8,38,'#ffd98a');R(e-8,d+1,8,3,'#fff2c8');R(e,d+3,10,34,'#0d0b10');R(e+1,d+4,7,32,'#8a9298');R(e+1,d+14,7,1,'#4a4f57');R(e+1,d+25,7,1,'#4a4f57');
   for(const y of[4,20])for(const c of this.yard){const X=(c-1)*TS,Y=y*TS;R(X-2,Y-6,52,30,'#0d0b10');for(let i=0;i<8;i++)R(X+i*6,Y-4,6,26,i&1?'#26282e':'#c8902c');R(X-2,Y+6,52,4,'#0d0b10');R(X-2,Y+7,52,2,'#8a9298')}
   for(const[k,x,y,w,h]of this.f)FURN[k](K,x*TS,y*TS,w*TS,h*TS)}}];
