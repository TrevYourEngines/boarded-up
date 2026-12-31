/* ===== 5s. Hidden keys. =====
   Every place hides one key on one of the four floors before its boss, and the boss's floor has a locked door the key opens.
   Behind it you take one thing for free: an attachment for a gun, or 25 more full health for the rest of the run.
   Nothing in the game says which floor or where. The key hangs on a hook on a far wall, or on a post where there is no wall, at its true size.
   Nothing shines or points at it, so you find it by looking at the walls away from the direct way. A key fits only its own place's door, and is gone when you move on.
   S.hid: the floor with the key. S.key: you carry it. S.keyFor: the place both belong to, counted from 0 and never starting over.
   S.lost, S.hook and S.vault, the key, the wall tile with its hook and the door, are made again with the floor. */
const KEYGLYPH='60909f9560000000';
function hideKey(){
 if(S.camp){S.key=false;S.hid=0;return}
 const r=S.round+1,b=(r-1)/5|0;if(S.keyFor===b)return;S.keyFor=b;S.key=false;
 S.hid=r%5===0?0:r+ri(b*5+5-r);
}
/* steps from a tile to every other one, through doors that are still shut: on the train they open as you go */
function stepsFrom(x,y){const D=new Int16Array(COLS*ROWS).fill(-1),q=[y*COLS+x];D[q[0]]=0;for(let h=0;h<q.length;h++)for(const d of[1,-1,COLS,-COLS]){const n=q[h]+d;if(D[n]<0&&isFloor(at(n%COLS,n/COLS|0))){D[n]=D[q[h]]+1;q.push(n)}}return D}
/* the wall tiles with a lamp. A picture or a wreath makes room for the hook instead: see hookOn */
function lampsOn(){const H=new Set(),no=()=>{};MP.hang({R:no,B:no,pin:no,slant:()=>false,on:(x,y)=>H.add(y*COLS+(MP.flip?COLS-1-x:x))});return H}
/* x counts tiles as drawn, like everything that hangs on a wall */
const hookOn=(x,y)=>!!S&&!!S.hook&&S.hook.x===(MP.flip?COLS-1-x:x)&&S.hook.y===y;
/* outdoors there is a fence or a ledge instead of a wall */
const postAt=(x,y)=>skyWall(x,y)||!!MP.woods&&!hutWall(x,y);
/* under a bare stretch of far wall, a real detour from the way between the start and the exit, corners first, clear of anything that would give the key away or cover it */
function keySpots(){
 const E=DOORS.a.t[1],P=stepsFrom(START.x/TS|0,START.y/TS|0),Q=stepsFrom(E.x,E.y),busy=[...taken(),...S.smith?[S.smith]:[]],H=lampsOn(),SL=slants(),l=[];
 const solid=(x,y)=>!isFloor(at(x,y));
 /* a floor with few bare walls puts up with a closer window, lift or machine. The last try is only for a floor with no spot at all */
 for(const[from,win,gap]of[[5,2.5,2],[5,1.5,1.4],[3,1.5,1.1],[2,1,1]]){if(l.length>(from>2?3:0))break;l.length=0;for(let i=0;i<P.length;i++){const x=i%COLS,y=i/COLS|0,X=x*TS+12,Y=y*TS+12;if(at(x,y)!=='.'||at(x,y-1)!=='#'||onTail(x,y)||H.has(i-COLS)||slanted(SL,x,y-1)||P[i]<from||Q[i]<4)continue;
  const n=solid(x-1,y)+solid(x+1,y)+solid(x,y-1)+solid(x,y+1);if([1,-1,COLS,-COLS].some(d=>at((i+d)%COLS,(i+d)/COLS|0)===':'))continue;
  if(WINS.some(w=>hyp(w.x-x,w.y-y)<win)||busy.some(q=>hyp(q.x-X,q.y-Y)<gap*TS)||PINS.some(q=>hyp(q.x-X,q.y-Y)<1.5*TS)||(S.flood?S.flood.D:[]).some(q=>hyp(q.x-X,q.y-Y)<1.5*TS)||(MP.lifts||[]).some(q=>Math.abs(q[0]+.5-x)<(win>2?2.6:1.5)&&y>q[1]&&y<q[1]+3)||byTube(x,y)||covered(X,Y)||covered(X,Y-TS))continue;
  l.push({x:X,y:Y,far:P[i]+Q[i],nook:n>1})}}
 const c=l.filter(q=>q.nook),a=c.length>3?c:l;a.sort((p,q)=>q.far-p.far);a.length=Math.min(a.length,Math.max(6,a.length*.4|0));return a;
}
/* under a tree's crown */
const covered=(X,Y)=>!!MP.woods&&MP.f.some(([k,x,y,w])=>k==='oak'&&Math.abs((x+w/2)*TS-X)<62&&Math.abs(y*TS-22-Y)<44);
function placeKey(){S.lost=S.hook=null;if(S.key||S.hid!==S.round+1)return;const a=keySpots(),l=a.length?a[ri(a.length)]:null;if(!l)return;S.lost={x:l.x,y:l.y};S.hook={x:l.x/TS|0,y:(l.y/TS|0)-1};BGS.length=0}
/* the door goes in first, so the stalls keep clear of it. In the biggest room, where the boss is */
function placeVault(){
 S.vault=null;if(S.camp||(S.round+1)%5)return;S.mach=S.bench=S.smith=null;
 const big=MP.rooms.reduce((b,q,i)=>q[3]*q[4]>MP.rooms[b][3]*MP.rooms[b][4]?i:b,0),E=DOORS.a.t[1],a=[];
 for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&FLOW[y*COLS+x]>=0&&at(x-1,y)!==':'&&at(x+1,y)!==':'&&!(Math.abs(x-E.x)<3&&Math.abs(y-E.y)<4)&&!WINS.some(w=>hyp(w.x-x,w.y-y)<2)&&!byTube(x,y)&&!(MP.yard||[]).some(c=>Math.abs(c*TS-x*TS-12)<44))a.push({x:x*TS+12,y:y*TS+12,in:roomOf(x,y)===big,flat:[-1,1].filter(d=>at(x+d,y-1)==='#'&&at(x+d,y)==='.').length});
 const m=a.some(q=>q.in)?a.filter(q=>q.in):a,w=Math.max(...m.map(q=>q.flat)),l=m.filter(q=>q.flat===w);if(l.length){const q=l[ri(l.length)];S.vault={x:q.x,y:q.y,used:false}}
}
/* standing under the key picks it up */
function stepKey(){
 const k=S.lost,p=S.p;if(!k||hyp(k.x-p.x,k.y-p.y)>18)return;
 S.lost=null;S.key=true;S.log.key[0]++;sfx('buy');burst(k.x,k.y,20,6,['#ffd257','#fff6c8'],40,1);float(p.x,p.y-34,'YOU FOUND A KEY','#ffd257',1);hud();
}
function vaultInfo(){
 const v=S.vault,p=S.p;if(!v)return null;const m=S.mach,d=hyp(v.x-p.x,v.y-p.y);if(d>1.5*TS||[m,m&&m.ax?{x:m.ax,y:m.y}:null,S.bench].some(q=>q&&hyp(q.x-p.x,q.y-p.y)<d))return null;
 if(v.used)return{t:'Open door',sub:'You took what was here',ok:false};
 if(!S.key)return{t:'Locked door',sub:'Its key is hidden on an earlier floor',ok:false};
 if(S.phase!=='exit')return{t:'Locked door',sub:'Your key fits. Clear the floor first',ok:false};
 return{t:'Unlock the door',ok:true,go:openVault};
}
/* the choice uses the shop's screen, with no prices */
let looting=false;
function openVault(as=true){smithing=false;enterShop();looting=as;sel=null;selGun=S.cur;screen('shop')}
const canLoot=k=>k==='hearty'?!has('glass'):takes(S.guns[selGun],k);
function takeLoot(k){
 const v=S.vault,w=S.guns[selGun];if(looting==='gift'){if(!S.pair||!S.pair.gift||k==='hearty'||!canLoot(k))return;const name=nextName(w,k);S.pair.gift=false;fitMod(w,k);closeShop();sfx('up');float(S.p.x,S.p.y-34,name.toUpperCase(),'#ffb14a',1);return}
 if(!v||v.used||!S.key||!canLoot(k))return;const name=k==='hearty'?'':nextName(w,k);v.used=true;S.key=false;
 if(k==='hearty'){takeCard(k);S.log.key[2]++}else{fitMod(w,k);S.log.key[1]++}
 closeShop();award('door');sfx('up');float(S.p.x,S.p.y-34,k==='hearty'?'+25 FULL HEALTH':name.toUpperCase(),k==='hearty'?'#7dffa0':'#ffb14a',1);
}
function lootScreen(){
 const w=S.guns[selGun],c=(k,col,n,t,no)=>`<button class="card" data-c="${k}" aria-pressed="false" style="--c:${col}"${no?' disabled':''}>${k==='hearty'?icon(k):nextIcon(w,k)}<span><b>${n}</b>${no||t}</span></button>`;
 return(looting==='gift'?`<h1>A gift from ${S.pair.folk[0].n}</h1><p class="have">Take one attachment. It stays on the gun.</p>`:`<h1>Behind the door</h1><p class="have">Take one thing. It's free.</p>`+c('hearty',FAM.h[1],'25 more full health','For the rest of the run.',has('glass')&&'Glass jaw caps your health'))+
 (S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"><b>${gname(q)}</b>${gear(q)}</button>`).join('')+'</div>':'')+
 MODS.map(k=>c(k,FAM.w[1],nextName(w,k),pitch(w,k),whyNot(w,k))).join('')+'<div class="take" id="take"></div>';
}
const lootBar=()=>`<div class="duo"><button class="go f-steel" data-a="leave">Leave</button><button class="go f-wood" data-a="take"${sel?'':' disabled'}>${!sel?'Pick one':sel==='hearty'?'Take the health':'Take: '+nextName(S.guns[selGun],sel)}</button></div>`;
/* a brass key on a hook, lit only by the room. The empty hook stays when the key is gone */
function drawKey(ox,oy){
 const k=S.hook;if(!k)return;const X=k.x*TS+12-ox|0,Y=k.y*TS+2-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-12||X>VW+12||Y<-12||Y>VH+30)return;
 if(postAt(k.x,k.y)){R(-4,-6,8,29,'#0d0b10');R(-3,-5,6,27,'#5a4530');R(-3,-5,2,27,'#86694a')}
 R(-4,0,8,5,'#0d0b10');R(-3,1,6,3,'#4a3524');R(-1,2,2,4,'#aab2bd');if(!S.lost)return;
 R(-4,5,8,7,'#0d0b10');R(-2,11,6,7,'#0d0b10');R(-3,6,6,5,'#b08a3c');R(-1,8,2,2,'#0d0b10');R(-1,5,2,2,'#aab2bd');R(-1,11,2,6,'#b08a3c');R(1,13,1,1,'#b08a3c');R(1,15,2,2,'#b08a3c');R(-3,6,1,4,'#d0b05c');R(-1,11,1,6,'#d0b05c');
}
/* the door: timber in the woods, steel everywhere else. Unlocked, it stands open on a dark room */
function drawVault(ox,oy){
 const v=S.vault;if(!v)return;const X=v.x-15-ox|0,Y=v.y-51-oy|0,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-40||X>VW+10||Y<-50||Y>VH+10)return;
 const wood=MP.woods,a=wood?'#7a5a3c':'#69717c',b=wood?'#8a6848':'#7c8590';
 /* the frame stands out of the wall: a lintel lit from above, two posts and a sill */
 R(-1,39,36,4,'#0006');R(31,3,4,36,'#0005');R(-2,-3,34,43,CANINK);R(-1,-2,32,3,shade(b,1.55));panel(R,-1,1,32,4,b);panel(R,-1,5,4,34,b);panel(R,27,5,4,34,b);if(!wood)for(const x of[0,28])for(const y of[2,14,26,36])R(x+1,y,1,1,'#2a2e34'),R(x+1,y-1,1,1,shade(b,1.6));R(3,5,24,34,CANINK);
 if(v.used){/* open: a closet with shelves and a bare bulb, and the door against its side */
  R(4,6,22,33,'#241c1a');R(4,6,22,5,'#120e0e');R(9,6,12,9,'#5a4426');R(12,6,6,7,'#c89a48');R(14,6,2,4,'#fff2c0');for(const y of[17,26]){R(8,y-2,17,2,'#6a4a30');R(8,y,17,1,'#b88a58');R(8,y+1,17,2,'#0008')}R(18,13,5,4,'#0d0b10');R(19,14,3,3,'#6a5a38');R(10,23,6,3,'#5f6a3c');R(10,23,6,1,'#8a9858');R(4,35,22,4,'#4a3a2e');
  leaf(R,3,6,30,-1,a,8);return}
 panel(R,5,7,20,32,a);R(4,5,22,2,'#0009');R(4,7,1,32,'#0007');
 if(wood){for(const x of[9,14,19]){R(x,8,1,30,shade(a,.55));R(x+1,8,1,30,shade(a,1.25))}for(const y of[11,31]){R(5,y,20,5,CANINK);R(5,y+1,20,3,shade(a,1.25));R(5,y+1,20,1,shade(a,1.6))}}
 else for(const[y,h]of[[9,9],[29,8]]){R(8,y,14,h,shade(a,.5));R(9,y+1,13,h-1,shade(a,1.4));R(9,y+1,12,h-2,shade(a,.95))}
 for(const y of[12,31]){R(3,y,8,4,CANINK);R(4,y+1,6,2,'#9aa2ac');R(4,y+1,6,1,'#d0d6dc');R(3,y,2,4,'#4a5058')}
 R(17,19,9,10,'#0005');R(16,18,9,10,CANINK);R(17,19,7,8,'#c09440');R(17,19,7,1,'#ffe08a');R(17,19,1,8,'#e8bc60');R(23,20,1,7,'#7a5a20');R(20,21,2,2,'#1a120e');R(20,23,1,3,'#1a120e');R(18,20,1,1,'#fff6d0')
}
