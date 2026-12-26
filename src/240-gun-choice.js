/* ===== 5h. Mods that belong to one gun, and choosing guns ===== */
const MODS=['ext','grip','sight','crit'];
const mod=(w,k)=>w.m&&w.m[k]||0;
/* can this gun take this card? */
const takes=(w,k)=>k==='up'?!w.up:k==='crit'?mod(w,k)<3:k==='grip'?!mod(w,k)&&!!(GUNS[w.id].spread||GUNS[w.id].steady):k==='ext'?!mod(w,k)&&!GUNS[w.id].noext:!mod(w,k);
const forGun=k=>k==='up'||MODS.includes(k),modNames=w=>MODS.filter(k=>mod(w,k)).map(k=>CARDS[k][1]+(mod(w,k)>1?' x'+mod(w,k):''));
/* a card that needs a gun picked before you can confirm it. With one gun there is nothing to pick */
const asksGun=k=>S.guns.length>1&&(forGun(k)||(k==='gun'&&!has('dice')));
/* with two guns, a card that suits only one of them says so before you pick it */
const onlyFits=k=>{const l=forGun(k)&&S.guns.length>1?S.guns.filter(w=>takes(w,k)):[];return l.length===1?`<em>Only for your ${gname(l[0])}</em>`:''};
/* the gun used when nobody picked one: only tests and old saves get here */
const anyGun=k=>k==='gun'?outSlot():takes(S.guns[S.cur],k)?S.cur:Math.max(0,S.guns.findIndex(w=>takes(w,k)));
function fitMod(w,k){if(k==='up')w.up=true;else(w.m=w.m||{})[k]=mod(w,k)+1;if(k==='up'||k==='ext'){w.mag=maxMag(w);if(w===S.guns[S.cur])S.reload=0}}
