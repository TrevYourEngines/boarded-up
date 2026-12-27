/* ===== The descent: Night shift's own floors, one per round. =====
   Extra tiles: ':' an open doorway, O furniture that also stops bullets, aaa the way down.
   The tiles come from plans.py by way of gen_floors.py. f: furniture as kind, x, y, w, h in tiles; it must sit on the map's o and O tiles. Below the first floor nothing opens to the sky,
   so windows are holes in the wall with a dug tunnel behind them. Every floor also exists mirrored. */
const DEEP=`@@deep.txt@@`.split('\n\n').map(q=>q.split('\n'));
const dirt=({R,pick,r},X,Y)=>{
 R(X,Y,TS,TS,pick(['#131118','#15131a','#121017']));for(let i=0;i<4;i++){const a=X+(r()*18|0),b=Y+(r()*18|0);R(a,b,5,3,'#1b1821');R(a,b,5,1,'#23202a')}return true};
/* small tiles go three to a square, so the pattern counts from the corner of the map, or two of a color would meet at every square's edge */
const tiles=({R,r},X,Y,n,a,b,line)=>{const o=n===8?(X+Y)/n:0;for(let j=0;j<TS/n;j++)for(let i=0;i<TS/n;i++){const q=shade((i+j+o)&1?a:b,.95+r()*.1);R(X+i*n,Y+j*n,n,n,q);R(X+i*n,Y+j*n,n,1,shade(q,1.12));R(X+i*n+n-1,Y+j*n,1,n,line)}};
const slab=({R,pick,r},X,Y,a,line)=>{R(X,Y,TS,TS,pick(a));R(X,Y+23,TS,1,line);R(X+23,Y,1,TS,line);for(let i=0;i<5;i++)R(X+(r()*22|0),Y+(r()*22|0),1,1,shade(a[0],r()<.5?.8:1.25))};
const flag=({R,pick,r},X,Y,a,line)=>{R(X,Y,TS,TS,line);const k=6+(r()*9|0);for(const[x,y,w,h]of[[0,0,k,11],[k+1,0,22-k,11],[0,12,22-k,11],[23-k,12,k,11]]){const q=pick(a);R(X+x,Y+y,w,h,q);R(X+x,Y+y,w,1,shade(q,1.18));R(X+x,Y+y+h-1,w,1,shade(q,.8))}};
const brick=({R},X,Y,W)=>{for(let j=0;j<3;j++)for(let i=0;i<3;i++){const a=X+i*9-(j&1?4:0),l=Math.max(X,a),w=Math.min(X+TS,a+8)-l;if(w>0)R(l,Y+10+j*4,w,3,shade(W,(i*7+j*5+X)%3?1.14:.86))}};
/* each kind paints itself at pixel X,Y with size w,h */
const FURN={
 desk(K,X,Y,w,h){frontDesk(K,X,Y,w,h)},
 sofa({R,B},X,Y,w,h){R(X+2,Y+h-1,w-2,4,'#0005');B(X+1,Y,w-2,h-1,'#7a262e');for(let i=0;i<2;i++){R(X+4,Y+4+i*21,w-8,18,'#96343a');R(X+4,Y+4+i*21,w-8,2,'#b85a55')}R(X+1,Y+h-6,w-2,4,'#5a1c22')},
 wash({R,B},X,Y,w,h){R(X+2,Y+h-1,w-2,5,'#0005');for(let i=0;i<w/24;i++){const x=X+i*24;B(x,Y+2,24,h-4,'#cfd6d6');R(x+2,Y+4,20,h-28,'#e8ecea');R(x+3,Y+6,7,3,'#5f7a86');R(x+17,Y+6,2,2,i&1?'#ff5a4a':'#5dff8a');R(x+1,Y+h-24,22,19,'#aab4b4');R(x+6,Y+h-22,12,14,'#4a5558');R(x+5,Y+h-20,14,10,'#4a5558');R(x+7,Y+h-20,10,10,'#1c2a34');R(x+8,Y+h-14,8,4,i%2?'#7a3a3e':'#5f7a9c');R(x+8,Y+h-19,3,2,'#9fc4d4')}},
 fold({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y,w,h-2,'#b8b09a');R(X+3,Y+3,w-6,h-18,'#d8d2c0');R(X+1,Y+h-13,w-2,10,'#8a8470');[['#e8ecea',6],['#8fb0c4',26],['#c9a0a0',46]].forEach(([q,a],i)=>{for(let k=0;k<4-i%2;k++){R(X+a,Y+20-k*4,16,4,shade(q,k&1?.88:1));R(X+a,Y+20-k*4,16,1,shade(q,1.1))}})},
 boiler({R,B},X,Y,w,h){R(X+4,Y+h-1,w-4,7,'#0006');B(X,Y+4,w,h-6,'#5a4a44');R(X+3,Y+7,w-6,h-40,'#74605a');for(let i=0;i<3;i++){R(X+3,Y+18+i*15,w-6,3,'#3f332f');for(let k=0;k<w/12-1;k++)R(X+7+k*12,Y+19+i*15,2,1,'#a89084')}R(X+w/2-13,Y-6,26,14,'#0d0b10');R(X+w/2-12,Y-5,24,12,'#8a4a34');R(X+w/2-12,Y-5,24,2,'#b86a4a');
  R(X+2,Y+h-32,w-4,27,'#463a36');R(X+w/2-19,Y+h-29,38,21,'#0d0b10');R(X+w/2-17,Y+h-27,34,17,'#7a2a14');for(let i=0;i<8;i++){R(X+w/2-16+i*4,Y+h-24+(i%3)*2,3,13-(i%3)*2,'#ff8a2a');if(i%2)R(X+w/2-15+i*4,Y+h-18,2,7,'#ffd86b')}for(let i=0;i<4;i++)R(X+w/2-13+i*8,Y+h-28,2,19,'#1a1416');
  for(const a of[10,w-20]){R(X+a-1,Y+h-28,12,12,'#0d0b10');R(X+a,Y+h-27,10,10,'#e8e2cf');R(X+a+5,Y+h-25,1,5,'#c8302c')}},
 pipe({R,B},X,Y,w,h){R(X+2,Y+h-2,w-2,4,'#0005');for(const[a,q]of[[3,'#7a5a4a'],[12,'#5f7a80']]){R(X,Y+a-1,w,9,'#0d0b10');R(X,Y+a,w,7,q);R(X,Y+a+1,w,1,shade(q,1.5));for(const k of[4,w-9]){R(X+k,Y+a-2,5,11,'#0d0b10');R(X+k+1,Y+a-1,3,9,shade(q,.8))}}R(X+w/2-5,Y,11,11,'#0d0b10');R(X+w/2-4,Y+1,9,9,'#c8302c');R(X+w/2-1,Y+4,3,3,'#3a1412')},
 rack({R,B},X,Y,w,h){R(X+3,Y+h-1,w-3,6,'#0006');B(X,Y-8,w,h+6,'#4a2f1e');R(X+3,Y-5,w-6,h-14,'#2a1a12');for(let j=0;j<(h-16)/11;j++){R(X+3,Y+4+j*11,w-6,2,'#6b4630');for(let i=0;i<5;i++){const q=['#2f5a3c','#5a2430','#3a4a2c','#6a5a2c'][(i*3+j*5+X/24)%4|0];if((i+j*2)%7){R(X+5+i*8,Y-3+j*11,6,6,'#0d0b10');R(X+6+i*8,Y-2+j*11,4,4,shade(q,1.3));R(X+7+i*8,Y-1+j*11,2,2,'#c9a04e')}}}R(X+1,Y+h-14,w-2,11,'#5f3c26');R(X+1,Y+h-14,w-2,1,'#8a5a38')},
 taste({R,B,gift,X_},X,Y,w,h){R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y,w,h-1,'#6b4228');R(X+2,Y+2,w-4,h-10,'#8a5a38');for(const a of[8,30,54]){R(X+a,Y-4,5,13,'#0d0b10');R(X+a+1,Y-1,3,9,'#2f5a3c');R(X+a+1,Y-4,2,3,'#c9a04e');R(X+a+9,Y+5,4,5,'#cfe0e8');R(X+a+9,Y+7,4,3,'#8a2430')}},
 pool({R,B,r},X,Y,w,h){R(X,Y,w,h,'#0d0b10');R(X+2,Y+2,w-4,h-4,'#6a665e');R(X+2,Y+2,w-4,1,'#948f84');R(X+7,Y+7,w-14,h-14,'#0f2a30');R(X+7,Y+7,w-14,4,'#081a1e');for(let i=0;i<22;i++)R(X+10+(r()*(w-32)|0),Y+13+(r()*(h-24)|0),5+(r()*9|0),1,i%3?'#1f4a50':'#4a8a88')}};
/* counters, tables and the rest of the new floors' furniture */
Object.assign(FURN,{
 couch({R,B},X,Y,w,h){R(X+2,Y+h-1,w-2,4,'#0005');B(X,Y-5,w,h+4,'#7a262e');R(X+3,Y-3,w-6,9,'#5a1c22');for(let i=0;i<w/24;i++){R(X+3+i*23,Y+6,21,11,'#96343a');R(X+3+i*23,Y+6,21,2,'#b85a55')}},
 cart({R,B},X,Y,w,h){for(let i=0;i<h/24;i++){const y=Y+i*24;R(X+4,y+21,w-6,4,'#0005');B(X+2,y+1,w-4,20,'#8a9aa0');R(X+4,y+3,w-8,11,'#5f6f76');for(let k=0;k<4;k++)R(X+6+k*9,y+4+(k+i)%2*2,9,8,['#e8ecea','#8fb0c4','#c9a0a0','#d8d2c0'][(k+i)%4])}},
 casks({R,B},X,Y,w,h){R(X+2,Y+h-1,w-2,5,'#0006');for(let i=0;i<w/24;i++){const x=X+i*24;B(x+1,Y-9,22,31,'#7a4e30');R(x+3,Y-7,18,26,'#93623e');for(const a of[-4,4,13])R(x+1,Y+a,22,2,'#3a3a40');R(x+10,Y+6,4,4,'#c9a04e')}},
 range({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y-3,w,h+1,'#9aa3a6');for(let i=0;i<w/24;i++){const x=X+i*24;if(i%3<2){R(x+4,Y,16,9,'#1c1c22');R(x+6,Y+2,12,5,i%2?'#ff8a2a':'#3a3a44');if(i%3===0){B(x+4,Y-6,15,10,'#5f656e');R(x+18,Y-3,6,2,'#3a3a40')}R(x+3,Y+13,18,7,'#4a5058');R(x+5,Y+15,14,1,'#c9cfd8')}else{R(x+3,Y,18,9,'#cfd6d6');R(x+6,Y+2,9,5,'#8a3a34');R(x+3,Y+13,18,7,'#7f888c')}}},
 prep({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,6,'#0005');B(X,Y,w,h-2,'#aab4b4');R(X+3,Y+3,w-6,h-18,'#cfd8d8');R(X+1,Y+h-13,w-2,10,'#6f7a7c');R(X+8,Y+8,24,14,'#0d0b10');R(X+9,Y+9,22,12,'#b98a52');R(X+13,Y+12,8,5,'#a83a34');R(X+22,Y+11,7,2,'#e8ecea');R(X+44,Y+7,17,17,'#0d0b10');R(X+45,Y+8,15,15,'#7f888c');R(X+47,Y+10,11,11,'#c87a3a')},
 crates({R,B},X,Y,w,h){R(X+3,Y+h-1,w-3,5,'#0006');for(let i=0;i<w/24;i++){const u=i===1?-13:-4;B(X+i*24,Y+u,24,h-u-1,'#8a6238');for(let k=0;k<(h-u)/9-1;k++)R(X+i*24+2,Y+u+7+k*9,20,1,'#4a3018');R(X+i*24+10,Y+u+2,3,h-u-5,'#a87a4a')}},
 stove({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,4,'#0006');B(X+2,Y-6,20,28,'#33343c');R(X+9,Y-22,6,17,'#0d0b10');R(X+10,Y-22,4,16,'#4a4c56');R(X+6,Y+5,12,9,'#c8501c');R(X+8,Y+7,3,6,'#ffd86b');R(X+13,Y+8,3,5,'#ffb03a')},
 mess({R,B},X,Y,w,h){R(X+3,Y+h,w-4,4,'#0005');R(X+4,Y-5,w-8,5,'#0d0b10');R(X+5,Y-4,w-10,3,'#6b4630');B(X,Y,w,h-5,'#9b754a');for(let i=0;i<w/24;i++){R(X+7+i*24,Y+4,10,8,'#e8e2cf');R(X+9+i*24,Y+6,6,4,i%2?'#8a5a34':'#6a7a3c')}R(X+4,Y+h-4,w-8,5,'#0d0b10');R(X+5,Y+h-3,w-10,3,'#6b4630')},
 basin({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,4,'#0005');B(X,Y-12,w,h+10,'#8fa3a2');for(let i=0;i<w/24;i++){R(X+4+i*24,Y-9,16,11,'#3f5a68');R(X+6+i*24,Y-8,4,8,'#7f9aa8');R(X+3+i*24,Y+7,18,11,'#e8ecea');R(X+5+i*24,Y+9,14,6,'#9ab0b4');R(X+11+i*24,Y+5,2,5,'#5f6a70')}},
 rail({R,B},X,Y,w,h){R(X+4,Y+4,w-4,h,'#0004');B(X+3,Y,18,h,'#3a3d48');R(X+7,Y+3,10,h-6,'#1c1c24');for(let i=0;i<h/24;i++){const q=['#c8302c','#2f5f9c','#e0a43c','#3c7a48','#6a4390'][i*2%5];if(i%3<2){R(X+7,Y+7+i*24,10,10,'#0d0b10');R(X+8,Y+8+i*24,8,8,q);R(X+9,Y+9+i*24,3,2,shade(q,1.7))}}},
 shoes({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,4,'#0005');B(X,Y-10,w,h+8,'#5f3c26');R(X+3,Y-7,w-6,12,'#33201a');for(let i=0;i<w/12-1;i++)for(let j=0;j<2;j++){const q=['#c8302c','#2f5f9c','#e8ecea'][(i+j)%3];R(X+6+i*12,Y-6+j*6,8,4,q);R(X+6+i*12,Y-3+j*6,8,1,'#d8b48a')}R(X+1,Y+7,w-2,3,'#a87444')},
 billiard({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,6,'#0006');B(X,Y,w,h-2,'#6b3f26');R(X+5,Y+5,w-10,h-16,'#2f7a48');R(X+5,Y+5,w-10,2,'#1f5a34');for(const a of[4,w/2-3,w-10])for(const b of[4,h-15])R(X+a,Y+b,6,5,'#0d0b10');[['#c8302c',20,14],['#e0a43c',34,22],['#e8ecea',58,16],['#2f5f9c',66,24],['#1a181e',46,12]].forEach(([q,a,b])=>{R(X+a,Y+b,4,4,q);R(X+a,Y+b,1,1,'#fff')});R(X+24,Y+28,34,1,'#d8b48a')},
 tank({R,B,r},X,Y,w,h){R(X,Y,w,h,'#0d0b10');R(X+1,Y+1,w-2,h-2,'#cfdcd8');R(X+1,Y+1,w-2,2,'#f0f6f2');for(let i=0;i<w/12;i++){R(X+i*12,Y+1,1,7,'#8fa8a4');R(X+i*12,Y+h-7,1,6,'#8fa8a4')}R(X+8,Y+8,w-16,h-16,'#0d2a30');for(let j=0;j<(h-30)/12;j++)for(let i=0;i<(w-22)/12;i++){const q=.62+j*.035+r()*.05;R(X+10+i*12,Y+22+j*12,11,11,shade('#5fa0a4',q))}R(X+8,Y+8,w-16,14,'#1f4a50');for(let i=0;i<(w-20)/12;i++)R(X+10+i*12,Y+9,11,12,shade('#3f7a80',.8+r()*.1));for(const a of[.33,.66])R(X+w*a|0,Y+22,5,h-32,'#1f3f58');R(X+w/2-14,Y+h/2+8,46,18,'#2a4a38');R(X+w/2-8,Y+h/2+4,30,26,'#2a4a38');R(X+w/2-4,Y+h/2+8,16,2,'#6a9a78');R(X+w-32,Y+4,3,24,'#c9cfd8');R(X+w-20,Y+4,3,24,'#c9cfd8');for(let i=0;i<4;i++)R(X+w-30,Y+9+i*5,11,2,'#8a9298')},
 /* a round table with a cloth to the floor and four chairs. Each keeps its own mess: plates, a candle, a glass on its side */
 dinner({R},X,Y,w,h){const v=(X/TS*3+Y/TS)%4|0,D='#0d0b10',o=(x,y,n,a,q)=>{R(x+4,y,n-8,a,q);R(x+2,y+2,n-4,a-4,q);R(x,y+5,n,a-10,q)};
  R(X+4,Y+h-5,w-6,7,'#0005');for(const[a,b]of[[1,5],[w-11,5],[1,h-17],[w-11,h-17]]){R(X+a-1,Y+b-1,12,13,D);R(X+a,Y+b,10,11,'#7a2836');R(X+a,Y+b,10,2,'#c09a4a')}
  o(X+4,Y+2,40,42,D);o(X+5,Y+3,38,40,'#a89f8c');for(let i=0;i<6;i++)R(X+9+i*6,Y+32,2,9-(i%5?0:3),'#847b6a');o(X+5,Y+3,38,31,'#ddd5c2');o(X+7,Y+4,34,27,'#ece6d6');
  for(const[a,b]of[[13,9],[28,9],[13,21],[28,21]].slice(v&1)){R(X+a-1,Y+b,9,6,'#a9b4b8');R(X+a,Y+b-1,7,8,'#a9b4b8');R(X+a,Y+b,7,5,'#fff');R(X+a+2,Y+b+1,3,2,v>1?'#8a4a34':'#c9d2d4')}
  R(X+22,Y+10,5,11,D);R(X+23,Y+13,3,7,'#f0ece0');R(X+23,Y+11,3,2,'#ffb03a');R(X+20,Y+20,9,2,'#c09a4a');if(v&1){R(X+12,Y+10,7,3,'#cfe0e8');R(X+8,Y+13,8,4,'#8a2430')}else R(X+35,Y+17,3,5,'#cfe0e8')},
 lustre({R,r},X,Y,w,h){R(X+4,Y+h-6,w-6,8,'#0006');R(X+2,Y+8,w-4,h-14,'#0d0b10');R(X+8,Y+3,w-16,h-6,'#0d0b10');R(X+4,Y+12,w-8,h-22,'#8a6a2c');R(X+10,Y+6,w-20,h-12,'#c09a44');R(X+18,Y+16,w-36,h-32,'#6a4e1e');for(let i=0;i<40;i++){const a=r()*w|0,b=r()*h|0;R(X+a,Y+b,3,4,i%3?'#cfe4f0':'#8fb0c8');R(X+a,Y+b,1,2,'#fff')}for(let i=0;i<8;i++){const u=i*Math.PI/4,a=w/2+Math.cos(u)*w*.38|0,b=h/2+Math.sin(u)*h*.36|0;R(X+a-3,Y+b-3,7,9,'#0d0b10');R(X+a-2,Y+b-2,5,4,'#e0b84a');R(X+a-1,Y+b-5,3,4,'#fff2c0')}},
 bar({R,B},X,Y,w,h){R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y-2,w,h,'#6b3f26');R(X+2,Y,w-4,8,'#a87444');for(let i=0;i<w/24;i++){R(X+3+i*24,Y+11,18,8,'#4a2a1a');const q=['#2f5a3c','#8a2430','#c9a04e'][i%3];R(X+7+i*24,Y-7,5,12,'#0d0b10');R(X+8+i*24,Y-4,3,8,q);R(X+15+i*24,Y,5,5,'#cfe0e8')}}});
const plank=({R,pick,r},X,Y,a,line,up)=>{for(let i=0;i<4;i++){const q=shade(pick(a),.95+r()*.1);if(up){R(X+i*6,Y,6,TS,q);R(X+i*6,Y,1,TS,line);if(r()<.3)R(X+i*6+1,Y+(r()*22|0),5,1,line)}else{R(X,Y+i*6,TS,6,q);R(X,Y+i*6,TS,1,line);if(r()<.3)R(X+(r()*22|0),Y+i*6+1,1,5,line)}}};
const carpet=({R,r},X,Y,a,b,c)=>{R(X,Y,TS,TS,a);for(let i=0;i<10;i++)R(X+(r()*23|0),Y+(r()*23|0),1,1,shade(a,r()<.5?.8:1.2));R(X+3,Y+4,5,2,b);R(X+15,Y+15,3,5,c);R(X+17,Y+3,2,2,c);R(X+5,Y+17,2,2,b)};
const parquet=({R,r},X,Y,x,y)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const u=(x+y+i+j)&1,a=X+i*12,b=Y+j*12;for(let k=0;k<3;k++){const q=shade(u?'#8a5c36':'#75492a',.92+r()*.14);u?R(a,b+k*4,12,4,q):R(a+k*4,b,4,12,q);u?R(a,b+k*4,12,1,'#4a2c18'):R(a+k*4,b,1,12,'#4a2c18')}}};
const wtile=({R},X,Y,W)=>{for(let j=0;j<4;j++)for(let i=0;i<2;i++)R(X+j*6,Y+10+i*5,5,4,shade(W,i?.92:1.12))};
const wood=({R},X,Y,W)=>{for(let i=0;i<4;i++){R(X+i*6,Y+10,5,10,shade(W,i%2?.94:1.08))}};
const wallpaper=({R},X,Y,W)=>{R(X,Y+10,TS,1,'#c9a04e');R(X+3,Y+13,18,6,shade(W,.8));R(X+4,Y+14,16,4,shade(W,1.12))};
const hatch=({R},x,y)=>{const X=x*TS-14,Y=y*TS-6;R(X-1,Y-1,54,34,'#0d0b10');R(X,Y,52,32,'#4a4d55');for(let i=0;i<13;i++){R(X+i*4,Y,2,3,i&1?'#15131a':'#d8a82e');R(X+i*4,Y+29,2,3,i&1?'#d8a82e':'#15131a')}for(let j=0;j<3;j++)for(let i=0;i<6;i++)R(X+5+i*8,Y+7+j*7,4,2,'#62666f');R(X+22,Y+14,8,4,'#c8302c')};
const puddle=({R},x,y,w,q)=>{R(x*TS-w,y*TS-3,w*2,8,q);R(x*TS-w+4,y*TS-6,w*2-8,13,q);R(x*TS-w+7,y*TS-3,w-4,1,shade(q,1.6))};
const lamp=({R,on},x,y,q='#ffe9a0')=>on(x,y,(X,Y)=>{R(X+7,Y-3,11,3,'#0d0b10');R(X+8,Y-3,9,2,'#5f646c');R(X+9,Y-1,7,6,q);R(X+10,Y+5,5,1,shade(q,.7))});
const pipes=({R,on},x,y,w,q='#6b5a52')=>on(x,y,(X,Y)=>{for(const a of[-1,5]){R(X,Y+a,w*TS,4,'#0d0b10');R(X,Y+a+1,w*TS,2,q);for(let i=0;i<w;i++)R(X+i*TS+10,Y+a-1,4,6,shade(q,1.35))}});
/* small things for the walls. Each is one tile wide and drawn at pixel X,Y */
const PIN={
 photo({R,B,tx,ty},X,Y){const k=pickAt(tx>>1,ty,8);if(k<5){B(X+3,Y-4,17,18,k&1?'#6b4630':'#c09a4a');portrait(R,X+6,Y-1,k)}else{B(X+1,Y-3,22,16,k&1?'#6b4630':'#c09a4a');scene(R,X+4,Y,16,k)}},
 keys({R,B},X,Y){B(X,Y-3,24,17,'#5f3c22');for(let j=0;j<2;j++)for(let i=0;i<3;i++){R(X+4+i*6,Y+j*6,5,5,'#33201a');if((i+j)%3)R(X+6+i*6,Y+1+j*6,2,4,'#ffd257')}},
 cloth({R},X,Y){R(X,Y-2,TS,1,'#d8d2c0');['#e8ecea','#8fb0c4'].forEach((q,i)=>{R(X+2+i*11,Y-1,9,13-i*3,'#0d0b10');R(X+3+i*11,Y-1,7,12-i*3,q)})},
 pans({R},X,Y){R(X,Y-2,TS,2,'#3a3a40');for(const[a,q]of[[3,'#8a8f98'],[13,'#c87a3a']]){R(X+a+3,Y,2,4,'#3a3a40');R(X+a-1,Y+3,10,9,'#0d0b10');R(X+a,Y+4,8,7,q)}},
 knives({R},X,Y){R(X+2,Y+1,20,3,'#3a3a40');for(let i=0;i<4;i++){R(X+4+i*5,Y-3,2,5,'#4a2c18');R(X+4+i*5,Y+3,3,8-i,'#cfd6d6')}},
 ham({R},X,Y){R(X+11,Y-4,2,5,'#8a8f98');R(X+6,Y,12,14,'#0d0b10');R(X+7,Y+1,10,12,'#a84a44');R(X+9,Y+3,4,6,'#d88a7a')},
 locker({R,B,up},X,Y){for(let i=0;i<2;i++){B(X+i*12,Y-7,12,22+(up>>1),'#5f7a80');for(let k=0;k<3;k++)R(X+3+i*12,Y-4+k*2,6,1,'#33464c');R(X+9+i*12,Y+4,1,3,'#d8b03a')}},
 coat({R},X,Y){R(X+2,Y-3,20,2,'#6b4630');R(X+5,Y-1,7,13,'#0d0b10');R(X+6,Y-1,5,12,'#7a262e');R(X+14,Y-1,6,10,'#0d0b10');R(X+15,Y-1,4,9,'#3a4a5a')},
 notice({R,B,tx,ty},X,Y){const k=pickAt(tx>>1,ty,4);if(k===1){B(X+3,Y-4,17,18,'#e8ecea');R(X+6,Y,11,1,'#3a5a7a');for(let i=0;i<4;i++)R(X+6,Y+3+i*2,11-i%2*4,1,'#8f9aa0');return}if(k===2){B(X+5,Y-3,15,15,'#d8d0b8');R(X+12,Y-1,1,6,'#22252c');R(X+9,Y+4,4,1,'#22252c');return}
  B(X+2,Y-3,20,16,'#a87a4a');if(k){R(X+4,Y,5,6,'#b8d0d8');R(X+10,Y+3,5,7,'#e8e2cf');R(X+16,Y-1,4,5,'#e0b8a8')}else{R(X+5,Y,6,8,'#e8e2cf');R(X+13,Y+1,6,5,'#ffd98a')}R(X+7,Y-1,2,2,'#c8302c');R(X+15,Y,2,2,'#c8302c')},
 pins({R},X,Y){for(let i=0;i<3;i++){R(X+3+i*7,Y-3,5,15,'#0d0b10');R(X+4+i*7,Y-2,3,5,'#f0ece0');R(X+4+i*7,Y+1,3,1,'#c8302c');R(X+3+i*7,Y+4,5,7,'#f0ece0')}},
 star({R},X,Y){R(X+2,Y-3,20,16,'#0d0b10');for(const[a,b,w,h]of[[11,-2,2,14],[5,4,14,2],[8,1,8,8]])R(X+a,Y+b,w,h,'#ff5ab0');R(X+10,Y+3,4,4,'#ffd2ea')},
 ring({R},X,Y){R(X+4,Y-4,16,16,'#0d0b10');R(X+5,Y-3,14,14,'#e8ecea');R(X+9,Y+1,6,6,'#0d0b10');for(const[a,b]of[[10,-3],[10,8],[5,2],[16,2]])R(X+a,Y+b,3,3,'#c8302c')},
 towel({R},X,Y){R(X+2,Y-3,20,2,'#8a8f98');R(X+4,Y-1,7,12,'#0d0b10');R(X+5,Y-1,5,11,'#e8ecea');R(X+5,Y+6,5,2,'#4a8a98');R(X+13,Y-1,7,9,'#0d0b10');R(X+14,Y-1,5,8,'#8fc4c8')},
 drape({R},X,Y){R(X,Y-7,TS,3,'#c09a4a');for(let i=0;i<4;i++){R(X+i*6,Y-4,6,17,i%2?'#7a1f2c':'#94303c');R(X+i*6,Y-4,1,17,'#4a141c')}R(X,Y+11,TS,2,'#c09a4a')},
 mirror({R,B},X,Y){B(X+3,Y-5,18,19,'#c09a4a');R(X+6,Y-2,12,13,'#5f7a88');R(X+8,Y-1,3,9,'#a8c4d0');R(X+13,Y+3,2,6,'#8fb0bc')},
 rope({R},X,Y){for(let i=0;i<4;i++){R(X+4+i*5,Y-6,2,19,'#a8885a');R(X+3+i*5,Y+5,4,4,'#6a5030')}},
 cask({R},X,Y){R(X+2,Y-6,20,20,'#0d0b10');R(X+3,Y-5,18,18,'#7a4e30');R(X+5,Y-3,14,14,'#93623e');R(X+3,Y,18,2,'#3a3a40');R(X+3,Y+7,18,2,'#3a3a40');R(X+11,Y+3,3,4,'#c9a04e')},
 moss({R},X,Y){for(let i=0;i<4;i++){R(X+2+i*5,Y-4+i%2*3,3,14-i%3*3,'#3f5a34');R(X+2+i*5,Y-4+i%2*3,1,9,'#5f8048')}},
 grate({R},X,Y){R(X+2,Y-2,20,14,'#0d0b10');for(let i=0;i<5;i++)R(X+4+i*4,Y-1,1,12,'#6a6e76')},
 gauge({R},X,Y){R(X+4,Y-4,16,16,'#0d0b10');R(X+5,Y-3,14,14,'#e8e2cf');R(X+11,Y-1,2,7,'#c8302c');R(X+7,Y+7,10,1,'#3a3a40')},
 shovel({R},X,Y){R(X+6,Y-6,2,14,'#8a6240');R(X+4,Y+6,6,7,'#6a6e76');R(X+15,Y-6,2,14,'#8a6240');R(X+13,Y+5,6,3,'#6a6e76')}};
/* a wall run gets a lamp near its middle and one of the room's own things on every other tile, except where the hidden key's hook is. '~' runs pipes along it */
const BASE={deep:true,sfx:'',links:[],cost:{},lit:[],glows:[],tree:[-9,-9],power:'',loop:'',flat(){},
 festive({R},wreath){for(const[,x,y,n]of this.runs)if(n>2&&!hookOn(x+(n>5?1:0),y))wreath((x+(n>5?1:0))*TS+12,y*TS+15)},
 hang(K){for(const[m,x,y,n]of this.runs){const a=this.pins[m]||[],mid=n>>1;if(a[0]==='~'&&n>1)pipes(K,x,y,n,this.pipe||'#6b5a52');const l=a.filter(q=>q!=='~');
  for(let i=0;i<n;i++)if(i===mid&&n>1)lamp(K,x+i,y,this.bulb);else if(l.length&&!K.slant(x+i,y)&&(i&1)===((mid+1)&1)&&(a[0]!=='~'||i%4===((mid+1)&3))&&!hookOn(x+i,y))(K.pin||K.on)(x+i,y,(X,Y)=>PIN[l[(i>>1)%l.length]](K,X,Y))}},
 furn(K){for(const[k,x,y,w,h]of this.f)FURN[k](K,x*TS,y*TS,w*TS,h*TS)}};
