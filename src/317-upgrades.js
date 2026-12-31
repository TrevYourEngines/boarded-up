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
 return{t:'Upgrade a gun',sub:'$'+Math.min(...S.guns.flatMap(left).map(k=>modCost(k)))+', you have $'+S.points,ok:true,go:openSmith};
}
function openSmith(){smithing=true;enterShop();selGun=left(S.guns[S.cur]).length?S.cur:S.guns.findIndex(w=>left(w).length);sel=canBuy('up')?'up':null;screen('shop')}
function smithScreen(){
 const w=S.guns[selGun],G=GUNS[w.id],c=modCost('blast');
 return`<h1>Upgrade a gun</h1><p class="have">You have ${price(S.points)}. Each bench upgrades one gun.</p>`+(S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"${left(q).length?'':' disabled'}><b>${gname(q)}</b>${left(q).length?gear(q):'<small>Already upgraded</small>'}</button>`).join('')+'</div>':'')+
 (w.up?Object.keys(TWO).map(k=>{const no=!takes(w,k)?'This gun already fires twice as fast':S.points<c?'You need '+price(c-S.points)+' more':'';return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:#c8a8ff"${no?' disabled':''}>${glyph(TWO[k].i)}<span><b>${TWO[k].n} <i>${price(c)}</i></b>${no||TWO[k].d}</span></button>`}).join('')+'<p class="have">A gun takes one of these, for good.</p>':
 `<div class="card" style="--c:#c8a8ff">${icon('up')}<span><b>${G.up} <i>${price(smithCost())}</i></b>${G.n} with 2.2 times the damage. Holds 50% more bullets.${G.upSay?' '+G.upSay:''}${modNames(w).length?' Attachments stay on.':''}</span></div>`)+'<div class="take" id="take"></div>';
}
