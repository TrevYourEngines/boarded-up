/* ===== 4. State ===== */
let S=null,mode='title';

const mkGun=id=>({id,up:false,mag:GUNS[id].mag});
const maxMag=w=>Math.round(GUNS[w.id].mag*(w.up?1.5:1)*(1+.5*mod(w,'ext')));
const gname=w=>w.up?GUNS[w.id].up:GUNS[w.id].n;
const pool=n=>Array.from({length:n},()=>({on:false}));
const grab=(p)=>{for(const o of p)if(!o.on){o.on=true;return o}return null};
const FXP={part:pool(260),tr:pool(90),fl:pool(50),st:pool(60),co:pool(44),bl:pool(170),dr:pool(140)};
let stI=0;
/* drop finished items in place, so a busy fight makes no garbage */
function keep(a,f){let n=0;for(let i=0;i<a.length;i++)if(f(a[i]))a[n++]=a[i];a.length=n}
const living=z=>!z.dead,running=o=>o.t>0,flying=n=>n.t<1;
const dress=z=>{if(z.k==='lost')return;const v=z.v%3;z.v=CFG.holiday&&z.hat<.45?v+3:v};
const dressZ=()=>{if(S)for(const z of S.z)if(z.k!=='hound')dress(z)};
const gore=c=>CFG.blood?c:['#8f8a7a','#6d6a5e'];
function newGame(M=MODES[CFG.mode]||MODES.classic){endLog('quit');saveAch();NEWS.length=0;const first=ROUTE[0];if(M.deep)loadMap(first);else if(MP.deep)loadMap(CFG.map);const B=M.start;
 for(const k in FXP)for(const o of FXP[k])o.on=false;
 for(const w of WINS){w.boards=6;w.fix=0;w.trap=0}
 S={M,camp:null,pair:null,duos:0,met:'',who:'',said:'',clear:0,flood:null,line:'',place:'',sayT:0,crackle:false,mach:null,bench:null,smith:null,lost:null,hook:null,vault:null,key:false,keyFor:-1,hid:0,fire:[],armor:0,rolls:1,ban:[],dealt:'',job:null,jobs:[],idleFloors:0,risk:'',risks:null,extra:0,haz:[],pud:[],pudT:0,still:0,boss:null,bossIn:0,bossN:0,moreT:0,trailT:0,noGun:0,won:false,shotT:-9,why:'',log:newLog(),got:[],bag:[],at:first,c:{},ramT:0,hand:null,deal:0,run:0,idleT:0,shoveT:0,magT:0,first:false,inDoor:false,seen:{},oil:[],oilT:0,pinT:0,record:false,t:0,round:0,phase:'calm',calm:B.calm,left:0,spawnT:0,hounds:false,roundN:0,points:B.points,earned:0,kills:0,fixPay:0,drops:0,
  power:!!M.deep,powT:0,open:{},rooms:[],warp:0,perks:{},windsLeft:3,insta:0,dbl:0,flash:0,shake:0,flow:-1,
  p:{x:START.x,y:START.y,r:8,hp:100,maxHp:100,face:0,anim:0,ang:0,inv:0,hurtT:9,hurtA:0,hurtShow:0,moving:false},
  guns:B.guns.map(mkGun),cur:0,cd:0,reload:0,relMax:1,idle:0,gren:B.gren,nades:[],z:[],pu:[],target:null,lock:{z:null,t:0,lost:0,on:false},muz:0,
  box:{spot:0,state:'idle',t:0,uses:0,max:4+ri(4),gun:null},cam:{x:0,y:0},eye:{x:0,y:0},boom:[],warn:[]};
 openRooms();if(M.deep)S.rooms=MP.rooms.map(()=>true);grid();flow(true);startFlood();startPush();startTower();startLabs();if(M.deep){speak();hideKey();placeKey()}
}
function grid(){WSEEN=-9;for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const c=at(x,y),i=y*COLS+x,door=isDoor(c)&&!S.open[c];
 WALK[i]=isFloor(c)&&!door?0:1;SHOT[i]=door||!(isFloor(c)||c==='o'||c==='W'||c===',')?1:0}
 if(MP.glass&&S.glass)for(const c of S.glass)if(!c.on)for(let y=0;y<c.h;y++)for(let x=0;x<c.w;x++)WALK[(c.y+y)*COLS+c.x+x]=0;
 openTubes();
 /* no bullets between floors */
 for(const f of MP.floors)if(f[0])for(let x=0;x<COLS;x++)SHOT[f[0]*COLS+x]=1;LIGHTS=[]}
const tile=(x,y)=>(y/TS|0)*COLS+(x/TS|0);
/* one shared breadth-first flow field from the player's tile */
function flow(force){
 const s=tile(S.p.x,S.p.y);if(!force&&s===S.flow)return;S.flow=s;FLOW.fill(-1);let h=0,t=0;QUEUE[t++]=s;FLOW[s]=0;
 while(h<t){const c=QUEUE[h++];for(const d of[1,-1,COLS,-COLS]){const n=c+d;if(FLOW[n]<0&&!WALK[n]){FLOW[n]=FLOW[c]+1;QUEUE[t++]=n}}
  if(BACK[c])for(const n of BACK[c])if(FLOW[n]<0){FLOW[n]=FLOW[c]+1;QUEUE[t++]=n}}
}
/* tile ray walk: distance until a shot is blocked */
function ray(x,y,a,max){
 const dx=Math.cos(a),dy=Math.sin(a);let tx=x/TS|0,ty=y/TS|0;const sx=dx>0?1:-1,sy=dy>0?1:-1;
 const ex=dx?Math.abs(TS/dx):1e9,ey=dy?Math.abs(TS/dy):1e9;let mx=dx?((dx>0?(tx+1)*TS-x:x-tx*TS)/Math.abs(dx)):1e9,my=dy?((dy>0?(ty+1)*TS-y:y-ty*TS)/Math.abs(dy)):1e9,d=0;
 for(;;){if(mx<my){d=mx;mx+=ex;tx+=sx}else{d=my;my+=ey;ty+=sy}
  if(d>=max)return max;if(tx<0||ty<0||tx>=COLS||ty>=ROWS||SHOT[ty*COLS+tx])return d}
}
const sees=(ax,ay,bx,by)=>{const d=hyp(bx-ax,by-ay);return d<2||ray(ax,ay,Math.atan2(by-ay,bx-ax),d)>=d-.5};
function resolve(e){
 for(let k=0;k<2;k++){const x0=(e.x-e.r)/TS|0,x1=(e.x+e.r)/TS|0,y0=(e.y-e.r)/TS|0,y1=(e.y+e.r)/TS|0;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(!WALK[y*COLS+x])continue;
   const cx=clamp(e.x,x*TS,(x+1)*TS),cy=clamp(e.y,y*TS,(y+1)*TS),dx=e.x-cx,dy=e.y-cy,d=hyp(dx,dy);
   if(d>=e.r)continue;
   if(d>.001){e.x=cx+dx/d*e.r;e.y=cy+dy/d*e.r}
   else{const l=e.x-x*TS,r=(x+1)*TS-e.x,t=e.y-y*TS,b=(y+1)*TS-e.y,m=Math.min(l,r,t,b);if(m===l)e.x=x*TS-e.r;else if(m===r)e.x=(x+1)*TS+e.r;else if(m===t)e.y=y*TS-e.r;else e.y=(y+1)*TS+e.r}
  }}
}
function clearWalk(ax,ay,bx,by){const d=hyp(bx-ax,by-ay),n=Math.ceil(d/6),ox=-(by-ay)/d*7,oy=(bx-ax)/d*7;
 for(let i=1;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(WALK[tile(x+ox,y+oy)]||WALK[tile(x-ox,y-oy)])return false}return true}
/* effects */
function part(x,y,z,vx,vy,vz,life,c,s=1){const o=grab(FXP.part);if(o)Object.assign(o,{x,y,z,vx,vy,vz,t:life,l:life,c,s})}
function burst(x,y,z,n,c,sp=60,s=2){for(let i=0;i<n;i++){const a=rnd()*TAU,v=sp*(.3+rnd());part(x,y,z,Math.cos(a)*v,Math.sin(a)*v,30+rnd()*60,.35+rnd()*.35,Array.isArray(c)?c[ri(c.length)]:c,s)}}
function float(x,y,s,c='#ffd257',big=0){const o=grab(FXP.fl);if(o)Object.assign(o,{x:x+ri(9)-4,y,s,c,t:big?1.6:.8,l:big?1.6:.8,big})}
function stain(x,y,s,c='#3a1614'){const o=FXP.st[stI++%60];Object.assign(o,{on:true,x:x|0,y:y|0,s,c,t:16})}
function pay(n,x,y){if(S.M.deep)return;n*=S.dbl>0?2:1;S.points+=n;S.earned+=n;if(x!==undefined)float(x,y-26,'+'+n)}
