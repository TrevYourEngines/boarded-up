/* ===== The hotel ===== */
Object.assign(MAPS.hotel,{walls:['#7d2f38','#35523f','#8b9793','#a88a52','#666c69','#587a5e','#546a92','#74506f','#7d2f38','#8a6334'],
blood:[[26,14.8],[8,8.6],[20,41.4],[9.4,35.4],[27,36.6]],
/* the upstairs windows open onto the roof */
ground({R,pick,r,X_},X,Y,x,y){
 if(y<26)return false;const c=X_?['#a9bccf','#a3b6ca','#b0c2d3']:['#343847','#30343f','#393e4e'];
 for(let j=0;j<3;j++){const o=(j+y*3)&1?6:0;for(let i=-1;i<2;i++){const a=X+i*12+o,l=Math.max(X,a),w=Math.min(X+TS,a+12)-l;if(w<1)continue;const q=pick(c);R(l,Y+j*8,w,8,q);R(l,Y+j*8+7,w,1,shade(q,.65));if(a>=X)R(a,Y+j*8,1,8,shade(q,.75));R(l,Y+j*8,w,1,shade(q,1.15))}}
 return true},
floor({R,pick,r},rm,X,Y,x,y){
 const carpet=(c,f)=>{R(X,Y,TS,TS,c);for(let i=0;i<9;i++)R(X+(r()*23|0),Y+(r()*23|0),1,1,shade(c,r()<.5?.86:1.14));f()};
 const check=(n,a,b,line)=>{for(let j=0;j<TS/n;j++)for(let i=0;i<TS/n;i++){const q=shade((i+j)&1?a:b,.96+r()*.08);R(X+i*n,Y+j*n,n,n,q);R(X+i*n,Y+j*n,n,1,shade(q,1.12));R(X+i*n+n-1,Y+j*n,1,n,line)}};
 if(rm===0){check(12,'#b7a487','#80594a','#5c4337');if(r()<.4){const a=X+(r()*14|0),b=Y+(r()*18|0);R(a,b,5,1,'#d2c3a8');R(a+4,b+1,4,1,'#d2c3a8')}}
 else if(rm===1){for(let i=0;i<4;i++){const v=pick(['#50372a','#4a3226','#563c2d']);R(X,Y+i*6,TS,6,v);R(X,Y+i*6,TS,1,shade(v,1.16));R(X,Y+i*6+5,TS,1,'#33221a');R(X+(x*7+i*11+y*5)%20,Y+i*6,1,5,'#33221a')}}
 else if(rm===2)check(8,'#a9b3b0','#59666b','#4a5558');
 else if(rm===3){const h=(x+y)&1;for(let i=0;i<4;i++){const v=pick(['#8f683c','#866036','#987043']);if(h){R(X,Y+i*6,TS,6,v);R(X,Y+i*6,TS,1,shade(v,1.16));R(X,Y+i*6+5,TS,1,'#66472a')}else{R(X+i*6,Y,6,TS,v);R(X+i*6,Y,1,TS,shade(v,1.16));R(X+i*6+5,Y,1,TS,'#66472a')}}}
 else if(rm===4){R(X,Y,TS,TS,pick(['#5b605d','#575c59','#5f6461']));R(X,Y+23,TS,1,'#484d4a');R(X+23,Y,1,TS,'#484d4a');for(let i=0;i<5;i++)R(X+(r()*23|0),Y+(r()*23|0),1,1,'#747a76')}
 else if(rm===5)carpet('#466552',()=>{for(const[a,b]of[[5,5],[17,17]]){R(X+a-1,Y+b,3,1,'#7f9a74');R(X+a,Y+b-1,1,3,'#7f9a74')}});
 else if(rm===6)carpet('#435377',()=>{for(let i=0;i<2;i++)R(X+5+i*12,Y,2,TS,'#516392')});
 else if(rm===7)carpet('#64445f',()=>{for(let i=0;i<5;i++){R(X+12-i,Y+7+i,1,1,'#b08d52');R(X+12+i,Y+7+i,1,1,'#b08d52');R(X+12-i,Y+16-i,1,1,'#b08d52');R(X+12+i,Y+16-i,1,1,'#b08d52')}R(X+11,Y+11,3,2,'#8a6280')});
 else if(rm===8)carpet('#7c3238',()=>{R(X+11,Y+3,2,18,'#93454a');R(X+3,Y+11,18,2,'#93454a');R(X+10,Y+10,4,4,'#b98c50')});
 else carpet('#7c3e22',()=>{const o='#a8682e',d='#3f2019';R(X+6,Y,12,2,o);R(X+3,Y+2,3,4,o);R(X+18,Y+2,3,4,o);R(X,Y+6,3,12,o);R(X+21,Y+6,3,12,o);R(X+3,Y+18,3,4,o);R(X+18,Y+18,3,4,o);R(X+6,Y+22,12,2,o);R(X+8,Y+6,8,12,d);R(X+6,Y+8,12,8,d);R(X+10,Y+9,4,6,'#a8522a')})},
/* above the panelling: papered stripes, or tile in the kitchen and block in the service hall */
plain({R},rb,X,T,W,h){if(rb===2)for(let j=0;j<4;j++)for(let i=0;i<5;i++)R(X+j*6,T+4+i*5,5,4,shade(W,i&1?.95:1.12));else if(rb===4)for(let i=0;i<4;i++)R(X,T+7+i*5,TS,1,shade(W,.8));else for(let i=0;i<4;i++){R(X+i*6+2,T+4,1,h,shade(W,1.22));R(X+i*6+4,T+4,1,h,shade(W,.86))}},
wall({R},rb,X,Y,W,x){
 const g1='#c9a04e';
 if(rb===2)for(let j=0;j<4;j++)for(let i=0;i<2;i++)R(X+j*6,Y+10+i*5,5,4,shade(W,i?.95:1.12));
 else if(rb===4){for(let j=0;j<2;j++){R(X,Y+13+j*4,TS,1,shade(W,.72));R(X+(j?6:16),Y+10+j*4,1,3,shade(W,.72))}}
 else if(rb===1){for(let j=0;j<4;j++)R(X+j*6+2,Y+10,1,10,shade(W,.75));R(X,Y+14,TS,1,g1)}
 else if(rb>4&&rb<8)for(let j=0;j<4;j++)R(X+j*6+1,Y+10,2,10,shade(W,1.15));
 else{R(X,Y+10,TS,1,g1);R(X+3,Y+13,18,6,shade(W,.8));R(X+4,Y+14,16,4,shade(W,1.12))}},
flat({g,R,B,pick,r,X_}){
 const ring=(x,y,w,h,q,n=2)=>{R(x,y,w,n,q);R(x,y+h-n,w,n,q);R(x,y,n,h,q);R(x+w-n,y,n,h,q)};
 const rug=(x,y,w,h,a,b)=>{R(x,y,w,h,shade(a,.6));R(x+1,y+1,w-2,h-2,a);ring(x+4,y+4,w-8,h-8,b,1);ring(x+7,y+7,w-14,h-14,shade(a,1.25),1);for(let i=2;i<h-2;i+=4){R(x-2,y+i,2,2,b);R(x+w,y+i,2,2,b)}};
 const red=X_?'#8e2b2a':'#7a262e',gold=X_?'#e8dcc0':'#c09a54';
 /* lobby: a carpet from the stairs to the front desk side, and the hotel's crest */
 R(13*TS+8,14*TS,56,8.6*TS,shade(red,.6));R(13*TS+10,14*TS,52,8.5*TS,red);R(13*TS+14,14*TS,2,8.3*TS,gold);R(13*TS+56,14*TS,2,8.3*TS,gold);for(let i=0;i<8;i++){const a=13*TS+36,b=14*TS+14+i*25;for(let k=0;k<4;k++){R(a-k,b+k,k*2+1,1,gold);R(a-k,b+7-k,k*2+1,1,gold)}}
 rug(3.6*TS,18.9*TS,150,62,red,gold);{const a=3.6*TS+66,b=18.9*TS+20;R(a,b,5,22,gold);R(a+13,b,5,22,gold);R(a,b+9,18,4,gold)}
 /* bar: spills and a worn mat */
 R(6.4*TS,4*TS,16,4*TS,'#3a2620');for(let i=0;i<12;i++)R(6.4*TS+2,4*TS+4+i*8,12,1,'#54382c');rug(8.3*TS,8.2*TS,72,50,'#40583f','#b89a5c');
 /* kitchen: drains and a broken plate */
 for(const[x,y]of[[14.2,8.6],[18.3,5]]){R(x*TS,y*TS,14,14,'#55625f');for(let i=0;i<5;i++)R(x*TS+2,y*TS+2+i*2.5,10,1,'#2e3836')}for(let i=0;i<9;i++)R(17*TS+(r()*22|0),9.4*TS+(r()*14|0),3,2,'#eef0ea');
 /* ballroom: a dance floor border with corner stars */
 ring(21.6*TS,3.6*TS,13*TS-4,14*TS-4,'#d0a857');ring(21.6*TS+5,3.6*TS+5,13*TS-14,14*TS-14,'#5a3c20',1);
 for(const[x,y]of[[23,13.8],[33,13.8],[28,14.8]]){const a=x*TS,b=y*TS;for(let i=0;i<12;i++){R(a-i,b-12+i,i*2,1,'#5a3c20');R(a-i,b+12-i,i*2,1,'#5a3c20')}for(let i=0;i<7;i++){R(a-i,b-7+i,i*2,1,'#d0a857');R(a-i,b+7-i,i*2,1,'#d0a857')}}
 for(let i=0;i<26;i++)R(22*TS+r()*300|0,13*TS+r()*96|0,2,1,pick(['#c8302c','#e8dcc0','#5f9ac0','#ffd257']));
 /* service hall: safety lines and a leak */
 for(let i=0;i<48;i++)R(18*TS+i*8.4|0,19*TS+5,5,2,i<38?'#c79a2c':'#0000');for(const[a,b,w]of[[24,21.6,20],[25,22,11]]){R(a*TS-w,b*TS-3,w*2,7,'#46525a');R(a*TS-w+3,b*TS-5,w*2-6,11,'#46525a');R(a*TS-w+6,b*TS-3,w,1,'#8fa8b4')}
 rug(4*TS,34.2*TS,96,44,'#7a5a34','#d8c08a');rug(15*TS,35.4*TS,80,56,'#2f3d5c','#c9b98c');rug(24*TS,35.6*TS,190,50,'#7a2f4a','#d0a857');
 /* landing and corridor runners */
 rug(4*TS,39.6*TS,150,52,'#54202a',gold);R(14*TS,40*TS+3,21*TS,2,'#e0b05a');R(14*TS,44*TS-6,18*TS,2,'#e0b05a');
 /* stairs: up is lit toward the top, down sinks into the dark */
 const steps=(x,y,up)=>{const X=x*TS,Y=y*TS;for(let i=0;i<8;i++){const q=up?1.3-i*.03:1.12-i*.13,k=up?7-i:i;R(X,Y+k*6,72,6,shade('#6b4a30',q));R(X,Y+k*6,72,1,shade('#a87c50',q));R(X+14,Y+k*6,44,6,shade(red,q));R(X+14,Y+k*6,44,1,shade('#c85a52',q));R(X+14,Y+k*6,2,6,shade(gold,q));R(X+56,Y+k*6,2,6,shade(gold,q));R(X,Y+k*6+5,72,1,'#0006')}
  for(const a of[0,67]){R(X+a,Y,5,48,'#0d0b10');R(X+a+1,Y,3,48,'#8a5a34');for(let i=0;i<6;i++)R(X+a+1,Y+i*8,3,2,'#b98050');const b=up?42:0;R(X+a-1,Y+b,7,7,'#0d0b10');R(X+a,Y+b+1,5,5,'#d0a857')}};
 steps(13,12,1);steps(32,19,1);steps(9,45,0);steps(32,42,0)},
furn({g,R,B,gift,r,X_}){
 {const X=8*TS,Y=16*TS; /* front desk */
  R(X+2,Y+44,94,5,'#0005');B(X,Y+4,96,42,'#7a4a2c');R(X+1,Y+30,94,15,'#552f1c');for(let i=0;i<4;i++){R(X+5+i*23,Y+33,17,9,'#6b3f26');R(X+5+i*23,Y+33,17,1,'#c9a04e')}
  R(X+3,Y+7,90,20,'#a87444');R(X+1,Y+28,94,2,'#c9a04e');
  B(X+8,Y+1,13,5,'#d0a857');R(X+13,Y+6,3,8,'#8a6a34');R(X+10,Y+14,9,3,'#8a6a34');R(X+9,Y+2,11,3,'#ffe9a0'); /* lamp */
  R(X+27,Y+10,26,13,'#e8e2cf');R(X+39,Y+10,2,13,'#b8b09a');for(let i=0;i<3;i++){R(X+29,Y+13+i*3,8,1,'#8a8577');R(X+43,Y+13+i*3,7,1,'#8a8577')}R(X+59,Y+17,10,3,'#8a6a34');R(X+61,Y+13,6,4,'#ffd257');R(X+63,Y+11,2,2,'#ffd257');
  if(!X_){B(X+75,Y+9,16,10,'#26262c');R(X+73,Y+6,20,4,'#15141a');R(X+80,Y+12,6,4,'#d8d4c4')}else{R(X+3,Y+30,90,2,'#2f6b3c');for(let i=0;i<11;i++)R(X+6+i*8,Y+31,2,2,XC[i%5])}}
 {const X=4*TS,Y=4*TS; /* bar counter */
  R(X+3,Y+94,45,5,'#0005');B(X,Y,46,95,'#6b3f26');R(X+3,Y+3,40,84,'#8f5a34');R(X+38,Y+3,3,84,'#c9a04e');
  for(const[a,b,q]of[[8,8,'#2f7a48'],[15,11,'#8a3a2c'],[9,26,'#c9962c'],[17,38,'#2f7a48'],[8,54,'#5f9ac0'],[15,70,'#8a3a2c']]){R(X+a,Y+b,5,10,shade(q,.6));R(X+a+1,Y+b+1,3,8,q);R(X+a+1,Y+b-3,2,4,shade(q,.8));R(X+a+1,Y+b+4,3,2,'#e8dcc0')}
  for(const[a,b]of[[28,16],[27,47],[29,66]]){R(X+a,Y+b,6,6,'#cfe0e8');R(X+a+1,Y+b+2,4,3,'#c98a3a')}R(X+24,Y+30,11,7,'#c9c4b4');
  for(let i=0;i<3;i++){const b=Y+10+i*28;R(X+52,b,13,13,'#15131a');R(X+53,b+1,11,10,'#8a2f33');R(X+54,b+2,7,2,'#b85a55')}if(X_)gift(X+22,Y+78,16,13,'#2f7a48','#ffd257')}
 {const X=15*TS,Y=6*TS; /* kitchen island */
  R(X+2,Y+44,70,5,'#0005');B(X,Y,72,46,'#9aa4a8');R(X+3,Y+3,66,28,'#c3cccf');R(X+1,Y+33,70,12,'#6f7a7f');for(let i=0;i<3;i++)R(X+5+i*22,Y+36,17,6,'#828d92');
  for(const[a,b]of[[5,5],[19,5],[5,18],[19,18]]){R(X+a,Y+b,11,11,'#2a2d33');R(X+a+3,Y+b+3,5,5,'#c8502c')}B(X+17,Y+2,15,12,'#5f6a72');R(X+20,Y+4,9,6,'#7a2f22');
  R(X+40,Y+7,24,15,'#a87444');R(X+44,Y+10,12,7,'#a83a34');R(X+46,Y+11,8,2,'#d88a7a');R(X+57,Y+9,2,11,'#dfe6ea');R(X+57,Y+17,2,5,'#33261c')}
 {const X=25*TS,Y=7*TS; /* bandstand with a grand piano */
  R(X+3,Y+118,141,6,'#0006');B(X,Y,144,119,'#6b3a2a');R(X+3,Y+3,138,98,'#9a6a3e');for(let i=0;i<16;i++)R(X+3,Y+3+i*6,138,1,'#7d5330');R(X+1,Y+103,142,15,'#7a262e');for(let i=0;i<12;i++){R(X+2+i*12,Y+104,6,13,'#96343a');R(X+2+i*12,Y+103,10,2,'#d0a857')}
  /* the piano is a person and a half long, and the rest of the band fills the stage */
  R(X+53,Y+62,40,4,'#0005');R(X+52,Y+30,32,33,'#0d0b10');R(X+83,Y+36,9,26,'#0d0b10');R(X+91,Y+42,3,18,'#0d0b10');R(X+53,Y+31,30,30,'#26262e');R(X+82,Y+37,9,23,'#26262e');R(X+54,Y+32,27,1,'#5a5d6e');R(X+57,Y+35,23,15,'#b98a3e');for(let i=0;i<7;i++)R(X+58+i*3,Y+36,1,13,'#e0c070');
  R(X+53,Y+55,33,6,'#f0ece0');for(let i=0;i<11;i++)if(i%7!==2&&i%7!==6)R(X+55+i*3,Y+55,1,4,'#15141a');B(X+61,Y+67,15,7,'#7a262e');
  R(X+103,Y+45,36,4,'#0005');for(const[a,b]of[[101,20],[127,18]]){R(X+a,Y+b,11,5,'#0d0b10');R(X+a+1,Y+b+1,9,3,'#d8b04a');R(X+a+5,Y+b+5,1,14,'#aab2bd')}B(X+104,Y+27,11,9,'#8a2f33');R(X+105,Y+28,9,3,'#e8e2cf');B(X+124,Y+27,11,9,'#8a2f33');R(X+125,Y+28,9,3,'#e8e2cf');B(X+111,Y+29,17,18,'#8a2f33');R(X+113,Y+32,13,12,'#e8e2cf');R(X+117,Y+36,5,4,'#c9b98c');
  B(X+9,Y+14,20,17,'#33323a');R(X+11,Y+19,16,9,'#4a4852');R(X+13,Y+16,2,1,'#c8502c');R(X+17,Y+16,2,1,'#d8d4c4');R(X+36,Y+18,2,13,'#5f3c22');R(X+34,Y+29,6,5,'#a8622c');R(X+33,Y+33,8,7,'#a8622c');R(X+36,Y+24,1,13,'#e0c070');R(X+35,Y+31,3,3,'#33201a');
  R(X+34,Y+62,2,24,'#aab2bd');R(X+30,Y+85,10,2,'#aab2bd');R(X+33,Y+58,4,5,'#3a3f4a');
  for(const a of[108,126]){R(X+a,Y+66,11,7,'#22252c');R(X+a+1,Y+65,9,6,'#e8e2cf');R(X+a+2,Y+67,7,1,'#8a8577');R(X+a+5,Y+73,1,12,'#6b7280');R(X+a+2,Y+84,7,2,'#6b7280')}
  if(X_){for(let i=0;i<18;i++){R(X+2+i*8,Y+(i&1)+100,7,4,i&1?'#2f7a48':'#256b3c');R(X+5+i*8,Y+104,2,2,XC[i%5])}gift(X+8,Y+78,18,15,'#c8302c','#f6f4ee');gift(X+116,Y+72,19,16,'#2f7a48','#ffd257');gift(X+100,Y+84,13,11,'#e8c04a','#c8302c')}}
 /* beds: about 1.4 people long. A single fills 1 by 2 tiles and a double 2 by 2, head to the north */
 const bed=(X,Y,w,q)=>{const h=41;R(X+2,Y+h-1,w-2,4,'#0005');B(X,Y,w,h,'#5f3c22');R(X+1,Y+1,w-2,6,'#8a5a34');R(X+1,Y+1,w-2,1,'#b07a48');R(X+3,Y+7,w-6,h-11,'#ece8dc');
  const n=w>30?2:1,p=(w-8-(n-1)*2)/n|0;for(let i=0;i<n;i++)R(X+4+i*(p+2),Y+8,p,7,'#fbf8ee');R(X+3,Y+18,w-6,h-22,q);R(X+3,Y+18,w-6,2,'#f4f0e2');for(let i=0;i<3;i++)R(X+3,Y+24+i*5,w-6,1,shade(q,.82));
  if(CFG.blood){g.fillStyle='#6a1a18bb';g.fillRect(X+w*.5|0,Y+25,7,4);g.fillRect((X+w*.5|0)+2,Y+23,4,7)}};
 const stand=(X,Y)=>{R(X+1,Y+19,18,3,'#0005');B(X,Y+4,18,16,'#7a4a2c');R(X+2,Y+13,14,1,'#c9a04e');R(X+8,Y+15,2,1,'#d0a857');B(X+4,Y-5,10,7,'#ffd98a');R(X+8,Y+2,2,5,'#8a6a34')};
 {const X=8*TS,Y=31*TS+3,q=X_?'#b8352f':'#6f8f5c';bed(X+1,Y,22,q);bed(X+49,Y,22,q);stand(X+27,Y);
  R(X+27,Y+40,19,3,'#0005');B(X+27,Y+27,18,14,'#8a4a32');R(X+30,Y+28,2,11,'#c9a04e');R(X+40,Y+28,2,11,'#c9a04e');R(X+33,Y+25,6,2,'#33201a')}
 bed(16*TS+5,31*TS+3,38,X_?'#2f7a48':'#5f7ab0');stand(18*TS+2,31*TS+1);
 {const X=26*TS,Y=32*TS+3;stand(X+4,Y-2);stand(X+74,Y-2);bed(X+27,Y,42,X_?'#b8352f':'#7a3f66');R(X+30,Y+34,36,3,'#c9a04e');if(X_)gift(X+42,Y+22,11,9,'#2f7a48','#ffd257')}},
hang(K){const{R,B,on}=K;
 const pic=(x,y,w,a,b,dx=3)=>on(x,y,(X,Y)=>{B(X+dx,Y-3,w,16,'#c09a4a');scene(R,X+dx+3,Y,w-6,pickAt(x>>1,y,5))});
 const face=(x,y)=>on(x,y,(X,Y)=>{B(X+3,Y-4,17,19,'#c09a4a');portrait(R,X+6,Y-1,x+y)});
 const drape=(x,y,q)=>on(x,y,(X,Y)=>{const u=K.up>>1;R(X-2,Y-6,28,2,'#d0a857');for(let i=0;i<4;i++){R(X+i*6,Y-4,6,16+u,i&1?q:shade(q,1.25));R(X+i*6,Y+12+u,4,2,q)}R(X,Y+7,TS,2,'#d0a857')});
 const door=(x,y,n)=>on(x,y,(X,Y)=>{/* a room door reaches the floor and stands a little over a person, as tall as the wall allows */
  const u=K.up>>1,T=Y-7,h=22+u;R(X+1,T,22,h,'#0d0b10');R(X+2,T+1,20,h-1,'#c9a04e');R(X+4,T+3,16,h-3,'#5f3420');R(X+6,T+5,12,h-19,'#74442a');R(X+6,T+h-12,12,10,'#74442a');R(X+6,T+h-12,12,1,'#8f5a3a');R(X+16,T+h-15,2,3,'#ffd257');R(X+8,T+6,8,4,'#d0a857');R(X+9+n,T+7,2,2,'#33261c');if(n===2)R(X+4,T+3,3,h-3,'#0a080c')});
 const sconce=(x,y)=>on(x,y,(X,Y)=>{R(X+9,Y-2,7,6,'#ffe9a0');R(X+10,Y-3,5,1,'#fff6c8');R(X+11,Y+4,3,6,'#c09a4a')});
 const arch=(x,y)=>on(x,y,(X,Y)=>{const u=K.up>>1,h=24+u;R(X-4,Y-8,80,h,'#0d0b10');R(X-3,Y-7,78,h-1,'#c9a04e');R(X,Y-4,72,h-4,'#1a1420');R(X+3,Y+1,66,h-9,'#3a2a20');R(X+14,Y+3,44,h-11,'#5c2026');for(let i=8;i<h-9;i+=7)R(X+3,Y+i,66,1,'#1a1420')});
 /* bar */ on(9,2,(X,Y)=>{B(X+3,Y-4,42,19,'#5f3c22');for(let j=0;j<2;j++){R(X+5,Y+4+j*8,38,1,'#c9a04e');for(let i=0;i<7;i++)R(X+7+i*5,Y-1+j*8,3,5,['#2f7a48','#c9962c','#8a3a2c','#5f9ac0'][(i+j*3)%4])}});pic(3,2,38,'#5a7a8c','#4a6a3a',0);sconce(7,2);
 /* kitchen */ on(13,2,(X,Y)=>{R(X+2,Y,18,1,'#c9cfd8');for(let i=0;i<3;i++){R(X+5+i*6,Y+1,1,5,'#c9cfd8');R(X+3+i*6,Y+6,5,5,i&1?'#a8622c':'#3a3f4a')}});on(17,2,(X,Y)=>{B(X+3,Y-3,17,17,'#dfe6ea');R(X+5,Y+3,13,1,'#8f9aa0');R(X+15,Y-1,1,3,'#5f6a72')});on(19,2,(X,Y)=>{for(let i=0;i<3;i++)R(X+3,Y+1+i*5,16,3,i&1?'#e8e2cf':'#b8c8d0')});
 /* ballroom */ for(const x of[21,24,26,33])drape(x,2,'#8a2a34');pic(27,2,44,'#c9a878','#7a4a3a',14);sconce(23,2);sconce(31,2);
 /* lobby */ face(3,11);pic(4,11,40,'#8fb0c4','#4a6a4a',4);on(8,11,(X,Y)=>{B(X+3,Y-4,42,19,'#5f3c22');for(let j=0;j<2;j++)for(let i=0;i<6;i++){R(X+6+i*6,Y-1+j*8,5,6,'#33201a');if((i*3+j)%4)R(X+8+i*6,Y+1+j*8,2,4,'#ffd257')}});
 on(10,11,(X,Y)=>{B(X+5,Y-3,15,15,'#d8d0b8');R(X+12,Y-1,1,6,'#22252c');R(X+9,Y+4,4,1,'#22252c')});sconce(11,11);arch(13,11);sconce(16,11);
 /* service hall */ on(18,18,(X,Y)=>{for(const[a,q]of[[0,'#8a5a3a'],[6,'#6f8a94'],[11,'#8a5a3a']]){R(X,Y+a,116,3,q);R(X,Y+a,116,1,shade(q,1.4))}for(let i=0;i<4;i++)R(X+14+i*30,Y-1,3,16,'#3a3f42')});
 on(23,18,(X,Y)=>{B(X+3,Y-4,17,19,'#6b7078');R(X+6,Y,5,3,'#e0b02e');R(X+14,Y+4,3,5,'#1c1f26')});on(25,18,(X,Y)=>{B(X+8,Y-1,8,15,'#c8302c');R(X+10,Y-3,4,3,'#22252c');R(X+9,Y+4,6,4,'#f0e6d0')});
 on(27,18,(X,Y)=>{R(X+4,Y-2,2,14,'#a87444');R(X+1,Y+10,8,5,'#c9c4b4');R(X+15,Y-2,2,14,'#a87444');R(X+13,Y+10,6,5,'#8a6a34')});arch(32,18);
 /* upstairs */ pic(5,28,38,'#c9a878','#5f7a4a',4);sconce(7,28);pic(10,28,40,'#7a94a8','#3f5a6a',2);pic(14,28,44,'#d8c08a','#a8622c');sconce(16,28);sconce(20,28);
 for(const x of[25,27])drape(x,28,'#5a3060');face(22,28);face(23,28);sconce(29,28);sconce(31,28);pic(33,28,38,'#7a4a6a','#c98a5a',4);
 face(3,37);face(4,37);sconce(5,37);sconce(8,37);face(9,37);pic(10,37,40,'#8fa0b4','#5a4a3a',4);
 for(const[x,n]of[[14,0],[20,2],[23,4],[26,1],[31,3],[33,0]])door(x,39,n);for(const x of[15,19,22,25,27,30,32])sconce(x,39)},
festive({R},wreath){
 for(const[x,y]of[[7,3],[12.5,12],[22.5,3],[29.5,3],[31.5,3],[5.4,12],[21.5,19],[7.4,29],[24.6,29],[16.5,29],[5.5,38],[8.5,38],[22.5,40],[25.5,40],[30.5,40]])wreath(x*TS,y*TS-9);
 for(let i=0;i<5;i++){const X=28.2*TS+i*9,Y=18*TS+13;R(X,Y,4,7,i&1?'#2f7a48':'#c8302c');R(X,Y+5,6,3,i&1?'#2f7a48':'#c8302c');R(X-1,Y,6,2,'#f6f4ee')}}});
