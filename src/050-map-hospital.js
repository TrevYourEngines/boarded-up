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
  R(X+2,Y+44,94,5,'#0005');B(X,Y+4,96,42,'#8a5a34');R(X+1,Y+32,94,13,'#5f3c22');for(let i=0;i<6;i++)R(X+4+i*16,Y+34,12,8,'#6f482a');
  R(X+3,Y+7,90,22,'#9c6a40');B(X+12,Y-4,24,20,'#3a4150');R(X+15,Y-1,18,12,'#1a4a44');for(let i=0;i<4;i++)R(X+17,Y+1+i*3,6+(i*5)%9,1,'#57d8a8');R(X+20,Y+16,8,3,'#2a2f3a');R(X+13,Y+20,20,5,'#c9c4b4');R(X+14,Y+21,18,1,'#8f8b7e');
  R(X+44,Y+12,14,11,'#e8e2cf');R(X+47,Y+14,8,1,'#8a8577');R(X+47,Y+17,9,1,'#8a8577');R(X+52,Y+18,12,9,'#d8d0b8');
  if(!X_){B(X+74,Y+6,14,14,'#c23b2c');R(X+77,Y+3,8,4,'#7f2219');R(X+79,Y+11,4,4,'#f0e6d0')}else{R(X+3,Y+30,90,2,'#2f6b3c');for(let i=0;i<11;i++)R(X+6+i*8,Y+31,2,2,XC[i%5])}}
 for(let i=0;i<2;i++){const X=6*TS+2+i*48,Y=6*TS; /* hospital beds */
  R(X+2,Y+68,42,5,'#0005');B(X,Y,44,70,'#aab4b4');R(X+4,Y+5,36,58,'#e4e8e2');R(X+8,Y+8,28,14,'#f8faf4');R(X+8,Y+20,28,2,'#c3cbc6');const q=X_?i?'#2f7a48':'#b8352f':i?'#6f9aa8':'#7fae9c';R(X+4,Y+30,36,33,q);R(X+4,Y+30,36,3,'#f0f3ec');for(let j=0;j<4;j++)R(X+4,Y+38+j*7,36,1,shade(q,.82));
  if(CFG.blood){g.fillStyle='#7a1f1ccc';g.fillRect(X+16,Y+40,13,7);g.fillRect(X+13,Y+43,7,6)}R(X+1,Y+66,4,4,'#22252c');R(X+39,Y+66,4,4,'#22252c');if(X_)gift(X+15,Y+44,14,12,i?'#c8302c':'#e8c04a',i?'#ffd257':'#2f7a48')}
 {const X=17*TS,Y=6*TS; /* weapon crates */
  R(X+2,Y+68,118,6,'#0005');
  const cr=(x,y,w,h,c)=>{B(X+x,Y+y,w,h,c);R(X+x+2,Y+y+h*.62|0,w-4,1,shade(c,.55));for(let i=6;i<w-4;i+=9)R(X+x+i,Y+y+2,1,(h*.6|0)-2,shade(c,.8));R(X+x+3,Y+y+3,2,2,'#c7a24a');R(X+x+w-5,Y+y+3,2,2,'#c7a24a')};
  cr(0,2,58,34,'#6d7440');cr(60,0,58,36,'#7a6a3c');cr(2,36,40,34,'#7a6a3c');cr(44,36,40,34,'#5f6a3c');cr(86,38,32,32,'#6d7440');
  g.drawImage(gunS.ar,X+16,Y+8);g.drawImage(gunS.lmg,X+76,Y+9);g.drawImage(gunS.pump,X+50,Y+44);if(X_){gift(X+10,Y+42,20,16,'#2f7a48','#ffd257');gift(X+93,Y+44,17,15,'#c8302c','#f6f4ee')}}
 {const X=17*TS,Y=16*TS; /* wrecked car */
  g.fillStyle='#0006';g.fillRect(X+3,Y+42,114,7);
  for(const wx of[14,86]){R(X+wx,Y+36,20,12,'#141318');R(X+wx+5,Y+40,10,5,'#6b7280')}
  B(X+1,Y+10,118,32,'#5f7f96');R(X+2,Y+12,116,3,'#8fb0c4');R(X+30,Y+1,58,20,'#0d0b10');R(X+32,Y+3,54,17,'#4a677c');R(X+34,Y+5,23,13,'#1c2a36');R(X+60,Y+5,24,13,'#1c2a36');R(X+36,Y+6,6,2,'#9fc7dd');R(X+66,Y+7,1,9,'#dfeef6');R(X+62,Y+11,12,1,'#dfeef6');
  R(X+58,Y+20,1,18,'#38505f');R(X+48,Y+25,6,2,'#cfd8dd');R(X+2,Y+22,5,6,'#f0dc9a');R(X+113,Y+22,5,6,'#a33327');R(X+18,Y+26,14,7,'#8a4f2a');R(X+92,Y+16,11,6,'#8a4f2a');R(X+24,Y+30,5,4,'#a8683a');
  if(X_){R(X+22,Y-3,74,7,'#23512f');for(let i=0;i<18;i++){R(X+20+i*4,Y-6+(i&1)*2,3,9,i%3?'#2f7a48':'#1f4a2b')}R(X+16,Y-1,6,3,'#6b4a2c');R(X+44,Y-6,2,12,'#d8c9a0');R(X+74,Y-6,2,12,'#d8c9a0')}}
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
