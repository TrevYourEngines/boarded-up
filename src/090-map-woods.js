/* ===== The woods, floors 11 to 15. Clearings instead of rooms: a fence where a wall would be, and forest behind it. =====
   hut: which rooms are indoors and keep plain walls. path: which are trodden dirt. */
/* soft patches that run on from tile to tile. It repeats every 20 rows, so the ground beside a moving train has no seam */
const patchy=(x,y,n,s)=>{const u=x/n,v=y/n,a=Math.floor(u),b=Math.floor(v),k=480/n,e=u-a,f=v-b,p=e*e*(3-2*e),q=f*f*(3-2*f),h=(i,j)=>odds(i+s,(j%k+k)%k);return(h(a,b)*(1-p)+h(a+1,b)*p)*(1-q)+(h(a,b+1)*(1-p)+h(a+1,b+1)*p)*q};
const LAWN=['#22301f','#273723','#2c3e27','#32462b','#394e30'],DRIFT=['#a2b5c8','#adbfd0','#b6c7d6','#bfcfdc','#c9d7e2'];
/* a tile of grass: earth-dark hollows to sunlit patches, single blades, and tufts where it grows thick */
const turf=({R,pick,r,X_},X,Y,dim=1)=>{const Q=X_?DRIFT:LAWN,at_=(x,y)=>patchy(x,y,40,0)*.62+patchy(x,y,16,50)*.38,lush=at_(X+12,Y+12);
 for(let j=0;j<TS;j+=3)for(let i=0;i<TS;i+=3){const n=at_(X+i,Y+j)*6.4-.9+(odds(X+i,Y+j)-.5)*.8;R(X+i,Y+j,3,3,shade(Q[clamp(n|0,0,4)],dim))}
 const blade=(x,y,h,q)=>{R(x,y-h,1,h,shade(q,dim));R(x,y-h,1,1,shade(q,dim*1.35))};
 for(let i=0,n=4+lush*8|0;i<n;i++)blade(X+(r()*23|0),Y+5+(r()*18|0),2+(r()*3|0),X_?pick(['#8fa4b8','#dbe6ef']):pick(['#3d5634','#46603a','#1e2c1c']));
 for(let i=0,n=lush*4.2*r()|0;i<n;i++){const a=X+3+(r()*17|0),b=Y+9+(r()*14|0),h=4+(r()*3|0);R(a-3,b,8,1,shade(X_?'#8b9fb4':'#192517',dim));for(const[u,k,q]of[[-3,.5,0],[-2,.8,1],[0,1,2],[1,.75,1],[3,.9,2],[4,.45,0]])blade(a+u,b,Math.max(2,h*k|0),X_?['#7f95aa','#a9bccd','#dbe6ef'][q]:['#2c4428','#41603a','#587a48'][q])}
 if(!X_&&r()<.045)for(let i=0,q=pick(['#a08c3e','#8a92a0','#80608a']);i<3;i++){const a=X+2+(r()*19|0),b=Y+5+(r()*15|0);R(a,b+1,1,4,shade('#3d5634',dim));R(a-1,b,3,1,shade(q,dim));R(a,b-1,1,3,shade(q,dim))}
 if(!X_&&r()<.14){const a=X+2+(r()*16|0),b=Y+4+(r()*16|0);for(const[u,v]of[[0,0],[3,1],[1,3]])R(a+u,b+v,2,2,shade('#3f6a3c',dim))}};
const dirtway=(K,X,Y)=>{const{R,pick,r,X_}=K,Q=X_?['#85909b','#8f9aa4','#98a3ac','#a2adb6']:['#403223','#493a29','#51402e','#5a4834'];for(let j=0;j<TS;j+=3)for(let i=0;i<TS;i+=3)R(X+i,Y+j,3,3,Q[clamp((patchy(X+i,Y+j,40,90)*.6+patchy(X+i,Y+j,16,140)*.4)*5-.5+(odds(X+i,Y+j)-.5)*.8|0,0,3)]);for(let i=0;i<6;i++)R(X+(r()*21|0),Y+(r()*21|0),3,1,pick(X_?['#b4c5d4','#74808a']:['#5f4c37','#382c1f']));if(r()<.25)R(X+(r()*18|0),Y+(r()*18|0),4,3,'#6a665e')};
/* a pine, its foot at x,y. tall is false where a full-grown one would hide a gap in the fence behind it */
const pine=({R,r,X_},x,y,n,tall)=>{const h=(tall?62:28)+r()*(tall?34:14)|0,q=n?'#13221a':'#182c20';R(x-10,y-3,22,6,'#0006');R(x-2,y-8,5,9,'#2c2018');for(let k=0;k<4;k++){const w=(tall?19:13)-k*(tall?4:3),t=y-8-k*(h/4)|0;for(let i=0;i<h/3;i++){const s=Math.max(1,w-i*w/(h/3)|0);R(x-s,t-i,s*2+1,1,i<2?shade(q,.65):i%4===1?shade(q,1.3):q);if(X_&&i>h/6)R(x-s,t-i,s,1,'#7f97ac')}}};
Object.assign(FURN,{
 bench({R,B},X,Y,w,h){R(X+4,Y+h-3,w-6,5,'#0005');for(const a of[1,h-11]){R(X+2,Y+a,w-4,9,'#0d0b10');R(X+3,Y+a+1,w-6,6,'#6f5238')}B(X,Y+11,w,h-24,'#8f6a46');for(let i=0;i<3;i++)R(X+2,Y+15+i*6,w-4,1,'#5f452c');R(X+12,Y+15,10,7,'#c8302c');R(X+44,Y+17,7,7,'#e8e2cf')},
 /* a canoe tied up in the creek: you look down into it between two wooden rims, and past the near one at its side, which turns up at both ends. A paddle leans over the seats */
 canoe(K,X,Y,w,h){const{R}=K,I='#0d0b10',c='#b03c2e',n=w-2,E=i=>Math.sqrt(Math.max(0,1-Math.pow(Math.abs((i+.5)/n*2-1),2))),up=i=>Math.pow(Math.abs((i+.5)/n*2-1),4)*8;
  for(let i=4;i<n-4;i++)R(X+3+i,Y+17+E(i)*4|0,1,4,'#0006');
  for(let i=0;i<n;i++){const e=E(i),x=X+1+i,m=Y+9-up(i),t=Math.round(m-e*7),b=Math.round(m+e*6),d=Math.round(2+e*5);R(x,t-1,1,b+d-t+2,I);
   /* the side, darker towards the keel, with a lighter line painted along it */
   for(let k=0;k<d;k++)R(x,b+k,1,1,shade(c,k<1?1.25:k===2?1.7:1.02-k/d*.55));
   if(b-t>4){R(x,t,1,2,shade('#c9a04e',1));R(x,t,1,1,'#f0d488');R(x,t+2,1,b-t-3,'#4a1c14');R(x,t+2,1,Math.max(1,(b-t)*.35|0),'#2a100c');if(i%6===2)R(x,t+2,1,b-t-3,'#7a4a2a');R(x,b-2,1,2,'#d8b060');R(x,b-1,1,1,'#8a6428')}else R(x,t,1,Math.max(1,b-t),i<n/2?'#e0b860':'#b08438')}
  /* two seats and the thwart between them */
  for(const[a,l]of[[15,8],[w-23,8],[w/2-1,3]]){const y=Y+5;R(X+a-1,y-1,l+2,9,I);R(X+a,y,l,7,'#b98a4a');R(X+a,y,l,2,'#7a5a2c');R(X+a,y,1,7,'#dcb06c');if(l>4)R(X+a+4,y,1,7,'#8a6634');R(X+a,y+6,l,1,'#8a6634')}
  /* the paddle */
  for(let i=0;i<34;i++){const x=X+18+i,y=Y+10-i*.13|0;if(i<10){const o=i<1||i>8?1:0;R(x,y-2+o,1,6-o*2,I);R(x,y-1+o,1,4-o*2,'#d8a860');R(x,y-1+o,1,1,'#f4d49a')}else{R(x,y-1,1,4,I);R(x,y,1,2,'#a87840');R(x,y,1,1,'#e0b478')}}
  R(X+51,Y+4,4,6,I);R(X+52,Y+5,2,4,'#d8a860');
  /* a rope from the bow */
  for(const[a,b]of[[-1,8],[-3,10],[-4,12],[-3,14],[-1,15],[1,16]]){R(X+a,Y+b+1,2,2,'#0006');R(X+a,Y+b,2,1,'#d8cfa8')}},
 pipe2({R},X,Y,w,h){R(X+2,Y+h-3,w,5,'#0006');R(X+1,Y,w-2,h-1,'#0d0b10');R(X+3,Y+2,w-6,h-6,'#7a7e84');R(X+3,Y+2,4,h-6,'#a0a4aa');for(let i=0;i<3;i++)R(X+3,Y+10+i*13,w-6,2,'#565a60')}});
/* the outlet the run comes out of, or a worn patch where the trail comes in */
const mouth=({R})=>{const X=START.x,Y=START.y+4;for(let i=0;i<9;i++)R(X-22+i,Y-8+i,44-i*2,1,'#3a2e2055')};
/* ----- water in the woods, drawn with the ground. From the grass inward: earth, wet mud with stones in it, shallows where the bed shows, then deep water ----- */
const creekAt=y=>{y&=~1;return Math.sin(y*.07)*7+Math.sin(y*.19)*3|0},bankAt=(y,s)=>Math.sin(y*.11+s*4)*2+Math.sin(y*.37+s*9)*1.5|0,odds=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5;return v-Math.floor(v)};
/* each layer: how far it lies from the water's edge, minus is outside, how ragged it is, and its color */
const RIVERBED=[[-9,3,'#3d3223','#8f9aa4'],[-4,2,'#292017','#6a747c'],[0,0,'#35605c','#4f7a86'],[4,2,'#29565d','#2f6070'],[9,3,'#1e4756','#234e62']];
/* one slice of water from lo to hi. P(across, along, width, height, color) */
const slice=(P,n,i,lo,hi,s,X_)=>{const[d,rag,q,ice]=RIVERBED[n],a=lo+d+(odds(i,s+n)*rag|0)*(d<0?-1:1),b=hi-d-(odds(i,s+n+50)*rag|0)*(d<0?-1:1);if(b>a)P(a,i,b-a,2,X_?ice:q)};
const pebble=(R,x,y,w,h,q,wet)=>{R(x,y+h-1,w+1,2,wet?'#17303a':'#15100b');R(x,y,w,h,q);R(x,y,w-1,1,shade(q,1.35));if(w>4){R(x,y+h-1,w,1,shade(q,.6));R(x-1,y+1,1,h-2,'#15100b')}};
/* the stones, tufts and roots along both banks. s: which bank, x: the water's edge there, o: which way is out */
const shore=({R,X_},y,x,o,s)=>{const k=odds(y,s+7),j=odds(y,s+8)*6|0,G=['#6a6c6a','#575a5a','#7c7a72','#4c5254'][k*97%4|0];
 if(k<.34)pebble(R,x+o*(3+j)-1,y,2+(k*40|0)%3,2,G);else if(k<.5)pebble(R,x+o*(2+j)-3,y-2,6+(k*50|0)%3,5,G);else if(k<.6)pebble(R,x-o*(3+(j>>1))-1,y,4,2,'#476a68',1);
 else if(k<.86&&!X_)for(let i=0;i<4;i++)R(x+o*(9+i*2),y-3-(i*7+j)%4,1,5+(i*5+j)%3,i&1?'#4c6a40':'#33502f')};
/* a creek runs on under the fences and off into the trees, so it is drawn one tile at a time */
const water=(K,X,Y)=>{const{g,R,X_}=K;(MP.creek||[]).forEach(([x,w,a,b],c)=>{const X0=x*TS|0,W=w*TS|0;if(X+TS<X0-26||X>X0+W+26)return;const y0=Math.max(a*TS|0,Y-Y%2),y1=Math.min(b*TS,Y+TS);if(y1<=y0)return;g.save();g.beginPath();g.rect(X,Y,TS,TS);g.clip();const lo=y=>X0+creekAt(y)+bankAt(y,0),hi=y=>X0+W+creekAt(y)+bankAt(y,1),P=(u,v,l,t,q)=>R(u,v,l,t,q);
 for(let n=0;n<RIVERBED.length;n++)for(let y=y0;y<y1;y+=2)slice(P,n,y,lo(y),hi(y),c*9,X_);
 for(let y=y0-y0%2;y<y1;y+=2){const k=odds(y,c+3);if(k<.5)R(lo(y)+5+(k*2*(W-16)|0),y,3+(k*30|0)%6,1,k<.25?'#2f6a72':'#173c49')}
 for(let y=(Y/8|0)*8-8;y<Y+TS+8;y+=8){if(y<a*TS+6||y>b*TS)continue;shore(K,y,lo(y),-1,c*2);shore(K,y+4,hi(y+4),1,c*2+1)}g.restore()})};
/* where a creek begins: water from x,y runs into its rounded top */
const spring=(K,x,y,[cx,cw,a])=>{const{R,X_}=K,X0=cx*TS|0,W=cw*TS|0,Y0=a*TS|0,mid=X0+W/2+creekAt(Y0)|0,P=(u,v,l,t,q)=>R(u,v,l,t,q),V=(u,v,l,t,q)=>R(v,u,t,l,q),half=i=>5+Math.max(0,(i-X0+22)/5|0),wave=i=>y+(Math.sin(i*.16)*2|0);
 for(let n=0;n<RIVERBED.length;n++){for(let i=n<2?0:-2;i<14;i+=2){const s=Math.sqrt(Math.max(.02,1-((14-i)/16)**2)),h=W/2*s|0;slice(P,n,Y0-14+i,mid-h,mid+h,3,X_)}
  if(n<4)for(let i=x|0;i<mid-W/2+(n<2?3:n*6-4);i+=2)slice(V,n,i,wave(i)-half(i),wave(i)+half(i),5,X_)}
 for(let i=x+10;i<mid-W/2-4;i+=9){const k=odds(i,4);pebble(R,i|0,wave(i)+(k<.5?-half(i)-5:half(i)+2),k<.3?6:3,k<.3?4:2,k<.6?'#6a6c6a':'#575a5a')}};
const WILD={...BASE,woods:true,way:'trail',dark:.62,pins:[],crowd:1,types:['camper','ranger','camper','ranger','punk'],bulb:'#ffd98a',path:[],hut:[],
 ground(K,X,Y){onRoad(X,Y)?dirtway(K,X,Y):turf(K,X,Y,.72);verge(K,X,Y);water(K,X,Y);return true},
 floor(K,rm,X,Y){this.hut.includes(rm)?plank(K,X,Y,['#6a4a32','#65462e','#714f36'],'#3a281a'):this.path.includes(rm)?dirtway(K,X,Y):turf(K,X,Y);if(!this.hut.includes(rm))water(K,X,Y)},
 wall({R},rb,X,Y,W){for(let i=0;i<3;i++){R(X,Y+9+i*4,TS,4,shade('#7a5636',1.1-i*.12));R(X,Y+12+i*4,TS,1,'#3a2618')}},
 /* true when this wall tile is a fence, not part of a hut. The fence itself comes later, in furn(), with the trees */
 edge(K,x,y,X,Y){if(hutWall(x,y))return false;onRoad(X,Y)?dirtway(K,X,Y):turf(K,X,Y,.86);verge(K,X,Y);water(K,X,Y);return true},
 hang(){},festive(){},
 furn(K){
  /* forest, back to front. Trees keep off the ways to the gaps in the fence, and their tops keep off the clearings */
  if(this.works)works(K);
  const open=(x,y)=>isFloor(at(x,y))||'oOa'.includes(at(x,y)||','),F=fences(K),P=this.poles||[];let n=0;
  for(let y=0;y<=ROWS;y++){while(n<F.length&&F[n][0]<y*TS+20)F[n++][1]();for(let x=0;x<COLS;x++){for(const q of P)if(q[1]===y&&!x)pole(K,q[0]*TS,y*TS+20);if(at(x,y)!==','||this.works&&x<5&&y>1||P.some(q=>Math.abs(q[0]-x)<1.3&&y-q[1]>=0&&y-q[1]<4)||onRoad(x*TS,y*TS)||(this.creek||[]).some(q=>x>q[0]-1.6&&x<q[0]+q[1]+.6&&y>=q[2]-1)||WINS.some(w=>Math.abs(w.x-x)<=1.5+Math.abs(w.nx)*2&&Math.abs(w.y-y)<=1.5+Math.abs(w.ny)*2))continue;let bad=0;for(let a=-1;a<2;a++)for(let b=-2;b<1;b++)if(open(x+a,y+b))bad=1;if(!bad&&K.r()<.72){let tall=true;for(let b=2;b<6;b++)for(let a=-1;a<2;a++)if(at(x+a,y-b)!==',')tall=y-b<0;pine(K,x*TS+4+(K.r()*16|0),y*TS+20,y&1,tall)}else if(K.r()<.5&&!(this.works&&x<6))brushwood(K,x*TS+12,y*TS+16)}}
  if(P.length)wires(K,P)
  for(const[k,x,y,w,h]of this.f)FURN[k](K,x*TS,y*TS,w*TS,h*TS)}};
const WOODS=[
 {...WILD,key:'w1',name:'Storm pipe',crowd:.9,walls:['#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#3a5648'],f:[['rock',10,13,2,2],['pipe2',14,6,1,2],['culvert',4,15,1,2]],works:1,
  creek:[[7.2,1.6,15.5,99],[20.7,3,0,99]],flat(K){mouth(K);spring(K,5*TS+6,15*TS+27,this.creek[0])}},
 {...WILD,key:'w2',name:'Campsite',creek:[[24.7,3,0,99]],road:[[18,4,0,99]],poles:[[1.9,17],[1.5,7]],path:[2],walls:['#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#4a5a34','#5a4a34'],f:[['tent',6,7,3,2],['tent',12,7,3,2],['hearth',11,16,2,2],['log',8,19,3,1],['log',19,12,2,1]],glows:[['#ff9a3a',12,16.8,96,.4]],
  flat(K){mouth(K);const{R,r}=K;for(let i=0;i<50;i++){const u=r()*TAU,d=30+r()*26;R(12*TS+Math.cos(u)*d|0,17*TS+Math.sin(u)*d|0,4,2,'#4a3b2a')}}},
 {...WILD,key:'w3',name:'Ranger station',crowd:.78,creek:[[24.7,3,0,99]],road:[[18,4,9,99]],poles:[[1.6,20],[1.6,9]],hut:[1],path:[3],walls:['#4a4a3c','#6b4a30','#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#7a5a3c','#3f5a3a','#5a4a34','#3f5a3a'],f:[['truck',18,12,2,4],['stove',10,10,1,1],['cot',14,13,2,1],['log',10,18,3,1]],glows:[['#ff9a3a',10.5,10.4,60,.34],['#ffd98a',13,11.6,70,.2],['#ffe9a0',19,11.4,34,.24]],
  flat(K){mouth(K);const{R}=K;R(11.4*TS,10.8*TS,3.4*TS,2*TS,'#5a2f28');R(11.4*TS+4,10.8*TS+4,3.4*TS-8,2*TS-8,'#7a463a')}},
 {...WILD,key:'w4',name:'Deer trail',lane:[24,4],path:[3],crowd:.84,walls:['#4a4a3c','#4a4a3c','#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#2f5560','#4a5a34','#5a4a34'],f:[['oak',8,8,2,2],['oak',14,7,2,2],['rock',22,10,2,2],['bench',8,18,3,2],['bench',13,18,3,2],['canoe',21,18,3,1],['log',13,25,4,1]],
  creek:[[21.4,2.6,0,99]],flat(K){mouth(K);/* planks where the trail crosses it */for(let i=0;i<14;i++){K.R(20.9*TS+i*6,24.6*TS,6,44,i&1?'#6f5238':'#7a5a3e');K.R(20.9*TS+i*6,24.6*TS,1,44,'#3a2a1c')}}},
 {...WILD,key:'w5',name:'The hollow',roomy:1,crowd:.9,creek:[[32.7,3,0,99]],road:[[26,4,0,99]],path:[1],walls:['#4a4a3c','#4a4a3c'],mini:['#3f5a3a','#5a4a34'],f:[['rock',11,11,2,2],['oak',19,17,2,2]],glows:[['#9fc4ff',16,15,120,.14]],
  flat(K){mouth(K);const{R,r}=K;for(let i=0;i<26;i++){const u=r()*TAU,d=(1.5+r()*5)*TS,a=16.5*TS+Math.cos(u)*d|0,b=15.5*TS+Math.sin(u)*d|0;R(a,b,9,2,'#c9c2ae');R(a-1,b-1,3,4,'#d8d2c0');R(a+7,b-1,3,4,'#d8d2c0')}}}];
