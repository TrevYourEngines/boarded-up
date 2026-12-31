/* ===== What lies around the labs: bedrock, the concrete shell they were poured into, a service tunnel on the left and the cooling pipes on the right, on all five floors.
   MP.rock: how deep, 1 to 5. The deeper, the more has leaked out of the pipes. Drawn in real map coordinates, like the hotel's basements in 096-underground.js, and it changes no play ===== */
const bedrock=({R,r},X,Y)=>{const C=['#1f252b','#28303a','#333d46'];
 for(let j=0;j<TS;j+=4)for(let i=0;i<TS;i+=4){const x=X+i,y=Y+j,v=patchy(x+y*.5,Math.abs(y-x*.4),36,91)*.75+odds(x,y*3)*.25;R(x,y,4,4,C[v<.4?0:v<.62?1:2])}
 /* cracks that run the same way through all of it */
 for(let i=0;i<2;i++){let a=X+r()*18|0,b=Y+r()*18|0;const n=3+r()*5|0;for(let k=0;k<n;k++){R(a,b,3,1,'#11151a');R(a,b+1,2,1,'#46525c');a+=2;b+=r()<.6?1:0}}return true};
/* poured concrete against the walls, with the steel that ties it to the rock */
function shell({R}){
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(at(x,y)!==',')continue;const X=x*TS,Y=y*TS,w=(a,b)=>x+a>=0&&y+b>=0&&x+a<COLS&&y+b<ROWS&&!outAt(x+a,y+b),c='#68737a',D='#0d0f12';
  const bar=(a,b,l,t)=>{R(a,b,l,t,D);R(a+1,b+1,l-2,t-2,shade(c,.9+odds(x,y)*.2))};
  if(w(1,0)){bar(X+11,Y-1,14,TS+2);R(X+12,Y,2,TS,'#98a4aa');if(y%2)R(X+4,Y+10,9,3,'#8a6a4a')}
  if(w(-1,0)){bar(X-1,Y-1,14,TS+2);R(X+10,Y,2,TS,'#98a4aa');if(y%2)R(X+11,Y+10,9,3,'#8a6a4a')}
  if(w(0,1)){bar(X-1,Y+11,TS+2,14);R(X,Y+12,TS,2,'#98a4aa');if(x%2)R(X+10,Y+4,3,9,'#8a6a4a')}
  if(w(0,-1)){bar(X-1,Y-1,TS+2,13);R(X,Y+9,TS,2,'#454f56');if(x%2)R(X+10,Y+11,3,9,'#8a6a4a')}}
}
/* the service tunnel, its roof cut away: a steel walkway, cables along one wall, a lamp now and then */
function serviceTunnel({R,g}){
 const x=1,w=31;R(x-1,0,w+2,MH,'#0b0d10');R(x,0,w,MH,'#4f5a62');R(x+w-3,0,2,MH,'#8a969c');R(x+4,0,w-8,MH,'#0b0d10');R(x+5,0,w-10,MH,'#23292e');R(x+11,0,11,MH,'#3a444a');
 for(let y=0;y<MH;y+=4)R(x+12,y,9,1,'#1c2226');R(x+11,0,1,MH,'#c8902c');R(x+21,0,1,MH,'#c8902c');for(const[a,q]of[[6,'#a83a34'],[8,'#2a2f34'],[9,'#5f98ac']])R(x+a,0,1,MH,q);for(let y=9;y<MH;y+=24)R(x+5,y,6,2,'#8a969c');
 for(let y=52,k=0;y<MH;y+=122,k++){R(x,y-8,w,5,'#0b0d10');R(x,y-7,w,3,'#74808a');const lit=odds(k,MP.rock)<.7;R(x+w-9,y,5,11,'#0b0d10');R(x+w-8,y+1,3,9,lit?'#d8fff0':'#4a565a');if(lit)for(const z of[26,17,9]){g.fillStyle='#a8ffe01c';g.fillRect(x+4,y+5-z,w-8,z*2)}
  if(odds(k,MP.rock+4)<.5){R(x+12,y+44,9,5,'#5a1d1a');R(x+13,y+49,6,7,'#5a1d1a')}}
}
/* two thick cooling pipes in silver wrapping. Where they leak, it glows */
function coolant({R,g}){
 const P=[[MW-34,13],[MW-17,13]];for(const[x,w]of P){R(x+w+1,0,3,MH,'#0007');R(x-1,0,w+2,MH,'#0b0d10');R(x,0,w,MH,'#7f8c92');R(x+2,0,3,MH,'#c8d4d8');R(x+w-3,0,3,MH,'#566268');for(let y=(x&1)*6;y<MH;y+=12)R(x,y,w,1,'#566268')}
 for(const[[x,w],o,q]of[[P[0],30,'#3f8a6a'],[P[1],84,'#c87a3a']])for(let y=o,k=0;y<MH;y+=108,k++){R(x-3,y,w+6,12,'#0b0d10');R(x-2,y+1,w+4,10,q);R(x-2,y+1,w+4,1,shade(q,1.5));R(x-2,y+6,w+4,1,'#0b0d10');
  if(odds(k,x+MP.rock)<.12+MP.rock*.12){for(const z of[26,18,11]){g.fillStyle='#5dffb014';g.fillRect(x+w/2-z|0,y+22-z|0,z*2,z*2)}R(x+2,y+12,w-5,13,'#2f9a6a');R(x+4,y+12,2,16,'#8affc8');puddle({R},(x+4)/TS,(y+30)/TS,12,'#2f8a62')}}
}
/* what the builders left in the rock, each from its lower left corner */
const INROCK={
 stone(R,x,y,k){for(const[a,b,w,h]of[[0,-11,13,11],[11,-7,9,7],[5,-16,9,6]])pebble(R,x+a,y+b,w,h,shade('#5a6670',.8+odds(a,k)*.35))},
 drum(R,x,y){R(x+2,y-1,20,4,'#0006');R(x,y-16,20,17,'#0b0d10');R(x+1,y-15,18,3,'#8a6a48');R(x+1,y-3,18,3,'#8a6a48');R(x+3,y-12,14,9,'#26292e');for(let i=0;i<4;i++)R(x+3,y-11+i*2,14,1,'#4a5058')},
 vent(R,x,y){R(x,y-19,20,20,'#0b0d10');R(x+1,y-18,18,18,'#74808a');R(x+1,y-18,18,1,'#a8b4ba');R(x+4,y-15,12,12,'#0b0d10');for(let i=0;i<4;i++)R(x+5,y-14+i*3,10,1,'#4a565e')},
 ore(R,x,y,k){for(const[a,b,w,h]of[[2,-9,4,9],[7,-14,5,14],[13,-8,4,8]]){R(x+a-1,y+b-1,w+2,h+2,'#0b0d10');R(x+a,y+b,w,h,'#2f7a78');R(x+a,y+b,2,h,'#7fd8cc')}},
 props(R,x,y){for(const a of[0,14]){R(x+a,y-20,5,21,'#0b0d10');R(x+a+1,y-19,3,19,'#8a6a4a')}R(x-2,y-22,23,6,'#0b0d10');R(x-1,y-21,21,4,'#a07a54')},
 leak(R,x,y){puddle({R},(x+9)/TS,(y-5)/TS,12,'#2f8a62');R(x+5,y-7,6,1,'#8affc8')}};
function inTheRock(K){
 const{R}=K,L=['stone','drum','stone','vent','stone','props',...MP.rock>2?['leak','ore']:['stone','drum'],...MP.rock>3?['leak','ore']:[]];shell(K);serviceTunnel(K);coolant(K);
 for(let y=24;y<MH;y+=38)for(let x=42;x<MW-62;x+=44){const a=x+odds(x,y+MP.rock)*16|0,b=y+odds(y,x)*14|0;if(odds(a,b+MP.rock)<.6&&buriedAt(a-3,b-23,27,27)&&buriedAt(a-3,b-10,27,24))INROCK[L[odds(x+7,y+MP.rock*3)*L.length|0]](R,a,b,x)}
}
