/* ===== Doorways, and walls as you see them from above ===== */
const gap=(x,y)=>at(x,y)===':'||isDoor(at(x,y));
/* the frame round a doorway and the strip under it: wood indoors, steel in a tower or on a train, stone below ground */
const trimOf=()=>MP.trim||(MP.tower||MP.rail?'#7d858e':MP.woods?'#7a5a3e':'#7a5236');
/* each half of a doorway carries on the floor of the room it opens into, and a strip covers the join */
function doorway(K,x,y,X,Y){
 const{g,R}=K,side=gap(x,y-1)||gap(x,y+1)||(!gap(x-1,y)&&!gap(x+1,y)&&walk(at(x-1,y))),t=trimOf(),
  half=(rm,a,b,w,h)=>{g.save();g.beginPath();g.rect(X+a,Y+b,w,h);g.clip();MP.floor(K,rm,X,Y,x,y);g.restore()};
 if(side){half(roomOf(x-1,y),0,0,12,TS);half(roomOf(x+1,y),12,0,12,TS)}else{half(roomOf(x,y-1),0,0,TS,12);half(roomOf(x,y+1),0,12,TS,12)}
 if(MP.woods&&!MP.hut.some(q=>side?q===roomOf(x-1,y)||q===roomOf(x+1,y):q===roomOf(x,y-1)||q===roomOf(x,y+1)))return;
 side?(R(X+9,Y,6,TS,'#0d0b10'),R(X+10,Y,4,TS,t),R(X+10,Y,1,TS,shade(t,1.4))):(R(X,Y+9,TS,6,'#0d0b10'),R(X,Y+10,TS,4,t),R(X,Y+10,TS,1,shade(t,1.4)));
}
/* the outside of a building, on the wall nearest to you */
function outer(K,X,Y,x){
 const{R}=K,h=TS;
 if(MP.under){for(let j=0;j<2;j++)for(let i=0;i<3;i++)R(X+i*9-(j?4:0)+(i||!j?0:4),Y+j*8,i||!j?8:4,7,shade('#3a3434',.8+((x*5+i*3+j*7)%5)*.09));return}
 if(MP.woods){for(let j=0;j<3;j++){R(X,Y+j*6,TS,5,shade('#7a5636',1-j*.12));R(X,Y+j*6,TS,1,shade('#7a5636',1.25-j*.12))}return}
 if(MP.tower){R(X,Y,TS,h,'#59636f');R(X,Y,TS,1,'#808b98');R(X+23,Y,1,h,'#3f4751');R(X,Y+9,TS,1,'#3f4751');return}
 if(MP.rail&&MP.paint){R(X,Y,TS,h,MP.paint);R(X,Y,TS,1,shade(MP.paint,1.5));R(X,Y+6,TS,2,'#e4d8b4');return}
 const q=MP.brick||'#6a4438';for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=X+i*8-(j&1?4:0),l=Math.max(X,a),w=Math.min(X+TS,a+7)-l;if(w>0)R(l,Y+j*4,w,3,shade(q,.86+((x*5+i*3+j*7)%5)*.08))}
}
/* the top of a wall in its room's color, with the panelled side that faces the room. The wall nearest to you shows its outside */
function wallTop(K,x,y,X,Y){
 const{R}=K,WC=MP.walls,L=walk(at(x-1,y))&&!gap(x-1,y),Q=walk(at(x+1,y))&&!gap(x+1,y),out=at(x,y+1)===',',up=walk(at(x,y-1)),dn=walk(at(x,y+1));
 let near=false;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)near=near||walk(at(x+a,y+b));
 const W=WC[roomOf(x,y)],C=shade(W,.5),WL=WC[roomOf(x-1,y)],WR=WC[roomOf(x+1,y)];
 if(!near){R(X,Y,TS,TS,'#1b1920');return}
 R(X,Y,TS,TS,C);R(X,Y+11,TS,1,shade(W,.44));
 const f=12;
 const side=(s,w)=>{/* s 1: the room is to the right */const P=(a,n,q)=>R(s>0?X+TS-a-n:X+a,Y,n,TS,q);
  P(0,f,shade(w,.8));P(f,1,'#0d0b10');P(f-2,2,shade(w,1.35));P(0,2,shade(w,.42));P(f-6,1,shade(w,1.1));for(const b of[2,14])R(s>0?X+TS-6:X+3,Y+b,3,8,shade(w,.62))};
 if(Q)side(1,WR);if(L)side(-1,WL);
 if(out){R(X,Y,TS,8,shade(W,.62));R(X,Y,TS,1,shade(W,1.3));R(X,Y+7,TS,1,'#0d0b10');K.g.save();K.g.beginPath();K.g.rect(X,Y+8,TS,16);K.g.clip();outer(K,X,Y+8,x);R(X,Y+8,TS,2,'#0006');R(X,Y+22,TS,2,'#0007');K.g.restore()}
 else if(up&&!dn){R(X,Y,TS,2,shade(WC[roomOf(x,y-1)],1.2));R(X,Y+2,TS,1,'#15131a')}
}
/* a carpet laid as one piece from rectangles that overlap, with its border round the outside only */
function runner({R,X_},rects,col=X_?'#8e2b2a':'#7a262e',gold=X_?'#e8dcc0':'#c09a54'){for(const[d,q]of[[0,shade(col,.6)],[2,col],[5,gold],[7,col]])for(const[x,y,w,h]of rects)R(x+d,y+d,w-d*2,h-d*2,q)}
/* flat bedding on the floor, x and y in tiles */
const bedrolls=({R},l)=>{l.forEach(([x,y],i)=>{const X=x*TS+2|0,Y=y*TS+4|0,q=['#5f6f4a','#4f6278'][i%2];R(X,Y,22,43,'#0006');R(X,Y,21,41,'#0d0b10');R(X+1,Y+1,19,39,'#b8b09a');R(X+3,Y+3,15,8,'#e8e2cf');R(X+3,Y+10,15,1,'#a39d8c');R(X+1,Y+15,19,25,q);R(X+1,Y+15,19,3,shade(q,1.4));for(let k=0;k<3;k++)R(X+1,Y+22+k*6,19,1,shade(q,.75))})};
/* a hotel's front desk. The panels share out whatever width there is. small leaves room for the holiday tree */
function frontDesk({R,B,gift,X_},X,Y,w,h,tree){
 const small=w<100;
 const F=Y+h-19,n=Math.round(w/24),pw=(w-6-(n+1)*3)/n;
 R(X+3,Y+h-1,w-4,5,'#0005');B(X,Y+2,w,h-3,'#7a4a2c');
 /* top: grain, a lit back edge and a brass lip */
 R(X+2,Y+4,w-4,F-Y-7,'#a87444');for(let j=0;j<3;j++)for(let i=0;i<(w-38)/30;i++)R(X+6+i*30+j*9,Y+8+j*6,14,1,'#99683b');R(X+2,Y+4,w-4,1,'#c99258');R(X+1,F-3,w-2,3,'#c9a04e');R(X+1,F-3,w-2,1,'#f0cf84');R(X+1,F,w-2,2,'#2f190f');
 /* front: framed panels between posts, and a kick board */
 R(X+1,F+2,w-2,13,'#552f1c');for(let i=0;i<n;i++){const a=X+6+i*(pw+3)|0,b=(X+6+i*(pw+3)+pw|0)-a;R(a,F+3,b,10,'#3a1f12');R(a+1,F+4,b-1,9,'#6b3f26');R(a+3,F+6,b-6,5,'#7d4c2f');R(a+3,F+6,b-6,1,'#a06a42')}R(X+1,F+14,w-2,2,'#24130b');
 /* banker's lamp */
 const L=X+8,T=Y+1;R(L+2,T+14,11,3,'#0d0b10');R(L+3,T+14,9,2,'#c9a04e');R(L+6,T+5,3,10,'#8a6a34');R(L+6,T+5,1,10,'#d8b060');R(L-1,T-1,17,8,'#0d0b10');R(L,T,15,5,'#2f7a58');R(L+1,T,13,1,'#6fbf98');R(L+1,T+5,13,1,'#fff2c0');
 /* guest book and pen */
 const G=X+(w*.25|0);R(G-1,Y+8,30,15,'#4a2418');R(G,Y+8,28,13,'#e8e2cf');R(G+13,Y+8,2,13,'#b8b09a');for(let i=0;i<4;i++){R(G+2,Y+10+i*3,i%3?9:7,1,'#8a8577');if(i<2)R(G+17,Y+10+i*3,8-i*3,1,'#8a8577')}for(let i=0;i<5;i++)R(G+19+i,Y+19-i,2,1,'#22252c');
 /* bell: a base, a dome with a shine, a button */
 const D=X+(small?55:w*.62|0);R(D-1,Y+18,13,4,'#0d0b10');R(D,Y+18,11,2,'#4a3a22');R(D,Y+12,11,7,'#0d0b10');R(D+2,Y+11,7,2,'#0d0b10');R(D+1,Y+13,9,5,'#d8a83a');R(D+2,Y+12,7,2,'#e8c050');R(D+3,Y+13,2,3,'#fff2c0');R(D+1,Y+17,9,1,'#94702a');R(D+4,Y+9,3,3,'#0d0b10');R(D+5,Y+10,1,2,'#f0cf84');
 /* telephone: the handset lies across a body with a dial */
 if(!(X_&&tree)){const P=X+w-31;R(P+2,Y+22,23,2,'#0004');R(P+3,Y+10,20,13,'#0d0b10');R(P+4,Y+11,18,11,'#2c2c34');R(P+4,Y+20,18,2,'#1a1a20');R(P+8,Y+12,10,9,'#0d0b10');R(P+9,Y+13,8,7,'#d8d4c4');for(const[a,b]of[[12,13],[15,14],[15,17],[12,18],[9,17],[9,14]])R(P+a,Y+b,1,1,'#26262c');R(P+12,Y+16,2,1,'#a83a34');
  R(P,Y+4,26,8,'#0d0b10');R(P+1,Y+5,24,3,'#3c3c46');R(P+1,Y+5,24,1,'#6a6a78');R(P+1,Y+8,6,3,'#33333c');R(P+19,Y+8,6,3,'#33333c');}
 if(X_){R(X+3,F+1,w-6,2,'#2f6b3c');for(let i=0;i<w/9-1;i++)R(X+6+i*9,F+2,2,2,XC[i%5])}
}
/* the way in from the street: a pair of doors over three tiles. The middle, where the window tile is, has been smashed out and boarded up */
function entrance(K,x,y,glass){
 const{R}=K,X=(x-1)*TS,Y=y*TS,f=glass?'#8a939c':'#7a4a2c',e=glass?'#cfd6dc':'#d0a857';
 /* path to the street */
 for(let j=0;j<8&&at(x,y+1+(2+j*12)/TS|0)===','&&floorAt(Y+26+j*12)===floorAt(Y);j++)for(let i=0;i<3;i++){const q=shade(glass?'#4a4e56':'#54504a',.85+((i*5+j*3)%4)*.07);R(X+i*24,Y+26+j*12,24,12,'#1d1c20');R(X+i*24,Y+26+j*12,23,11,q);R(X+i*24,Y+26+j*12,23,1,shade(q,1.25))}
 R(X-4,Y+22,80,5,'#0d0b10');R(X-3,Y+22,78,3,'#8a857a');R(X-3,Y+22,78,1,'#b8b2a4');
 R(X-3,Y,78,24,'#0d0b10');R(X-2,Y,76,3,e);R(X-2,Y+3,76,2,shade(e,.55));R(X-2,Y,3,23,e);R(X+71,Y,3,23,e);
 /* the two leaves, still on their hinges */
 for(const s of[0,1]){const a=X+(s?49:2);R(a,Y+5,21,18,f);R(a,Y+5,21,1,shade(f,1.4));R(a+3,Y+7,15,10,'#0a0f18');R(a+4,Y+8,13,8,glass?'#2f4456':'#22344a');for(let i=0;i<4;i++)R(a+6+i,Y+14-i*2,3,1,'#6f90a8');if(!glass)R(a+10,Y+7,1,10,f);R(a+(s?1:17),Y+12,2,6,'#ffd98a');R(a+2,Y+19,17,3,shade(f,.7))}
 /* what is left in the middle */
 R(X+24,Y+3,24,21,'#0a0d14');R(X+24,Y+18,24,6,'#1c2026');for(const[a,b,w]of[[25,5,4],[43,4,4],[25,14,3],[44,16,3]])R(X+a,Y+b,w,2,'#8fb4cc88');
 /* a mat just inside */
 if(glass){R(X+8,Y-22,56,17,'#15161a');R(X+9,Y-21,54,15,'#33373e');for(let i=0;i<13;i++)R(X+11+i*4,Y-20,1,13,'#454a53')}
 /* a lamp on either side */
 for(const a of[-12,78]){R(X+a,Y+8,7,10,'#0d0b10');R(X+a+1,Y+9,5,7,'#ffd98a');R(X+a+2,Y+9,2,3,'#fff6d8')}
}
