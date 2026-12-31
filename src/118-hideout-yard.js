/* ===== The yard of the old hospital, and the morning sun over it =====
   You see it past the walls and through the windows. The road runs along the bottom, the drive leaves the garage at the top.
   Every window keeps a clear way to it. YARDTREES: x and y of the foot, how wide the crown is. They and the house throw long shadows, away from the low sun */
const YARDTREES=[[66,572,40],[14,84,30],[672,118,36],[136,34,24],[452,30,22],[604,26,24],[690,560,34]],SHEDAT=[634,262,54,70],VANAT=[346,517,114,59];
const yardGround=(K,X,Y,x,y)=>{const{R,r,X_}=K,road=y>=25,drive=y<2&&x>8&&x<12;if(!road&&!drive){turf(K,X,Y,1.22);return true}
 for(let j=0;j<TS;j+=3)for(let i=0;i<TS;i+=3)R(X+i,Y+j,3,3,shade(X_?'#8f9aa4':road?'#3a3b40':'#5a564e',.86+patchy(X+i,Y+j,40,20)*.2+odds(X+i,Y+j)*.08));
 if(road){if(y===25){R(X,Y,TS,4,'#0d0b10');R(X,Y,TS,3,'#77736a');R(X+(x%2?0:23),Y,1,3,'#4a4740')}if(y===26&&x%3)R(X+2,Y+6,20,3,'#8a8466');for(let i=0;i<2;i++)R(X+r()*20|0,Y+6+r()*16|0,3,1,'#26272b')}
 else{for(const a of[9,11])if(x===a)R(X+(a===9?0:22),Y,2,TS,'#3f3c36');for(let i=0;i<4;i++)R(X+r()*21|0,Y+r()*22|0,2,2,'#75705f')}
 return true};
/* a leafy tree seen from the south: trunk, then a crown of round masses, lit from the lower left where the sun is */
const leafy=(K,x,y,w)=>{const{R,X_}=K,h=w*1.5|0,C=X_?['#6f8496','#93a7b8','#c4d3e0','#e4eef5']:['#22361f','#33502c','#4b6e38','#6d8d47'];underneath(R,x,y,w*.5,w*.2);
 R(x-5,y-w*.7,11,w*.7+1|0,'#0d0b10');R(x-4,y-w*.7,9,w*.7|0,'#5a4230');R(x-4,y-w*.7,3,w*.7|0,'#86664a');for(const s of[-1,1])R(x+s*6-1,y-3,4,3,'#4a3626');
 painted(K,x-w-4,y-h-w*.55|0,w*2+8,w*2+4,({ball,dot})=>{const cx=w+4,cy=w;for(const[a,b,q,k]of[[0,.12,.8,0],[-.42,.2,.5,0],[.44,.16,.5,0],[0,-.3,.6,1],[.34,-.22,.44,1],[-.36,-.1,.48,1],[-.1,.12,.46,2],[-.44,.3,.3,2]])ball(cx+a*w,cy+b*w,q*w,q*w*.86,C[k],{n:.7});
  for(let i=0;i<w*2.4;i++){const u=i*2.4,d=Math.sqrt(i/(w*2.4))*.82*w,a=Math.cos(u)*d,b=Math.sin(u)*d*.84;dot(cx+a|0,cy+b|0,2+i%2,1,C[a-b*.8<-w*.1?3:a-b*.8<w*.35?2:0])}})};
const shrub=(K,x,y,w,q='#35532f')=>{const{R,X_}=K;underneath(R,x,y,w*.55,4);painted(K,x-w/2-3|0,y-w*.62-2|0,w+6,w*.7+6|0,({ball,dot})=>{const c=X_?'#b4c5d4':q;for(const[a,s]of[[.28,.27],[.72,.27],[.5,.33]])ball(3+a*w,w*.4,s*w,s*w,c,{n:.7});for(let i=0;i<w*.9;i++){const u=odds(x+i,y)*w,v=odds(y+i,x)*w*.55;dot(4+u|0,4+v|0,2,1,shade(c,u-v<w*.3?1.45:.72))}})};
const boulder=(K,x,y,w)=>{underneath(K.R,x,y,w*.6,3);painted(K,x-w/2-2|0,y-w*.7|0,w+4,w*.8+3|0,({ball,dot})=>{ball(w/2+2,w*.42,w/2,w*.36,'#6d6f6e',{n:.6});dot(w*.25|0,w*.22|0,w*.3|0,1,'#a4a6a2');dot(w*.6|0,w*.6|0,w*.25|0,2,'#4f6a3f')})};
/* a wheel in its arch: X is its middle, y the ground, r its size. A flat one has sunk onto its rim, and the rubber bulges at the ground */
const carWheel=(R,X,y,r=8,flat)=>{const disc=(b,r,c,to=1e4)=>{for(let j=-r;j<=r;j++){if(b+j>to)break;const l=Math.sqrt(r*r+r*.6-j*j)|0;R(X-l,b+j,l*2+1,1,c)}},I='#0d0b10',Y=y-r+1+(flat?1:0);
 disc(y-r+1,r+3,I,y-r+1);disc(Y,r,I,y+1);disc(Y,r-1,'#2b2d33',y);R(X-3,Y-r+1,7,1,'#4a4d55');disc(Y,r-4,'#6f777e');disc(Y,r-5,'#a9b1b7');R(X-1,Y-r+5,3,1,'#d4d9dc');disc(Y,1,'#4a4f55');if(flat){R(X-r-1,y-1,r*2+3,3,I);R(X-r,y-1,r*2+1,2,'#2b2d33')}};
/* An ambulance, side on, seen from the south and from above: every part has a top, D deep, over the side that faces you.
   x and y: the left end of the box and the ground under the wheels. 114 long. With less room behind it, D is smaller and the roof has no cross. One tire is flat and a back door hangs open */
function ambulance({R,X_},x,y,D=16){
 const I='#0d0b10',T=y-39-D,B=y-6,W=['#efece0','#d3d0c2','#a5a295'],red='#b03a2c',lit=c=>X_?'#e4eef5':c;
 underneath(R,x+58,y+1,64,7,'#0005');
 /* the back door, folded round to the side of the opening: its inside, a window and a grab rail */
 R(x-16,T+D+1,17,34,I);R(x-15,T+D+2,15,32,W[2]);R(x-15,T+D+2,15,2,W[0]);R(x-12,T+D+7,9,9,I);R(x-11,T+D+8,7,7,'#2a3a46');R(x-10,T+D+9,3,1,'#7f9aac');R(x-13,T+D+20,11,2,'#f0c94a');R(x-15,T+D+30,15,3,red);
 /* the box: roof, then side */
 R(x-1,T-1,80,B-T+3,I);R(x,T,78,D,lit(W[0]));R(x,T,78,1,'#fffdf2');for(let i=12;i<78;i+=13)R(x+i,T+2,1,D-3,X_?'#c4d3e0':'#dcd8ca');R(x,T+D-1,78,1,W[2]);
 if(D>14){R(x+7,T+3,13,9,I);R(x+8,T+4,11,6,'#b9b6a8');R(x+8,T+4,11,1,'#efece0');R(x+8,T+7,11,1,'#7d7a70');/* a vent */
 R(x+37,T+3,5,10,red);R(x+32,T+6,15,4,red);R(x+37,T+3,5,1,'#d8604e');R(x+32,T+6,5,1,'#d8604e');R(x+42,T+6,5,1,'#d8604e')}
 const S=T+D,h=B-S;R(x,S,78,h,W[1]);R(x,S,78,2,W[0]);R(x,S+2,1,h-2,W[0]);R(x+77,S+2,1,h-2,W[2]);
 R(x,S+17,78,6,red);R(x,S+17,78,1,'#d8604e');R(x,S+24,78,1,red);R(x,B-5,78,5,W[2]);R(x,B-5,78,1,'#8a877b');
 for(const[a,w]of[[6,18],[56,16]]){R(x+a,S+5,w,9,I);R(x+a+1,S+6,w-2,7,'#2a3a46');for(let i=0;i<4;i++)R(x+a+3+i,S+11-i,2,1,'#7f9aac');R(x+a+1,S+14,w-2,1,W[0])}
 /* a side door with its handle and rail, and a cross on it */
 R(x+30,S+3,1,h-8,'#8a877b');R(x+50,S+3,1,h-8,'#8a877b');R(x+31,S+3,1,h-8,W[0]);R(x+38,S+5,4,10,red);R(x+35,S+8,10,4,red);R(x+47,S+18,2,4,'#efece0');R(x+30,B-2,21,3,I);R(x+31,B-2,19,1,'#8a9298');
 /* lamps along the edge of the roof, and the light bar */
 for(const a of[2,72])R(x+a,S+3,4,2,'#d8743a');{const e=D>14?5:3,b=T-(D>14?4:1);R(x+61,b,13,e*2+4,I);R(x+62,b+1,11,e,'#3f6cc0');R(x+62,b+1+e,11,2,'#8a9298');R(x+62,b+3+e,11,e,'#c0392e');R(x+63,b+2,5,1,'#9fc0f0');R(x+63,b+4+e,5,1,'#f09a88')}
 /* the cab, column by column: how far down its top is, 0 to 35 from the box. Roof, windshield, hood */
 const top=i=>i<13?5:i<22?5+(i-12)*1.3|0:i<34?18+(i-22)/5|0:23,q=D-2;
 for(let i=0;i<37;i++)R(x+78+i,S+top(Math.min(35,i))-q-1,1,B-S-top(Math.min(35,i))+q+2,I);
 for(let i=0;i<36;i++){const t=S+top(i),a=x+78+i,g=i>=13&&i<22;R(a,t-q,1,q,g?i===13||i===21?'#8a9298':'#2f4350':lit(i>33?W[1]:W[0]));if(g&&i>14&&i<18)R(a,t-q+2,1,q>>1,'#86a4b6');R(a,t,1,B-t,W[1]);R(a,t,1,1,W[0]);if(i>=34)R(a,t,1,B-t,W[2])}
 R(x+90,S+4-q,1,q,W[2]);for(const b of[.35,.7])R(x+103,S+19-q*b|0,8,1,W[2]);
 /* its door: a window that follows the windshield, a handle, a mirror */
 for(let i=3;i<19;i++){const t=S+Math.max(8,top(i)+3);R(x+78+i,t-1,1,S+18-t,I);if(i>3&&i<18)R(x+78+i,t,1,S+16-t,i>5&&i<9?'#5f7d90':'#2a3a46')}
 R(x+80,S+6,1,h-10,'#8a877b');R(x+98,S+18,1,h-22,'#8a877b');R(x+78,S+17,34,6,red);R(x+78,S+17,34,1,'#d8604e');R(x+83,S+19,4,2,I);R(x+99,S+10,5,7,I);R(x+100,S+11,3,5,'#8a9298');
 R(x+78,B-5,34,5,W[2]);R(x+110,S+24,4,5,I);R(x+111,S+25,3,3,'#ffe9a0');R(x+108,B-5,8,6,I);R(x+109,B-4,6,3,'#6a727a');
 carWheel(R,x+21,y,8,true);carWheel(R,x+95,y);
 /* years outside: rust at the edges, streaks, leaves on the roof */
 for(let i=0;i<16;i++){const a=odds(i,31)*108|0;R(x+a,B-1-(odds(i,32)*4|0),2+(i&1),1,i%3?'#8a5a3c':'#6f6a58')}for(const a of[4,27,53,69])R(x+a,S+2,1,4+a%5,'#b0a78e');
 if(!X_)for(let i=0;i<9;i++)R(x+2+odds(i,33)*72|0,T+2+odds(i,34)*12|0,2,1,i%2?'#8a7a3c':'#6b7a3c')}
function yard(K){
 const{R,X_}=K,I='#0d0b10',box=(x,y,w,h,c)=>{R(x,y,w,h,I);R(x+1,y+1,w-2,h-2,c);R(x+1,y+1,w-2,1,shade(c,1.35));R(x+1,y+h-2,w-2,1,shade(c,.6))};
 /* back to front, so a nearer thing stands before a farther one */
 for(const[x,y,w]of YARDTREES.filter(t=>t[1]<200))leafy(K,x,y,w);
 for(const[x,y,w]of[[330,34,26],[372,40,20],[520,38,28],[196,40,18],[648,60,20]])shrub(K,x,y,w);boulder(K,652,170,22);boulder(K,634,180,13);
 /* firewood under a tin roof */
 {const x=3,y=226;R(x+2,y+40,38,4,'#0005');box(x,y,38,40,'#4a3626');for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=x+3+i*8+(j&1)*2,b=y+11+j*7;R(a,b,7,6,I);R(a+1,b+1,5,4,['#a07a4c','#b48c5a','#94703f'][(i+j)%3]);R(a+3,b+2,1,1,'#5f4326')}box(x-3,y-4,44,12,'#7d858b');for(let i=0;i<8;i++)R(x+i*5,y-3,1,10,'#5a6268')}
 shrub(K,22,316,30);boulder(K,30,436,20);boulder(K,14,446,14);shrub(K,20,498,28,'#3f5a2c');
 /* the shed: planks, a felt roof that slopes toward you, a door with a brace, and a barrel for the rain */
 {const[x,y,w,h]=SHEDAT;R(x+3,y+h-1,w,5,'#0006');box(x,y+26,w,h-26,'#6b4d33');for(let i=6;i<w;i+=7)R(x+i,y+28,1,h-30,'#4a3422');R(x-4,y-2,w+8,34,I);for(let j=0;j<32;j++)R(x-3,y-1+j,w+6,1,shade(X_?'#c4d3e0':'#4d5a5c',.8+j*.014));for(let j=5;j<32;j+=9)R(x-3,y-1+j,w+6,1,'#323c3e');R(x-3,y+30,w+6,1,'#8a9a9c');
  box(x+17,y+36,21,h-37,'#7d5c3d');R(x+19,y+44,17,2,'#4a3422');R(x+19,y+h-9,17,2,'#4a3422');for(let i=0;i<15;i++)R(x+20+i,y+h-10-i*1.1|0,2,2,'#4a3422');R(x+33,y+51,2,3,'#d8b85a');box(x+5,y+39,9,9,'#22303a');R(x+9,y+39,1,9,'#a08a68');
  R(x+w+3,y+h+1,14,3,'#0005');box(x+w+1,y+44,14,h-43,'#4f5f52');for(const b of[49,59])R(x+w+2,y+b,12,1,'#2f3a32');R(x+w+3,y+45,10,3,'#2f5a66')}
 /* a kitchen garden */
 {const x=632,y=418;R(x,y,72,84,I);R(x+1,y+1,70,82,'#7a5c3e');R(x+3,y+3,66,78,'#33261a');for(let j=0;j<5;j++){R(x+4,y+8+j*15,64,4,'#4d3a28');for(let i=0;i<6;i++){const a=x+7+i*11,b=y+4+j*15,k=odds(i,j);if(k<.18)continue;if(j%2){R(a,b,1,8,'#a08a5a');R(a-2,b+1,5,2,'#4b6e38');R(a-1,b+4,4,2,'#5d8044');if(k>.6)R(a+1,b+3,2,2,'#c8402c')}else{R(a-3,b+1,8,6,'#1f2f1c');R(a-2,b,6,5,'#5f8450');R(a-1,b+1,3,2,'#8fb074')}}}}
 /* bushes under the living room's wall, and flowers beside the door */
 for(const[x,y,w]of[[112,552,30],[146,556,24],[300,552,28],[474,540,24],[606,552,32]])shrub(K,x,y,w);for(let i=0;i<14;i++){const x=(i<7?166:270)+i%7*4,y=556+i*5%7;R(x,y,1,5,'#3d5634');R(x-1,y-1,3,2,['#c9a04a','#c8604a','#b9a0c8'][i%3])}
 /* the ambulance nobody drove away */
 ambulance(K,VANAT[0],VANAT[1]+VANAT[3]);
 for(const[x,y,w]of YARDTREES.filter(t=>t[1]>=200))leafy(K,x,y,w);
 /* an old picket fence along the road, with a gap for the path and a mailbox beside it */
 for(let x=2,i=0;x<MW;x+=8,i++){if(x>184&&x<272||i%17===11)continue;R(x-1,582,9,3,I);R(x,583,8,1,'#b0a898');const h=14-(i*7%13===0?4:0);R(x,592-h,6,h,I);R(x+1,593-h,4,h-2,i%5?'#c4bcaa':'#a59d8c');R(x+1,593-h,1,h-2,'#e4dccb')}
 R(276,580,4,16,I);R(277,580,2,15,'#6b4a2c');box(270,570,16,11,'#5a6a78');R(272,573,8,1,'#c8d0d4');R(284,567,2,7,'#b03a2c');
}
/* where the morning sun reaches outside, at a quarter of the size: everything but what lies in the long shadows, with paler and darker shafts between trees that stand out of sight */
let SUNMAP=null,SUNFOR='';
function sunMap(){const k=MW+'x'+MH;if(SUNMAP&&SUNFOR===k)return SUNMAP;SUNFOR=k;const w=MW/4|0,h=MH/4|0,[u,v]=SUNWAY,layer=()=>{const c=mkc(w,h);return[c,c.getContext('2d')]},[c,q]=layer(),[s,z]=layer();
 z.fillStyle='#000';for(let d=0;d<=54;d+=3)for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(at(x,y)!==',')z.fillRect((x*TS+u*d)/4,(y*TS+v*d)/4,6,6);
 const blob=(x,y,r)=>{z.beginPath();z.ellipse(x/4,y/4,r/4,r/5,0,0,TAU);z.fill()};for(const[x,y,r]of YARDTREES){for(let d=0;d<r*1.1;d+=3)blob(x+u*d,y+v*d,4);for(let d=r;d<r*2.3;d+=4)blob(x+u*d,y+v*d,r*.8)}
 for(const[x,y,a,b]of[SHEDAT,VANAT])for(let d=0;d<34;d+=3)z.fillRect((x+u*d)/4,(y+b*.45+v*d)/4,a/4,b*.5/4);
 q.fillStyle='#ffc078';q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';
 q.save();q.translate(w/2,h/2);q.rotate(Math.atan2(v,u));for(let i=-20;i<20;i++){q.globalAlpha=odds(i,2)*.75;q.fillRect(-w*2,i*9+odds(i,3)*7,w*4,2+odds(i,4)*6)}q.restore();
 q.imageSmoothingEnabled=true;for(const[a,b]of[[0,0],[1,0],[0,1],[-1,-1]]){q.globalAlpha=.42;q.drawImage(s,a,b)}
 q.globalAlpha=1;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(at(x,y)!==','&&!(outAt(x,y+1)&&y>12))q.fillRect(x*6,y*6,6,6);return SUNMAP=c}
/* how high the sun stands: 0 at night, 1 on a golden morning */
const sunUp=()=>!S.camp||!MP.hide?0:S.sun>0?Math.min(1,(1-S.sun/CAMP.sunup)*1.4):morning()?goldDay()?1:.62:0;
function sunYard(ox,oy){const k=sunUp();if(k<=0)return;lg.imageSmoothingEnabled=true;lg.globalAlpha=.8*k;lg.drawImage(sunMap(),-ox/4,-oy/4)}
/* the same light once more in the air, faint, so the shafts show */
function sunAir(ox,oy){const k=sunUp();if(k<=0||!CFG.fx)return;const c=sunMap();g.imageSmoothingEnabled=true;g.globalAlpha=.23*k;g.drawImage(c,-ox,-oy,c.width*4,c.height*4);g.imageSmoothingEnabled=false;g.globalAlpha=1}
