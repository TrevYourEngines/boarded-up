/* ===== Out on a roof there are no rooms, so its walls are a low ledge with a railing on it. sky: which rooms of a map are open to the sky ===== */
const skyRoom=k=>!!MP.sky&&MP.sky.includes(k);
/* true for a wall tile or window that touches only open roof */
const skyWall=(x,y)=>{if(!MP.sky)return false;let n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(walk(at(x+a,y+b))){if(!skyRoom(roomOf(x+a,y+b)))return false;n++}return n>0};
const STEEL=['#0d0b10','#8d969f','#c2c9d0','#5b636c'];
/* the ledge as tall as your knee, seen from the roof. The railing stands on it, and the city shows between its bars */
function ledgeFace({R},X,Y,x){
 R(X,Y+8,TS,16,STEEL[0]);R(X,Y+9,TS,4,STEEL[1]);R(X,Y+9,TS,1,STEEL[2]);R(X,Y+14,TS,9,STEEL[3]);R(X,Y+14,TS,2,'#3c434b');if(x%2)R(X+11,Y+14,1,9,'#474e57');R(X,Y+22,TS,2,'#2c3138');
 for(const h of[-7,0]){R(X,Y+h-1,TS,4,STEEL[0]);R(X,Y+h,TS,2,'#a3acb4');R(X,Y+h,TS,1,'#d2d8dd')}R(X+10,Y-9,4,19,STEEL[0]);R(X+11,Y-8,2,17,'#a3acb4');
}
/* the ledge along a side, and round a corner, from above */
function ledgeSide({R,g},x,y,X,Y){
 const L=openAt(x-1,y),Q=openAt(x+1,y);
 const strip=(a,n,b=0,h=TS)=>{R(X+a,Y+b,n,h,STEEL[0]);R(X+a+1,Y+b,n-2,h,STEEL[1]);R(X+a+1,Y+b,1,h,STEEL[2]);R(X+a+4,Y+b,3,h,STEEL[0]);R(X+a+5,Y+b,1,h,'#d2d8dd');if(b+h>14)R(X+a+3,Y+10,5,5,STEEL[0]),R(X+a+4,Y+11,3,3,'#d2d8dd')};
 if(Q)strip(12,12);if(L)strip(0,12);
 if(!L&&!Q&&!openAt(x,y+1)&&!openAt(x,y-1))for(const s of[1,-1])for(const t of[1,-1])if(openAt(x+s,y+t)){const a=s>0?12:0;if(t>0)strip(a,12,9,15);else{strip(a,12,0,8);if(at(x,y+1)===','){R(X+a,Y+7,12,1,STEEL[0]);g.save();g.beginPath();g.rect(X+a,Y+8,12,16);g.clip();outer({R},X,Y+8,x);R(X,Y+8,TS,2,'#0006');g.restore()}}}
}
/* the ledge nearest to you: its top, then the outside of the tower */
function ledgeNear({R},X,Y,x){R(X,Y,TS,8,STEEL[0]);R(X,Y,TS,7,STEEL[1]);R(X,Y,TS,2,STEEL[2]);outer({R},X,Y+8,x);R(X,Y+8,TS,2,'#0006');R(X,Y+22,TS,2,'#0007')}
const ledgeRail=({R},X,Y)=>{R(X,Y-8,TS,4,STEEL[0]);R(X,Y-7,TS,2,'#a3acb4');R(X,Y-7,TS,1,'#d2d8dd');R(X+10,Y-8,4,12,STEEL[0]);R(X+11,Y-7,2,10,'#a3acb4')};
/* a place where the ledge has been broken through: stumps at each end and rubble between them */
function ledgeGap({R},w){
 const X=w.x*TS,Y=w.y*TS,v=w.nx!==0,bits=[[6,14,4],[12,18,3],[17,12,5],[9,20,3]];
 if(v){const a=w.nx>0?12:0;R(X+a,Y,12,TS,'#2c3138');for(const b of[0,20]){R(X+a,Y+b-1,12,6,STEEL[0]);R(X+a+1,Y+b,10,4,STEEL[1]);R(X+a+1,Y+b,10,1,STEEL[2])}}
 else{const b=w.ny>0?12:0;R(X,Y+b,TS,w.ny>0?12:8,'#2c3138');for(const a of[-1,20]){R(X+a,Y+(w.ny>0?6:0),5,w.ny>0?18:9,STEEL[0]);R(X+a+1,Y+(w.ny>0?7:1),3,w.ny>0?16:6,STEEL[1])}}
 for(const[a,b,s]of bits){const x=v?X+(w.nx>0?b-2:b-8):X+a,y=v?Y+a:Y+(w.ny>0?b:b-13);R(x,y,s,3,'#747c85');R(x,y,s,1,'#a3acb4')}
}
/* a duct or a cable laid across the roof, through its corners in tiles */
const duct=({R},l)=>{for(const[o,w,q]of[[0,14,'#0d0b10'],[1,12,'#7a838c']])for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i];R(Math.min(a,c)*TS-7+o,Math.min(b,d)*TS-7+o,Math.abs(a-c)*TS+w,Math.abs(b-d)*TS+w,q)}
 for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i],x=Math.min(a,c)*TS,y=Math.min(b,d)*TS,n=Math.abs(a-c)*TS+Math.abs(b-d)*TS;if(b===d){R(x-5,y-6,n+10,2,'#a9b2ba');for(let k=10;k<n;k+=20)R(x+k,y-6,2,12,'#4d555e')}else{R(x-6,y-5,2,n+10,'#a9b2ba');for(let k=10;k<n;k+=20)R(x-6,y+k,12,2,'#4d555e')}}};
const cable=({R},l,q='#15161a',hi='#4a4d55')=>{for(let i=1;i<l.length;i++){const[a,b]=l[i-1],[c,d]=l[i],x=Math.min(a,c)*TS|0,y=Math.min(b,d)*TS|0,w=Math.abs(a-c)*TS|0,h=Math.abs(b-d)*TS|0;R(x-1,y-1,w+3,h+3,q);h?R(x,y,1,h+1,hi):R(x,y,w+1,1,hi)}};
