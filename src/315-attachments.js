/* ===== 5q. Attachments for sale: Night shift's four gun mods, at a workbench. =====
   Every Holdout map has a bench on a wall (tile A), and it needs no power. In Night shift it stands near the healing machine. */
const MODCOST={ext:1500,grip:1000,sight:1500,crit:2000};
const modCost=k=>k==='up'?smithCost():S.M.deep?5*Math.round((80+20*floorNo())*(k==='crit'?1.5:1)*(1+.5*S.bench.k)/5):MODCOST[k];
const price=n=>(S.M.deep?'$':'')+n,fits=k=>S.guns.some(w=>takes(w,k));
/* what goes when a gun is replaced */
const lose=w=>gname(w)+(modNames(w).length?' and its attachments':'');
function benchInfo(){const l=MODS.filter(fits),c=Math.min(...l.map(modCost));return{t:'Attachments',sub:!l.length?'Nothing left that fits your guns':S.points>=c?'From '+price(c):'From '+price(c)+', you have '+price(S.points),ok:l.length>0,go:openShop}}
/* the game waits while you shop */
function enterShop(){mode='shop';joyEnd();for(const k in keys)keys[k]=false;dealtAt=performance.now();sfx('step')}
function openShop(){smithing=false;enterShop();sel=null;selGun=MODS.some(k=>takes(S.guns[S.cur],k))?S.cur:Math.max(0,S.guns.findIndex(w=>MODS.some(k=>takes(w,k))));screen('shop')}
function closeShop(){if(mode!=='shop')return;mode='play';screen();acc=0;hud()}
function buyMod(k,i){
 const w=S.guns[i===undefined?anyGun(k):i],c=modCost(k);if(!w||!takes(w,k)||S.points<c)return;
 S.points-=c;fitMod(w,k);if(S.log){if(k==='up')S.log.ups++;else S.log.buy[4]++;if(S.M.deep)S.log.buy[1]+=c}if(k==='up'){if(S.smith)S.smith.used=true}else if(S.bench)S.bench.k++;
 closeShop();sfx('up');float(S.p.x,S.p.y-34,(k==='up'?gname(w):CARDS[k][1]).toUpperCase(),k==='up'?'#ff8adf':'#ffb14a',1);
}
const PITCH={ext:'Holds 50% more.',grip:'Spreads half as wide.',sight:'Fires 30% farther, with 5% more headshots.',crit:'10% more headshots. Buy it up to three times.'};
/* you choose the gun first, so an attachment that doesn't suit it can't push you into paying for the other one.
   The price is beside the name, and a line under it says why you can't have one */
const whyNot=(w,k)=>takes(w,k)?'':mod(w,k)&&k!=='crit'?'Already fitted':k==='grip'?'Doesn\'t fit this gun':k==='ext'?'A revolver holds six':k==='crit'?'Fitted three times':'Already fitted';
const canBuy=k=>!!k&&takes(S.guns[selGun],k)&&S.points>=modCost(k);
const shopScreen=()=>{if(smithing)return smithScreen();const w=S.guns[selGun];return`<h1>Attachments</h1><p class="have">You have ${price(S.points)}. Stays on the gun.</p>`+(S.guns.length>1?'<div class="guns" role="group" aria-label="Gun">'+S.guns.map((q,i)=>`<button data-w="${i}" aria-pressed="${i===selGun}"><b>${gname(q)}</b><small>${modNames(q).join(', ')||'No attachments'}</small></button>`).join('')+'</div>':'')+MODS.map(k=>{const n=modCost(k),no=whyNot(w,k)||(S.points<n?'You need '+price(n-S.points)+' more':'');
 return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:${FAM.w[1]}"${no?' disabled':''}>${icon(k)}<span><b>${CARDS[k][1]} <i>${price(n)}</i></b>${no||(k==='grip'&&GUNS[w.id].steady?'Fires 15% faster.':PITCH[k])}</span></button>`}).join('')+'<div class="take" id="take"></div>'};
/* Leave stays beside the buy button the whole time */
function shopBar(){for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);$('take').innerHTML=`<div class="duo"><button class="go alt" data-a="leave">Leave</button><button class="go" data-a="take"${sel?'':' disabled'}>${sel?(smithing?'Upgrade for ':'Buy for ')+price(modCost(sel)):smithing?'You need '+price(smithCost()-S.points)+' more':'Pick an attachment'}</button></div>`}
/* Night shift's bench goes on the free piece of wall nearest the healing machine */
function placeBench(){
 const m=S.mach,E=DOORS.a.t;S.bench=null;if(!m)return;const X=m.x/TS|0,Y=m.y/TS|0,L=m.ax?m.ax/TS|0:X,rm=roomOf(X,Y);let bd=1e9;
 for(let y=1;y<ROWS;y++)for(let x=1;x<COLS;x++){const d=hyp(x-X,y-Y);if(d>=bd||at(x,y)!=='.'||at(x,y-1)!=='#'||y===Y&&(x===X||x===L)||at(x-1,y)===':'||at(x+1,y)===':'||(MP.push?roomOf(x,y)!==rm:FLOW[y*COLS+x]<0))continue;
  if(E.some(e=>Math.abs(e.x-x)<2&&Math.abs(e.y-y)<3)||(MP.lifts||[]).some(l=>y===l[1]+1&&x>=l[0]&&x<l[0]+2)||WINS.some(w=>hyp(w.x-x,w.y-y)<1.5)||S.job&&S.job.spots.some(q=>hyp(q.x-x*TS-12,q.y-y*TS-12)<30))continue;
  bd=d;S.bench={x:x*TS+12,y:y*TS+12,k:0}}
}
/* a pegboard with a scope and a magazine on it, over a bench with a vice. 26 by 34 pixels, the same in both modes */
function benchArt(R){
 R(-1,-1,28,36,'#0d0b10');R(0,0,26,17,'#7a5a38');for(let j=0;j<3;j++)for(let i=0;i<6;i++)R(3+i*4,3+j*5,1,1,'#4a3420');R(0,0,26,2,'#a87c50');
 R(3,4,12,5,'#0d0b10');R(4,5,10,3,'#5f6a78');R(4,5,2,3,'#8fd4ff');R(12,4,3,5,'#3a424c');R(18,4,5,10,'#0d0b10');R(19,5,3,8,'#c8902c');R(19,5,3,1,'#ffd257');R(5,11,8,3,'#0d0b10');R(6,12,6,1,'#c9cfd8');
 R(0,18,26,6,'#93623e');R(0,18,26,1,'#c08a58');R(7,14,11,6,'#0d0b10');R(8,15,9,4,'#8a9298');R(11,13,3,3,'#c8302c');R(1,24,24,9,'#3a4048');R(3,26,9,5,'#565e68');R(14,26,9,5,'#565e68');R(6,28,3,1,'#c9cfd8');R(17,28,3,1,'#c9cfd8');
}
function drawBench(ox,oy){const b=S.bench;if(!b)return;const X=b.x-13-ox|0,Y=b.y-42-oy|0;g.fillStyle='#0006';g.fillRect(X-1,Y+34,29,4);benchArt((x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+x,Y+y,w,h)})}
