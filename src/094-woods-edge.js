/* ===== What lies in the trees around the woods floors. You always walk up the map, so a thing keeps its side from floor to floor:
   the river is on the right on all five, and the old water works with its power line is on the left. =====
   road: [x, width, from row, to row]. lane: [row, height], a road across. poles: [x, row] of each pole's foot. All in tiles, and none of it changes play */
const onRoad=(X,Y)=>{const x=X/TS|0,y=Y/TS|0;return(MP.road||[]).some(q=>x>=q[0]&&x<q[0]+q[1]&&y>=q[2]&&y<q[3])||!!MP.lane&&y>=MP.lane[0]&&y<MP.lane[0]+MP.lane[1]};
/* grass that grows in over a road's edges */
const verge=(K,X,Y)=>{if(!onRoad(X,Y))return;const{R,r,X_}=K,q=shade(X_?'#b4c5d4':'#2a3a26',.72);for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]]){if(onRoad(X+a*TS,Y+b*TS)||X+a*TS<0||Y+b*TS<0||at(X/TS+a,Y/TS+b)===undefined)continue;for(let i=0;i<TS;i+=2){const h=2+(r()*4|0);a?R(a<0?X:X+TS-h,Y+i,h,2,q):R(X+i,b<0?Y:Y+TS-h,2,h,q)}}};
/* what grows where no tree stands: ferns, a stump, a mossy stone, toadstools */
const brushwood=({R,r,X_},x,y)=>{const k=r(),G=X_?['#9fb2c4','#c4d3e0']:['#24402a','#355a38'];x+=(r()*10|0)-5;
 if(k<.6){R(x-7,y+2,15,3,'#0004');for(let i=-3;i<=3;i++){const h=9-Math.abs(i)*2;for(let j=0;j<h;j++)R(x+i*(1+j*.28)|0,y+1-j,2,1,G[j>h-4?1:0])}}
 else if(k<.76){R(x-7,y+2,16,4,'#0005');R(x-6,y-6,12,10,'#0d0b10');R(x-5,y-3,10,6,'#4a3626');R(x-5,y-5,10,4,X_?'#d0dde8':'#8a6a48');R(x-2,y-4,4,2,'#6a4e34')}
 else if(k<.92){R(x-8,y+3,18,3,'#0005');R(x-7,y-4,15,9,'#0d0b10');R(x-6,y-3,13,7,'#4a5054');R(x-5,y-5,10,3,'#0d0b10');R(x-4,y-4,8,3,'#6a7074');R(x-5,y-2,5,2,X_?'#d0dde8':'#3f5a38')}
 else for(const[a,b]of[[-4,0],[1,2],[4,-2]]){R(x+a,y+b,2,3,'#b8ae98');R(x+a-1,y+b-2,4,2,'#a03a2c');R(x+a,y+b-2,1,1,'#e8d8c8')}};
/* a wooden pole and the wires between two of them. They lead from the water works to the ranger's cabin */
const pole=({R},x,y)=>{x|=0;R(x-3,y-2,14,4,'#0006');R(x-3,y-78,7,78,'#0d0b10');R(x-2,y-77,5,76,'#4a3a2c');R(x-2,y-77,1,76,'#6f5842');R(x-15,y-70,31,5,'#0d0b10');R(x-14,y-69,29,3,'#5a4636');for(const a of[-12,10])R(x+a,y-73,3,4,'#8fa2a2')};
const wires=({R},P)=>{const L=[[P[0][0]*TS,ROWS*TS+190],...P.map(q=>[q[0]*TS,q[1]*TS+20]),[P[P.length-1][0]*TS,-60]];for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i];for(const s of[-11,11])for(let y=d;y<b;y+=2){const k=(y-d)/(b-d);R(c+(a-c)*k+s+Math.sin(k*PI)*5|0,y-73,1,2,'#0a0c10')}}};
/* the old storm water works. Its near side is the left wall of the first floor: a concrete roof you look down on, a round settling tank, and a basin that feeds the pipe.
   Two parts of it have fallen in, and that is where they come from. The wall at the bottom faces you */
function works({R,r,X_}){
 const W=119,T=40,B=446,F=46,c='#6c7074',line='#4a4e52',dark='#0d0b10',ice=X_?'#c4d3e0':0;
 R(0,B+F,W+6,7,'#0006');R(W,T+8,6,B+F-T-4,'#0006');R(0,T,W,B-T,dark);R(0,T+1,W-1,B-T-1,c);
 /* slabs, each cast a little lighter or darker, with rain streaks and moss in the joints */
 for(let y=T+1;y<B;y+=45)for(let x=-28;x<W-1;x+=49){const a=Math.max(0,x),w=Math.min(48,W-1-x)-(a-x),h=Math.min(44,B-y);R(a,y,w,h,shade(X_?'#a4b0ba':c,.9+r()*.14));R(a,y,w,1,'#ffffff14');R(a+w,y,1,h,line);R(a,y+h,w+1,1,line);for(let i=0;i<9;i++)R(a+r()*w|0,y+r()*h|0,1+r()*3|0,1,r()<.5?'#5a5e62':'#7c8084');if(r()<.5)for(let i=0;i<7;i++)R(a+w-5+(r()*6|0),y+(r()*h|0),3,2,'#46583a')}
 /* the low wall round the edge */
 R(W-10,T,10,B-T,dark);R(W-9,T+1,8,B-T-1,'#82868a');R(W-9,T+1,2,B-T-1,'#a4a8ac');for(let y=T+30;y<B;y+=45)R(W-9,y,8,1,'#5a5e62');R(0,T,W,8,dark);R(0,T+1,W-1,6,'#8c9094');R(0,B-7,W,8,dark);R(0,B-6,W-1,6,'#8c9094');R(0,B-6,W-1,1,'#b0b4b8');
 const disc=(x,y,q,k)=>{for(let i=-q;i<=q;i++){const w=Math.sqrt(q*q-i*i)|0,a=Math.max(0,x-w);R(a,y+i,x+w-a,1,k)}};
 /* the tank: rim, inner wall in shade, still water, and the walkway to its middle */
 {const x=52,y=258;disc(x,y,49,dark);disc(x,y,48,'#94989c');disc(x,y,44,'#5a5e62');disc(x,y,42,dark);disc(x,y+2,40,'#223a42');for(let i=0;i<34;i++){const u=r()*TAU,d=r()*35;R(x+Math.cos(u)*d|0,y+4+Math.sin(u)*d*.95|0,3+r()*7|0,1,r()<.4?'#3f6a5a':'#33606e')}for(let i=0;i<18;i++){const u=.5+r()*1.1,d=26+r()*9;R(x+Math.cos(u)*d|0,y+Math.sin(u)*d|0,5,3,'#4a6238')}
  R(x,y-7,56,15,dark);R(x,y-6,56,12,'#5a636c');for(let i=0;i<14;i++)R(x+1+i*4,y-5,1,10,'#3a424a');for(const a of[y-10,y+6]){R(x-2,a,58,3,dark);R(x-1,a,56,1,'#c8902c')}disc(x,y,11,dark);disc(x,y-1,9,'#7a8288');disc(x,y-2,5,'#4a5258')}
 /* the basin: water runs from here to the pipe, under a gate with a wheel */
 R(8,376,72,60,dark);R(9,377,70,58,'#94989c');R(14,382,60,48,dark);R(15,388,58,41,'#1f3a42');R(15,383,58,6,'#4a4e52');for(let i=0;i<18;i++)R(17+r()*48|0,391+r()*35|0,5+r()*6|0,1,'#2f626e');
 R(72,384,W-80,16,dark);R(72,386,W-80,12,'#1f3a42');for(let i=0;i<5;i++)R(74+i*7,388+i*3%8,5,1,'#4f8a96');R(70,378,8,28,dark);R(71,379,6,26,'#7a4a34');R(71,379,2,26,'#9a6242');disc(74,374,8,dark);disc(74,374,7,'#a83a2c');disc(74,374,4,dark);R(68,373,13,2,'#a83a2c');R(73,368,2,13,'#a83a2c');
 /* a hatch and a vent */
 R(30,66,34,28,dark);R(31,67,32,25,'#4a5560');R(31,67,32,2,'#74808c');R(43,78,8,3,'#c8ccd0');R(81,92,20,6,'#0005');R(78,68,20,28,dark);R(79,69,18,9,'#a4a8ac');R(79,78,18,17,'#6a6e72');for(let i=0;i<3;i++)R(81,81+i*4,14,2,'#24282c');
 /* where the roof fell in: the back wall of the room below, its floor, broken slabs and bent steel */
 for(const[y0,h]of[[146,58],[318,40]]){const jag=i=>(i*37%7)+(i*13%5);
  for(let i=0;i<W;i+=3){if(i<26)continue;const e=i<44?(44-i)*.7|0:0,a=y0+jag(i)-3+e,b=y0+h-jag(i+4)+3-e;R(i,a-1,3,b-a+2,dark);R(i,a,3,14,'#3c4044');R(i,a+14,3,b-a-14,'#1c1f20');R(i,b-2,3,2,'#565a5e')}
  for(let i=0;i<30;i++){const x=40+r()*76|0,y=y0+18+r()*(h-26)|0,s=2+r()*4|0;R(x,y+s-1,s+2,2,dark);R(x,y,s+1,s,['#5a5e62','#74787c','#3a3e40'][i%3])}
  for(const[x,y,l]of[[34,y0+8,12],[62,y0+5,9],[96,y0+4,11]]){R(x,y,2,l,'#7a4a34');R(x+2,y+l-2,3,2,'#7a4a34')}
  for(let i=0;i<7;i++)R(W-2+(i*5%9),y0+16+i*(h-24)/7|0,3+i%3,3,i&1?'#74787c':'#4a4e52')}
 for(const[x,y,n]of[[30,206,9],[100,108,12],[96,300,6]]){let a=x,b=y;for(let i=0;i<n;i++){R(a,b,2,2,'#3c4044');a+=r()*4-1|0;b+=1+r()*2|0}}
 /* the wall that faces you, with a steel door, a sign for deep water, a grille, and stains under the joints */
 R(0,B,W,F,dark);R(0,B+1,W-1,F-2,'#565a5e');R(0,B+1,W-1,2,'#7a7e82');for(let x=20;x<W;x+=49)R(x,B+2,1,F-4,'#3a3e42');for(let i=0;i<13;i++)R(r()*W|0,B+3,2,6+r()*26|0,'#43474a');for(let i=0;i<24;i++)R(r()*(W-6)|0,B+F-5-(r()*5|0),5,3,ice||'#3f5236');
 R(42,B+9,28,F-10,dark);R(44,B+11,24,F-13,'#4a6258');R(44,B+11,24,2,'#6a8a7a');R(55,B+11,2,F-13,dark);R(51,B+26,3,4,'#c8ccd0');R(58,B+26,3,4,'#c8ccd0');R(51,B+3,10,4,dark);R(52,B+4,8,2,'#8a8060');
 R(78,B+13,32,16,dark);R(79,B+14,30,14,'#c8b03a');for(let i=0;i<3;i++)for(let x=0;x<22;x++)R(83+x,B+17+i*3+(Math.sin(x*.6+i)*1.2|0),1,1,'#1a1d20');
 R(6,B+14,28,14,dark);for(let i=0;i<4;i++)R(8,B+16+i*3,24,1,'#5a636c');
}
