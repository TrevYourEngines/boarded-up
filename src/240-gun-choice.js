/* ===== 5h. Mods that belong to one gun, and choosing guns ===== */
const MODS=['ext','dmag','grip','sight','crit'];
const mod=(w,k)=>w.m&&w.m[k]||0;
/* the second upgrade: one of these on a gun that has had its first, from the tower on. share is how much of a hit's damage splashes, reach how far in tiles, rate how much faster the gun fires */
const TWO={blast:{n:'Blast rounds',d:'Each hit also does 40% of its damage to every zombie within one step of it.',share:.4,reach:1,i:'8142187e7e184281'},
 quick2:{n:'Quick trigger',d:'Fires 35% faster.',rate:1.35,i:'183060fc3f060c18'}};
/* the Bolt Rifle's first upgrade already doubled its pace, and the Arc Blaster explodes as it is. Loaded dice would throw the upgrade away on the next floor */
const takesTwo=(w,k)=>!!w.up&&!w.two&&S.round>=20&&!has('dice')&&w.id!=='arc'&&!(k==='quick2'&&w.id==='bolt');
/* how often an attachment fits one gun. From the tower on, Night shift's bench sells one more of two of them, so late cash has a use. Cards and the locked door never go that far */
const more=k=>S.M.deep&&S.round>=20&&(k==='ext'||k==='crit')?1:0,most=(k,bench,w)=>(k==='crit'?3:k==='sight'&&GUNS[w.id].sights?2:1)+(bench?more(k):0),extra=(w,k)=>mod(w,k)>=most(k,false,w);
/* can this gun take this card, or this attachment at the bench? */
const takes=(w,k,bench)=>TWO[k]?takesTwo(w,k):k==='up'?!w.up:mod(w,k)<most(k,bench,w)&&(k==='grip'?!!(GUNS[w.id].spread||GUNS[w.id].steady):k==='ext'?!GUNS[w.id].noext:k==='dmag'?!GUNS[w.id].nodub:true);
/* the sight on a gun: 0 none, 1 a first sight, 2 the second, such as an ACOG. Loaded dice can hand an ACOG to a gun that isn't long, and there it is a plain sight */
const sightOf=w=>Math.min(mod(w,'sight'),GUNS[w.id].sights?2:1),sightName=(w,n)=>(GUNS[w.id].sights||[CARDS.sight[1]])[n>1?1:0];
/* what an attachment is called on this gun, and what one more would be called */
const modName=(w,k)=>k==='sight'?sightName(w,sightOf(w)):CARDS[k][1]+(mod(w,k)>1?' x'+mod(w,k):''),nextName=(w,k)=>k==='sight'&&takes(w,k)?sightName(w,mod(w,k)+1):k==='sight'?modName(w,k):CARDS[k][1];
const modIcon=(w,k)=>k==='sight'&&sightOf(w)>1?glyph(ACOGLYPH):icon(k),ACOGLYPH='00c3ffffffc3247e';
/* every name a sight card could go by with the guns you carry */
const sightNames=()=>[...new Set(S.guns.filter(w=>takes(w,'sight')).map(w=>nextName(w,'sight')))];
const forGun=k=>k==='up'||MODS.includes(k),modNames=w=>MODS.filter(k=>mod(w,k)).map(k=>modName(w,k));
/* everything on a gun, for the lists that name it */
const extras=w=>[...w.two?[TWO[w.two].n]:[],...modNames(w)];
/* a card that needs a gun picked before you can confirm it. With one gun there is nothing to pick */
const asksGun=k=>S.guns.length>1&&(forGun(k)||(k==='gun'&&!has('dice')&&(!S.camp||S.camp.step==='trip')));
/* with two guns, a card that suits only one of them says so before you pick it */
const onlyFits=k=>{const l=forGun(k)&&S.guns.length>1?S.guns.filter(w=>takes(w,k)):[];return l.length===1?`<em>Only for your ${gname(l[0])}</em>`:''};
/* the gun used when nobody picked one: only tests and old saves get here */
const anyGun=k=>k==='gun'?outSlot():takes(S.guns[S.cur],k)?S.cur:Math.max(0,S.guns.findIndex(w=>takes(w,k)));
function fitMod(w,k){if(k==='up')w.up=true;else if(TWO[k])w.two=k;else(w.m=w.m||{})[k]=mod(w,k)+1;if(k==='up'||TWO[k]||k==='ext'||k==='dmag'){w.mag=maxMag(w);if(w===S.guns[S.cur])S.reload=0}}
