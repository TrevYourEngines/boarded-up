/* ===== The labs, floors 26 to 30, under the hotel. tubes: test tubes as x, y, w, h in tiles, and 1 for one that was already empty. They sit on O tiles and open while you fight: see 303-play-labs.js ===== */
/* three by five digits for the numbers on tubes and drawers */
const DIG=['7b6f','2492','73e7','73cf','5bc9','79cf','79ef','7249','7bef','7bcf'].map(q=>parseInt(q,16));
const digits=(R,n,x,y,q)=>{const t=String(n).padStart(2,'0');for(let k=0;k<2;k++)for(let i=0;i<15;i++)if(DIG[+t[k]]>>14-i&1)R(x+k*4+i%3,y+(i/3|0),1,1,q)};
Object.assign(FURN,{
 /* what a tube stands on. It stays, flat, when the tube is gone */
 socket({R},X,Y,w,h){R(X+1,Y+2,w-2,h-3,'#1c2628');R(X+2,Y+3,w-4,h-5,'#3a4a4c');for(let i=0;i<w/8-1;i++)R(X+5+i*8,Y+4,4,2,i&1?'#1c2628':'#c8a02e');R(X+7,Y+8,w-14,h-13,'#141c1e');for(let i=0;i<(w-20)/6;i++)R(X+10+i*6,Y+10,2,h-17,'#2a3638')},
 /* twenty cold drawers in two rows, numbered on from the block before */
 drawers({R},X,Y,w,h){R(X+3,Y+h-2,w,6,'#0006');R(X,Y-14,w,h+13,'#0d0b10');R(X+1,Y-13,w-2,7,'#c4d0d0');R(X+1,Y-13,w-2,1,'#e8f0ee');const n=Y>8*TS?21:1;for(let j=0;j<2;j++)for(let i=0;i<10;i++){const a=X+1+i*12-(i>8?1:0),b=Y-6+j*14;R(a,b,11,13,'#7f9292');R(a,b,11,1,'#a8baba');R(a,b+12,11,1,'#4a5a5c');R(a+3,b+9,5,1,'#2a3436');digits(R,n+j*10+i,a+2,b+3,'#1a2426')}
  /* one was pushed open from the inside */
  if(n>1){R(X+37,Y+8,12,14,'#0d0b10');R(X+38,Y+9,10,3,'#10181a');R(X+37,Y+12,12,14,'#0d0b10');R(X+38,Y+13,10,12,'#8fa2a2');R(X+38,Y+13,10,1,'#c4d0d0')}},
 optable({R},X,Y,w,h){R(X+3,Y+h-2,w-4,6,'#0006');R(X+w/2-9,Y+8,18,14,'#0d0b10');R(X+w/2-8,Y+9,16,12,'#4a5658');R(X,Y-2,w,15,'#0d0b10');R(X+1,Y-1,w-2,11,'#b4c2c2');R(X+1,Y-1,w-2,2,'#e0eaea');R(X+3,Y+1,14,7,'#e8ecea');for(const a of[24,48]){R(X+a,Y-2,4,14,'#6b4630');R(X+a+1,Y+4,2,3,'#d8d0b8')}if(CFG.blood){R(X+31,Y+2,12,4,'#6a2220');R(X+36,Y+6,4,4,'#6a2220')}},
 beds({R},X,Y,w,h){for(let i=0;i<w/24;i++){const x=X+i*24;R(x+4,Y+h-3,19,5,'#0005');R(x+1,Y-4,22,h+2,'#0d0b10');R(x+2,Y-3,20,h,'#c4d0d0');R(x+4,Y,16,13,'#eef4f2');R(x+4,Y+15,16,h-22,i?'#8fb4ac':'#9ab0c0');R(x+4,Y+15,16,3,'#e0eaea');R(x+2,Y-3,20,2,'#7f9292');for(const b of[26,44])R(x+2,Y+b,20,3,'#7a5a3e');R(x+2,Y+h-6,20,3,'#7f9292')}},
 files({R},X,Y,w,h){R(X+3,Y+h-2,w-3,5,'#0006');for(let i=0;i<w/24;i++){const x=X+i*24;R(x,Y-12,24,h+11,'#0d0b10');R(x+1,Y-11,22,h+9,'#5f706a');R(x+1,Y-11,22,2,'#8fa29a');for(let j=0;j<2;j++){R(x+3,Y-7+j*13,18,11,'#4a5a54');R(x+3,Y-7+j*13,18,1,'#7a8e86');R(x+8,Y-3+j*13,8,3,'#e8e2cf');R(x+10,Y+1+j*13,4,1,'#c8ccd0')}}R(X+8,Y-15,14,4,'#d8cfae');R(X+29,Y-14,16,3,'#e8e2cf');R(X+31,Y-17,12,3,'#c9b27a')},
 trolley({R},X,Y,w,h){R(X+3,Y+h-3,w-3,6,'#0006');R(X,Y,w,h-3,'#0d0b10');R(X+1,Y+1,w-2,h-5,'#8fa2a2');R(X+1,Y+1,w-2,2,'#c4d0d0');for(let j=0;j<h/24;j++){R(X+4,Y+6+j*24,6,9,'#0d0b10');R(X+5,Y+7+j*24,4,7,j&1?'#8fe8b0':'#d8d0b8');R(X+13,Y+8+j*24,7,2,'#e8f0ee');R(X+13,Y+12+j*24,5,1,'#5a686a')}},
 console2({R},X,Y,w,h){R(X+3,Y+h-2,w-3,6,'#0006');R(X,Y-4,w,h+3,'#0d0b10');R(X+1,Y-3,w-2,h-7,'#4a5a5e');R(X+1,Y-3,w-2,2,'#7a8e92');R(X+1,Y+h-9,w-2,7,'#2c383a');for(let i=0;i<w/24;i++){const a=X+i*24;R(a+3,Y-11,18,14,'#0d0b10');R(a+4,Y-10,16,11,'#10302a');for(let k=0;k<4;k++)R(a+5+k*4,Y-4-(k*5+i*3)%5,3,1,'#5dffb0');R(a+4,Y+7,3,3,'#c8302c');R(a+10,Y+7,3,3,'#ffd257');R(a+16,Y+7,3,3,'#5dff8a')}},
 pump({R},X,Y,w,h){R(X+3,Y+h-4,w,8,'#0006');R(X,Y-6,w,h+4,'#0d0b10');R(X+1,Y-5,w-2,h+2,'#3f5654');R(X+1,Y-5,w-2,3,'#6a8a86');for(const a of[4,26]){R(X+a,Y,18,27,'#0d0b10');R(X+a+1,Y+1,16,25,'#1f6a4c');R(X+a+1,Y+1,4,25,'#8fe8b0');for(let i=0;i<4;i++)R(X+a+7+i%2*4,Y+5+i*5,2,2,'#bff6d0')}R(X+4,Y+31,w-8,10,'#28383a');for(let i=0;i<3;i++)R(X+8+i*12,Y+34,5,4,['#5dff8a','#ffd257','#ff5a4a'][i])},
 onair({R},X,Y,w,h){R(X+3,Y+h-2,w-3,6,'#0006');R(X,Y-3,w,h+2,'#0d0b10');R(X+1,Y-2,w-2,h-6,'#7a5a3e');R(X+1,Y-2,w-2,2,'#a87a50');R(X+1,Y+h-8,w-2,6,'#4a3424');R(X+4,Y+2,18,11,'#1c2026');R(X+6,Y+4,6,5,'#ffb14a');R(X+15,Y+4,4,4,'#5dff8a');R(X+27,Y+3,13,10,'#e8e2cf');for(let i=0;i<4;i++)R(X+29,Y+5+i*2,i%2?7:9,1,'#7a766a');R(X+23,Y-12,2,16,'#c8ccd0');R(X+20,Y-19,8,9,'#0d0b10');R(X+21,Y-18,6,7,'#9aa2aa')}});
Object.assign(PIN,{
 /* a lit X-ray, and it is not quite a person */
 xray({R},X,Y){R(X+2,Y-4,20,18,'#0d0b10');R(X+3,Y-3,18,16,'#b8dcd8');R(X+5,Y-2,14,14,'#1c3a40');R(X+10,Y-1,4,4,'#cfeaea');R(X+11,Y+3,2,8,'#8fbabc');for(let i=0;i<3;i++)R(X+7,Y+4+i*2,10,1,'#8fbabc');R(X+16,Y+3,2,8,'#cfeaea')},
 screen({R,tx},X,Y){R(X+1,Y-4,22,16,'#0d0b10');R(X+2,Y-3,20,14,'#10302a');for(let i=0;i<9;i++)R(X+4+i*2,Y+5-[0,0,5,-3,1,0,0,4,0][(i+tx)%9],2,1,'#5dffb0')},
 warn({R},X,Y){R(X+4,Y-4,16,16,'#0d0b10');R(X+5,Y-3,14,14,'#d8b02e');R(X+10,Y-1,4,6,'#1a181e');R(X+10,Y+7,4,2,'#1a181e')},
 mask({R},X,Y){R(X+3,Y-3,18,2,'#8a9298');R(X+5,Y-1,6,14,'#0d0b10');R(X+6,Y-1,4,13,'#d8b83a');R(X+13,Y,8,9,'#0d0b10');R(X+14,Y+1,6,7,'#3a4648');R(X+14,Y+2,2,3,'#a8d8d0');R(X+18,Y+2,2,3,'#a8d8d0');R(X+16,Y+6,2,3,'#7a8688')}});
const LAB={...BASE,lab:true,under:1,way:'stairs down',dark:.52,bulb:'#d8fff0',trim:'#8a9a9a',types:['patient','patient','soldier','nurse'],pins:[['warn','xray'],['screen','notice'],['xray','warn'],['notice']],walls:['#8fa29a','#7f9692','#8a9c9c','#94a298'],mini:['#7a948c','#6a8a86','#7a8e94','#8a9a8e'],pipe:'#6a8a80',
 wall({R},rb,X,Y,W){wtile({R},X,Y,W);R(X,Y+15,TS,2,rb&1?'#c87a3a':'#3f8a6a')},
 floor(K,rm,X,Y){rm%2?slab(K,X,Y,['#5c6a6a','#586666','#606e6e'],'#3a4646'):tiles(K,X,Y,12,'#a8b6b0','#98a8a2','#72827e')}};
/* yellow and black stripes along a line of floor, in tiles */
const stripes=({R},x,y,w)=>{for(let i=0;i<w*3;i++)R(x*TS+i*8,y*TS,8,4,i&1?'#26241c':'#b8942c')};
const LABS=[
 {...LAB,key:'l1',name:'Decontamination',crowd:.42,f:[['trolley',5,12,1,3],['socket',13,12,2,1]],tubes:[[13,12,2,1,1]],pins:[['warn','mask'],['~','warn'],['locker','mask']],
  floor(K,rm,X,Y){rm===1?tiles(K,X,Y,8,'#b8cac6','#9ab0ac','#6f8682'):LAB.floor(K,0,X,Y)},
  flat(K){const{R}=K;stripes(K,3.3,7.7,3.4);for(const[x,y]of[[7,10],[7.6,14]]){R(x*TS,y*TS,20,20,'#4a5e5c');for(let i=0;i<6;i++)R(x*TS+3,y*TS+3+i*3,14,1,'#1e2c2c')}puddle({R},4.4,15.9,14,'#7a9a98')}},
 {...LAB,key:'l2',name:'Tube hall',crowd:.52,f:[['socket',5,5,2,1],['socket',10,6,2,1],['socket',15,5,2,1],['socket',5,10,2,1],['socket',10,10,2,1],['socket',15,10,2,1],['console2',5,18,3,1],['pump',15,18,2,2]],tubes:[[5,5,2,1],[10,6,2,1],[15,5,2,1],[5,10,2,1],[10,10,2,1],[15,10,2,1]],pins:[['screen','warn'],['xray','notice'],['~','gauge']],
  flat(K){for(const x of[4,14.6])stripes(K,x,8,4.4);puddle(K,12.6,12.4,22,'#4f8a70')}},
 {...LAB,key:'l3',name:'Cold storage',crowd:.4,types:['patient','patient','nurse','office'],dark:.5,f:[['drawers',5,6,5,1],['drawers',5,10,5,1],['optable',6,18,3,1],['beds',16,13,2,3],['files',16,5,3,1]],pins:[['notice','warn'],['notice','photo'],['xray','towel'],['xray','screen']],walls:['#8a9ca4','#94907f','#8fa29a','#7f9692'],
  floor(K,rm,X,Y){rm===1?plank(K,X,Y,['#6f6656','#6a6152','#746b5b'],'#453d32'):rm===0?slab(K,X,Y,['#74868c','#6e8086','#7a8c92'],'#4c5c62'):LAB.floor(K,0,X,Y)},
  flat(K){const{R}=K;R(7*TS+4,20.4*TS,18,18,'#4a5e5c');for(let i=0;i<5;i++)R(7*TS+7,20.4*TS+3+i*3,12,1,'#1e2c2c');puddle(K,10.2,8.6,16,'#a8c4cc')}},
 {...LAB,key:'l4',name:'Containment',first:7,crowd:.5,types:['patient','soldier','patient','cop'],f:[['socket',9,9,2,1],['socket',16,9,2,1],['socket',9,15,2,1],['socket',16,15,2,1],['console2',12,16,3,1]],tubes:[[9,9,2,1],[16,9,2,1],[9,15,2,1],[16,15,2,1]],pins:[['warn','notice'],['screen','grate'],['grate','xray']],
  floor(K,rm,X,Y){rm?tiles(K,X,Y,12,'#8f9e9a','#82928e','#5f706c'):slab(K,X,Y,['#525e60','#4e5a5c','#566264'],'#333e40')},
  flat(K){for(const[x,y]of[[9,5.7],[15,5.7],[12,19.1]])stripes(K,x,y,3)}},
 {...LAB,key:'l5',name:'Test chamber',first:11,way:'stairs up',crowd:.4,roomy:1,mic:[26,13.6],f:[['socket',8,8,2,2],['socket',17,8,2,2],['socket',8,15,2,2],['socket',17,15,2,2],['console2',12,12,2,1],['onair',25,12,2,1]],tubes:[[8,8,2,2],[17,8,2,2],[8,15,2,2],[17,15,2,2]],pins:[['warn','screen'],['photo','notice']],walls:['#7f9692','#8f8470'],mini:['#6a8a86','#8a7a5e'],glows:[['#ffb14a',25.6,12.2,40,.2]],
  floor(K,rm,X,Y){rm?carpet(K,X,Y,'#5a4a42','#66554a','#4e4039'):slab(K,X,Y,['#5a686a','#566466','#5e6c6e'],'#39464a')},
  flat(K){const{g}=K;for(const[r,q,w]of[[196,'#b8942c',3],[62,'#b8942c',3],[56,'#3a4648',2]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.ellipse(13.5*TS,12.5*TS,r,r,0,0,TAU);g.stroke()}}}];
