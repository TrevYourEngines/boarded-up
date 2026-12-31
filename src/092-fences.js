/* ===== Fences. The wall tiles of the woods say where one runs, and this draws it as one line instead of tile by tile. =====
   A line goes from the middle of one fence tile to the next. Where the tiles turn a corner or climb in steps, it goes straight from one side to the other, so the fence runs diagonally.
   Pickets always stand upright on the screen, whichever way the line goes. It stops at a post beside every opening, window and hut. */
const hutWall=(x,y)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(isFloor(at(x+a,y+b))&&MP.hut.includes(roomOf(x+a,y+b)))return true;return false};
function fenceLines(){
 const open=(x,y)=>walk(at(x,y))&&!gap(x,y),post=(x,y)=>at(x,y)!==','&&!walk(at(x,y))&&at(x,y)!=='W'&&!hutWall(x,y)&&!(MP.works&&x<5);
 const D=[[1,0],[0,1],[-1,0],[0,-1]],beside=(x,y)=>D.some(([a,b])=>open(x+a,y+b));
 /* a tile that only touches the ground with its tip is left out, so the line cuts that corner */
 const node=(x,y)=>post(x,y)&&beside(x,y);
 const E=[],P=new Map(),mark=(x,y,a,b)=>{const k=y*COLS+x;P.set(k,(P.get(k)||[]).concat([[a,b]]))};
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(!node(x,y))continue;
  for(const[a,b]of D){const X=x+a,Y=y+b,s=b?[[x-1,y],[x+1,y],[X-1,Y],[X+1,Y]]:[[x,y-1],[x,y+1],[X,Y-1],[X,Y+1]];if(!s.some(q=>open(...q)))continue;
   if(node(X,Y)){mark(x,y,a,b);if(a+b>0)E.push([x,y,a,b,1])}else if(at(X,Y)!==','&&!open(X,Y)&&!post(X,Y)){mark(x,y,a,b);E.push([x,y,a,b,.5])}}
  for(const a of[-1,1])for(const b of[-1,1])if(node(x+a,y+b)&&((post(x+a,y)&&!node(x+a,y)&&open(x,y+b))||(post(x,y+b)&&!node(x,y+b)&&open(x+a,y)))){mark(x,y,a,b);if(b>0)E.push([x,y,a,b,1])}}
 return{E,P};
}
/* everything standing in the fence, as [foot, draw], back to front. Shadows go on the ground at once */
function fences({R,X_}){
 const{E,P}=fenceLines(),out=[],Q=['#6b533a','#5f4a34','#735a40','#655039'],K='#17110c',FOOT=19;
 const picket=(x,y,k,side)=>{const h=17+k%3-(k%11===0?5:0),q=Q[k%4],w=side?3:4,l=x-(w>>1);out.push([y,()=>{R(l-1,y-h,w+2,h+1,K);R(l,y-h-1,w,1,side?shade(q,.55):K);R(l,y-h+1,w,h-1,q);R(l+(side?0:1),y-h,side?w:w-2,1,X_?'#dfeaf3':shade(q,1.5));R(l,y-h+1,1,h-1,shade(q,1.35));R(l+w-1,y-h+2,1,h-2,shade(q,.75))}])};
 const post=(x,y)=>out.push([y+.5,()=>{R(x-4,y-22,8,23,K);R(x-3,y-21,6,21,'#5a4530');R(x-3,y-21,2,21,'#86694a');R(x+2,y-21,1,21,'#3f2f20');R(x-4,y-23,8,3,K);R(x-3,y-23,6,2,X_?'#e8f0f6':'#94765a')}]);
 for(const[x,y,a,b,f]of E){
  const X=x*TS+12,Y=y*TS+FOOT,n=TS*f,ex=X+a*n,ey=Y+(f<1&&b?(b>0?6:-7):b*n),L=Math.max(Math.abs(ex-X),Math.abs(ey-Y)),up=!a;
  for(let i=0;i<=L;i+=2)R(X+(ex-X)*i/L-1|0,Y+(ey-Y)*i/L-1|0,up?9:4,up?2:6,'#0004');
  const k0=x*7+y*13;
  /* two rails, then the pickets nailed to them */
  out.push([Math.min(Y,ey)-.5,()=>{for(const h of[13,6])for(let i=0;i<=L;i++){const u=X+(ex-X)*i/L|0,v=Y+(ey-Y)*i/L-h|0;up?R(u-1,v,3,2,'#4a3827'):(R(u,v-1,1,5,K),R(u,v,1,3,'#4f3c29'),R(u,v,1,1,'#7a6046'))}}]);
  const m=up?8:6;for(let i=m/2;i<L;i+=m)picket(X+(ex-X)*i/L|0,Y+(ey-Y)*i/L|0,Math.abs(k0+i*5|0),up);
  if(f<1)post(a?ex-a*3:X,ey);
 }
 for(const[k,l]of P){const x=k%COLS,y=k/COLS|0,flat=l.length===2&&l[0][0]===-l[1][0]&&l[0][1]===-l[1][1];if(!flat||(x+y)%3===0)post(x*TS+12,y*TS+FOOT)}
 return out.sort((p,q)=>p[0]-q[0]);
}
