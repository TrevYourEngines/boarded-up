/* ===== 5r. Night shift's gun upgrade: a bench on the first floor after each boss. =====
   It does for cash what Holdout's upgrade bench does for points. One gun a bench, so two guns take two bosses.
   It asks more each time, and from the fourth boss on the price stays the same. */
let smithing=false;
const smithCost=()=>250*clamp(S.round/5|0,1,4);
/* against a wall, clear of the machine, the workbench and whatever else there is to do. On the train that is one of the last carriages, because there is no going back */
function placeSmith(){
 S.smith=null;if(!S.round||S.round%5)return;
 const m=S.mach,taken=[...S.job?S.job.spots:[],...S.bench?[S.bench]:[],...m?[m]:[],...m&&m.ax?[{x:m.ax,y:m.y}]:[]],E=DOORS.a.t[1];
 const put=l=>{for(const d of[3,2,1.4]){const a=l.map(([x,y])=>({x:x*TS+12,y:y*TS+12,used:false})).filter(q=>taken.every(s=>hyp(s.x-q.x,s.y-q.y)>d*TS));if(a.length){S.smith=a[ri(a.length)];return true}}return false};
 if(MP.push){for(let n=MP.rooms.length-1;n>=0;n--){const a=[];for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++)if(at(x,y)==='.'&&at(x,y-1)==='#'&&roomOf(x,y)===n&&Math.abs(x-E.x)>1&&!WINS.some(w=>hyp(w.x-x,w.y-y)<2))a.push([x,y]);if(put(a))return}return}
 for(const n of[6,4,3,2,1,1,1])if(put(wallSpots(n)))return;
}
function smithInfo(){
 const b=S.smith,p=S.p;if(!b)return null;const d=hyp(b.x-p.x,b.y-p.y);if(d>1.5*TS||[S.mach,S.bench].some(q=>q&&hyp(q.x-p.x,q.y-p.y)<d))return null;
 if(b.used)return{t:'Upgrade bench',sub:'Used. The next one is after the next boss',ok:false};if(S.guns.every(w=>w.up))return{t:'Upgrade bench',sub:'Your guns are already upgraded',ok:false};
 return{t:'Upgrade a gun',sub:'$'+smithCost()+', you have $'+S.points,ok:true,go:openSmith};
}
function openSmith(){smithing=true;enterShop();selGun=S.guns[S.cur].up?S.guns.findIndex(w=>!w.up):S.cur;sel=canBuy('up')?'up':null;screen('shop')}
function smithScreen(){
 const w=S.guns[selGun],G=GUNS[w.id];
 return`<h1>Upgrade a gun</h1><p class="have">You have ${price(S.points)}. One gun at each bench.</p>`+(S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"${q.up?' disabled':''}><b>${gname(q)}</b><small>${q.up?'Already upgraded':modNames(q).join(', ')||'No attachments'}</small></button>`).join('')+'</div>':'')+
 `<div class="card" style="--c:#c8a8ff">${icon('up')}<span><b>${G.up} <i>${price(smithCost())}</i></b>${G.n} with 2.2 times the damage and a 50% bigger magazine.${G.upSay?' '+G.upSay:''}${modNames(w).length?' Attachments stay on.':''}</span></div><div class="take" id="take"></div>`;
}
/* Holdout's upgrade bench, stood against a wall: a rifle on a lit panel over a steel top. 26 by 34 pixels */
function drawSmith(ox,oy){
 const b=S.smith;if(!b)return;const X=b.x-13-ox|0,Y=b.y-42-oy|0,on=!b.used,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-40||X>VW+20||Y<-50||Y>VH+20)return;
 R(-1,34,29,4,'#0006');R(-1,-1,28,36,'#0d0b10');R(0,0,26,17,'#4a3a6b');R(0,0,26,2,'#6b569a');R(2,3,22,12,'#0d0b10');R(3,4,20,10,on?'#7a4fd0':'#352a4d');
 /* a rifle hangs on the lit panel */
 const c=on?'#ffe08a':'#6a6078';R(4,8,15,2,c);R(18,8,4,1,c);R(4,9,4,3,c);R(10,10,2,3,c);R(13,10,2,2,c);R(9,6,5,1,c);if(on&&(S.t*2|0)&1)R(21,5,1,1,'#fff');
 R(0,18,26,6,'#9aa3b2');R(0,18,26,1,'#d5dbe4');R(3,15,5,4,'#0d0b10');R(4,16,3,3,'#c8302c');R(17,16,6,3,'#0d0b10');R(18,17,4,1,'#c9cfd8');R(1,24,24,9,'#2a2140');R(3,26,9,5,'#3f3260');R(14,26,9,5,'#3f3260');R(6,28,3,1,'#c9cfd8');R(17,28,3,1,'#c9cfd8');
}
