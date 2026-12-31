/* ===== What lies in the earth around the hotel's basements. You always walk up the map, so a thing keeps its side from floor to floor:
   the brick storm drain is on the left on every floor, and comes out as the storm pipe in the woods. The iron water mains are on the right.
   MP.sub: how deep, 1 (Laundry) to 9 (Sunken ballroom). Roots reach the first two, bricks and lost things lie in the clay below, and from 6 on the ground is wet. None of it changes play ===== */
const SOIL=[['#2c2119','#3a2b1f','#48372a'],['#2a221e','#372c26','#453930'],['#1d2224','#283030','#36403e']];
const soilOf=()=>MP.sub<3?0:MP.sub<6?1:2;
function soil({R,r},X,Y){
 const C=SOIL[soilOf()];for(let j=0;j<TS;j+=4)for(let i=0;i<TS;i+=4){const v=patchy(X+i,Y+j,48,31)*.7+odds((X+i)*3,Y+j)*.3;R(X+i,Y+j,4,4,shade(C[v<.36?0:v<.64?1:2],.8+v*.2))}
 for(let i=0;i<3;i++){const a=X+r()*20|0,b=Y+r()*20|0,w=2+r()*3|0;R(a,b+w-1,w+1,1,'#0f0b0a');R(a,b,w,w-1,shade(C[2],1.15+r()*.4))}
 return true}
/* ground nobody digs through: outside tiles away from every hole the dead come out of */
const buriedAt=(x,y,w,h)=>{for(const a of[x,x+w])for(const b of[y,y+h])if(at(a/TS|0,b/TS|0)!==',')return false;
 return!WINS.some(q=>{const a=q.cx-q.nx*40,b=q.cy-q.ny*40;return x+w>a-38&&x<a+38&&y+h>b-38&&y<b+38})};
/* rough stone the walls stand on */
function footings({R}){
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(at(x,y)!==',')continue;const X=x*TS,Y=y*TS,w=(a,b)=>x+a>=0&&y+b>=0&&x+a<COLS&&y+b<ROWS&&!outAt(x+a,y+b);
  const st=(a,b,c,d)=>{const q=shade(MP.sub<6?'#6b6058':'#56605e',.72+odds(a,b)*.4);R(a,b,c,d,'#120e0d');R(a,b,c-1,d-1,q);R(a,b,c-1,1,shade(q,1.3))};
  if(w(1,0))for(let i=0;i<3;i++){const e=8+odds(X,Y+i)*4|0;st(X+TS-e,Y+i*8,e,8)}
  if(w(-1,0))for(let i=0;i<3;i++)st(X,Y+i*8,8+odds(X,Y+i)*4|0,8);
  if(w(0,1))for(let i=0;i<3;i++){const e=8+odds(X+i,Y)*4|0;st(X+i*8,Y+TS-e,8,e)}
  if(w(0,-1))for(let i=0;i<3;i++)st(X+i*8,Y,8,7+odds(X+i,Y)*4|0)}}
/* the top of a round brick drain. Deeper down more of it has fallen in, and you see the water */
function stormDrain({R}){
 const x=3,w=27,wet=MP.sub>5;R(x+w,0,4,MH,'#0006');R(x-1,0,w+2,MH,'#0d0b10');
 for(let y=0,j=0;y<MH;y+=5,j++)for(let i=0;i<4;i++){const a=x+(i?i*7-(j&1?4:0):0),e=Math.min(x+w,x+(i+1)*7-(j&1&&i<3?4:0)),u=(a+3-x)/w,q=shade(wet?'#5a4a44':'#74493a',(1.08-Math.abs(u-.4)*1.1)*(.86+odds(i,j)*.26));R(a,y,e-a-1,4,q)}
 for(let y=70,k=0;y<MH;y+=150,k++){R(x-2,y,w+4,7,'#0d0b10');R(x-1,y+1,w+2,5,'#8a8278');R(x-1,y+1,w+2,1,'#b4aca0');
  if(MP.sub>2&&odds(k,MP.sub)<(wet?1:.5)){const h=wet?46:24,t=y+40;for(let j=0;j<h;j++){const c=j/5|0,m=j<5||j>=h-5?7:0,a=x+2+m+(odds(c,k)*6|0),b=x+w-2-m-(odds(k,c)*6|0);R(a-1,t+j,b-a+2,1,'#0d0b10');if(j&&j<h-1)R(a,t+j,b-a,1,j<6?'#2a1d1a':wet?(odds(j,k)<.22?'#3f7078':'#1f3f48'):'#15110f')}
   for(let i=0;i<4;i++){const a=x+w+3+odds(i,k)*7|0,b=t+i*h/4|0;R(a,b+3,6,2,'#0009');R(a,b,5,3,'#74493a')}}}
 if(wet)for(let i=0;i<MH/9;i++){const y=odds(i,5)*MH|0;R(x+odds(i,6)*w*.8|0,y,4,2,'#3f5a3c')}
}
/* two iron mains side by side, bolted together every few steps */
function mains({R}){
 const wet=MP.sub>5,P=[[MW-31,9,wet?'#4a6a64':'#6f7a80'],[MW-17,12,wet?'#6a4e3e':'#7d5640']];
 for(const[x,w,c]of P){R(x+w+1,0,3,MH,'#0006');R(x-1,0,w+2,MH,'#0d0b10');R(x,0,w,MH,shade(c,.7));R(x+1,0,w-4,MH,c);R(x+2,0,2,MH,shade(c,1.4))}
 for(const[x,w,c,o]of[[...P[0],46],[...P[1],96]])for(let y=o,k=0;y<MH;y+=112,k++){R(x-3,y,w+6,10,'#0d0b10');R(x-2,y+1,w+4,8,shade(c,.85));R(x-2,y+1,w+4,1,shade(c,1.5));R(x-2,y+5,w+4,1,'#0d0b10');R(x-1,y+3,2,1,'#d0c8b8');R(x+w-1,y+3,2,1,'#d0c8b8');
  if(odds(k,x)<(wet?.7:.35)){R(x+1,y+10,w-3,8,'#8a4f2e');R(x+2,y+18,w-6,5,'#6f3f28')}
  if(wet&&k%2){puddle({R},(x-6)/TS,(y+20)/TS,11,'#2c4a50')}}
 /* one wheel to shut the water off */
 const v=P[1],y=MH*.56|0;if(buriedAt(MW-34,y-14,30,28)){const x=v[0]+6;for(const[d,q]of[[12,'#0d0b10'],[11,'#8f7a34'],[8,'#0d0b10']])for(let j=-d;j<=d;j++){const l=Math.sqrt(d*d-j*j)|0;R(x-l,y+j,l*2+1,1,q)}for(const[a,b,w,h]of[[-8,-1,17,3],[-1,-8,3,17]])R(x+a,y+b,w,h,'#a89248');R(x-6,y-10,9,1,'#d0b868');R(x-2,y-2,5,5,'#d8d0b8')}
}
/* tree roots that found their way down. They grow from the top of the map and thin out */
function rootsIn({R}){
 const L=[],grow=(x,y,a,w,n,s)=>{for(let i=0;i<n;i++){const q=Math.max(1,w*(1-i/n*.8))|0;if(!buriedAt(x,y,4,4))return;L.push([x|0,y|0,q]);x+=Math.cos(a)*2;y+=Math.sin(a)*2;a+=(odds(s,i)-.5)*.6;if(w>1.6&&i%9===6)grow(x,y,a+(i&1?1:-1)*.8,w*.6,n*.5|0,s+i+7)}};
 for(let x=44,k=0;x<MW-40;x+=62,k++){const a=PI/2+(odds(k,3)-.5)*1.9;grow(x+odds(k,1)*30,1,a,5.5-MP.sub,40,k*13+MP.sub)}
 for(const[x,y,q]of L)R(x-1,y-1,q+2,4,'#120c08');for(const[x,y,q]of L){R(x,y,q,2,'#6b4e34');if(q>2)R(x,y,1,2,'#8a6a48')}}
/* things lost in the ground, each from its lower left corner */
const LOST={
 stones(R,x,y,k){for(const[a,b,w,h]of[[0,-9,11,9],[9,-6,9,6],[4,-14,8,6]])pebble(R,x+a,y+b,w,h,shade(MP.sub<6?'#6e655c':'#59645f',.85+odds(a,k)*.3))},
 bricks(R,x,y,k){for(const[a,b]of[[0,-6],[10,-5],[5,-12]]){R(x+a-1,y+b-1,11,8,'#120c0a');R(x+a,y+b,9,6,['#8a4a38','#7a4032','#94563f'][(a+k)%3]);R(x+a,y+b,9,1,'#b07058')}},
 bottles(R,x,y){for(const[a,q]of[[0,'#3f7050'],[9,'#7a5a30']]){R(x+a-1,y-9,8,10,'#0d0b10');R(x+a+1,y-14,4,6,'#0d0b10');R(x+a,y-8,6,8,q);R(x+a+2,y-13,2,5,q);R(x+a+1,y-7,1,5,shade(q,1.8))}},
 bones(R,x,y){for(const[a,b,w,h]of[[0,-9,6,6],[3,-7,13,5],[13,-6,6,7],[2,0,8,4]])R(x+a,y+b,w,h,'#120c0a');for(const[a,b,w,h,q]of[[1,-8,4,4,'#a89e86'],[4,-6,11,2,'#9a907a'],[14,-5,4,2,'#a89e86'],[14,-2,3,2,'#8a806a'],[3,1,6,2,'#8a806a']])R(x+a,y+b,w,h,q)},
 skull(R,x,y){R(x,y-13,14,11,'#120c0a');R(x+3,y-4,8,5,'#120c0a');R(x+1,y-12,12,9,'#a89e86');R(x+4,y-4,6,4,'#94896f');R(x+2,y-12,8,2,'#c4baa0');R(x+3,y-8,3,3,'#1a1412');R(x+8,y-8,3,3,'#1a1412');R(x+6,y-3,1,3,'#1a1412')},
 pot(R,x,y){R(x,y-14,16,15,'#120c0a');R(x+1,y-10,14,10,'#9a5a3a');R(x+3,y-13,10,3,'#b8744e');R(x+4,y-12,8,2,'#2a1610');R(x+2,y-9,2,7,'#c4835c');R(x+1,y-6,14,1,'#d8b080');R(x+10,y-10,3,5,'#2a1610')},
 wheel(R,x,y){const c=9;for(let a=0;a<44;a++){const u=a/44*TAU;R(x+c+Math.cos(u)*9-1|0,y-c+Math.sin(u)*9-1|0,4,4,'#120c0a')}for(let a=0;a<44;a++){if(a>5&&a<10)continue;const u=a/44*TAU;R(x+c+Math.cos(u)*9|0,y-c+Math.sin(u)*9|0,2,2,'#8a6644')}for(let a=0;a<6;a++){const u=a/6*TAU;for(let d=2;d<8;d++)R(x+c+Math.cos(u)*d|0,y-c+Math.sin(u)*d|0,2,2,'#6f5036')}R(x+c-1,y-c-1,4,4,'#a8886a')},
 shell(R,x,y){const o=(cx,cy,d,q)=>{for(let j=-d;j<=d;j++){const l=Math.sqrt(d*d-j*j+d*.6)|0;R(cx-l,cy+j,l*2+1,1,q)}};o(x+9,y-7,8,'#0f1213');o(x+9,y-7,7,'#8f9a90');o(x+9,y-7,5,'#39423f');o(x+8,y-7,4,'#7f8a82');o(x+9,y-6,2,'#39423f');R(x+9,y-7,2,2,'#a4aea2');for(let u=.3;u<TAU;u+=.6)R(x+9+Math.cos(u)*6.4|0,y-7+Math.sin(u)*6.4|0,1,1,'#56605a')},
 seep(R,x,y){puddle({R},(x+9)/TS,(y-5)/TS,13,'#2c4a50');R(x+4,y-7,5,1,'#8fc0c4');R(x+11,y-4,4,1,'#6aa0a8')}};
const LOSTIN=[['stones','bottles','bricks','stones','pot'],['bricks','bones','stones','wheel','skull','pot'],['seep','stones','stones','seep','bones','shell','stones','stones']];
function underground(K){
 const{R}=K;footings(K);stormDrain(K);mains(K);if(MP.sub<3)rootsIn(K);
 const L=LOSTIN[soilOf()];for(let y=22;y<MH;y+=34)for(let x=42;x<MW-58;x+=40){const a=x+odds(x,y+MP.sub)*16|0,b=y+odds(y,x)*14|0;if(odds(a,b+MP.sub)<.58&&buriedAt(a-3,b-17,25,20))LOST[L[odds(x+7,y+MP.sub*3)*L.length|0]](R,a,b,x)}
}
