/* ===== 9a. The start screen's picture: one long street with seven stops: Daybreak's hospital at sunrise,
   Night shift's hotel, where the start screen stands (HOME), and then Holdout's maps.
   It is drawn once, in still layers. The far hills move slower than the street, so a slide from stop to stop has depth.
   What moves is drawn over it in paintScene. ===== */
/* d is a map's tagline: one short line of story that fits on one line of a small phone, not a list of what the map does */
const STOPS=[{k:'dawn',n:'Daybreak',zs:[]},
 {k:'night',n:'Night shift',zs:['bell','maid','chef','office']},
 {k:'hotel',n:'Hotel',d:'The manager locked us all in.',zs:['maid','bell','chef','office']},
 {k:'water',n:'Waterworks',d:'Nine went down. Two came back.',zs:['drown','mech','drown','drown']},
 {k:'woods',n:'Woods',d:'The fog took the whole camp.',zs:['camper','ranger','camper','ranger']},
 {k:'yard',n:'Rail yard',d:'The last train out never left.',zs:['mech','office','punk','mech']},
 {k:'tower',n:'Tower',d:'The elevators are still running.',zs:['cop','office','soldier','cop']}];
const HOME=1;
const FONT={B:'11110100011000111110100011000111110',O:'01110100011000110001100011000101110',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',U:'10001100011000110001100011000101110',P:'11110100011000111110100001000010000'};
const INK='#0d0b10',BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const pen=(g,ox=0)=>(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(Math.round(x+ox),Math.round(y),Math.round(w),Math.round(h))};
/* light that fades in dots instead of a smooth blur, so it looks drawn */
function dots(g,cx,cy,rx,ry,col,a){
 g.fillStyle=col;for(let y=-ry;y<ry;y++)for(let x=-rx;x<rx;x++){const d=1-Math.hypot(x/rx,y/ry);if(d<=0)continue;const v=d*3,lv=Math.floor(v)+((v%1)*16>BAY[(x&3)+(y&3)*4]?1:0);if(lv){g.globalAlpha=a*lv/3;g.fillRect(cx+x,cy+y,1,1)}}g.globalAlpha=1;
}
const MOON=(()=>{const c=mkc(56,56),g=c.getContext('2d'),R=pen(g,28);dots(g,28,28,27,27,'#93a9d0',.07);for(let y=-10;y<=9;y++){const s=Math.sqrt(100-(y+.5)**2)|0;R(-s,28+y,s*2,1,'#e6e4d2');R(s-3,28+y,3,1,'#c4c3b4')}R(-5,24,4,3,'#c4c3b4');R(1,30,4,3,'#c4c3b4');R(-3,33,2,2,'#c4c3b4');return c})();
/* the night sky, and the same sky as the sun comes up */
const NIGHTSKY=['#070a18','#0b1024','#111a38','#1b274c','#2b3a63','#46507a'],DAWNSKY=['#27355f','#4a4a78','#85587f','#c8706c','#ef9a5c','#ffcf7a'];
function buildSky(w,h,gy,sky=NIGHTSKY){
 const c=mkc(w,h),R=pen(c.getContext('2d')),r=seeded(9);
 for(let y=0;y<h;y++){const q=Math.min(4.99,y/gy*5),i=q|0;for(let x=0;x<w;x++)R(x,y,1,1,sky[i+((q-i)*16>BAY[(x&3)+(y&3)*4]?1:0)])}
 if(sky===DAWNSKY)return c;
 for(let i=0;i<w*.45;i++){const b=i%6===0;R(r()*w,r()*gy*.75,1,1,b?'#e8f0ff':i%2?'#5f6f96':'#8494bd')}
 return c;
}
/* hills, a dead forest and, far off, the radio tower Night shift is walking to */
function buildFar(w,h,gy,X_){
 const c=mkc(w,h),R=pen(c.getContext('2d')),r=seeded(21);
 for(let x=0;x<w;x++){const t=30+Math.sin(x*.021)*9+Math.sin(x*.057+2)*5|0;R(x,gy-t,1,t,'#1a2442');R(x,gy-t,1,1,X_?'#8fa3c4':'#2a3760')}
 for(let x=0;x<w;x++){const t=20+Math.sin(x*.031+4)*7+Math.sin(x*.09)*3|0;R(x,gy-t,1,t,'#121a32')}
 for(let x=-4;x<w+4;x+=6+r()*5){const t=16+r()*16|0;for(let i=0;i<t;i++){const s=1+(i%7)*.5+i*.12;R(x-s,gy-14-t+i,s*2,1,'#0e1528');if(X_&&i%7<1)R(x-s,gy-14-t+i,s*1.4,1,'#5b7096')}R(x-1,gy-15,2,15,'#0e1528')}
 return c;
}
function buildStreet(w,h,gy,pitch,X_,high){
 const W=pitch*STOPS.length,c=mkc(W,h),g=c.getContext('2d'),r=seeded(5),A=pen(g),out=[];
 /* ground, mixed from the two places on either side */
 const G=[['#2a3324','#35402b','#4a5a34'],['#1b2620','#22312a','#2e4335'],['#1b2620','#22312a','#2e4335'],['#1d2a30','#26373d','#34494d'],['#16231a','#1f3022','#2f4a2c'],['#282524','#34302d','#46403a'],['#20232d','#2a2e3a','#383d4b']],SN=['#8fa8c2','#a4bbd2','#dce8f1'];
 for(let x=0;x<W;x++)for(let y=gy;y<h;y++){const s=clamp((x+(r()-.5)*36)/pitch|0,0,6),q=r(),P=X_?SN:G[s];if((x+y&1)&&q>.06)continue;R1(x,y,q<.08?P[2]:q<.5?P[1]:P[0])}
 function R1(x,y,q){A(x,y,2,1,q)}
 for(let x=0;x<W;x+=2)A(x,gy+(r()*2|0),2,1,X_?'#e8f0f6':'#0f1512');
 STOPS.forEach((st,i)=>{
  const cx=i*pitch+(pitch>>1),R=pen(g,cx),y0=gy;let D;
  const plank=(x,y,n,q='#8f6a42')=>{R(x-1,y-1,n+2,5,INK);R(x,y,n,3,q);R(x,y,n,1,shade(q,1.3));R(x,y+2,n,1,shade(q,.75));R(x+1,y+1,1,1,'#33261a');R(x+n-2,y+1,1,1,'#33261a')};
  const pane=(x,y,a,b,on,bars=1)=>{R(x-2,y-2,a+4,b+4,INK);R(x-1,y-1,a+2,b+2,'#574a52');R(x,y,a,b,on?'#e79a3c':'#121728');if(on){R(x,y,a,b>>1,'#f9c258');R(x,y,a,2,'#ffe29a')}else{R(x+1,y+1,2,b-3,'#26304c');R(x+4,y+1,1,b-5,'#1d2640')}if(bars)R(x+(a>>1),y,1,b,INK);R(x-2,y+b+1,a+4,2,X_?'#e8f0f6':'#6b5c62')};
  const boards=(x,y,a,l)=>l.forEach(([dx,dy,n],j)=>plank(x+dx,y+dy,a+n,['#8f6a42','#9b754a','#7d5b38'][j%3]));
  const bricks=(x,y,a,b,P)=>{R(x,y,a,b,P[0]);for(let j=0;j*4<b;j++){const Y=y+j*4,n=Math.min(4,y+b-Y);for(let k=-1;k*9<a+9;k++){const X=x+k*9+(j&1?4:0),s=Math.max(x,X),e=Math.min(x+a,X+8);if(e<=s)continue;const q=r();R(s,Y,e-s,Math.min(3,n),q<.1?P[3]:q<.3?P[2]:P[1]);if(q<.6)R(s,Y,e-s,1,shade(P[1],1.16))}}};
  /* a wall is lighter where the lamp is and darker to the sides, in steps */
  const dim=(x,y,a,b,l)=>{for(let X=0;X<a;X++){const v=Math.min(1,Math.abs(X-a/2)/(a/2))**2*l*3;for(let Y=0;Y<b;Y++){const lv=Math.floor(v)+((v%1)*16>BAY[(X&3)+(Y&3)*4]?1:0);if(lv)R(x+X,y+Y,1,1,`rgba(8,8,22,${lv*.2})`)}}};
  const door=(x,y,a,b,q='#5f3c22',glass)=>{R(x-4,y-4,a+8,b+4,INK);R(x-3,y-3,a+6,b+3,'#7d6a58');R(x-3,y-3,a+6,1,'#a89078');R(x-1,y-1,a+2,b+1,INK);R(x,y,a,b,q);const hw=a>>1;for(const s of[0,1]){const X=x+s*(hw+1),n=hw-(s?1:0);R(X,y,n,1,shade(q,1.5));R(X,y,1,b,shade(q,1.25));R(X+n-1,y,1,b,shade(q,.65));if(glass){R(X+2,y+3,n-4,b-7,'#e79a3c');R(X+2,y+3,n-4,5,'#ffd987')}else{R(X+2,y+3,n-4,9,shade(q,.7));R(X+3,y+4,n-5,7,shade(q,.88));R(X+2,y+15,n-4,b-19,shade(q,.7));R(X+3,y+16,n-5,b-21,shade(q,.88))}}R(x+hw,y,1,b,INK);R(x+hw-2,y+(b>>1)+1,1,3,'#e9b440');R(x+hw+2,y+(b>>1)+1,1,3,'#e9b440');D={x:cx+x,y,w:a,h:b}};
  const pine=(x,t,q,y=gy)=>{R(x-1,y-6,3,8,'#2a1d18');for(let j=0;j<t;j++){const s=1.5+(j%9)*.75+j*.13;R(x-s,y-5-t+j,s*2,1,q);R(x-s,y-5-t+j,Math.max(1,s*.7),1,shade(q,1.3));if(j%9===8)R(x-s,y-5-t+j,s*2,1,shade(q,.7));if(X_&&j%9<2)R(x-s,y-5-t+j,s*1.3,1,'#cfdcea')}};
  const fence=(x,n,q='#54483a')=>{for(let j=0;j<n;j++){R(x+j*9,gy-9,4,13,INK);R(x+j*9+1,gy-8,2,12,q);R(x+j*9+1,gy-8,1,12,shade(q,1.3))}R(x-1,gy-5,n*9,3,INK);R(x-1,gy-4,n*9,1,q)};
  const lamp=(x,y,rx,ry,q,a=.13)=>dots(g,cx+x|0,y|0,rx,ry,q,a);
  const path=(q1,q2,n=15)=>{for(let j=0;j<h-gy;j++){const s=n+j*.62;for(let x=-s|0;x<s;x++)if((Math.abs(x)<s-3||(x+j&1))&&((x*7+j*13)%5||1))R(x,gy+j,1,1,((x>>2)+(j>>1)&3)===0?q2:q1)}};
  const BR=['#2a171c','#5a3134','#4e2a2f','#6d3d3c'];
  if(st.k==='dawn'){
   /* the old hospital: home. One warm light in every window that is lived in, and smoke from the stove */
   const top=gy-(high?82:64),W1=['#4a4440','#a89a86','#9b8d7a','#b9ab94'];path(X_?'#8ba0b5':'#5a4c3a',X_?'#a4b6c6':'#675844',12);
   R(30,top-16,9,20,INK);R(31,top-15,7,18,'#7a5148');R(29,top-18,11,4,INK);R(30,top-17,9,2,X_?'#e8f0f6':'#a0705f');
   bricks(-54,top+4,108,gy-top-4,W1);dim(-54,top+4,108,gy-top-4,.6);
   R(-58,top-1,116,6,INK);R(-57,top,114,2,X_?'#e8f0f6':'#d8c8a8');R(-57,top+2,114,2,'#857560');
   R(-20,top-13,40,14,INK);R(-19,top-12,38,12,'#b9ab94');R(-19,top-12,38,1,'#e8dcc0');R(-3,top-11,6,10,'#b8392f');R(-5,top-9,10,6,'#b8392f');R(-3,top-11,6,1,'#e86a55');
   if(high){for(const[x,on]of[[-46,1],[-24,0],[12,1],[34,0]]){pane(x,top+12,12,13,on);if(!on)boards(x,top+12,12,[[-3,2,6],[-2,8,3]])}}
   sign(R,'HOSPITAL',0,gy-49,'#ffe2a0','#33413f');
   for(const x of[-47,27]){pane(x,gy-33,20,18,1);boards(x,gy-33,20,[[-3,9,6],[-2,14,5]])}
   door(-11,gy-32,22,32,'#4f6f68');
   /* sandbags, a rain barrel, what is left of the herb garden and the generator */
   for(const s of[-1,1])for(let j=0;j<2;j++)for(let k=0;k<3-j;k++){const x=s*30-13+k*9+j*4,y=gy-3-j*5;R(x-1,y-1,11,7,INK);R(x,y,9,5,'#a08a5c');R(x,y,9,1,'#cdb680')}
   R(-68,gy-10,13,15,INK);R(-67,gy-9,11,13,'#4a6a80');R(-67,gy-9,3,13,'#6d92aa');for(const y of[gy-6,gy])R(-67,y,11,1,'#2b3f4e');
   R(48,gy-9,22,14,INK);R(49,gy-8,20,12,'#b0452f');R(49,gy-8,20,2,'#e07a55');R(52,gy-4,7,6,'#2b2320');for(let j=0;j<3;j++)R(53,gy-3+j*2,5,1,'#6a5a50');R(63,gy-15,3,7,INK);R(62,gy-4,4,3,'#ffd257');
   lamp(-37,gy-24,24,18,'#ffc878',.12);lamp(37,gy-24,24,18,'#ffc878',.12);lamp(0,gy+2,60,22,'#ffd9a0',.12);
  }else if(st.k==='night'){
   /* the front of the Grand hotel. Red light leaks out of the basement, where the shift goes */
   const up=high?88:67,top=gy-up;path(X_?'#7f93a8':'#3b3734',X_?'#8ba0b5':'#47423d',13);
   bricks(-54,top+4,108,up-4,BR);dim(-54,top+4,108,up-4,.9);
   R(-59,top-2,118,7,INK);R(-58,top-1,116,2,X_?'#e8f0f6':'#8a7a78');R(-58,top+1,116,3,'#5a4d52');for(let j=0;j<19;j++)R(-56+j*6,top+4,3,2,'#5a4d52');
   R(-56,gy-40,112,4,INK);R(-56,gy-40,112,1,'#8a7a78');R(-56,gy-39,112,2,'#5a4d52');
   for(const x of high?[-46,-24,12,34]:[-46,34]){const on=x===34||x===-24;pane(x,top+12,12,12,on);if(on)boards(x,top+12,12,[[-3,2,6],[-2,8,3]])}if(high){for(const x of[-46,34])pane(x,top+31,12,12,x<0);boards(-46,top+31,12,[[-2,2,5],[-3,8,5]])}
   for(const x of[-46,26]){pane(x,gy-31,20,18,1);boards(x,gy-31,20,[[-3,1,5],[-1,7,5],[-3,13,6]])}
   for(const x of[-46,26]){R(x,gy-8,20,6,INK);R(x+1,gy-7,18,5,'#7a1f1c');R(x+1,gy-5,18,3,'#d8402c');R(x+4,gy-4,12,2,'#ff8a5a');for(let j=0;j<5;j++)R(x+3+j*4,gy-7,1,5,INK)}
   door(-12,gy-32,24,32);
   /* awning and sign */
   R(-20,gy-47,40,10,INK);for(let j=0;j<8;j++){R(-19+j*5,gy-46,j<7?5:3,8,j&1?'#d9cdb4':'#a3302c');R(-19+j*5,gy-46,j<7?5:3,1,j&1?'#fff3d8':'#cf5a49');R(-19+j*5,gy-39,j<7?5:3,2,j&1?'#a89c86':'#6f1f1f')}
   sign(R,'HOTEL',0,gy-56,'#ff7a5c','#3a1418');
   plank(-19,gy-22,38,'#9b754a');plank(-16,gy-10,33,'#84603a');
   for(const s of[-1,1]){R(s*18-1,gy-30,4,6,INK);R(s*18,gy-29,2,4,'#ffe29a');lamp(s*18+1,gy-27,17,22,'#ffb45a',.13)}
   lamp(0,gy-4,52,24,'#ffc878',.13);lamp(-36,gy,20,8,'#ff4a2a',.2);lamp(36,gy,20,8,'#ff4a2a',.2);lamp(0,gy-54,34,16,'#ff5a3c',.09);
   fence(-pitch/2,Math.max(0,(pitch/2-60)/9|0));
  }else if(st.k==='hotel'){
   /* round the side of the same hotel: the kitchen door, a fire escape and the bins */
   const top=gy-84;path(X_?'#7f93a8':'#35343a',X_?'#8ba0b5':'#3f3e46',12);
   bricks(-58,top+4,102,80,['#231a20','#4b3338','#412c32','#5b4043']);dim(-58,top+4,102,80,.8);
   R(-61,top-1,108,6,INK);R(-60,top,106,2,X_?'#e8f0f6':'#7a6d70');R(-60,top+2,106,2,'#4a4046');
   for(const x of[-44,-6,24]){pane(x,top+13,13,14,x===-6);if(x!==-6)boards(x,top+13,13,[[-3,3,6],[-2,9,4]])}
   /* fire escape */
   for(const y of[top+32,top+58]){R(16,y,30,2,INK);R(16,y,30,1,'#6a7080');for(let j=0;j<8;j++)R(16+j*4,y-8,1,8,'#3a4050');R(16,y-9,30,1,'#6a7080')}for(let j=0;j<24;j++){R(18+j,top+34+j,4,1,'#4a5060');}
   for(let j=0;j<9;j++)R(38,top+60+j*3,6,1,'#6a7080');R(38,top+59,1,26,'#4a5060');R(43,top+59,1,26,'#4a5060');
   pane(-48,gy-32,22,17,1);boards(-48,gy-32,22,[[-3,1,6],[-2,7,5],[-3,12,7]]);
   door(-9,gy-30,20,30,'#3c5a52');plank(-15,gy-19,32,'#9b754a');
   R(-13,gy-41,28,6,INK);R(-12,gy-40,26,2,'#6d8a86');R(-12,gy-38,26,2,'#47635f');
   /* bins, steam vent */
   R(-54,gy-12,24,15,INK);R(-53,gy-11,22,12,'#37604a');R(-53,gy-11,22,1,'#5c8c6c');R(-55,gy-14,26,4,INK);R(-54,gy-13,24,2,'#4a7a5c');for(let j=0;j<5;j++)R(-51+j*4,gy-8,1,8,'#294a38');
   R(30,gy-9,13,13,INK);R(31,gy-8,11,11,'#6b7280');for(let j=0;j<3;j++)R(33+j*3,gy-8,1,11,'#4a505c');R(31,gy-8,11,1,'#a4abb8');
   R(-1,gy-37,4,4,'#ffe29a');lamp(1,gy-34,18,14,'#ffc878',.16);lamp(1,gy-2,48,22,'#ffc878',.12);lamp(-37,gy-22,24,18,'#ffb45a',.09);
   fence(50,Math.max(0,(pitch/2-50)/9|0));
  }else if(st.k==='water'){
   const top=gy-58;
   for(const[x,t]of[[-pitch/2+4,44],[pitch/2-6,50]])pine(x,t,'#14232b');
   /* the tank on legs behind */
   for(const x of[22,34,50])R(x,gy-70,2,40,'#26323c');R(14,gy-98,46,32,INK);R(15,gy-97,44,30,'#3f5a63');for(let j=0;j<44;j++){const q=Math.abs(j-14)/44;R(15+j,gy-97,1,30,q<.1?'#6d929a':q<.3?'#517079':q<.5?'#3f5a63':'#2b424b')}for(const y of[gy-90,gy-78])R(15,y,44,1,'#22363e');R(18,gy-102,38,5,INK);R(19,gy-101,36,3,X_?'#e8f0f6':'#5a7c85');R(28,gy-73,3,6,'#8a5a34');R(41,gy-84,2,15,'#7a4e30');
   const CN=['#22333a','#40565c','#394e54','#4e676c'];bricks(-54,top,100,58,CN);dim(-54,top,100,58,.9);R(-57,top-5,106,7,INK);R(-56,top-4,104,2,X_?'#e8f0f6':'#7d9a9c');R(-56,top-2,104,3,'#566f74');
   for(const x of[-48,24]){pane(x,gy-46,18,11,1);for(let j=1;j<4;j++)R(x+j*4.5,gy-46,1,11,INK);boards(x,gy-46,18,[[-3,3,6]])}
   sign(R,'PUMPS',0,gy-52,'#7df0e0','#0f2c33');
   door(-11,gy-32,22,32,'#4d6b70');for(let j=0;j<2;j++)plank(-17,gy-24+j*12,34,j?'#84603a':'#9b754a');
   /* pipes and the outfall */
   const pipe=(x,y,a,b)=>{R(x-1,y-1,a+2,b+2,INK);R(x,y,a,b,'#a0623a');if(a>b){R(x,y,a,1,'#dc9a62');R(x,y+b-2,a,2,'#6d3d22')}else{R(x,y,1,b,'#dc9a62');R(x+a-2,y,2,b,'#6d3d22')}};
   pipe(-66,gy-26,18,8);pipe(-50,gy-28,4,12);pipe(-70,gy-27,8,30);pipe(26,gy-26,8,22);pipe(23,gy-15,14,4);pipe(34,gy-24,24,8);pipe(54,gy-26,5,12);
   R(59,gy-22,3,24,'#5fb8c4');R(60,gy-22,1,24,'#c9f6f4');
   R(-46,gy-22,9,9,INK);R(-45,gy-21,7,7,'#c8402f');R(-43,gy-19,3,3,'#2b1210');R(-42,gy-21,1,7,'#ff8a70');R(-45,gy-18,7,1,'#ff8a70');
   /* flooded ground */
   for(let j=3;j<h-gy;j++)for(let x=-pitch/2;x<pitch/2;x++){const e=Math.abs(Math.sin(x*.05+j*.11)*9+Math.sin(x*.13)*4);if(Math.abs(x)<pitch/2-6-e*.8&&j>4+e*.35){const v=(Math.sin(x*.16+j*.9)+Math.sin(x*.05-j*.5))>1.35;R(x,gy+j,1,1,v?'#5fa7ae':(x+j&1)?'#1f4a56':'#23525e')}}
   for(let j=0;j<34;j++)for(let x=-10;x<10;x++)if(((x*3+j*5)&7)<4-j*.08&&j>5)R(x+Math.round(Math.sin(j*.9)*2),gy+j,1,1,j&1?'#d9a35a':'#8f8a5c');
   lamp(0,gy-38,20,14,'#9dfff0',.12);lamp(0,gy-2,50,20,'#8fe8dc',.12);
  }else if(st.k==='woods'){
   for(const[x,t,q]of[[-62,92,'#13231d'],[-40,110,'#172a21'],[-22,84,'#13231d'],[26,96,'#13231d'],[46,116,'#172a21'],[66,88,'#13231d'],[4,100,'#11201b']])pine(x,t,q);
   path(X_?'#8ba0b5':'#3a3022',X_?'#7f93a8':'#44392a',9);
   const top=gy-44;/* log cabin with a stone chimney */
   R(27,top-34,13,36,INK);for(let j=0;j<8;j++)for(let k=0;k<2;k++)R(28+k*6-(j&1?1:0)+(k?0:(j&1?1:0)),top-33+j*4,5,3,['#5d5f68','#6d707a','#4d4f58'][(j*2+k)%3]);R(25,top-36,17,4,INK);R(26,top-35,15,2,X_?'#e8f0f6':'#7d808a');
   for(let j=0;j<9;j++){const y=top+j*5;R(-46,y,92,5,'#2a1a10');R(-46,y,92,4,j&1?'#6a4529':'#73502f');R(-46,y,92,1,'#94693f');for(let k=0;k<6;k++)R(-46+r()*88,y+2,3+r()*5,1,'#54361f');for(const s of[-50,45]){R(s,y,6,5,INK);R(s+1,y,4,4,'#b98a58');R(s+2,y+1,2,2,'#7d5631')}}dim(-46,top,92,44,.8);
   for(let j=0;j<24;j++){const n=30+j*1.35;R(-n-1,top-22+j,n*2+2,1,INK);R(-n,top-22+j,n*2,1,X_?(j<19?'#dfeaf3':'#9fb4c9'):j%4===3?'#1d2a22':((j>>2)&1)?'#33493a':'#2c4033');if(!X_&&j%4===0)for(let x=-n+(j&4);x<n;x+=8)R(x,top-22+j,1,3,'#1d2a22')}R(-30,top-23,60,2,X_?'#fff':'#4c6a54');
   pane(-39,gy-32,18,15,1);pane(22,gy-32,18,15,1);boards(-39,gy-32,18,[[-3,3,6],[-2,10,5]]);boards(22,gy-32,18,[[-2,2,5],[-3,9,6]]);
   door(-10,gy-30,20,30,'#4d6040');plank(-16,gy-19,32,'#9b754a');
   for(const s of[-14,13]){R(s,gy-42,3,44,INK);R(s+1,gy-42,1,44,'#94693f')}
   /* a camp fire and an axe in a stump */
   R(-61,gy+8,16,5,INK);R(-60,gy+9,14,3,'#5a3a22');R(-58,gy+7,4,3,'#7a4e2c');R(-52,gy+7,4,3,'#7a4e2c');R(-57,gy+1,8,8,'#d8541f');R(-56,gy-3,5,11,'#ff8a2a');R(-54,gy-1,3,9,'#ffd257');
   R(49,gy+3,13,9,INK);R(50,gy+4,11,7,'#6a4529');R(50,gy+3,11,3,'#c39a68');R(52,gy+4,7,1,'#94693f');R(55,gy-7,2,11,'#a8703c');R(51,gy-8,6,4,'#8b93a3');
   lamp(-53,gy+6,44,26,'#ff9a3c',.15);lamp(0,gy-2,44,20,'#ffc878',.11);
   for(let j=0;j<3;j++)dots(g,cx-50+j*52,gy-16+j*9,60,9,'#9fb8c4',.05);
  }else if(st.k==='yard'){
   const top=gy-56;
   /* a wagon parked behind and signals */
   R(-pitch/2,gy-34,34,30,INK);R(-pitch/2,gy-33,33,24,'#7a3a2c');for(let j=0;j<8;j++)R(-pitch/2+j*4,gy-33,1,24,'#54261e');R(-pitch/2,gy-33,33,1,'#b0604a');R(-pitch/2,gy-11,33,3,'#2a2c33');for(const x of[4,20]){R(-pitch/2+x,gy-9,10,10,INK);R(-pitch/2+x+2,gy-7,6,6,'#5d6370')}
   const Y=['#2b1c14','#7a5a38','#6d4f31','#8d6b45'];R(-42,top,88,56,'#6d4f31');for(let x=0;x<88;x+=5){R(-42+x,top,1,56,'#3d2a1a');R(-41+x,top,1,56,'#8d6b45');if(r()<.4)R(-39+x,top+r()*50,1,6,'#54391f')}dim(-42,top,88,56,.9);R(-42,gy-20,88,2,INK);R(-42,gy-20,88,1,'#a98355');
   for(let j=0;j<18;j++){const n=38+j*.9;R(-n+1,top-15+j,n*2+2,1,X_?(j<13?'#e8f0f6':'#a9bfd4'):j%3===2?'#241d2a':j%6<3?'#4a3f55':'#403649')}R(-56,top+3,115,3,INK);R(-55,top+3,113,1,'#6d5f7a');
   /* clock */
   R(-9,top-21,21,20,INK);R(-8,top-20,19,18,'#8a7a5c');R(-5,top-18,13,14,'#f2e8cc');R(1,top-16,1,6,INK);R(1,top-11,4,1,INK);R(-5,top-18,13,1,'#c9bb95');
   sign(R,'STATION',2,top+8,'#ffd257','#2a2114');
   pane(-34,gy-33,17,17,1);pane(22,gy-33,17,17,0);boards(-34,gy-33,17,[[-3,2,6],[-2,10,5]]);boards(22,gy-33,17,[[-3,5,6]]);
   door(-10,gy-31,22,31,'#6b2f28');plank(-16,gy-21,34,'#9b754a');plank(-15,gy-9,31,'#84603a');
   for(const x of[-50,53]){R(x,top+4,3,54,INK);R(x+1,top+4,1,54,'#8a7a5c')}
   R(62,gy-62,3,64,INK);R(63,gy-62,1,64,'#5d6370');R(58,gy-72,11,20,INK);R(60,gy-70,7,7,'#ff4a3d');R(61,gy-69,2,2,'#ffc2b4');R(60,gy-61,7,7,'#1d3a28');
   /* the track runs along the street */
   for(let x=-pitch/2|0;x<pitch/2;x+=7){R(x,gy+9,5,9,'#1a120c');R(x,gy+9,5,8,'#4a3422');R(x,gy+9,5,1,'#6a4c32')}
   for(const y of[gy+10,gy+15]){R(-pitch/2,y,pitch,2,'#1b1d23');R(-pitch/2,y,pitch,1,'#a4abb8')}
   lamp(63,gy-66,20,20,'#ff4a3d',.16);lamp(1,gy-2,50,20,'#ffc878',.13);lamp(-26,gy-24,18,14,'#ffb45a',.09);
  }else{
   /* the tower itself, too tall for the screen */
   path(X_?'#8ba0b5':'#3a3f4e',X_?'#7f93a8':'#444a5b',18);
   const tw=78,tp=-4;R(-tw/2-1,tp,tw+2,gy-tp,INK);
   for(let y=gy-46,j=0;y>tp-12;y-=12,j++)for(let k=0;k<6;k++){const x=-tw/2+1+k*13,on=r();R(x,y,12,11,on<.13?'#e79a3c':'#1c2c48');if(on<.13)R(x,y,12,4,'#ffd987');else{R(x,y,12,1,'#3f5f8c');for(let q=0;q<8;q++)R(x+9-q,y+2+q,2,1,'#2b4268');if(on>.9){R(x+3,y+3,5,5,'#0a0e1a');R(x+2,y+5,8,1,'#0a0e1a')}}}
   for(const x of[-tw/2,tw/2-3]){R(x,tp,3,gy-tp,'#4a5570');R(x,tp,1,gy-tp,'#8494bd')}dim(-tw/2,tp,tw,gy-tp-36,1);
   R(-tw/2-9,gy-38,tw+18,38,INK);for(let x=0;x<tw+16;x++)R(-tw/2-8+x,gy-32,1,32,x%16===0?'#6b7690':'#3b4358');R(-tw/2-11,gy-41,tw+22,9,INK);R(-tw/2-10,gy-40,tw+20,2,X_?'#e8f0f6':'#94a1c0');R(-tw/2-10,gy-38,tw+20,5,'#59647f');
   for(const x of[-41,19]){pane(x,gy-27,22,20,1);R(x+7,gy-27,1,20,INK);R(x+15,gy-27,1,20,INK);boards(x,gy-27,22,[[-2,3,4],[-3,12,6]])}
   sign(R,'TOWER',0,gy-51,'#7dc8ff','#10203c');
   door(-13,gy-29,26,29,'#59647f',1);plank(-18,gy-19,36,'#9b754a');
   for(const s of[-1,1]){R(s*56-5,gy-4,11,8,INK);R(s*56-4,gy-3,9,6,'#59647f');R(s*56-4,gy-3,9,1,'#94a1c0');for(let j=0;j<5;j++)R(s*56-4+j*2,gy-9-(j&1)*3,2,7+(j&1)*3,'#2f5a3c')}
   lamp(0,gy-2,56,22,'#cfe0ff',.13);lamp(0,gy-46,38,14,'#4aa8ff',.1);
  }
  out.push({cx,door:D});
 });
 return{c,W,at:out};
}
/* Holiday decor: lights along every front, and a tree at the hotel, in the order of STOPS. [left, right, height above the street] */
const EAVES=[()=>[-54,54,art.high?79:61],()=>[-54,54,art.high?84:63],()=>[-58,44,79],()=>[-54,46,57],()=>[-52,52,41],()=>[-52,54,53],()=>[-46,46,31]];
function festive(g,cam,near,gy,t,w){
 const bulb=(x,y,i)=>{const on=((t*1.5|0)+i)%3!==0;g.fillStyle=on?XC[i%5]:'#3a3440';g.fillRect(x,y,2,2);if(on){g.globalAlpha=.25;g.fillRect(x-1,y-1,4,4);g.globalAlpha=1}};
 EAVES.forEach((f,i)=>{const cx=i*art.pitch+(art.pitch>>1)-cam,[a,b,u]=f();if(cx+b<0||cx+a>w)return;for(let x=a,j=0;x<b;x+=7,j++)bulb(cx+x|0,gy-u+[0,1,2,1][j&3],j);
  if(i===HOME){const x=cx+27,y=gy-50;g.drawImage(TREE,x,y);TREEB.forEach(([a,b],j)=>bulb(x+a,y+b,j))}});
}
/* small letters for signs */
const SIGNF={A:'257555',E:'746447',H:'557555',I:'722227',L:'444447',M:'577555',N:'755555',O:'755557',P:'757744',R:'757655',S:'747117',T:'722222',U:'555557',W:'555775',};
function sign(R,t,cx,y,on,back){const n=t.length*4-1,x=cx-(n>>1);R(x-4,y-3,n+8,12,INK);R(x-3,y-2,n+6,10,back);R(x-3,y-2,n+6,1,shade(back,1.8));[...t].forEach((ch,i)=>{const F=SIGNF[ch];for(let j=0;j<6;j++)for(let b=0;b<3;b++)if(+F[j]>>(2-b)&1)R(x+i*4+b,y+j,1,1,on)})}
let art=null;
function plankName(g,m,ty,wide,X_){
 const R=pen(g),word=(s,y,c)=>{const W=s.length*18-3;let x=c-(W>>1);for(const ch of s){const F=FONT[ch];for(const pass of[0,1,2])for(let i=0;i<35;i++)if(F[i]==='1'){const X=x+i%5*3,Y=y+(i/5|0)*3;if(pass===0){R(X-1,Y-1,5,7,INK)}else if(pass===1)R(X,Y+1,3,4,'#5a1a14');else{const row=i/5|0,q=['#f06a52','#e25a48','#d64a3a','#ca4032','#bc382c','#ac3026','#9c2a22'][row];R(X,Y,3,3,q);if((X+Y*3)%7===0)R(X,Y+1,2,1,shade(q,.82));if(i<5||F[i-5]==='0')R(X,Y,3,1,'#ffb59a');if(i%5===0||F[i-1]==='0')R(X,Y+1,1,2,shade(q,1.18))}}
  R(x+1,y+1,1,1,'#2a0c0a');if(X_)for(let i=0;i<5;i++)if(F[i]==='1')R(x+i*3-(i===0),y-2,3+(i===0),2,'#f2f7fb');x+=18}};
 if(wide){word('BOARDED',ty,m-23);word('UP',ty,m+68)}else{word('BOARDED',ty,m);word('UP',ty+27,m)}
}
/* it drifts up from the hospital's stove */
function stoveSmoke(g,cx,gy,t){const y0=gy-(art.high?100:82);for(let i=0;i<7;i++){const q=(t*.12+i/7)%1,n=3+q*8|0;g.globalAlpha=.5*(1-q);g.fillStyle=i&1?'#e8d8d0':'#cfc0c4';g.fillRect(Math.round(cx+34+Math.sin(q*5+i)*3+q*16-n/2),Math.round(y0-q*44),n,n)}g.globalAlpha=1}
const smooth=q=>q*q*(3-2*q);
/* v: {at: which stop, and between two while it slides; dir: which way he walks, 0 when he stands; door: 0 to 1, how far through the door; name: how far down the game's name goes; near: 0 to 1, how far the hotel's doors stand open on Night shift's screen} */
/* the still layers for this size, drawn when it changes */
function streetArt(w,h,gy){
 const X_=CFG.holiday,pitch=Math.max(150,w+24),high=gy-88>=(w>=172?36:62),key=[w,h,gy,X_].join();
 if(!art||art.key!==key){art={key,pitch,high,sky:buildSky(w,h,gy),dawn:buildSky(w,h,gy,DAWNSKY),far:buildFar(w+Math.ceil(pitch*1.6),h,gy,X_),st:buildStreet(w,h,gy,pitch,X_,high)}}return art;
}
/* the survivor with an Assault Rifle in both hands, feet at 0,0: f 1 from behind with the rifle under the right arm, 2 from the side.
   The gun stays level, because a turned one loses its shape at this size */
const CARRY={sight:1,crit:1,grip:1};
function carry(g,f,fr){
 const L=lookOf(CFG.look),S=L.skin,A=sleeve(L),far=shade(A,.7),b=fr&1?0:1,c=chr('player',1,f,fr).c,G=gunAt('ar',0,CARRY),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(x-12,y-28,w,h)},gun=(x,y)=>g.drawImage(G,x-40,y-56);
 if(f===2){R(18,15+b,5,3,far);g.drawImage(c,-15,-37);gun(14,17+b);R(13,17+b,3,3,S);R(22,18+b,3,2,shade(S,.9));return}
 R(18,17+b,9,2,far);g.drawImage(c,-15,-37);gun(19,18+b);
 R(17,13+b,3,5,A);R(17,13+b,1,5,shade(A,1.22));R(19,13+b,1,4,shade(A,.7));R(18,18+b,3,3,S);R(18,18+b,3,1,shade(S,1.18));R(27,19+b,3,2,shade(S,.9))
}
function paintScene(cv,w,h,gy,v,t){
 const X_=CFG.holiday,wide=w>=172,{pitch}=streetArt(w,h,gy);
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const g=cv.getContext('2d'),m=w>>1,cam=Math.round(v.at*pitch+pitch/2-m),q=v.door||0,nr=v.near||0,sun=clamp(HOME-v.at,0,1),near=Math.round(v.at),D=art.st.at[near].door,walk=!!v.dir;
 g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 /* going in: the picture grows around the door until the doorway fills it */
 const e=q*q*(1.6-.6*q),z=1+e*7,dx=D.x+D.w/2-cam,dy=D.y+D.h*.55,fx=m,fy=h*.44,k=Math.min(1,q*1.5),ax=dx+(fx-dx)*k,ay=dy+(fy-dy)*k;
 g.drawImage(art.sky,0,0);if(sun){g.globalAlpha=sun;g.drawImage(art.dawn,0,0);g.globalAlpha=1}
 g.setTransform(z,0,0,z,ax-dx*z,ay-dy*z);
 {/* the tower on the horizon gets closer as the street goes by, and is gone once you stand at its foot */
  const o=v.at-HOME;if(z<3&&sun<1){g.globalAlpha=1-sun;g.drawImage(MOON,Math.round(m*.42-o*3)-28,Math.round(gy*.36)-28);g.globalAlpha=1}
  if(sun){const R=pen(g),X=Math.round(m*1.62),Y=Math.round(gy-34+(1-sun)*40);dots(g,X,Y,34,34,'#ffd98a',.2);for(let y=-12;y<12;y++){const s=Math.sqrt(144-(y+.5)**2)|0;R(X-s,Y+y,s*2,1,y<-4?'#fff3c4':'#ffe08a')}}
  g.drawImage(art.far,-Math.round(v.at*pitch*.3),0);
  if(o<4.6&&sun<1){const s=1+Math.max(0,o)*.35,X=Math.round(m*1.72-o*3),H=Math.round(52*s),Y=gy-24-H,R=pen(g);R(X-3*s,Y+H*.2,6*s,H*.8,'#0e1528');for(let i=0;i<H*.8;i+=3)R(X-3*s+1,Y+H*.2+i,6*s-2,1,'#1c2748');R(X-1,Y,2,H*.2,'#0e1528');if((t*1.1|0)&1){R(X-1,Y-1,2,2,'#ff4a3d');dots(g,X,Y,9,9,'#ff4a3d',.16)}}
 }
 g.drawImage(art.st.c,-cam,0);
 if(sun)stoveSmoke(g,art.st.at[0].cx-cam,gy,t);
 if(nr){/* Night shift's own screen: the doors stand ajar on the red light of the basement, and it flickers in the windows */
  const X=D.x-cam,R=pen(g),n=Math.round(D.w*.24*nr),f=.75+.25*Math.sin(t*3)*Math.sin(t*7.3),M=X+D.w/2;
  R(M-n,D.y,n*2,D.h,'#1c0808');for(let i=0;i<6;i++)R(M-n+(i>>1),D.y+D.h-4-i*4,Math.max(0,(n-(i>>1))*2),3,['#e0532e','#b83c26','#8e2c20','#66201a','#451614','#2c0f0f'][i]);
  R(M-n-1,D.y,1,D.h,'#d8603a');R(M+n,D.y,1,D.h,'#d8603a');
  dots(g,M,gy-3,30,18,'#ff4a2a',.2*nr*f);for(const x of[-36,36])dots(g,M+x,gy-3,24,13,'#ff4a2a',.22*nr*f)}
 if(q>.12){/* the boards are off and the doors swing in */
  const X=D.x-cam,o=Math.min(1,(q-.12)/.3),s=Math.round(D.w/2*(1-o)),R=pen(g);R(X,D.y,D.w,D.h,'#1a1014');for(let i=0;i<5;i++)R(X+i*2,D.y+i*2,D.w-i*4,D.h-i*2,['#2a1712','#43241a','#6b3b22','#a2602e','#e0994a'][i]);R(X+9,D.y+D.h-6,D.w-18,6,'#8a2a26');
  R(X,D.y,s,D.h,'#4a2e1a');R(X+D.w-s,D.y,s,D.h,'#4a2e1a')}
 /* zombies stand on the street, so they slide past with it, and back off to let him by */
 if(X_&&z<3)festive(g,cam,near,gy,t,w);
 if(z<3)STOPS.forEach((st,i)=>{const ox=i*art.pitch+art.pitch/2-cam;if(ox<-pitch||ox>w+pitch)return;
  st.zs.forEach((k,j)=>{const x=ox+[-53,54,-88,90][j],y0=[24,19,38,40][j],y=y0-(y0-6)*(walk?Math.max(0,1-Math.abs(x-m)/52):0),s=[2.6,2.1,2.9,2.3][j];if(x<-16||x>w+16)return;const V=(i+j)%3,c=chr(k,X_&&V?V+3:V,2,(t*s|0)&3).c,Y=gy+y+4,X=Math.round(x),sw=Math.round(Math.sin(t*s*.8)*2);g.fillStyle='#0006';g.fillRect(X-8,Y-2,16,4);
   if(j&1){g.save();g.translate(X+sw,0);g.scale(-1,1);g.drawImage(c,-15,Y-37);g.restore()}else g.drawImage(c,X-15+sw,Y-37)});
  /* Marta and Owen wait at home */
  if(st.k==='dawn')[[1,-34,17],[2,33,20]].forEach(([k,x,y])=>{const X=Math.round(ox+x),Y=gy+y+4;if(X<-16||X>w+16)return;g.fillStyle='#0006';g.fillRect(X-8,Y-2,16,4);g.drawImage(chr('friend',k,0,(t*1.3+k|0)&1?0:2).c,X-15,Y-37)})});
 g.setTransform(1,0,0,1,0,0);
 /* the survivor, seen from behind. He walks along with the street, and the camera passes over his shoulder on the way in */
 {const f=walk?2:1,fr=walk||q&&q<.8?(t*8|0)&3:(t*1.6|0)&1?0:2,p=1+smooth(Math.min(1,q*1.35))*5.5,ex=Math.max(0,q-.45)/.55,X=m-smooth(Math.min(1,q*1.6))*w*.3-ex*w*.9,Y=gy+34+smooth(Math.min(1,q*1.4))*h*.46+ex*h*.35;
  g.save();g.translate(X,Y);if(walk&&v.dir<0)g.scale(-1,1);g.scale(p,p);g.fillStyle='#0007';g.fillRect(-9,-2,18,4);
  carry(g,f,fr);g.restore()}
 if(X_){g.fillStyle='#fff';for(let i=0;i<70;i++){const s=8+i%5*4,x=(i*47.7+Math.sin(t*.7+i)*6+w)%w,y=(i*31.3+t*s)%h;g.fillRect(x|0,y|0,i%9?1:2,i%9?1:2)}}
 if(v.name)plankName(g,m,v.name,wide,X_);
 if(q>.72){g.fillStyle=`rgba(8,6,10,${Math.min(1,(q-.72)/.26)})`;g.fillRect(0,0,w,h)}
}
