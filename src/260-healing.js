/* ===== 5j. Night shift's health. Nothing heals by itself: kills pay cash, and a machine on some floors sells first aid ===== */
const AID=40,CASH=5;
const healCost=()=>5*Math.round((S.M.aid(floorNo())*(1+.5*(S.mach?S.mach.n:0)))/5);
function heal(n){const p=S.p,a=Math.min(n,p.maxHp-p.hp);if(a<=0)return 0;p.hp+=a;float(p.x,p.y-30,'+'+Math.ceil(a),'#7dffa0');return a}
/* what each floor of a place sells, first to boss. All of it only on the boss's floor, because three stalls on one floor crowd it.
   smith is the upgrade bench, see 317-upgrades.js. The very first floor has nothing */
const STALLS=[['smith'],['heal','armor'],['bench'],['heal'],['heal','armor','bench']],STALLSAY={smith:'upgrade bench',heal:'healing',armor:'body armor',bench:'attachments'};
const sells=(k,r=S.round+1)=>r>1&&!(S.camp&&(S.camp.step!=='n1'||S.camp.leg>3))&&STALLS[(r-1)%5].includes(k);
const stallText=r=>{if(S.camp&&(S.camp.step!=='n1'||r>4))return'';const l=STALLS[(r-1)%5].filter(k=>k!=='smith'||!has('dice')).map(k=>STALLSAY[k]);return l.length?'Next floor: '+(l.length>1?l.slice(0,-1).join(', ')+' and '+l[l.length-1]:l[0])+'.':''};
/* free places along the walls for a stall, apart from everything in taken. On the train the last carriage that has one, because there is no going back.
   A stall is up to 28 pixels wide, so even the smallest gap keeps two of them from touching */
function stallSpot(taken){
 const E=DOORS.a.t[1],put=l=>{for(const d of[3,2,1.4]){const a=l.map(([x,y])=>({x:x*TS+12,y:y*TS+12})).filter(q=>taken.every(s=>hyp(s.x-q.x,s.y-q.y)>d*TS));if(a.length)return a[ri(a.length)]}return null};
 if(MP.push){for(let n=MP.rooms.length-1;n>=0;n--){const a=[];for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&roomOf(x,y)===n&&Math.abs(x-E.x)>1&&!WINS.some(w=>hyp(w.x-x,w.y-y)<2))a.push([x,y]);const q=put(a);if(q)return q}return null}
 for(const n of[6,4,3,2,1,1,1]){const q=put(wallSpots(n));if(q)return q}
 /* a cramped floor: any reachable piece of wall that is clear of windows, doorways and stairs */
 const a=[];for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&FLOW[y*COLS+x]>=0&&at(x-1,y)!==':'&&at(x+1,y)!==':'&&!DOORS.a.t.some(e=>Math.abs(e.x-x)<2&&Math.abs(e.y-y)<3)&&!(MP.lifts||[]).some(l=>y===l[1]+1&&x>=l[0]&&x<l[0]+2)&&!byTube(x,y)&&!WINS.some(w=>hyp(w.x-x,w.y-y)<1.5))a.push([x,y]);return put(a);
}
/* everything on the floor a stall has to keep clear of */
const taken=()=>{const m=S.mach;return[...S.job?S.job.spots:[],...S.vault?[S.vault]:[],...S.bench?[S.bench]:[],...m?[m]:[],...m&&m.ax?[{x:m.ax,y:m.y}]:[]]};
/* the machine stands against a wall, clear of whatever else there is to do on the floor */
function placeMachine(){
 S.mach=null;if(!sells('heal'))return;
 /* on the train it stands in the last carriage, because there is no going back */
 if(MP.push){const n=MP.rooms.length-1,E=DOORS.a.t[1],a=[];for(let y=1;y<ROWS;y++)for(let x=0;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&roomOf(x,y)===n&&Math.abs(x-E.x)>1&&!WINS.some(w=>hyp(w.x-x,w.y-y)<2))a.push([x,y]);if(a.length){const[x,y]=a[ri(a.length)];S.mach={x:x*TS+12,y:y*TS+12,n:0}}return}
 for(const d of[3,2.2,1.5])for(const n of[6,4,3,2,1,1,1]){const a=wallSpots(n).map(([x,y])=>({x:x*TS+12,y:y*TS+12,n:0})).filter(q=>[...S.job?S.job.spots:[],...S.vault?[S.vault]:[]].every(s=>hyp(s.x-q.x,s.y-q.y)>d*TS));if(a.length){S.mach=a[ri(a.length)];return}}
 const q=stallSpot(taken());if(q)S.mach={...q,n:0};
}
function machineInfo(){
 const m=S.mach,p=S.p,e=m?hyp(m.x-p.x,m.y-p.y):99,f=m&&m.ax?hyp(m.ax-p.x,m.y-p.y):99,b=S.bench?hyp(S.bench.x-p.x,S.bench.y-p.y):99;if(Math.min(e,f,b)>1.5*TS)return null;if(b<Math.min(e,f))return benchInfo();if(m.ax?f<e:sells('armor',floorNo())&&p.hp>=p.maxHp)return armorInfo();const hurt=p.maxHp-p.hp>=1,c=healCost(),can=S.points>=c;
 return{t:'Heal '+AID,cost:c,sub:!hurt?'Your health is full':can?'You have $'+S.points:'You only have $'+S.points,ok:hurt&&can,go(){if(S.log){S.log.buy[0]++;S.log.buy[1]+=c}m.n++;heal(AID);sfx('up')}};
}
function drawMachine(ox,oy){
 const m=S.mach;if(!m)return;const X=m.x-13-ox|0,Y=m.y-44-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-40||X>VW+20||Y<-50||Y>VH+20)return;
 R(-1,34,29,5,'#0006');R(-1,-1,28,37,'#0d0b10');R(0,0,26,35,'#c9d2d6');R(0,0,26,2,'#f4f8fa');R(24,2,2,33,'#8f9aa0');R(2,3,22,11,'#a8242c');R(11,4,4,9,'#fff');R(8,7,10,3,'#fff');
 R(2,16,14,13,'#12303a');for(let j=0;j<2;j++)for(let i=0;i<3;i++){R(3+i*4,17+j*6,3,4,['#f4f0e0','#7dffa0','#ff8a7a'][(i+j)%3]);R(3+i*4,21+j*6,3,1,'#5f7f86')}
 R(18,17,5,4,(S.t*2|0)&1?'#7dffa0':'#3f8a5a');R(18,23,5,2,'#3a4048');R(19,27,3,3,'#d8a82e');R(3,30,13,4,'#1c2026');
}
