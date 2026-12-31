/* ===== 5q. Attachments for sale: Night shift's five gun mods, at a workbench. =====
   Every Holdout map has a bench on a wall (tile A), and it needs no power. In Night shift STALLS in 260-healing.js says which floors have it. */
const MODCOST={ext:1500,dmag:1500,grip:1000,sight:1500,crit:2000};
/* w is the gun it is for: one more of what a gun already has in full costs half as much again, and so does the second sight on a long gun, in both modes */
const dearer=(w,k)=>extra(w,k)||k==='sight'&&mod(w,k)>0;
const modCost=(k,w=S.guns[selGun]||S.guns[S.cur])=>TWO[k]?1500:k==='up'?smithCost():S.M.deep?5*Math.round((80+20*floorNo())*(k==='crit'?1.5:1)*(dearer(w,k)?1.5:1)*(1+.5*S.bench.k)/5):MODCOST[k]*(k==='sight'&&dearer(w,k)?1.5:1);
const price=n=>(S.M.deep?'$':'')+n,fits=k=>S.guns.some(w=>takes(w,k,true));
/* what goes when a gun is replaced */
const lose=w=>gname(w)+(extras(w).length?' and its attachments':'');
function benchInfo(){const l=MODS.filter(fits),c=Math.min(...l.flatMap(k=>S.guns.filter(w=>takes(w,k,true)).map(w=>modCost(k,w))));return{t:'Attachments',sub:!l.length?'Nothing left that fits your guns':S.points>=c?'From '+price(c):'From '+price(c)+', you have '+price(S.points),ok:l.length>0,go:openShop}}
/* what a gun has, as small pictures, because five names take more room than a small phone has */
const gear=w=>{const l=extras(w),n=k=>mod(w,k)>1?`<b>x${mod(w,k)}</b>`:'';return l.length?`<small class="gear" role="img" aria-label="${l.join(', ')}">${w.two?glyph(TWO[w.two].i).replace('<svg','<svg class="two"'):''}${MODS.filter(k=>mod(w,k)).map(k=>`<span>${modIcon(w,k)}${k==='sight'?'':n(k)}</span>`).join('')}</small>`:'<small>No attachments</small>'};
/* the game waits while you shop */
function enterShop(){mode='shop';looting=false;joyEnd();for(const k in keys)keys[k]=false;dealtAt=performance.now();sfx('step')}
function openShop(){smithing=false;enterShop();sel=null;selGun=MODS.some(k=>takes(S.guns[S.cur],k,true))?S.cur:Math.max(0,S.guns.findIndex(w=>MODS.some(k=>takes(w,k,true))));screen('shop')}
function closeShop(){if(mode!=='shop')return;mode='play';screen();acc=0;hud()}
function buyMod(k,i){
 const w=S.guns[i===undefined?anyGun(k):i],c=w&&modCost(k,w),smith=k==='up'||!!TWO[k];if(!w||!takes(w,k,true)||S.points<c)return;
 const name=k==='up'||TWO[k]?'':nextName(w,k);S.points-=c;fitMod(w,k);if(S.log){if(smith)S.log.ups++;else S.log.buy[4]++;if(S.M.deep)S.log.buy[1]+=c}if(smith){if(S.smith)S.smith.used=true}else if(S.bench)S.bench.k++;
 closeShop();sfx('up');float(S.p.x,S.p.y-34,(k==='up'?gname(w):(TWO[k]?TWO[k].n:name)).toUpperCase(),smith?'#ff8adf':'#ffb14a',1);
}
const PITCH={ext:'Holds 50% more bullets',dmag:'Each 2nd reload 3x as fast',grip:'Spread -50%',sight:'Range +30%, headshots +5%',crit:'Headshots +10%'};
/* one line for the shop: what this attachment does for this gun */
const pitch=(w,k)=>(k==='grip'&&GUNS[w.id].steady?`Fires ${byHand()?25:15}% faster`:k==='grip'&&byHand()?'Spread -50%, fires 10% faster':k==='sight'&&mod(w,k)>0&&GUNS[w.id].sights?'Another 30% range, headshots +5%':PITCH[k])+aimShort(k,mod(w,k)>0)+'.';
const nextIcon=(w,k)=>k==='sight'&&mod(w,k)>0&&GUNS[w.id].sights?glyph(ACOGLYPH):icon(k);
/* you choose the gun first, so an attachment that doesn't suit it can't push you into paying for the other one.
   The price is beside the name, and a line under it says why you can't have one */
const whyNot=(w,k)=>takes(w,k,!looting)?'':mod(w,k)&&k!=='crit'?'Already fitted':k==='dmag'?'This gun has no magazine to double':k==='grip'?'Doesn\'t fit this gun':k==='ext'?'This gun can\'t hold more than six':k==='crit'?mod(w,k)>3?'Has four already':'Has three already':'Already fitted';
const canBuy=k=>!!k&&(looting?canLoot(k):takes(S.guns[selGun],k,true)&&S.points>=modCost(k));
const shopScreen=()=>{if(looting)return lootScreen();if(smithing)return smithScreen();const w=S.guns[selGun];return`<h1>Attachments</h1><p class="have">You have ${price(S.points)}. Stays on the gun.</p>`+(S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"><b>${gname(q)}</b>${gear(q)}</button>`).join('')+'</div>':'')+MODS.map(k=>{const n=modCost(k),no=whyNot(w,k)||(S.points<n?'You need '+price(n-S.points)+' more':'');
 return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:${FAM.w[1]}"${no?' disabled':''}>${nextIcon(w,k)}<span><b>${nextName(w,k)} <i>${price(n)}</i></b>${no||(extra(w,k)?(k==='ext'?'Another 50% more bullets':'A fourth. Headshots +10%')+aimShort(k)+'.':pitch(w,k))}</span></button>`}).join('')+'<div class="take" id="take"></div>'};
/* Leave stays beside the buy button the whole time */
function shopBar(){for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);$('take').innerHTML=looting?lootBar():`<div class="duo"><button class="go f-steel" data-a="leave">Leave</button><button class="go f-wood" data-a="take"${sel?'':' disabled'}>${sel?(smithing?'Upgrade for ':'Buy for ')+price(modCost(sel)):smithing?S.guns[selGun].up?'Pick an upgrade':'You need '+price(smithCost()-S.points)+' more':'Pick an attachment'}</button></div>`}
/* Night shift's bench, on the floors that sell attachments */
function placeBench(){S.bench=null;const q=sells('bench')&&stallSpot(taken());if(q)S.bench={...q,k:0}}
/* a pegboard with a scope and a magazine on it, over a bench with a vice. 26 by 34 pixels, the same in both modes */
function benchArt(R){
 R(-1,-1,28,36,'#0d0b10');R(0,0,26,17,'#7a5a38');for(let j=0;j<3;j++)for(let i=0;i<6;i++)R(3+i*4,3+j*5,1,1,'#4a3420');R(0,0,26,2,'#a87c50');
 R(3,4,12,5,'#0d0b10');R(4,5,10,3,'#5f6a78');R(4,5,2,3,'#8fd4ff');R(12,4,3,5,'#3a424c');R(18,4,5,10,'#0d0b10');R(19,5,3,8,'#c8902c');R(19,5,3,1,'#ffd257');R(5,11,8,3,'#0d0b10');R(6,12,6,1,'#c9cfd8');
 R(0,18,26,6,'#93623e');R(0,18,26,1,'#c08a58');R(7,14,11,6,'#0d0b10');R(8,15,9,4,'#8a9298');R(11,13,3,3,'#c8302c');R(1,24,24,9,'#3a4048');R(3,26,9,5,'#565e68');R(14,26,9,5,'#565e68');R(6,28,3,1,'#c9cfd8');R(17,28,3,1,'#c9cfd8');
}
function drawBench(ox,oy){const b=S.bench;if(!b)return;const X=b.x-13-ox|0,Y=b.y-42-oy|0;g.fillStyle='#0006';g.fillRect(X-1,Y+34,29,4);benchArt((x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)})}
