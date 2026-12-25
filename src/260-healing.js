/* ===== 5j. Night shift's health. Nothing heals by itself: kills pay cash, and a machine on every second floor sells first aid ===== */
const AID=40,CASH=5;
const healCost=()=>5*Math.round((S.M.aid(floorNo())*(1+.5*(S.mach?S.mach.n:0)))/5);
function heal(n){const p=S.p,a=Math.min(n,p.maxHp-p.hp);if(a<=0)return 0;p.hp+=a;float(p.x,p.y-30,'+'+Math.ceil(a),'#7dffa0');return a}
/* the machine stands against a wall, clear of whatever else there is to do on the floor */
function placeMachine(){
 S.mach=null;if((S.round+1)%2&&(S.round+1)%25)return; // every second floor, and the roof
 /* on the train it stands in the last carriage, because there is no going back */
 if(MP.push){const n=MP.rooms.length-1,E=DOORS.a.t[1],a=[];for(let y=1;y<ROWS;y++)for(let x=0;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&roomOf(x,y)===n&&Math.abs(x-E.x)>1&&!WINS.some(w=>hyp(w.x-x,w.y-y)<2))a.push([x,y]);if(a.length){const[x,y]=a[ri(a.length)];S.mach={x:x*TS+12,y:y*TS+12,n:0}}return}
 for(const d of[3,2.2,1.5])for(const n of[6,4,3,2,1,1,1]){const a=wallSpots(n).map(([x,y])=>({x:x*TS+12,y:y*TS+12,n:0})).filter(q=>!S.job||S.job.spots.every(s=>hyp(s.x-q.x,s.y-q.y)>d*TS));if(a.length){S.mach=a[ri(a.length)];return}}
}
function machineInfo(){
 const m=S.mach,p=S.p;if(!m)return null;const e=hyp(m.x-p.x,m.y-p.y),f=m.ax?hyp(m.ax-p.x,m.y-p.y):99,b=S.bench?hyp(S.bench.x-p.x,S.bench.y-p.y):99;if(Math.min(e,f,b)>1.5*TS)return null;if(b<Math.min(e,f))return benchInfo();if(m.ax?f<e:p.hp>=p.maxHp)return armorInfo();const hurt=p.maxHp-p.hp>=1,c=healCost(),can=S.points>=c;
 return{t:'Heal '+AID,cost:c,sub:!hurt?'Your health is full':can?'You have $'+S.points:'You only have $'+S.points,ok:hurt&&can,go(){if(S.log){S.log.buy[0]++;S.log.buy[1]+=c}m.n++;heal(AID);sfx('up')}};
}
function drawMachine(ox,oy){
 const m=S.mach;if(!m)return;const X=m.x-13-ox|0,Y=m.y-44-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-40||X>VW+20||Y<-50||Y>VH+20)return;
 R(-1,34,29,5,'#0006');R(-1,-1,28,37,'#0d0b10');R(0,0,26,35,'#c9d2d6');R(0,0,26,2,'#f4f8fa');R(24,2,2,33,'#8f9aa0');R(2,3,22,11,'#a8242c');R(11,4,4,9,'#fff');R(8,7,10,3,'#fff');
 R(2,16,14,13,'#12303a');for(let j=0;j<2;j++)for(let i=0;i<3;i++){R(3+i*4,17+j*6,3,4,['#f4f0e0','#7dffa0','#ff8a7a'][(i+j)%3]);R(3+i*4,21+j*6,3,1,'#5f7f86')}
 R(18,17,5,4,(S.t*2|0)&1?'#7dffa0':'#3f8a5a');R(18,23,5,2,'#3a4048');R(19,27,3,3,'#d8a82e');R(3,30,13,4,'#1c2026');
}
