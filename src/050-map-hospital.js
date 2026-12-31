/* ===== The hospital ===== */
Object.assign(MAPS.hospital,{walls:['#80664a','#6f8682','#6a6e74','#7d5f50'],blood:[[10.5,10.6],[16,4.6],[5,19.6],[21.5,18.8]],
floor({g,R,B,gift,pick,r,X_,on,power},rm,X,Y,x,y){
   if(rm===0){for(let i=0;i<4;i++){const v=pick(['#6b4a30','#64452c','#704e33','#6f4c2e']);R(X,Y+i*6,TS,6,v);R(X,Y+i*6,TS,1,shade(v,1.1));R(X,Y+i*6+5,TS,1,'#4a321f');R(X+((x*7+i*11+y*5)%20),Y+i*6,1,5,'#4a321f')}
    if(r()<.3)R(X+(r()*18|0),Y+(r()*20|0),4,1,'#7f5c3e')}
   else if(rm===1){for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=(i+j)&1?'#7e8f8d':'#8c9d9a';R(X+i*12,Y+j*12,12,12,v);R(X+i*12,Y+j*12,12,1,'#a3b2ae');R(X+i*12+11,Y+j*12,1,12,'#63726f')}
    if(r()<.2){let a=X+4+(r()*12|0),b=Y+3;for(let i=0;i<9;i++){R(a,b+i*2,1,2,'#4c5956');a+=(r()*3|0)-1}}}
   else if(rm===2){R(X,Y,TS,TS,pick(['#5a5e63','#565a5f','#5e6267']));R(X,Y,TS,1,'#666a70');R(X,Y+23,TS,1,'#44484c');R(X+23,Y,1,TS,'#44484c');for(let i=0;i<4;i++)R(X+(r()*23|0),Y+(r()*23|0),1,1,'#73787d')}
   else{R(X,Y,TS,TS,pick(['#4f4b48','#4c4845','#53504c']));for(let i=0;i<6;i++)R(X+(r()*23|0),Y+(r()*23|0),1,1,pick(['#67625d','#3a3734']))}
},
wall({g,R,B,gift,pick,r,X_,on,power},rb,X,Y,W){
    if(rb>1)for(let j=0;j<2;j++){R(X,Y+13+j*4,TS,1,shade(W,.72));R(X+(j?6:16),Y+10+j*4,1,3,shade(W,.72))}
    else if(rb===0){for(let j=0;j<4;j++)R(X+j*6+2,Y+10,1,10,shade(W,.8));R(X,Y+15,TS,1,shade(W,1.2))}
    else for(let j=0;j<4;j++)for(let i=0;i<2;i++)R(X+j*6,Y+10+i*5,5,4,shade(W,i?.95:1.12));
},
flat({g,R,B,gift,pick,r,X_,on,power}){
  {const X=5*TS,Y=13*TS+14,M=X_?'#8e2b2a':'#5c3440',N=X_?'#e8dcc0':'#a88a5c'; /* lobby runner */
   R(X,Y,132,36,shade(M,.6));R(X+1,Y+1,130,34,M);R(X+4,Y+4,124,28,N);R(X+5,Y+5,122,26,shade(M,1.12));for(let i=0;i<7;i++){const a=X+15+i*17;R(a-1,Y+13,3,9,N);R(a-4,Y+16,9,3,N);if(X_){R(a-3,Y+14,1,1,N);R(a+3,Y+14,1,1,N);R(a-3,Y+20,1,1,N);R(a+3,Y+20,1,1,N)}}
   for(let i=0;i<9;i++){R(X-2,Y+2+i*4,2,2,N);R(X+132,Y+2+i*4,2,2,N)}}
  {for(const[y,q]of[[4.6*TS,'#b8564c'],[4.6*TS+5,'#4c86a8']]){R(3*TS,y,10*TS,2,q)}R(7.6*TS,4.6*TS+2,2,0,'#0000'); /* ward guide lines, drain */
   for(const[x,y]of[[4.3,10],[11.2,9.2]]){R(x*TS,y*TS,14,14,'#55625f');for(let i=0;i<5;i++)R(x*TS+2,y*TS+2+i*2.5,10,1,'#2e3836')}
   for(let i=0;i<6;i++)R(4*TS+i*2,9.4*TS+i,3,1,'#5f6d6a')}
  {const X=17*TS-9,Y=6*TS-8,w=138,h=92; /* armory hazard box around the crates */
   for(let i=0;i<w;i+=8){R(X+i,Y,5,3,'#c79a2c');R(X+i,Y+h,5,3,'#c79a2c')}for(let i=0;i<h;i+=8){R(X,Y+i,3,5,'#c79a2c');R(X+w,Y+i,3,5,'#c79a2c')}
   for(let i=0;i<30;i++){const a=15*TS+r()*200|0,b=9.6*TS+r()*50|0;R(a,b,2,1,pick(['#b8923a','#8f7128']))}
   R(15.2*TS,10*TS,30,2,'#7d8288');R(15.2*TS+28,10*TS-4,2,10,'#7d8288')}
  {for(const x of[14.6,18.6,22.6])R(x*TS,13.4*TS,3,48,'#a39a84'); /* garage bays, tire marks, oil */
   for(const x of[16.1,19.6])for(let i=0;i<26;i++)R(x*TS+(i>>3),18.4*TS+i*2,7,1,'#383431');
   for(const[x,y,w]of[[17.4,19.5,16],[21.4,14.8,10],[15.4,15.4,8]]){R(x*TS-w,y*TS-3,w*2,7,'#282524');R(x*TS-w+3,y*TS-5,w*2-6,11,'#282524');R(x*TS-w+5,y*TS-3,w>>1,1,'#4a5568');R(x*TS-2,y*TS+2,w>>1,1,'#5a4668')}
   R(23*TS,19*TS,20,20,'#35322f');for(let i=0;i<5;i++)R(23*TS+2,19*TS+2+i*4,16,1,'#6d6862')}
},
furn({g,R,B,gift,pick,r,X_,on,power}){
 {const X=6*TS,Y=16*TS; /* reception desk */
  R(X+3,Y+45,95,7,'#0006');mass(R,X,Y+2,96,27,16,'#a06d42',{front:'#5f3c22'});doors(R,X+3,Y+32,90,12,5,'#744c2e');for(const b of[11,20])R(X+2,Y+b,92,1,'#8a5a34');
  R(X+12,Y+18,24,4,'#0004');R(X+19,Y+11,10,7,'#0d0b10');R(X+20,Y+12,8,5,'#5a6272');R(X+10,Y-10,28,23,'#0d0b10');R(X+11,Y-9,26,5,'#6a7484');R(X+11,Y-9,26,1,'#a4aebc');R(X+11,Y-4,26,16,'#3a4150');R(X+13,Y-3,22,13,'#0d0b10');R(X+14,Y-2,20,11,'#1a4a44');for(let i=0;i<4;i++)R(X+16,Y+i*3-1,6+(i*5)%9,1,'#57d8a8');pane(R,X+14,Y-2,20,11);R(X+33,Y+10,2,1,'#5dff8a');
  R(X+12,Y+19,24,8,'#0d0b10');R(X+13,Y+20,22,4,'#d8d3c4');R(X+13,Y+24,22,2,'#8f8b7e');for(let i=0;i<10;i++)R(X+14+i*2,Y+21,1,1,'#8f8b7e');for(let i=0;i<9;i++)R(X+15+i*2,Y+23,1,1,'#8f8b7e');
  R(X+45,Y+22,14,2,'#0004');R(X+44,Y+12,14,11,'#e8e2cf');R(X+47,Y+14,8,1,'#8a8577');R(X+47,Y+17,9,1,'#8a8577');R(X+52,Y+18,12,9,'#d8d0b8');
  if(!X_){R(X+75,Y+21,17,3,'#0005');mass(R,X+73,Y+4,17,8,8,'#c23b2c');R(X+71,Y,21,6,'#0d0b10');R(X+72,Y+1,19,3,'#8a2a20');R(X+72,Y+1,19,1,'#e0685a');R(X+72,Y+4,5,2,'#8a2a20');R(X+86,Y+4,5,2,'#8a2a20');R(X+77,Y+9,9,9,'#0d0b10');R(X+78,Y+10,7,7,'#f0e6d0');R(X+80,Y+12,3,3,'#c23b2c')}else{R(X+3,Y+30,90,2,'#2f6b3c');for(let i=0;i<11;i++)R(X+6+i*8,Y+31,2,2,XC[i%5])}}
 for(let i=0;i<2;i++){const X=6*TS+1+i*48,Y=6*TS+3; /* hospital beds, about 1.4 people long, each with a cabinet and a drip */
  const q=X_?i?'#2f7a48':'#b8352f':i?'#6f9aa8':'#7fae9c';uprightBed(R,X,Y-1,22,49,q,{frame:'#a8b4b6',metal:1,v:X_?0:i});
  if(CFG.blood){g.fillStyle='#7a1f1ccc';g.fillRect(X+9,Y+23,7,4);g.fillRect(X+7,Y+25,4,3)}if(X_)gift(X+7,Y+26,9,8,i?'#c8302c':'#e8c04a',i?'#ffd257':'#2f7a48');
  R(X+28,Y+24,19,4,'#0005');mass(R,X+26,Y-1,18,12,13,'#c3cccb',{front:'#7f8c8e'});doors(R,X+28,Y+13,15,6,1,'#9aa6a8','#e8f0ee');doors(R,X+28,Y+19,15,6,1,'#9aa6a8','#e8f0ee');
  if(i){R(X+28,Y-8,14,14,'#0d0b10');R(X+29,Y-7,12,3,'#8a929c');R(X+29,Y-7,12,1,'#c4ccd4');R(X+29,Y-4,12,9,'#3a4150');R(X+30,Y-3,10,7,'#12302c');R(X+31,Y+1,3,1,'#57d8a8');R(X+34,Y-1,1,3,'#57d8a8');R(X+35,Y+1,4,1,'#57d8a8')}else{R(X+30,Y+3,4,5,'#e8e2cf');R(X+37,Y+4,3,4,'#d88a3a');R(X+37,Y+3,3,1,'#f0f3ec')}
  const D='#0d0b10';R(X+30,Y+45,12,3,'#0005');for(const a of[29,39])R(X+a,Y+42,4,4,D),R(X+a+1,Y+43,2,2,'#4a5058');R(X+30,Y+39,12,4,D);R(X+31,Y+40,10,2,'#8a929c');R(X+34,Y+15,4,26,D);R(X+35,Y+15,2,26,'#c9cfd8');R(X+35,Y+15,1,26,'#fff');R(X+29,Y+13,14,4,D);R(X+30,Y+14,12,2,'#c9cfd8');R(X+28,Y+16,8,12,D);R(X+29,Y+17,6,10,'#cfe4ea');R(X+29,Y+17,1,10,'#fff');R(X+29,Y+21,6,6,i?'#8fc0d0':'#b8473f');R(X+31,Y+27,1,7,i?'#8fc0d0':'#b8473f')}
 {const X=17*TS,Y=6*TS; /* weapon crates */
  R(X+2,Y+68,118,6,'#0005');
  const cr=(x,y,w,h,c)=>{const d=h*.66|0,f=h-d-2;mass(R,X+x,Y+y-4,w,d+3,f,c);for(let i=9;i<w-4;i+=9){R(X+x+i,Y+y-2,1,d,shade(c,.72));R(X+x+i+1,Y+y-2,1,d,shade(c,1.15));R(X+x+i,Y+y+d+1,1,f-2,shade(c,.42))}for(const a of[2,w-6]){R(X+x+a,Y+y-3,4,d+1,shade(c,.7));R(X+x+a,Y+y-3,1,d+1,shade(c,1.3));R(X+x+a,Y+y+d,4,f-1,shade(c,.46));for(const b of[-1,d-4])R(X+x+a+1,Y+y+b,2,2,'#c7a24a')}R(X+x+(w>>1)-6,Y+y+d+1,12,4,'#0d0b10');R(X+x+(w>>1)-5,Y+y+d+2,10,1,'#c9b48a');R(X+x+8,Y+y+d+f-3,7,1,'#d8d0a0')};
  const lies=(G,x,y)=>{g.save();g.filter='none';g.globalAlpha=.4;const s=mkc(G.width,G.height),q=s.getContext('2d');q.drawImage(G,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#000';q.fillRect(0,0,G.width,G.height);g.drawImage(s,x+1,y+2);g.restore();g.drawImage(G,x,y)};
  cr(0,2,58,34,'#6d7440');cr(60,0,58,36,'#7a6a3c');cr(2,36,40,34,'#7a6a3c');cr(44,36,40,34,'#5f6a3c');cr(86,38,32,32,'#6d7440');
  lies(gunS.ar,X+16,Y+6);lies(gunS.lmg,X+76,Y+7);lies(gunS.pump,X+50,Y+42);if(X_){gift(X+10,Y+42,20,16,'#2f7a48','#ffd257');gift(X+93,Y+44,17,15,'#c8302c','#f6f4ee')}}
 {const X=17*TS,Y=16*TS+7; /* wrecked car, seen from above like the ranger's truck, with spare tires and a tool chest */
  const I='#0d0b10',c='#5f7f96';R(X+3,Y+37,72,6,'#0006');for(const a of[7,49]){R(X+a,Y+23,17,17,I);R(X+a+2,Y+25,13,13,'#24262b');R(X+a+2,Y+25,13,1,'#4a4d55');R(X+a+5,Y+28,7,7,'#8a9298');R(X+a+7,Y+30,3,3,'#3a4048')}
  /* the body: a hood, a cabin with a cracked windshield, a trunk, then the side with its doors */
  R(X-1,Y+4,75,26,I);R(X+1,Y+2,71,30,I);R(X,Y+5,73,13,c);R(X+1,Y+3,70,3,shade(c,1.25));R(X+1,Y+3,70,1,shade(c,1.6));R(X,Y+17,73,1,shade(c,1.55));R(X,Y+18,73,11,shade(c,.68));R(X,Y+19,73,1,shade(c,.45));R(X+1,Y+29,71,2,shade(c,.4));R(X+3,Y+7,14,9,shade(c,1.12));R(X+3,Y+15,14,1,shade(c,.7));R(X+60,Y+7,10,9,shade(c,1.12));
  R(X+18,Y-11,40,29,I);R(X+22,Y-13,32,3,I);R(X+23,Y-12,30,12,shade(c,1.2));R(X+23,Y-12,30,1,shade(c,1.7));R(X+23,Y-1,30,1,shade(c,1.5));R(X+19,Y-7,4,24,'#27394a');R(X+19,Y-7,4,8,'#4a6a80');R(X+53,Y-7,4,24,'#1c2a36');
  R(X+24,Y+1,28,15,I);for(const a of[24,39]){R(X+a,Y+2,13,14,'#1c2a36');for(let i=0;i<9;i++)R(X+a+9-i*.7,Y+4+i,2,1,'#4a6a80')}for(const[a,b]of[[27,5],[29,7],[31,6],[30,9],[33,11],[28,11]])R(X+a,Y+b,2,1,'#dfeef6');R(X+30,Y+4,1,10,'#dfeef6');
  for(const a of[23,38,53])R(X+a,Y+19,1,11,shade(c,.4));for(const a of[33,47])R(X+a,Y+21,4,1,'#cfd8dd');R(X-1,Y+19,4,5,'#f0dc9a');R(X-1,Y+19,4,1,'#fff');R(X+70,Y+19,3,5,'#c8402f');R(X-3,Y+26,9,4,I);R(X-2,Y+27,7,2,'#aab2ba');R(X+67,Y+26,9,4,I);R(X+68,Y+27,7,2,'#aab2ba');
  for(const[a,b,l,t]of[[6,11,8,4],[8,10,4,6],[61,9,6,3],[26,24,7,4],[42,27,5,2]])R(X+a,Y+b,l,t,'#8a4f2a');R(X+8,Y+11,4,1,'#b87844');
  /* spare tires and a tool chest */
  R(X+78,Y+40,20,5,'#0006');for(let i=0;i<3;i++){const b=Y+29-i*7;R(X+77,b,20,11,I);R(X+78,b+1,18,9,'#26252c');R(X+79,b+1,16,2,'#4f4d58');for(let k=0;k<6;k++)R(X+80+k*3,b+5,1,4,'#15141a')}R(X+82,Y+16,10,3,I);R(X+84,Y+17,6,1,'#5a5862');
  mass(R,X+77,Y-11,19,9,16,'#c2453a');R(X+82,Y-9,9,4,I);R(X+83,Y-8,7,1,'#cfd8dd');for(let i=0;i<2;i++)doors(R,X+79,Y+1+i*6,16,6,1,'#a8362c','#e8e2cf');
  if(X_){for(let i=0;i<14;i++)R(X+18+i*3,Y-19+(i&1)*2,3,7,i%3?'#2f7a48':'#1f4a2b');R(X+14,Y-16,5,3,'#6b4a2c');R(X+27,Y-19,2,19,'#d8c9a0');R(X+46,Y-19,2,19,'#d8c9a0')}}
},
hang({g,R,B,gift,pick,r,X_,on,power}){
 on(3,2,(X,Y)=>{B(X+2,Y-3,20,16,'#dfe6e2');R(X+11,Y-2,1,13,'#9aa6a2');R(X+5,Y+3,4,1,'#c23b2c');R(X+6,Y+2,2,3,'#c23b2c')});
 on(6,2,(X,Y)=>{B(X+5,Y-3,15,17,'#eef0e6');R(X+11,Y-1,3,3,'#22252c');for(let i=0;i<3;i++)R(X+8+i,Y+4+i*3,9-i*2,1,'#4a4f5a')});
 on(8,2,(X,Y)=>{B(X+5,Y-2,13,13,'#e8e6da');R(X+11,Y,1,5,'#22252c');R(X+11,Y+4,4,1,'#22252c')});
 on(10,2,(X,Y)=>{R(X-2,Y,46,1,'#c9cfd8');for(let i=0;i<9;i++)R(X-1+i*5,Y+1,5,14,i&1?'#7fb0a8':'#93c2ba')});
 on(15,2,(X,Y)=>{B(X+4,Y-2,16,13,'#e0b02e');R(X+11,Y+1,2,5,'#1a1a20');R(X+11,Y+7,2,2,'#1a1a20')});
 on(17,2,(X,Y)=>{R(X-1,Y+1,26,13,'#3a3230');R(X-1,Y+1,26,1,'#5f5048');for(let i=0;i<4;i++){R(X+2+i*6,Y+2,2,11,'#6b7280');R(X+2+i*6,Y+9,3,4,'#7a4a26')}});
 on(19,2,(X,Y)=>{B(X+3,Y-3,38,17,'#c9b98c');R(X+7,Y,12,9,'#9fae7a');R(X+21,Y+2,14,8,'#8aa4b8');R(X+12,Y+4,16,1,'#a33327');R(X+27,Y+3,3,3,'#c8302c')});
 on(22,2,(X,Y)=>{for(let j=0;j<2;j++){R(X-1,Y+5+j*8,48,2,'#4a4038');for(let i=0;i<7;i++)R(X+1+i*6,Y+1+j*8,5,4,['#6d7440','#8a6a34','#5a5f66'][(i+j)%3])}});
 on(3,12,(X,Y)=>{B(X+2,Y-3,38,17,'#9c7448');for(const[a,b,w,q]of[[5,0,8,'#e8e2cf'],[15,2,7,'#d8c98a'],[24,0,10,'#e8e2cf'],[8,8,9,'#b8d0d8'],[28,7,7,'#e0b8a8']]){R(X+a,Y+b,w,5,q);R(X+a+1,Y+b,1,1,'#c23b2c')}});
 on(5,12,(X,Y)=>{B(X+4,Y-3,26,16,'#b8923a');R(X+7,Y,20,10,'#4a6a7c');R(X+7,Y+6,20,4,'#3f5a3a');R(X+20,Y+1,4,3,'#e8d8a0')});
 on(9,12,(X,Y)=>{B(X+5,Y-2,14,13,'#d8d0b8');R(X+12,Y,1,5,'#22252c');R(X+9,Y+4,4,1,'#22252c')});
 on(10,12,(X,Y)=>{B(X+5,Y-2,30,15,'#5f3c22');for(let j=0;j<2;j++)for(let i=0;i<5;i++){R(X+8+i*5,Y+1+j*6,1,1,'#d8d4c4');if((i+j)%3)R(X+8+i*5,Y+2+j*6,2,3,'#c7a24a')}});
 on(14,12,(X,Y)=>{B(X+2,Y-3,42,17,'#8a7a5c');R(X+6,Y,2,9,'#6b7280');R(X+4,Y,6,2,'#6b7280');R(X+14,Y,7,2,'#aab2bd');R(X+17,Y+2,2,8,'#8a5a30');R(X+25,Y,2,11,'#c23b2c');R(X+31,Y+1,9,3,'#aab2bd');R(X+33,Y+4,4,6,'#c9823a')});
 on(16,12,(X,Y)=>{for(const[a,b,q]of[[3,0,'#d8d0b8'],[17,5,'#8fb0c4'],[31,1,'#c9b04a']]){B(X+a,Y+b,13,8,q);R(X+a+2,Y+b+3,8,2,'#3a3f4a')}});
 on(18,12,(X,Y)=>{B(X+8,Y-1,8,15,'#c8302c');R(X+10,Y-3,4,3,'#22252c');R(X+9,Y+4,6,4,'#f0e6d0')});
 on(21,12,(X,Y)=>{for(let i=0;i<3;i++){R(X+2+i*15,Y,13,13,'#15141a');R(X+5+i*15,Y+3,7,7,'#4f4b48');R(X+7+i*15,Y+5,3,3,'#15141a')}});
 on(23,12,(X,Y)=>{R(X,Y+3,48,3,'#8a5a3a');R(X,Y+3,48,1,'#c08a5a');R(X+10,Y,3,15,'#8a5a3a');R(X+34,Y+1,6,6,'#c23b2c');R(X+36,Y+3,2,2,'#f0e6d0')});
},
festive({g,R,B,gift,pick,r,X_,on,power},wreath){
  wreath(4.9*TS,2*TS+15);wreath(12*TS+12,12*TS+16);wreath(16.05*TS,12*TS+15);wreath(20.9*TS,2*TS+16);
  for(let i=0;i<4;i++){const X=11*TS+6+i*9,Y=2*TS+13;R(X,Y,4,7,i&1?'#2f7a48':'#c8302c');R(X,Y+5,6,3,i&1?'#2f7a48':'#c8302c');R(X-1,Y,6,2,'#f6f4ee')}
}});
