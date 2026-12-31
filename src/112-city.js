/* ===== The city around the tower. On the ground floor you stand in it, and on the four floors above you look down on it.
   Every building keeps its side and its place on all of them and only gets smaller as you climb: brick houses with a church on the left, a park with a pond on the right,
   the front street at the bottom, a parking lot with a theater and a garage at the top. MP.tall: how big the city looks from up here, 1 would be the street ===== */
let CITYPICS={},CITYOF='';
/* one building from above. Its lit wall faces the tower. side: where the tower lies (l, r, t, b), d: how much of that wall you see */
function cityBlock(R,x,y,w,h,q,side,d,k,s){
 const v=side==='l'||side==='r';R(x-1,y-1,w+2,h+2,'#07080c');R(x,y,w,h,shade(q,.45));
 const ax=side==='r'?x+w-d:x,ay=side==='b'?y+h-d:y,aw=v?d:w,ah=v?h:d,st=Math.max(3,5*s);
 for(let j=2;j<(v?ah:aw)-3;j+=st)for(let i=1;i<(v?aw:ah)-2;i+=st){const c=odds(k*31+(j|0),(i|0)+k)<.24?'#d8a850':'#141a24';v?R(ax+i,ay+j,2,2,c):R(ax+j,ay+i,2,2,c)}
 const a=side==='l'?x+d:x,b=side==='t'?y+d:y,W=v?w-d:w,H=v?h:h-d;if(W<3||H<3)return;R(a,b,W,H,shade(q,1.15));R(a+1,b+1,W-2,H-2,shade(q,.72));R(a+1,b+1,W-2,1,shade(q,.5));
 const z=Math.max(2,5*s)|0;if(W>z+6&&H>z+6)for(let i=0;i<3;i++){const m=a+3+odds(k,i)*(W-z-6),n=b+3+odds(i,k)*(H-z-6);R(m+1,n+1,z+1,z+1,'#0007');R(m,n,z+1,z,i?'#565e68':'#8a7a5a');R(m,n,z+1,1,'#8a949e')}
}
/* y0, y1: the rows it is for, because Holdout's tower has several floors on one map. s: how big it looks */
function cityPic(y0,y1,s){
 const key=S.at+MP.name+CFG.holiday;if(CITYOF!==key){CITYOF=key;CITYPICS={}}if(CITYPICS[y0])return CITYPICS[y0];
 const c=mkc(MW,MH),g=c.getContext('2d'),R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},X_=CFG.holiday,road='#14181f',walk='#343a44';
 let L=COLS,Q=0,T=ROWS,B=0;for(let y=y0;y<y1;y++)for(let x=0;x<COLS;x++)if(at(x,y)!==','){L=Math.min(L,x);Q=Math.max(Q,x+1);T=Math.min(T,y);B=Math.max(B,y+1)}L*=TS;Q*=TS;T*=TS;B*=TS;
 const mx=(L+Q)/2,my=(T+B)/2,A=26*s,P=5*s,cut=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore()},glow=(x,y,z,q)=>{g.fillStyle=q;g.fillRect(x-z|0,y-z|0,z*2|0,z*2|0)};
 /* cars left where they stood, some with their lights still on. dir 1: across the map */
 const car=(x,y,dir,k)=>{const a=Math.max(2,7*s),b=Math.max(4,14*s),q=['#8a3a34','#3f5a78','#8f959c','#c8982c','#4a5a48'][k%5],w=dir?b:a,h=dir?a:b;R(x-1,y-1,w+2,h+2,'#07080c');R(x,y,w,h,q);dir?R(x+b*.3,y,b*.35,a,shade(q,.5)):R(x,y+b*.3,a,b*.35,shade(q,.5));if(k%3===0)for(const u of[0,a-1])dir?R(x+b,y+u,2,1,'#ffe9a0'):R(x+u,y+b,1,2,'#ffe9a0')};
 const tree=(x,y,w)=>{R(x-w/2+1,y-w/2+2,w,w,'#0008');R(x-w/2,y-w/2+1,w,w-2,'#1d3020');R(x-w/2+1,y-w/2,w-2,w,'#1d3020');R(x-w/2+1,y-w/2+1,w*.6,w*.5,X_?'#a8bccb':'#35523a')};
 const lamps=(x,y,dir)=>{for(let i=-9;i<=9;i++){const a=dir?mx+i*52*s:x,b=dir?y:my+i*52*s;glow(a+1,b+1,7*s,'#ffc86a1c');R(a,b,2,2,'#ffd98a')}};
 const BR=['#6a4438','#5a4a42','#74503c','#4a4e58','#6a5a4a'];let sum=0;const houses=[...Array(26)].map((_,i)=>{const w=34+odds(i,3)*30,u=sum;sum+=w+(i%3===2?14:3);return[u,w,60+odds(i,8)*40,BR[odds(i,5)*5|0]]});
 g.beginPath();g.rect(0,y0*TS,MW,(y1-y0)*TS);g.clip();R(0,0,MW,MH,'#0b0e14');
 /* a second row behind the first, for the floors from which you see that far */
 const behind=(e,o)=>{for(const[i,[u,w,h,q]]of houses.entries()){const y=my+(u-590)*s,l=(h+20)*s;o<0?cityBlock(R,e-112*s-l,y,l,w*s,shade(q,.8),'r',8*s,i+90,s):cityBlock(R,e+116*s,y,l,w*s,shade(q,.8),'l',8*s,i+120,s)}};
 cut(L,0,Q-L,T,()=>{R(L,0,Q-L,T,'#10131a');for(const[i,[u,w,h,q]]of houses.entries())cityBlock(R,mx+(u-570)*s,T-104*s-h*s,w*s,h*s,shade(q,.8),'b',8*s,i+150,s);for(const[u,w,q,k]of[[-250,118,'#4a4e58',61],[-126,104,'#6a4a44',62],[112,96,'#5a4a42',64],[214,120,'#4a4e58',65]])cityBlock(R,mx+u*s,T-95*s,w*s,86*s,q,'b',12*s,k,s);
  /* the parking lot between them, and the theater's sign */
  for(let i=0;i<8;i++){R(mx+(-16+i*16)*s,T-52*s,1,20*s,'#5a5e66');if(odds(i,44)<.7)car(mx+(-12+i*16)*s,T-50*s,0,i*2+1)}for(let i=0;i<8;i++)if(odds(i,45)<.5)car(mx+(-12+i*16)*s,T-24*s,0,i*3);R(mx-118*s,T-10*s,60*s,4*s,'#c03a4a');glow(mx-88*s,T-8*s,16*s,'#c03a4a22')});
 cut(L,B,Q-L,MH-B,()=>{R(L,B,Q-L,P,walk);R(L,B+P,Q-L,A,road);for(let i=-30;i<30;i++)R(mx+i*14*s,B+P+A/2,7*s,1,'#8a8466');R(L,B+P+A,Q-L,P,walk);for(const[i,[u,w,h,q]]of houses.entries())cityBlock(R,mx+(u-560)*s,B+A+P*2,w*s,h*s,q,'t',11*s,i,s);lamps(0,B+P-2,1);
  [[-150,3],[-70,15],[24,3],[96,15],[170,3],[-230,15],[260,3]].forEach(([u,v],k)=>car(mx+u*s,B+P+v*s,1,k))});
 cut(0,0,L,MH,()=>{const e=L-A-P*2;R(L-P,0,P,MH,walk);R(L-P-A,0,A,MH,road);for(let i=-50;i<50;i++)R(L-P-A/2,my+i*14*s,1,7*s,'#8a8466');R(e,0,P,MH,walk);behind(e,-1);
  for(const[i,[u,w,h,q]]of houses.entries()){const y=my+(u-560)*s;if(i!==9){cityBlock(R,e-h*s,y,h*s,w*s,q,'r',11*s,i+30,s);continue}
   /* the church: a slate roof with its ridge, and a square tower at the street */
   const l=74*s,t=w*s;R(e-l-1,y-1,l+1,t+2,'#07080c');R(e-l,y,l-1,t/2,'#566069');R(e-l,y+t/2,l-1,t/2,'#39424a');R(e-l,y+t/2-1,l-1,2,'#a4b0b8');const z=t*.62;R(e-z-1,y+t/2-z/2-1,z+2,z+2,'#07080c');R(e-z,y+t/2-z/2,z,z,'#8a949c');R(e-z+2*s,y+t/2-z/2+2*s,z-4*s,z-4*s,'#5a646c');R(e-z/2-1,y+t/2-z*.3,2,z*.6,'#d8b85a');R(e-z*.8,y+t/2-1,z*.6,2,'#d8b85a')}
  /* one house burns, on every floor */
  {const x=e-24*s,y=my+66*s;for(const z of[34,22,12])glow(x,y,z*s,'#ff8a3a22');R(x-6*s,y-6*s,13*s,12*s,'#1a1210');R(x-4*s,y-4*s,9*s,8*s,'#c8501e');R(x-2*s,y-2*s,5*s,5*s,'#ffc85a')}
  lamps(L-P+1,0,0);[-210,-120,-46,40,118,190].forEach((u,k)=>car(L-P-(k%2?10:23)*s,my+u*s,0,k+1))});
 cut(Q,0,MW-Q,MH,()=>{const e=Q+A+P*2,p=my-190*s,h=380*s,W=MW-e;R(Q,0,P,MH,walk);R(Q+P,0,A,MH,road);for(let i=-50;i<50;i++)R(Q+P+A/2,my+i*14*s,1,7*s,'#8a8466');R(Q+P+A,0,P,MH,walk);behind(e,1);
  R(e,p,W,h,X_?'#7f93a3':'#1a2a1c');for(let i=0;i<120;i++)R(e+odds(i,71)*120*s,p+odds(i,72)*h,3*s,1,X_?'#c4d3e0':'#27402b');R(e,my-4*s,W,8*s,'#6a5f4a');R(e+22*s,p,6*s,h,'#6a5f4a');
  R(e+5*s,my+26*s,60*s,58*s,'#0e141a');R(e+6*s,my+27*s,58*s,56*s,'#1f4450');R(e+12*s,my+40*s,14*s,1,'#6aa0a8');R(e+16*s,my+62*s,10*s,1,'#4a8088');R(e+4*s,my-62*s,18*s,18*s,'#07080c');R(e+5*s,my-61*s,16*s,16*s,'#8a5040');R(e+10*s,my-56*s,6*s,6*s,'#b87a60');
  for(let i=0;i<60;i++){const u=4+odds(i,81)*110,v=(odds(i,82)-.5)*366;if(Math.abs(v)<12||(u>16&&u<34)||(v>18&&v<92)||(u<28&&v<-36&&v>-70))continue;tree(e+u*s,my+v*s,(9+odds(i,83)*7)*s)}R(e,p,2*s,h,'#0a0d10');
  for(const[i,[u,w,l,q]]of houses.entries())for(const b of[p+h+4*s+u*s,p-4*s-(u+w)*s])if(b<MH&&b+w*s>0)cityBlock(R,e,b,l*s,w*s,q,'l',11*s,i+60,s);
  lamps(Q+1,0,0);[-180,-96,-20,70,150,220].forEach((u,k)=>car(Q+P+(k%2?4:16)*s,my+u*s,0,k+3))});
 /* the higher, the more night lies between you and the street */
 g.fillStyle=`rgba(10,14,26,${(.32-s*.26).toFixed(2)})`;g.fillRect(0,0,MW,MH);return CITYPICS[y0]=c;
}
/* the ground floor: pavement round the tower, a street on both sides and in front, the lot behind it */
const townGround=(K,X,Y,x,y)=>{const{R,r,X_}=K,side=x<1||x>COLS-2,E=MP.street||ROWS,front=y>E-2;
 if(side||front){R(X,Y,TS,TS,'#25262c');for(let i=0;i<8;i++)R(X+r()*21|0,Y+r()*22|0,2+r()*2|0,1,r()<.5?'#1d1e23':'#33353c');if(front&&!side){R(X,Y,TS,4,'#0d0b10');R(X,Y,TS,3,'#8a8a84')}else if(!front){R(x<1?X+20:X,Y,4,TS,'#0d0b10');R(x<1?X+21:X,Y,3,TS,'#8a8a84')}return true}
 R(X,Y,TS,TS,'#26272c');for(let j=0;j<2;j++)for(let i=0;i<2;i++)R(X+i*12,Y+j*12,11,11,shade(X_?'#8f9aa4':y<2?'#3e3f46':'#50535a',.84+r()*.2));if(r()<.2)R(X+r()*18|0,Y+r()*18|0,4,2,'#8a8468');return true};
/* a car at the kerb, pointing up the map */
const parked=({R,X_},x,y,c)=>{const I='#0d0b10';R(x+2,y+3,22,48,'#0006');for(const b of[6,34])for(const a of[-1,19])R(x+a,y+b,4,10,I);R(x,y,22,48,I);R(x+1,y+1,20,46,c);R(x+1,y+1,2,46,shade(c,1.35));R(x+3,y+12,16,8,'#22303a');R(x+4,y+13,6,2,'#6f8a9a');R(x+3,y+20,16,15,X_?'#e4eef5':shade(c,1.15));R(x+3,y+35,16,6,'#22303a');for(const a of[2,15]){R(x+a,y+45,5,2,'#d83a2c');R(x+a+1,y+1,4,2,'#ffe9a0')}};
const dumpster=({R},x,y,q='#2f5a48')=>{R(x+2,y,44,5,'#0006');R(x,y-26,44,28,'#0d0b10');R(x+1,y-25,42,9,shade(q,1.3));R(x+21,y-25,1,9,'#0d0b10');R(x+1,y-15,42,15,q);for(let i=0;i<5;i++)R(x+5+i*8,y-13,2,11,shade(q,.7));R(x+4,y-29,12,6,'#0d0b10');R(x+5,y-28,10,5,'#26262c')};
/* a police car across the front street */
function patrol({R},x,y){const w=92,I='#0d0b10';R(x+3,y+31,w,6,'#0006');for(const a of[13,63]){R(x+a,y+20,17,15,I);R(x+a+2,y+22,13,11,'#24262b');R(x+a+5,y+25,7,5,'#8a9298')}R(x+22,y-1,44,16,I);R(x+23,y,42,14,'#e4e4dc');R(x+26,y+4,16,9,'#22303a');R(x+45,y+4,17,9,'#22303a');R(x+28,y+5,5,3,'#6f8a9a');
 R(x,y+12,w,14,I);R(x+1,y+13,w-2,11,'#26303e');R(x+24,y+13,40,11,'#e4e4dc');R(x+1,y+13,w-2,1,'#8a98a8');R(x+34,y+17,18,3,'#3a5aa8');R(x+34,y-6,20,6,I);R(x+35,y-5,8,4,'#e03a34');R(x+45,y-5,8,4,'#3a6ae0');R(x+1,y+15,3,4,'#ff6a4a');R(x+w-4,y+15,3,4,'#ffe9a0')}
const barrier=({R},x,y)=>{R(x+2,y,40,4,'#0006');for(const a of[3,32]){R(x+a,y-14,5,15,'#0d0b10');R(x+a+1,y-13,3,13,'#a8b0b8')}R(x,y-17,42,9,'#0d0b10');for(let i=0;i<5;i++)R(x+1+i*8,y-16,8,7,i&1?'#e8e4d8':'#d8822c')};
/* around the front lobby. Rows 6, 7 and 13 have the windows, so nothing stands there */
function towerFoot(K){
 parked(K,1,40,'#3f5a78');parked(K,1,232,'#7a3a34');parked(K,1,372,'#8f959c');parked(K,MW-23,58,'#4a5a48');parked(K,MW-23,224,'#c8982c');parked(K,MW-23,376,'#5a4a6a');
 dumpster(K,84,40);dumpster(K,280,38,'#4a5a78');K.R(140,30,10,9,'#0d0b10');K.R(141,31,8,7,'#8a6a44');streetLamp(K,38,284);streetLamp(K,MW-38,284);shrub(K,MW-36,62,18);
 patrol(K,52,414);barrier(K,284,452);barrier(K,336,448);postbox(K,298,430);
}
