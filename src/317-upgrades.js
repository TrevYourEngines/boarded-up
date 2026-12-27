/* ===== 5r. Night shift's gun upgrade: a bench on the first floor after each boss. =====
   It does for cash what Holdout's upgrade bench does for points. One gun a bench, so two guns take two bosses.
   The first costs most of what the hotel pays, so it takes saving: heal or buy armor on the way and it may have to wait for the next bench.
   From the third bench on it asks more, and from the fourth boss on the price stays the same.
   From then on a gun that has had its first upgrade can get a second, TWO in 240-gun-choice.js. Zombies outgrow a gun in the tower, and cash has little else to go on by then. */
let smithing=false;
const smithCost=()=>[500,500,750,1000][clamp(S.round/5|0,1,4)-1];
function placeSmith(){S.smith=null;const q=sells('smith')&&stallSpot(taken());if(q)S.smith={...q,used:false}}
/* what this gun can still get here */
const UPS=['up',...Object.keys(TWO)],left=w=>UPS.filter(k=>takes(w,k));
function smithInfo(){
 const b=S.smith,p=S.p;if(!b)return null;const d=hyp(b.x-p.x,b.y-p.y);if(d>1.5*TS||[S.mach,S.bench].some(q=>q&&hyp(q.x-p.x,q.y-p.y)<d))return null;
 if(b.used)return{t:'Upgrade bench',sub:'Used. The next one is after the next boss',ok:false};if(!S.guns.some(w=>left(w).length))return{t:'Upgrade bench',sub:'Your guns are already upgraded',ok:false};
 return{t:'Upgrade a gun',sub:'$'+Math.min(...S.guns.flatMap(left).map(modCost))+', you have $'+S.points,ok:true,go:openSmith};
}
function openSmith(){smithing=true;enterShop();selGun=left(S.guns[S.cur]).length?S.cur:S.guns.findIndex(w=>left(w).length);sel=canBuy('up')?'up':null;screen('shop')}
function smithScreen(){
 const w=S.guns[selGun],G=GUNS[w.id],c=modCost('blast');
 return`<h1>Upgrade a gun</h1><p class="have">You have ${price(S.points)}. Each bench upgrades one gun.</p>`+(S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"${left(q).length?'':' disabled'}><b>${gname(q)}</b><small>${left(q).length?extras(q).join(', ')||'No attachments':'Already upgraded'}</small></button>`).join('')+'</div>':'')+
 (w.up?Object.keys(TWO).map(k=>{const no=!takes(w,k)?'This gun already fires twice as fast':S.points<c?'You need '+price(c-S.points)+' more':'';return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:#c8a8ff"${no?' disabled':''}>${glyph(TWO[k].i)}<span><b>${TWO[k].n} <i>${price(c)}</i></b>${no||TWO[k].d}</span></button>`}).join('')+'<p class="have">A gun takes one of these, for good.</p>':
 `<div class="card" style="--c:#c8a8ff">${icon('up')}<span><b>${G.up} <i>${price(smithCost())}</i></b>${G.n} with 2.2 times the damage. Holds 50% more bullets.${G.upSay?' '+G.upSay:''}${modNames(w).length?' Attachments stay on.':''}</span></div>`)+'<div class="take" id="take"></div>';
}
/* Holdout's upgrade bench, stood against a wall: a rifle on a lit panel over a steel top. 26 by 34 pixels */
function drawSmith(ox,oy){
 const b=S.smith;if(!b)return;const X=b.x-13-ox|0,Y=b.y-42-oy|0,on=!b.used,R=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)};if(X<-40||X>VW+20||Y<-50||Y>VH+20)return;
 R(-1,34,29,4,'#0006');R(-1,-1,28,36,'#0d0b10');R(0,0,26,17,'#4a3a6b');R(0,0,26,2,'#6b569a');R(2,3,22,12,'#0d0b10');R(3,4,20,10,on?'#7a4fd0':'#352a4d');
 /* a rifle hangs on the lit panel */
 const c=on?'#ffe08a':'#6a6078';R(4,8,15,2,c);R(18,8,4,1,c);R(4,9,4,3,c);R(10,10,2,3,c);R(13,10,2,2,c);R(9,6,5,1,c);if(on&&(S.t*2|0)&1)R(21,5,1,1,'#fff');
 R(0,18,26,6,'#9aa3b2');R(0,18,26,1,'#d5dbe4');R(3,15,5,4,'#0d0b10');R(4,16,3,3,'#c8302c');R(17,16,6,3,'#0d0b10');R(18,17,4,1,'#c9cfd8');R(1,24,24,9,'#2a2140');R(3,26,9,5,'#3f3260');R(14,26,9,5,'#3f3260');R(6,28,3,1,'#c9cfd8');R(17,28,3,1,'#c9cfd8');
}
