/* ===== 5m4. Furniture with a top and a front =====
   The rule of 116, drawn deeper: a lit top, a front below it in its own shade, a dark line under the lip, and things on it that stand up.
   mass() is the block most of it is made of */
/* a block: d is how deep its top is, f how tall its front. o.front is the front's color, o.legs lifts it off the floor */
const mass=(R,x,y,w,d,f,c,o={})=>{const I='#0d0b10',q=o.front||shade(c,.64);R(x,y,w,d+f+2,I);R(x+1,y+1,w-2,d-1,c);R(x+1,y+1,w-2,1,shade(c,1.28));R(x+1,y+1,1,d-1,shade(c,1.18));R(x+w-2,y+2,1,d-2,shade(c,.86));R(x+1,y+d-1,w-2,1,shade(c,1.42));
 R(x+1,y+d,w-2,f+1,q);R(x+1,y+d,w-2,2,shade(q,.5));R(x+1,y+d+2,1,f-2,shade(q,1.25));R(x+w-2,y+d+2,1,f-2,shade(q,.7));R(x+1,y+d+f,w-2,1,shade(q,.55))};
/* n doors or drawers side by side on a front */
const doors=(R,x,y,w,h,n,c,k='#d8b860')=>{const l=w/n;for(let i=0;i<n;i++){const a=x+i*l|0,m=(x+(i+1)*l|0)-a-1;R(a,y,m,h,'#0d0b10');R(a+1,y+1,m-2,h-2,c);R(a+1,y+1,m-2,1,shade(c,1.35));R(a+1,y+h-2,m-2,1,shade(c,.7));R(a+(m>>1)-2,y+(h>>1)-1,4,1,k);R(a+(m>>1)-2,y+(h>>1),4,1,'#0008')}};
/* a tube on its side, l long and t thick, or standing when up is set: light on it, dark at both rims */
const tube=(R,x,y,l,t,c,up)=>{up?R(x-1,y,t+2,l,'#0d0b10'):R(x,y-1,l,t+2,'#0d0b10');for(let i=0;i<t;i++){const u=(i+.5)/t,q=shade(c,.45+1.15*Math.max(0,Math.cos((u-.32)*2.5)));up?R(x+i,y,1,l,q):R(x,y+i,l,1,q)}};
/* a plank with a front edge, for benches */
const board=(R,x,y,w,d,f,c)=>{R(x,y,w,d+f+2,'#0d0b10');R(x+1,y+1,w-2,d,c);R(x+1,y+1,w-2,1,shade(c,1.4));if(d>5)R(x+1,y+1+(d>>1),w-2,1,shade(c,.7));R(x+1,y+d,w-2,1,shade(c,1.25));R(x+1,y+d+1,w-2,f,shade(c,.55))};
const post=(R,x,y,h,c)=>{R(x,y,5,h,'#0d0b10');R(x+1,y,3,h-1,c);R(x+1,y,1,h-1,shade(c,1.4))};
/* a bottle standing on something, 5 by 13, its foot at y */
const stands=(R,x,y,q)=>{R(x-1,y-8,7,9,'#0d0b10');R(x+1,y-13,3,6,'#0d0b10');R(x,y-7,5,7,q);R(x,y-7,1,7,shade(q,1.6));R(x+4,y-7,1,7,shade(q,.6));R(x+2,y-12,1,5,shade(q,1.3));R(x,y-5,5,2,'#e8dcc0');R(x+6,y-1,3,2,'#0004')};
const glass=(R,x,y)=>{R(x-1,y-6,7,7,'#0d0b10');R(x,y-5,5,5,'#cfe0e8');R(x+1,y-3,3,2,'#c98a3a');R(x,y-5,1,5,'#fff')};
/* a round stool from above, on one leg */
const stool=(R,x,y,q)=>{R(x+1,y+11,12,3,'#0005');R(x+5,y+9,4,5,'#0d0b10');R(x+6,y+9,2,4,'#8a9298');R(x+2,y,10,11,'#0d0b10');R(x,y+2,14,7,'#0d0b10');R(x+2,y+1,10,8,q);R(x+1,y+2,12,5,q);R(x+3,y+1,7,1,shade(q,1.6));R(x+2,y+2,5,2,shade(q,1.3));R(x+2,y+8,10,2,shade(q,.55));R(x+1,y+7,12,1,shade(q,.65))};
/* a couch: a rolled back with cushions against it, soft seats and round arms. extra() adds what lies on it */
function settee(R,X,Y,w,c){
 const I='#0d0b10',P=(a,b,l,t,q)=>R(X+a,Y+b,l,t,shade(c,q)),O=(a,b,l,t)=>{R(X+a+1,Y+b,l-2,t,I);R(X+a,Y+b+1,l,t-2,I)},n=Math.max(1,Math.round((w-12)/16)),W=n*16+12;R(X+1,Y+22,W+2,6,'#0006');for(const a of[1,W-5]){R(X+a,Y+23,4,4,I);R(X+a+1,Y+23,2,3,'#6b4630')}
 O(1,-15,W-2,22);P(3,-14,W-6,1,1.3);P(2,-13,W-4,2,1.45);P(2,-11,W-4,2,1.1);P(2,-9,W-4,2,.7);P(2,-7,W-4,12,.5);
 for(let i=0;i<n;i++){const a=6+i*16;O(a,-9,16,14);P(a+1,-7,14,11,1);P(a+2,-8,12,1,1.35);P(a+1,-7,14,2,1.25);P(a+1,-6,1,9,1.2);P(a+13,-6,2,10,.78);P(a+2,2,12,2,.68);P(a+7,-2,2,2,.6);P(a+6,-3,1,1,1.25)}
 for(let i=0;i<n;i++){const a=6+i*16;O(a,4,16,17);P(a+1,5,14,8,1.22);P(a+2,5,12,1,1);P(a+3,6,9,2,1.42);P(a+1,12,14,2,1.55);P(a+1,14,14,6,.8);P(a+1,18,14,2,.6)}O(5,19,W-10,6);P(6,20,W-12,4,.52);P(6,20,W-12,1,.7);
 for(const a of[-2,W-7]){O(a,-7,9,32);P(a+1,-5,7,17,1.05);P(a+2,-6,5,1,1.3);P(a+1,-5,2,17,1.4);P(a+3,-5,2,17,1.22);P(a+6,-5,1,17,.75);P(a+1,12,7,12,.72);P(a+2,11,5,1,1.5);P(a+1,12,1,11,.95);P(a+3,13,4,4,.95);P(a+4,14,2,2,.55);P(a+7,12,1,12,.5)}
}
/* a station bench: a slatted back, a seat, iron ends. turned: it stands along a side wall, seen from its end */
const slatted=(R,X,Y,w,c)=>{R(X+3,Y+19,w-1,6,'#0006');for(let i=0;i<=w/48;i++)post(R,X+1+i*(w-7)/(w/48)|0,Y+12,11,'#4a525c');
 R(X,Y-12,w,17,'#0d0b10');R(X+1,Y-11,w-2,2,shade(c,1.7));for(let i=0;i<3;i++){R(X+1,Y-9+i*5,w-2,3,shade(c,1.05-i*.13));R(X+1,Y-9+i*5,w-2,1,shade(c,1.3-i*.13))}
 R(X,Y+3,w,13,'#0d0b10');R(X+1,Y+4,w-2,7,shade(c,1.25));R(X+1,Y+4,w-2,1,'#0006');R(X+1,Y+7,w-2,1,shade(c,.8));R(X+1,Y+10,w-2,1,shade(c,1.75));R(X+1,Y+11,w-2,4,shade(c,.7));R(X+1,Y+11,w-2,1,shade(c,.45));
 for(let i=0;i<=w/48;i++){const x=X+i*(w-5)/(w/48)|0;R(x,Y-13,5,29,'#0d0b10');R(x+1,Y-12,3,17,'#6a737e');R(x+1,Y-12,1,17,'#a4aeb8');R(x+1,Y+2,3,3,'#a4aeb8');R(x+1,Y+5,3,10,'#4a525c');R(x+1,Y+5,1,10,'#7a848f')}};
/* M paints in the bench's own corner with its back at x 0 */
const slattedSide=(M,h,c)=>{M(3,h-3,19,6,'#0006');M(0,-9,7,h+8,'#0d0b10');M(1,-8,2,h+1,shade(c,1.7));M(3,-8,3,h+1,shade(c,.85));M(5,-3,15,h+2,'#0d0b10');M(6,-2,13,h-5,shade(c,1.25));for(const a of[6,10,14])M(a,-2,1,h-5,shade(c,.75));M(18,-2,1,h-5,shade(c,1.6));M(6,h-7,13,1,shade(c,1.75));M(6,h-6,13,4,shade(c,.62));
 for(const b of[-5,(h>>1)-6,h-12]){M(0,b,21,5,'#0d0b10');M(1,b+1,19,3,'#6a737e');M(1,b+1,19,1,'#a4aeb8')}for(const a of[1,16]){M(a,h-5,4,6,'#0d0b10');M(a+1,h-5,2,5,'#4a525c')}};
/* a tank of green light: glass, lit from inside */
const vat=(R,x,y)=>{R(x,y+1,18,27,'#0d0b10');R(x+2,y-2,14,32,'#0d0b10');for(let i=0;i<16;i++){const u=Math.abs(i-7.5)/8,b=u>.8?2:0;R(x+1+i,y+b,1,26-b,i>5&&i<13?'#1f6a4c':shade('#1f6a4c',1.25-u*.8))}R(x+3,y+2,2,20,'#8fe8b0');R(x+5,y+2,1,12,'#4fae80');for(const b of[-2,25]){R(x+1,y+b,16,5,'#0d0b10');R(x+2,y+b,14,3,'#8a9a9c');R(x+2,y+b,14,1,'#d0dcdc')}};
Object.assign(FURN,{
 couch({R},X,Y,w){settee(R,X+2,Y,w-4,'#8e323a')},
 /* a counter with folded linen in piles */
 fold({R},X,Y,w,h){R(X+3,Y+h,w-2,6,'#0006');mass(R,X,Y-8,w,17,14,'#cfc8b4',{front:'#8a8470'});doors(R,X+3,Y+12,w-6,10,w/24,'#9a947e','#4a463a');
  [['#e8ecea',7],['#8fb0c4',29],['#c9a0a0',51]].forEach(([q,a],i)=>{const n=4-i%2;R(X+a+2,Y+4,18,3,'#0005');for(let k=0;k<n;k++){const y=Y+1-k*4,s=k&1;R(X+a-1+s,y-1,18,6,'#0d0b10');R(X+a+s,y,16,4,shade(q,s?.8:.92));R(X+a+s,y,16,1,shade(q,1.1));R(X+a+s,y+2,14,1,shade(q,.66))}const t=Y+1-(n-1)*4,s=(n-1)&1;R(X+a-1+s,t-7,18,7,'#0d0b10');R(X+a+s,t-6,16,6,q);R(X+a+s,t-6,16,1,shade(q,1.2));R(X+a+s+8,t-5,1,5,shade(q,.85))})},
 /* the range: oven doors below, pans on the rings */
 range(K,X,Y,w,h){const{R}=K;R(X+3,Y+h,w-2,6,'#0006');mass(R,X,Y-9,w,18,14,'#aab3b6',{front:'#6a747a'});for(let i=0;i<w/24;i++){const x=X+i*24,I='#0d0b10';if(i)R(x,Y-8,1,31,'#4a5258');
   if(i%3<2){R(x+3,Y-7,18,14,I);R(x+4,Y-6,16,12,'#22242b');R(x+4,Y+5,16,1,'#5a606a');if(i%2){for(const[a,b,q]of[[7,-4,'#7a2a14'],[8,-3,'#ff7a2a'],[10,-1,'#ffd08a']])R(x+a,Y+b,24-a*2,7-(a-7)*2,q);R(x+4,Y-1,16,1,I);R(x+12,Y-6,1,12,I)}
    R(x+3,Y+11,18,11,I);R(x+4,Y+12,16,9,'#4a5058');R(x+4,Y+12,16,1,'#7a828a');R(x+5,Y+13,14,2,'#dfe5e8');R(x+5,Y+15,14,1,'#0008');R(x+7,Y+17,10,3,i%2?'#8a3a14':'#16181c');
    if(i%3===0)painted(K,x,Y-14,24,24,({ball,dot,limb})=>{limb([[18,9,1.4],[23,9,1.4]],'#33261c');dot(4,8,16,8,'#0d0b10');dot(5,8,14,7,'#6f7780');dot(5,8,3,7,'#a4acb4');dot(16,8,3,7,'#4a5058');ball(12,15,7,2.6,'#6f7780',{ink:0,flat:1});ball(12,7.5,8,4.4,'#aab2ba');ball(12,7.5,6,3,'#5a2a1c',{ink:0});dot(9,7,3,1,'#c87848');dot(14,8,2,1,'#c87848')})}
   else{R(x+3,Y-7,18,13,I);R(x+4,Y-6,16,11,'#dfe4e2');R(x+4,Y-6,16,1,'#fff');R(x+4,Y+3,16,2,'#a4acac');R(x+7,Y-3,9,6,'#5a1c18');R(x+7,Y-4,9,5,'#a8463e');R(x+8,Y-4,5,1,'#e08a80');R(x+16,Y-5,1,8,'#e8ecea');doors(R,x+3,Y+11,19,11,1,'#8a9498','#dfe5e8')}}},
 /* a steel table with a cutting board and a pot */
 prep(K,X,Y,w,h){const{R}=K;R(X+3,Y+h-1,w-2,7,'#0006');mass(R,X,Y-3,w,31,18,'#c3cccc',{front:'#78848a'});R(X+3,Y,w-14,1,'#e8eeee');R(X+w-22,Y+2,14,1,'#e8eeee');doors(R,X+3,Y+32,w-6,13,3,'#8d989c','#e4eaec');
  R(X+9,Y+20,26,4,'#0004');mass(R,X+7,Y+4,26,15,2,'#b98a52');R(X+11,Y+7,11,8,'#0d0b10');R(X+12,Y+8,9,5,'#b8443c');R(X+12,Y+8,7,1,'#e89488');R(X+14,Y+10,4,1,'#e89488');R(X+12,Y+13,9,1,'#6a1f1a');R(X+24,Y+6,4,8,'#0d0b10');R(X+25,Y+7,2,7,'#dfe6ea');R(X+25,Y+7,1,7,'#fff');R(X+25,Y+14,2,4,'#33261c');
  painted(K,X+40,Y-6,28,34,({ball,dot,limb})=>{ball(15,25,11,4,'#0004',{flat:1,ink:0});dot(3,12,20,13,'#0d0b10');for(let i=0;i<18;i++)dot(4+i,12,1,12,shade('#8a949a',1.35-Math.abs(i-5)*.07));ball(13,24,9,2.6,'#5a646a',{ink:0,flat:1});limb([[1,14,1.2],[1,18,1.2]],'#33261c');limb([[25,14,1.2],[25,18,1.2]],'#33261c');ball(13,11,10.4,5.4,'#c3ccd0');ball(13,11,8.4,3.8,'#a85a28',{ink:0});dot(8,10,4,1,'#e8a868');dot(15,12,4,1,'#e8a868');limb([[17,10,1],[23,2,1]],'#dfe6ea')})},
 /* a pot-bellied stove: the pipe, a hot plate with a kettle, the fire behind its door */
 stove(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h-2,w-2,5,'#0006');for(const a of[2,18]){R(X+a-1,Y+20,5,5,I);R(X+a,Y+20,3,4,'#3a3c44')}tube(R,X+9,Y-30,21,6,'#565a66',1);for(const b of[-24,-14]){R(X+7,Y+b,10,3,I);R(X+8,Y+b,8,2,'#7a7e8a')}
  mass(R,X,Y-10,w,12,19,'#5a5d68',{front:'#3a3c45'});R(X+13,Y-8,9,7,I);R(X+14,Y-7,7,5,'#2a2c33');R(X+16,Y-5,3,1,'#c8501c');
  R(X+2,Y-11,10,9,I);R(X+3,Y-9,8,6,'#8a3a34');R(X+3,Y-9,2,6,'#c8685c');R(X+3,Y-10,8,2,'#b8564a');R(X+6,Y-13,3,3,I);R(X+7,Y-12,1,1,'#d8b48a');R(X+11,Y-8,3,3,I);R(X+11,Y-7,2,1,'#c8685c');
  R(X+4,Y+3,16,13,I);R(X+5,Y+4,14,11,'#5a5d68');R(X+5,Y+4,14,1,'#8a8e9a');R(X+6,Y+5,12,9,'#c8501c');R(X+8,Y+7,3,6,'#ffd86b');R(X+13,Y+8,3,5,'#ffb03a');R(X+19,Y+8,2,4,'#d8b860')},
 /* a long table laid for a meal, a bench on either side */
 mess({R},X,Y,w,h){R(X+4,Y+h,w-4,6,'#0006');board(R,X+4,Y-15,w-8,4,3,'#8a5f40');for(const a of[4,w-9])post(R,X+a,Y+10,11,'#7a5434');board(R,X,Y-7,w,16,4,'#a87e50');
  for(let i=0;i<w/24;i++){const x=X+6+i*24;R(x+1,Y+6,13,2,'#0004');R(x-1,Y-4,14,10,'#0d0b10');R(x,Y-3,12,8,'#c9c2ae');R(x,Y-3,12,1,'#f8f4e6');R(x+1,Y-2,10,5,'#e8e2cf');R(x+2,Y-1,6,4,i%2?'#8a5a34':'#6a7a3c');R(x+2,Y-1,6,1,i%2?'#b8845a':'#94a45c');R(x+9,Y-6,5,7,'#0d0b10');R(x+10,Y-5,3,5,'#9aa4ac');R(x+10,Y-5,3,1,'#33261c')}
  for(const a of[8,w-13])post(R,X+a,Y+20,6,'#6b4630');board(R,X+4,Y+13,w-8,5,3,'#8a5f40')},
 /* the picnic table: a map and a mug left behind */
 bench({R},X,Y,w,h){R(X+4,Y+h-2,w-4,6,'#0006');board(R,X+3,Y-2,w-6,6,3,'#7d5c3e');for(const a of[6,w-11])post(R,X+a,Y+30,12,'#6b4f35');R(X,Y+8,w,28,'#0d0b10');for(let i=0;i<4;i++){R(X+1,Y+9+i*5,w-2,5,shade('#9a7450',[1.05,.94,1.1,.98][i]));R(X+1,Y+9+i*5,w-2,1,shade('#9a7450',1.3));R(X+1,Y+13+i*5,w-2,1,'#4f3823')}R(X+1,Y+29,w-2,1,'#c8a078');R(X+1,Y+30,w-2,5,'#5f452c');R(X+1,Y+30,w-2,1,'#3a2817');
  for(const a of[7,w-9])for(const b of[11,26])R(X+a,Y+b,1,1,'#d8d2c0');
  R(X+11,Y+13,19,13,'#0d0b10');R(X+12,Y+14,17,11,'#d8cfa8');R(X+12,Y+14,17,1,'#f4eccc');R(X+18,Y+14,1,11,'#a89f7c');R(X+24,Y+14,1,11,'#a89f7c');R(X+13,Y+17,9,1,'#5f8a6a');R(X+20,Y+20,6,1,'#5f98ac');R(X+25,Y+17,2,2,'#c8302c');
  R(X+46,Y+24,9,2,'#0005');R(X+44,Y+13,9,11,'#0d0b10');R(X+45,Y+16,7,7,'#c8463c');R(X+45,Y+16,2,7,'#ee8a7a');R(X+45,Y+14,7,3,'#e8665a');R(X+46,Y+14,5,2,'#33201a');R(X+52,Y+16,4,6,'#0d0b10');R(X+52,Y+17,3,1,'#c8463c');R(X+54,Y+17,1,4,'#c8463c');
  board(R,X+3,Y+h-10,w-6,7,3,'#7d5c3e')},
 /* mirrors over a row of basins, their pipes below */
 basin(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h-1,w-2,6,'#0006');R(X,Y-15,w,h+15,I);R(X+1,Y-14,w-2,17,'#8fa3a2');R(X+1,Y-14,w-2,1,'#c8d6d4');R(X+1,Y+3,w-2,20,'#5a6a6a');R(X+1,Y+3,w-2,2,'#3a4848');
  for(let i=0;i<w/24;i++){const x=X+i*24;R(x+3,Y-13,18,14,I);R(x+4,Y-12,16,12,'#c8b070');R(x+5,Y-11,14,10,'#3f5a68');R(x+5,Y-11,14,1,'#1f3038');for(let k=0;k<8;k++)R(x+13-k*.7,Y-10+k,3,1,'#8fb4c2');
   tube(R,x+10,Y+14,9,4,'#9aa4a8',1);painted(K,x,Y-2,24,26,({ball,dot})=>{ball(12,11,10.4,7.4,'#cdd6d6');ball(12,8,10.4,6,'#eef2f0',{ink:0});ball(12,8.4,8,4.2,'#93a8ac',{flat:1,ink:0});ball(12,9.4,7,3,'#c3d0d2',{flat:1,ink:0});dot(11,9,2,1,I);dot(10,0,4,7,I);dot(11,1,2,5,'#dfe6ea');dot(11,1,1,5,'#ffffff');for(const a of[6,16]){dot(a-1,1,4,4,I);dot(a,2,2,2,a<9?'#c8302c':'#5f98c8')}})}},
 billiard(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h-1,w-2,8,'#0006');for(const a of[3,w-13]){R(X+a,Y+h-6,10,8,I);R(X+a+1,Y+h-6,8,7,'#5a3420');R(X+a+1,Y+h-6,2,7,'#8a5636')}mass(R,X,Y-7,w,42,12,'#7f4c2e',{front:'#5f361f'});R(X+2,Y+36,w-4,2,'#c9a04e');R(X+w/2-9,Y+40,18,4,'#c9a04e');R(X+w/2-9,Y+40,18,1,'#f0d488');
  R(X+4,Y-3,w-8,34,I);R(X+5,Y-2,w-10,32,'#3f9a5c');R(X+5,Y-2,w-10,1,'#6ac484');R(X+7,Y,w-14,28,'#1d5a34');R(X+8,Y+2,w-16,26,'#2f7a48');for(let i=0;i<5;i++)R(X+14+i*16,Y+6+i*7%18,14,1,'#348250');
  for(let i=1;i<8;i++)if(i!==4)for(const b of[-5,32])R(X+i*w/8|0,Y+b,1,1,'#f0e6c8');
  for(const a of[4,w/2-4,w-12])for(const b of[-4,25]){R(X+a,Y+b,8,7,'#c9a04e');R(X+a+1,Y+b,6,7,I);R(X+a,Y+b+1,8,5,I);R(X+a+1,Y+b+5,6,1,'#3a2a20')}
  R(X+25,Y+25,36,1,'#0005');for(let i=0;i<40;i++)R(X+22+i,Y+24-i*.12|0,1,2,i<9?'#5a2a1a':'#e0bc8c');
  painted(K,X,Y,w,h,({ball,dot})=>{for(const[q,a,b]of[['#c8302c',20,11],['#e0a43c',36,17],['#f4f0e2',60,10],['#2f5f9c',68,20],['#22202a',48,7]]){dot(a-1,b+3,6,2,'#0005');ball(a+1,b+1,2.6,2.6,q);dot(a,b-1,1,1,'#ffffff')}})},
 /* a bar: across the room, or up it with stools beside it */
 bar({R},X,Y,w,h){const Q=['#3f8a5a','#c8902c','#8a2f38','#5f98ac'],c='#8f5430';if(w>h){R(X+3,Y+h,w-2,7,'#0006');mass(R,X,Y-10,w,17,16,c,{front:'#5f3620'});R(X+1,Y+5,w-2,2,'#e0b85c');doors(R,X+3,Y+10,w-6,12,w/24,'#7a4628');R(X+2,Y+23,w-4,1,'#c9a04e');
   for(let i=0;i<w/24;i++){const a=X+6+i*24;stands(R,a,Y+1-i%2,Q[i%4]);if(i%3!==1)stands(R,a+7,Y+2,Q[(i+2)%4]);glass(R,a+13,Y+3)}return}
  R(X+3,Y+h-2,w,7,'#0006');mass(R,X,Y-7,w,h-7,13,c,{front:'#5f3620'});for(let i=0;i<h/20-1;i++)R(X+8+i%2*9,Y+4+i*20,1,12,shade(c,.86));R(X+w-8,Y-6,4,h-9,'#c9a04e');R(X+w-8,Y-6,1,h-9,'#f0cf84');doors(R,X+3,Y+h-11,w-6,9,2,'#7a4628');
  for(let i=0;i<h/24;i++){const y=Y+10+i*22;if(y>Y+h-16)break;stands(R,X+7,y,Q[i%4]);stands(R,X+16,y+2,Q[(i+1)%4]);if(i%2)glass(R,X+27,y);else{R(X+25,y-4,11,7,'#0d0b10');R(X+26,y-3,9,5,'#e8e2cf');R(X+27,y-1,6,1,'#8a8577')}}
  for(let i=0;i<h/36-1;i++)stool(R,X+w+3,Y+10+i*36,'#8a2f33')},
 pipe({R},X,Y,w,h){R(X+3,Y+h,w-2,5,'#0006');for(const a of[6,w-13]){R(X+a,Y+13,8,13,'#0d0b10');R(X+a+1,Y+14,6,11,'#565e66');R(X+a+1,Y+14,1,11,'#8a929a')}
  for(const[a,t,q]of[[-4,10,'#8a6654'],[9,11,'#66868e']]){tube(R,X,Y+a,w,t,q);for(const k of[8,w-15]){R(X+k,Y+a-3,8,t+6,'#0d0b10');for(let i=0;i<t+4;i++)R(X+k+1,Y+a-2+i,6,1,shade(q,.5+1.1*Math.max(0,Math.cos((i/(t+4)-.32)*2.5))));for(const b of[0,t-2])R(X+k+3,Y+a+b,2,2,'#2a2e34')}for(let i=0;i<w;i+=31)R(X+i+22,Y+a+t-2,5,1,shade(q,.6))}
  /* the valve wheel */
  const m=X+w/2|0;R(m-3,Y+4,7,10,'#0d0b10');R(m-2,Y+5,5,8,'#8a929a');for(const[a,b,l,t]of[[-8,-3,17,9],[-6,-6,13,15],[-4,-7,9,17]])R(m+a,Y+b,l,t,'#0d0b10');for(const[a,b,l,t,q]of[[-4,-6,9,3,1.5],[-7,-2,3,7,1.15],[5,-2,3,7,.8],[-4,6,9,3,.65],[-6,-4,3,3,1.3],[4,-4,3,3,1.1],[-6,4,3,3,.9],[4,4,3,3,.6]])R(m+a,Y+b,l,t,shade('#c8302c',q));R(m-4,Y+1,9,1,'#c8302c');R(m,Y-3,1,9,'#c8302c');R(m-1,Y,3,3,'#e8e2cf')},
 pipe2({R},X,Y,w,h){R(X+3,Y+h-2,w,6,'#0006');tube(R,X+2,Y-6,h+3,w-5,'#5f6369',1);for(let i=0;i<4;i++){const b=Y-6+i*(h-4)/3|0;R(X,b,w-1,5,'#0d0b10');for(let k=0;k<w-3;k++)R(X+1+k,b+1,1,3,shade('#6f737a',.45+1.15*Math.max(0,Math.cos((k/(w-3)-.32)*2.5))))}},
 longbench({R},X,Y,w){slatted(R,X,Y,w,'#8a5836')},pew({R},X,Y,w){slatted(R,X,Y,w,'#8a5a38')},
 sidebench({R},X,Y,w,h){const s=X<9*TS;slattedSide((a,b,l,t,q)=>R(s?X+a:X+w-a-l,Y+b,l,t,q),h,'#8a5836')},pew2({R},X,Y,w,h){slattedSide((a,b,l,t,q)=>R(X+1+a,Y+b,l,t,q),h,'#8a5a38')},
 vending({R},X,Y,w,h){for(let i=0;i<3;i++){const x=X+i*TS+1,c=['#b8423a','#35668a','#a07a3a'][i],y=Y-27,I='#0d0b10';R(x+3,Y+h,22,5,'#0006');mass(R,x,y,23,8,41,c,{front:shade(c,.9)});R(x+3,y+3,12,2,shade(c,.8));
   R(x+1,y+9,21,8,I);R(x+2,y+10,19,6,'#ffe9b0');R(x+2,y+10,19,1,'#fff');R(x+2,y+15,19,1,'#d8a860');R(x+5,y+12,13,2,shade(c,.8));
   R(x+2,y+18,14,20,I);R(x+3,y+19,12,18,'#16242c');R(x+3,y+19,12,2,'#4a7a88');for(let j=0;j<3;j++){for(let k=0;k<3;k++){const q=['#e8d8a0','#7fb0a8','#d86a5a','#b08ac8'][(j*2+k+i)%4];R(x+4+k*4,y+21+j*5,3,4,shade(q,.7));R(x+4+k*4,y+21+j*5,2,4,q);R(x+4+k*4,y+21+j*5,1,2,'#fff')}R(x+3,y+25+j*5,12,1,'#8a9aa0')}pane(R,x+3,y+19,12,18);
   R(x+17,y+19,4,8,I);R(x+18,y+20,2,6,'#d8dcde');R(x+18,y+22,2,1,'#3a4048');R(x+17,y+29,4,4,I);R(x+18,y+30,2,2,'#7dffa0');chute(R,x+3,y+41,17,7)}},
 mast({R},X,Y,w,h){R(X+2,Y+h-1,w,6,'#0006');mass(R,X,Y-5,w,13,14,'#5f6872',{front:'#434a54'});const a=X+w/2|0;R(a-11,Y,23,6,'#0005');
  for(let i=0;i<8;i++){R(a-9+i,Y-i*8-4,4,9,'#0d0b10');R(a+6-i,Y-i*8-4,4,9,'#0d0b10')}for(let i=0;i<8;i++){const q=i&1?'#e8e4d4':'#c03a40';R(a-8+i,Y-i*8-4,2,8,shade(q,1.15));R(a+7-i,Y-i*8-4,2,8,shade(q,.72));R(a-7+i,Y-i*8-2,15-i*2,1,shade(q,.9));for(let k=0;k<14-i*2;k++)R(a-6+i+k,Y-i*8-3-k*6/(14-i*2)|0,1,1,shade(q,.6))}
  R(a-2,Y-72,5,14,'#0d0b10');R(a-1,Y-72,3,13,'#c8ccd0');R(a-1,Y-72,1,13,'#fff');R(a-3,Y-76,7,6,'#0d0b10');R(a-2,Y-75,5,4,'#ff4a3a');
  R(X+4,Y+10,23,10,'#0d0b10');R(X+5,Y+11,21,8,'#1c2026');R(X+7,Y+12,9,5,'#ffb14a');R(X+7,Y+12,9,1,'#ffe0a0');R(X+20,Y+13,3,3,'#5dff8a');for(let i=0;i<4;i++)R(X+w-24,Y+11+i*2,18,1,'#22262d');
  R(X+w-15,Y-9,4,14,'#0d0b10');R(X+w-14,Y-9,2,13,'#c8ccd0');R(X+w-19,Y-15,12,9,'#0d0b10');R(X+w-18,Y-14,10,7,'#aab2b8');R(X+w-18,Y-14,10,1,'#fff');R(X+w-16,Y-12,6,3,'#6a737c')},
 /* a control desk: screens that stand up, a sloped board of buttons, a dark space for your knees */
 console2({R},X,Y,w,h){const I='#0d0b10';R(X+3,Y+h-1,w-2,6,'#0006');mass(R,X,Y-4,w,15,11,'#566a6e',{front:'#344346'});for(let i=0;i<w/24;i++){const a=X+i*24;R(a+5,Y+12,14,10,I);R(a+6,Y+13,12,9,'#12181a');
   R(a+2,Y-16,20,18,I);R(a+3,Y-15,18,4,'#8a9c9e');R(a+3,Y-15,18,1,'#c8d6d6');R(a+3,Y-11,18,12,'#46565a');R(a+4,Y-10,16,11,'#10302a');for(let k=0;k<4;k++)R(a+5+k*4,Y-4-(k*5+i*3)%5,3,1,'#5dffb0');R(a+4,Y-10,16,1,'#07140f');R(a+3,Y+2,18,1,'#0006');
   R(a+3,Y+4,18,6,'#3a4a4e');R(a+3,Y+4,18,1,'#27353a');for(const[x,q]of[[4,'#c8302c'],[10,'#ffd257'],[16,'#5dff8a']]){R(a+x-1,Y+6,5,5,I);R(a+x,Y+7,3,3,q)}}},
 /* Holdout's water pump, or in the labs a pair of vats */
 pump(K,X,Y,w,h){const{R}=K,I='#0d0b10';if(MP.lab){R(X+3,Y+h-1,w,8,'#0006');mass(R,X,Y-10,w,40,16,'#4a6462',{front:'#33474a'});for(const a of[4,26])vat(R,X+a,Y+1);R(X+4,Y+33,w-8,11,I);R(X+5,Y+34,w-10,9,'#22302f');for(let i=0;i<3;i++){R(X+8+i*12,Y+36,7,5,I);R(X+9+i*12,Y+37,5,3,['#5dff8a','#ffd257','#ff5a4a'][i])}return}
  R(X+3,Y+h,w,8,'#0006');R(X-1,Y+38,w+2,11,I);R(X,Y+39,w,9,'#565c64');R(X,Y+39,w,1,'#9aa2aa');for(let i=0;i<w/8;i++)R(X+i*8,Y+43,4,4,'#c8902c');
  mass(R,X+2,Y-12,w-4,32,20,'#3a8270',{front:'#28594d'});for(let i=0;i<5;i++){R(X+7,Y-7+i*5,16,3,'#1a4238');R(X+7,Y-5+i*5,16,1,'#5fae98')}for(const a of[4,w-7])for(const b of[-9,16])R(X+a,Y+b,2,2,'#1f4a40');
  tube(R,X+6,Y+25,14,8,'#6a8a92',1);R(X+4,Y+30,12,5,I);R(X+5,Y+31,10,3,'#8aa6ae');R(X+30,Y+23,13,13,I);R(X+31,Y+24,11,11,'#e8e2cf');R(X+31,Y+24,11,1,'#fff');R(X+36,Y+26,1,5,'#c8302c');R(X+33,Y+31,7,1,'#8a8577');
  painted(K,X+22,Y-14,26,32,({ball,limb,dot})=>{ball(15,18,9,7.4,'#0005',{flat:1,ink:0});ball(12,13,10,9,'#c8443c');ball(12,13,7,6,'#2f6a5c',{flat:1,ink:0});limb([[5,13,1.2],[19,13,1.2]],'#c8443c');limb([[12,6,1.2],[12,20,1.2]],'#c8443c');ball(12,13,2.6,2.6,'#e8d8a0')})},
 /* the radio desk */
 onair({R},X,Y,w,h){const I='#0d0b10';R(X+3,Y+h-1,w-2,6,'#0006');mass(R,X,Y-8,w,18,13,'#8a6646',{front:'#543a28'});doors(R,X+3,Y+13,w-6,8,2,'#6a4a32');mass(R,X+3,Y-9,21,5,9,'#3a4048',{front:'#22272e'});R(X+6,Y-2,7,5,'#ffb14a');R(X+6,Y-2,7,1,'#ffe0a0');R(X+16,Y-1,4,4,'#5dff8a');R(X+16,Y-1,2,1,'#d0ffe0');
  R(X+31,Y-3,14,12,'#0004');R(X+30,Y-5,14,12,'#c9c2ae');R(X+29,Y-6,14,12,'#e8e2cf');for(let i=0;i<4;i++)R(X+31,Y-4+i*2,i%2?7:10,1,'#7a766a');R(X+24,Y+3,7,4,I);R(X+25,Y+3,5,2,'#6a727a');R(X+26,Y-14,3,18,I);R(X+27,Y-14,1,18,'#c8ccd0');R(X+23,Y-24,9,12,I);R(X+24,Y-23,7,10,'#aab2ba');R(X+24,Y-23,2,10,'#e4eaee');for(let i=0;i<4;i++)R(X+24,Y-21+i*2,7,1,'#6a727a')},
 /* specimen drawers on wheels, along the way */
 trolley({R},X,Y,w,h){const I='#0d0b10';R(X+3,Y+h-1,w-2,6,'#0006');for(const a of[2,w-7]){R(X+a,Y+h-4,5,6,I);R(X+a+1,Y+h-3,3,4,'#4a5254')}mass(R,X,Y-8,w,h-8,12,'#a4b6b6',{front:'#6a7c7e'});R(X+3,Y-5,w-6,h-14,'#7f9292');R(X+3,Y-5,w-6,1,'#4a5a5c');R(X+3,Y-5,1,h-14,'#4a5a5c');doors(R,X+3,Y+h-14,w-6,10,1,'#8a9c9e','#e8f0ee');
  for(let j=0;j<h/24;j++){const b=Y+j*21,q=j&1?'#8fe8b0':'#d8d0b8';R(X+6,b+11,7,2,'#0004');R(X+4,b-1,8,13,I);R(X+5,b+2,6,9,shade(q,.75));R(X+5,b+2,4,9,q);R(X+5,b+2,1,9,'#fff');R(X+5,b,6,2,'#8a5a3a');R(X+14,b+2,6,3,I);R(X+15,b+2,5,2,'#e8f0ee');R(X+14,b+8,6,1,'#e8f0ee');R(X+15,b+9,5,1,'#4a5a5c')}},
 /* front loaders. One was left open with the washing in it */
 wash(K,X,Y,w,h){const{R}=K,I='#0d0b10';R(X+3,Y+h,w-2,6,'#0006');for(let i=0;i<w/24;i++){const x=X+i*24;mass(R,x,Y-6,24,20,33,'#dfe5e4',{front:'#c3cccc'});R(x+4,Y-3,14,1,'#fff');R(x+17,Y-2,4,13,'#c9d2d2');
   R(x+2,Y+17,20,7,I);R(x+3,Y+18,18,5,'#5a686e');R(x+3,Y+18,18,1,'#8fa0a6');R(x+4,Y+19,3,3,'#e6ecea');R(x+9,Y+19,6,3,'#22343a');R(x+18,Y+20,2,2,i&1?'#ff5a4a':'#5dff8a');
   painted(K,x-6,Y+22,36,27,({ball,dot,line})=>{ball(18,12,9,9,'#8a989c');ball(18,12,7,7,'#22303a',{ink:0,flat:1});if(i===3){ball(18,14,6,4.4,'#7a3a3e',{ink:0});ball(21,13,3,2.6,'#5f7a9c',{ink:0});dot(15,17,6,3,'#d8d2c0');dot(16,20,5,3,'#b8b2a0');ball(7,13,3.4,9,'#aab4b6');ball(7,13,1.6,6.6,'#3a4c56',{ink:0,flat:1})}
    else{ball(18,14,5.6,4,'#4a6676',{ink:0,flat:1});ball(16,15,3,2,'#8a6a7a',{ink:0});line(13,11,16,7,'#cfe4ec',1);line(15,13,19,7,'#7fa2b0',1);dot(26,11,2,3,'#e6ecea')}});R(x+3,Y+45,18,1,'#98a4a6')}},
 /* the ticket kiosk: a roof with a ridge, the counter in front of its two windows */
 kiosk({R},X,Y,w,h){const I='#0d0b10',c='#6a3832',d=h-30;R(X+3,Y+h-1,w,7,'#0006');R(X+2,Y+d,w-4,h-d,I);R(X+3,Y+d,w-6,h-d-1,'#8a6240');R(X+3,Y+d,w-6,5,'#3a2616');for(let i=0;i<w/12;i++)R(X+6+i*12,Y+h-9,1,8,'#5f4128');
  for(const a of[7,w/2+4]){const l=w/2-11;R(X+a,Y+d+4,l,14,I);R(X+a+1,Y+d+5,l-2,12,'#ffd98a');R(X+a+1,Y+d+5,l-2,2,'#c89a50');R(X+a+1,Y+d+14,l-2,3,'#fff0c0');for(let i=1;i<5;i++){R(X+a+i*l/5,Y+d+5,1,12,'#7a5a2c');R(X+a+i*l/5+1,Y+d+5,1,12,'#fff3c8')}}R(X+w/2-4,Y+d+5,8,11,I);R(X+w/2-3,Y+d+6,6,9,'#e8e2cf');R(X+w/2-2,Y+d+8,4,1,'#a33327');R(X+w/2-2,Y+d+11,3,1,'#7a766a');
  board(R,X,Y+d+17,w,3,3,'#b8864e');
  R(X-2,Y-16,w+4,d+18,I);const m=(d+12)/2|0;for(let j=0;j<d+13;j++){const up=j<m;R(X-1,Y-15+j,w+2,1,shade(c,(up?1.25:.92)-(j%6===5?.38:0)-(up?0:(j-m)*.006)))}for(let j=0;j<(d+12)/6;j++)for(let i=0;i*10+(j%2)*5<w-3;i++)R(X+3+i*10+(j%2)*5,Y-15+j*6,1,5,shade(c,.62));R(X-1,Y-15+m-1,w+2,3,shade(c,1.7));R(X-1,Y-13+m,w+2,1,shade(c,.45));R(X-1,Y-2+d,w+2,1,shade(c,1.6));R(X-1,Y-1+d,w+2,2,'#c9a04e')}
});
