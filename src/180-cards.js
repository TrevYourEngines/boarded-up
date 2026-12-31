/* ===== 5b. Night shift: clear a floor, take a card, go down, for as long as you last. =====
   A card is an entry in CARDS plus a check of has(key) where it acts. Holdout never holds a card, so none of this touches it.
   Types: w weapon, p perk, h health, x cursed (a strong gain with a price). A hand holds one w, one p and one h;
   a cursed card may take one of their places. Cards marked 1 can come back: they act at once or stack. */
const FAM={w:['Weapon','#ffb14a'],p:['Perk','#69c3e8'],h:['Health','#7de08a'],x:['Cursed','#c79aff']};
const CARDS={
 slip:['p','Slipstream','Keep moving for 5 seconds and your shots do 40% more damage until you stop.','18181c1e7fff00db'],
 oil:['p','Oil trail','You leave a slick behind you. Zombies on it move at half speed.','10183c7e7eff7e3c'],
 shove:['p','Door shove','Going through a doorway knocks back every zombie near you.','030307071f1f7fff'],
 miss:['p','Near miss','A zombie that swings and misses you is stunned for a moment.','8142241818244281'],
 fresh:['h','Fresh air','The first time you enter each room on a floor, you get 8 health back.','3c42819999918942'],
 adren:['p','Adrenaline','Below half health you run 25% faster.','66ffffff7e3c1800'],
 pins:['p','Loose pins','While you move, a free grenade drops behind you every 12 seconds. It can\'t hurt you.','0c183c7e7e7e3c18'],
 nail:['p','Nail bombs','When zombies tear the last board off a window, it explodes and hurts the ones outside.','061c3c7e7e7e3c00'],
 quick:['p','Fast hammer','You board up windows twice as fast.','3c7e5bdfdb5b7e3c'],
 wire:['p','Live wire','The first zombie to tear at a window with all its boards loses half its health.','0c18307e0c183060'],
 reach:['p','Long reach','You board up windows from twice as far away, out of a zombie\'s reach.','f0f0600c0e070301'],
 cut:['p','Broken glass','Zombies that climb in are 40% slower for 6 seconds.','8844221188442211'],
 safe:['h','Safe room','During a fight, you slowly heal while every window in your room has all its boards.','183c7effe7e7e7ff'],
 last:['w','Last bullet','The final shot in every magazine does triple damage.','183c3c3c3c003c3c'],
 swap:['w','Quick swap','The gun you put away reloads itself.','04feff000020ff7f'],
 arc:['w','Arc rounds','Each kill shocks the nearest zombie for about a third of its health.','e0a0f8280e0a0f03'],
 point:['w','Point blank','Double damage to anything within two steps of you.','3c4299bdbd99423c'],
 mag:['w','Fresh mag','After a reload you fire twice as fast for 2 seconds.','7e42427e42427e7e'],
 bang:['w','Bigger bangs','Grenades reach 50% farther. Kill four zombies with one and you get it back.','9152347e7e345291'],
 cluster:['w','Cluster grenades','Each grenade throws out four small blasts at half its damage.','18245a7e7e5a2442'],
 mark:['w','First strike','Your first hit on an unhurt zombie does double damage.','187e5adbdb5a7e18'],
 dmag:['w','Double mag','Two magazines taped together for one gun. Every second reload takes a third of the time.','7755757577557700',1],
 ext:['w','Extended mag','One gun holds 50% more bullets.','3c2c3c2c3c2c3c3c',1],
 grip:['w','Steady grip','One gun\'s shots spread half as wide. If it\'s already accurate, it fires 15% faster instead.','00ffff3c18383030',1],
 sight:['w','Sight','One gun shoots 30% farther and gets 5% more headshots. With Headhunter on it too, headshots do triple damage.','18183ce7e73c1818',1],
 crit:['w','Headhunter','One gun gets 10% more headshots, which do double damage. Fits a gun three times.','0e1c387e1c387040',1],
 molo:['w','Molotovs','Swaps your grenades for Molotovs for good. Zombies in the flames burn. You get two more each floor.','0c18183c7e7e7e3c'],
 armor:['h','Body armor','Blocks the next two hits, then breaks. Standing in acid, fire or steam still hurts.','7effffff7e7e3c18',1],
 deal:['p','Second look','Two free rerolls, to swap the cards on offer for new ones. You can take this again.','3c4281818f86423c',1],
 gun:['w','Gun crate','','0000fffffc707060',1],
 up:['w','Gunsmith','','183c7eff18181818',1],
 sharp:['w','Sharper rounds','All your shots do 15% more damage. You can take this again.','081c3e1c1c1c1c3e',1],
 pack:['p','Grenade belt','Carry one more grenade, and fill up now. You can take this again.','0818187e7e7e7e3c',1],
 pad:['h','Padded jacket','Every hit takes 10% less health. You can take this again.','66ffff7e7e7e7e3c',1],
 free:['p','Free perk','','7e424a5a5a4a427e',1],
 hearty:['h','Hearty','Raises your full health by 25 and heals 25 now. You can take this again.','66ffe7c3e77e3c18',1],
 dress:['h','Field dressing','Clearing a floor heals 15 health.','187e66c3c3667e18'],
 drain:['h','Second helping','Every 10th kill heals 10 health.','3c3c1818187e7e3c'],
 nurse:['h','Clean boards','Each board you put back heals 2 health.','ff81ff81ff81ff00'],
 wind:['h','Second Wind','The next hit that would kill you brings you back at full health instead. It uses up your other lettered perks, the ones under your ammo.','1818307e7e0c1818',1],
 glass:['x','Glass jaw','Your shots do double damage, but your full health can never be more than 60.','7effdbdbff7e5a5a'],
 keys:['x','Greedy hands','You pick from four cards instead of three, but new zombies are 12% faster.','7e4242424a42427e'],
 dice:['x','Loaded dice','You carry only one gun. On every floor it turns into a different random gun, already upgraded.','ff81a58199a581ff']};
const PAIRS=[['oil','arc','Slick fire','sparks set your oil alight'],['nail','wire','Booby trap','a window that explodes gets three boards back, once a floor'],
 ['last','swap','Two triggers','the first shot after a swap also does triple damage'],['slip','shove','Freight train','with Slipstream running, you knock back a zombie you run into every 1.5 seconds'],
 ['glass','fresh','Second skin','fresh air heals twice as much'],['miss','point','Counterpunch','stunned zombies take triple damage up close'],['pins','bang','Carpet bomb','grenades drop twice as often']];
const has=k=>S.c[k]>0,haste=()=>(has('keys')?1.12:1)*(S.risk==='fast'?1.2:1),both=(a,b)=>has(a)&&has(b);
const owned=()=>Object.keys(S.c),pairOf=k=>PAIRS.filter(q=>q[0]===k||q[1]===k);
const boxCost=()=>950,full=()=>has('glass')?60:(S.perks.H?200:100)+25*(S.c.hearty||0)+(S.camp&&S.camp.me===SOL?25:0);
/* the gun crate, the gunsmith and the free perk say what they hold */
function card(k){const c=CARDS[k];if(k==='gun')return[c[0],GUNS[S.roll.gun].n,GUNS[S.roll.gun].say+(S.guns.length>1?S.camp?S.camp.step==='trip'?' Use it now, or carry it home.':' It replaces your '+gname(S.guns[1])+'. Attachments that fit move over.':' It replaces a gun you choose.':' Goes in your empty slot.'),c[3]];
 if(k==='up')return[c[0],c[1],'One gun does 2.2 times the damage and gets a bigger magazine.',c[3]];
 if(k==='free'){const p=PERK[S.roll.perk];return[c[0],p.n,p.d+', for the rest of the run.',c[3]]}
 if(has('molo')&&k==='bang')return[c[0],'Bigger fires','The fire from a Molotov reaches 50% farther.',c[3]];if(has('molo')&&k==='pack')return[c[0],'Bottle belt',c[2].replace('grenade','Molotov'),c[3]]; if(k==='sight'){const l=sightNames(),n=l.length===1?l[0]:c[1],q=GUNS[(S.guns.find(w=>takes(w,k))||S.guns[0]).id].sights||[];
  return[c[0],n,(n===q[1]?`Replaces the ${q[0].toLowerCase()} on one gun. It shoots another 30% farther and gets 5% more headshots.`:c[2]+(n===q[0]?` ${q[1]==='ACOG'?'An':'A'} ${q[1]==='ACOG'?q[1]:q[1].toLowerCase()} can replace it later.`:''))+(n===q[1]&&aimNote(k)?' Auto aim never misses.':aimNote(k)),n===q[1]?ACOGLYPH:c[3]]}
 if(k==='grip'&&byHand())return[c[0],c[1],'One gun\'s shots spread half as wide and it fires 10% faster. If it\'s already accurate, it fires 25% faster instead.',c[3]];
 return aimNote(k)?[c[0],c[1],c[2]+aimNote(k),c[3]]:c}
const GUNPOOL=[['bolt','semi','pump','magnum'],['pump','smg','ar','nail'],['ar','auto','lmg','arc']];
/* a new gun takes the pistol's place first, then the gun in your hands */
const outSlot=()=>{if(S.camp)return S.guns.length-1;const i=S.guns.findIndex(q=>q.id==='pistol'&&!q.up);return i<0?S.cur:i};
function inDeck(k){
 if(S.camp&&CAMPOUT.has(k))return false; if(forGun(k)&&!S.guns.some(w=>takes(w,k)))return false;if(MODS.includes(k))return true;if(k==='molo')return!has(k)&&!has('cluster');if(k==='cluster')return!has(k)&&!has('molo')&&S.round>4;
 if(!CARDS[k][4])return!S.c[k]&&!(k==='swap'&&has('dice'))&&!(k==='dice'&&(has('swap')||S.guns.length<2))&&!(k==='glass'&&(S.c.hearty||0)>1);
 if(k==='gun')return!!S.roll.gun&&!has('dice');if(k==='up')return false; /* the bench after each boss does this now, see 317-upgrades.js. Old runs still name the card */
 if(k==='free')return!!S.roll.perk;if(k==='wind')return S.round>2&&!S.perks.R;if(k==='sharp')return S.round>4;if(k==='armor')return S.round>1&&S.armor<2;if(k==='deal')return S.round>1&&S.rolls<2;if(k==='pack')return true;if(k==='pad')return S.round>2;return!has('glass')}
function dealCards(){
 const own=S.guns.map(q=>q.id),any=a=>a[ri(a.length)];
 S.roll={gun:any(GUNPOOL[S.round<3?0:S.round<7?1:2].filter(q=>!own.includes(q)&&q!==S.banGun&&!(S.camp&&q==='arc'))),perk:any(['H','Q','D','F'].filter(q=>!S.perks[q]&&!(q==='H'&&has('glass'))))};
 const strong=S.guns.some(q=>['ar','auto','lmg','arc'].includes(q.id)||q.up&&q.id!=='pistol');
 const draw=f=>{const a=Object.keys(CARDS).filter(k=>CARDS[k][0]===f&&!(strong&&k==='gun')&&inDeck(k)&&!S.ban.includes(k)),b=a.filter(k=>pairOf(k).some(q=>S.c[q[0]===k?q[1]:q[0]]));return b.length&&rnd()<.5?any(b):any(a)};
 /* a weapon, a perk, and half the time a health card. With no guns for sale, the weapon is a gun until you carry something better than the pistol */
 const spare=()=>['sharp','pack','pad'].find(k=>!out.includes(k)),add=f=>{for(let n=0;n<12;n++){const x=draw(f);if(x&&!out.includes(x)){out.push(x);return}}out.push(spare())},out=[];
 if(inDeck('gun')&&(S.guns.every(q=>q.id==='pistol')||(strong?rnd()<.12:S.noGun>1||rnd()<.4)))out.push('gun');else{const m=S.guns.some(q=>q.id!=='pistol')&&rnd()<.5?MODS.filter(k=>inDeck(k)&&!S.ban.includes(k)):[];if(m.length)out.push(any(m));else add('w')}
 add('p');add(rnd()<.5?'h':any(['w','p']));
 if(S.round>2&&rnd()<.35){const x=draw('x');if(x)out[ri(3)]=x}
 if(has('keys')||S.won)for(let n=0;n<20;n++){const x=draw(any(['w','p','h']));if(x&&!out.includes(x)){out.push(x);break}}
 if((has('keys')||S.won)&&out.length<4)out.push(['sharp','pack','pad'].find(k=>!out.includes(k))||'hearty');
 S.noGun=out.includes('gun')?0:S.noGun+1;
 return out;
}
function takeCard(k,i=anyGun(k)){
 if(MODS.includes(k)||k==='up'){fitMod(S.guns[i],k);return}
 const p=S.p;
 if(k==='gun')S.camp?campGun(S.roll.gun,i):give(S.roll.gun,i);
 else if(k==='free'){S.perks[S.roll.perk]=true;if(S.roll.perk==='H'){p.maxHp=full();p.hp=p.maxHp}}
 else if(k==='wind')S.perks.R=true;
 else if(k==='armor')S.armor=2;
 else if(k==='deal')S.rolls+=2;
 else S.c[k]=(S.c[k]||0)+1;
 if(S.camp)campCard(k);if(k==='hearty'){p.maxHp=full();p.hp=Math.min(p.maxHp,p.hp+25)}
 if(k==='glass'){p.maxHp=60;p.hp=Math.min(p.hp,60)}
 if(k==='pack')S.gren=maxGren();
 if(k==='dice')rollDice();
}
const maxGren=()=>4+(S.c.pack||0);
const handText=()=>S.hand.map(c=>c==='gun'?'gun-'+S.roll.gun:c==='free'?'free-'+S.roll.perk:c).join(' ');
function reroll(){
 const c=rollCost();if(mode!=='cards'||S.points<c)return;if(S.rolls>0)S.rolls--;else{S.points-=c;S.bought=(S.bought||0)+1;if(S.log){S.log.buy[2]++;S.log.buy[1]+=c}}S.dealt+=handText()+' / ';S.ban=S.hand.filter(k=>k!=='gun');S.banGun=S.hand.includes('gun')?S.roll.gun:'';const n=S.noGun;S.hand=dealCards();if(!S.hand.includes('gun'))S.noGun=n;S.ban=[];S.banGun='';screen('cards');
}
function pickCard(k,i){if(mode!=='cards')return;{const q=row();if(q){if(!q[8]||S.dealt)q[8]=(q[8]?q[8]+' + ':'')+S.dealt+handText();S.dealt='';const n=(k||'none')+(k&&S.guns.length>1&&(forGun(k)||k==='gun')?'>'+S.guns[i===undefined?anyGun(k):i].id:'');q[9]=q[9]?q[9]+'+'+n:n}}S.won=false;if(k)takeCard(k,i);if(k&&S.extra>0){S.extra=0;S.hand=S.hand.filter(c=>c!==k&&(['sharp','pack','pad'].includes(c)||inDeck(c)));if(S.hand.length){screen('cards');hud();return}}S.extra=0;S.hand=null;mode='play';screen();acc=0;if(S.phase!=='calm')openExit();hud()}
/* damage of one shot against one zombie */
const racing=()=>has('slip')&&S.run>=5;
function shotPower(z,ammo){
 /* bonuses add up, so two doubles make three times the damage, not four */
 let f=1+.15*(S.c.sharp||0);if(racing())f+=.4;if(has('glass'))f+=1;if(has('last')&&ammo)f+=2;if(has('mark')&&z.hp>=z.max)f+=1;
 if(has('point')&&hyp(z.x-S.p.x,z.y-S.p.y)<2*TS)f+=both('miss','point')&&z.stun>0?2:1;return f;
}
const push=(z,x,y,n,stun)=>{const a=Math.atan2(z.y-y,z.x-x);z.kx+=Math.cos(a)*n;z.ky+=Math.sin(a)*n;z.stun=Math.max(z.stun||0,stun)};
function shoveAll(){if(S.shoveT>0)return;S.shoveT=2;const p=S.p;let n=0;for(const z of S.z)if(!z.dead&&z.st==='hunt'&&hyp(z.x-p.x,z.y-p.y)<72){push(z,p.x,p.y,330,.7);n++}if(n){S.boom.push({x:p.x,y:p.y,t:.25,l:.25,r:72,c:'#69c3e8'});sfx('throw')}}
/* a kill jumps to the nearest zombie, three jumps at most */
function spark(z,o){
 const n=(o.arc||0)+1;if(n>3)return;let b=null,bd=96;for(const q of S.z){if(q===z||q.dead||!targetable(q))continue;const d=hyp(q.x-z.x,q.y-z.y);if(d<bd){bd=d;b=q}}
 if(has('oil'))for(const s of S.oil)if(hyp(s.x-z.x,s.y-z.y)<60)s.f=2.5;
 if(!b)return;const t=grab(FXP.tr);if(t)Object.assign(t,{x:z.x,y:z.y-14,x2:b.x,y2:b.y-14,t:.07,c:'#9fe8ff',w:2});hurtZ(b,Math.min(z.max,S.M.hp(S.round))*.35,{arc:n,pay:true});
}
function windowBlast(w){
 const x=w.cx-w.nx*16,y=w.cy-w.ny*16;S.boom.push({x,y,t:.35,l:.35,r:58,c:'#ffb14a'});S.shake=Math.max(S.shake,5);sfx('boom',120);burst(x,y,8,14,['#ffd86b','#ff8a2a','#8f6a42'],100);
 for(const z of S.z)if(!z.dead&&targetable(z)&&hyp(z.x-x,z.y-y)<58)hurtZ(z,120+70*S.round,{pay:true});if(has('wire')&&w.trap!==S.round){w.trap=S.round;w.boards=3}
}
/* everything cards do over time. Runs once a step, only when the run has cards */
function stepCards(dt){if(S.camp&&stepCamp(dt))return;stepPush(dt);if(MP.tower){stepTower(dt);if(mode!=='play')return}if(MP.lab)stepLabs(dt);if(S.mic&&stepMic(dt))return;stepFlood(dt);stepWoods(dt);stepFire(dt);stepHaz(dt);stepKey();stepJob(dt);if(mode!=='play')return;{const q=row();if(q&&S.phase==='fight'){q[2]+=dt;if(!S.p.moving)q[3]+=dt}}
 if(S.phase==='exit'&&S.open.a&&at(S.p.x/TS|0,S.p.y/TS|0)==='a'){takeStairs();return}
 const p=S.p,c=at(p.x/TS|0,p.y/TS|0),room=roomOf(p.x/TS|0,p.y/TS|0);
 if(p.moving){S.run+=dt;S.idleT=0}else if((S.idleT+=dt)>.25)S.run=0;S.shoveT-=dt;S.magT-=dt;
 if(has('shove')){const d=c===':';if(d&&!S.inDoor)shoveAll();S.inDoor=d}
 /* one zombie every 1.5 seconds: without a limit you could run straight through any crowd */
 if(both('slip','shove')&&racing()&&(S.ramT-=dt)<=0)for(const z of S.z)if(!z.dead&&z.st==='hunt'&&!(z.stun>0)&&hyp(z.x-p.x,z.y-p.y)<24){push(z,p.x,p.y,260,1);S.ramT=1.5;sfx('throw',90);break}
 if(has('fresh')){if(c!==':'&&!S.seen[room]){S.seen[room]=1;heal(has('glass')?16:8)}}
 if(has('oil')){if(p.moving&&(S.oilT-=dt)<=0){S.oilT=.28;S.oil.push({x:p.x,y:p.y,t:5,f:0})}
  for(const s of S.oil){s.t-=dt;if(s.f>0)s.f-=dt}keep(S.oil,running)}
 if(has('pins')&&p.moving&&(S.pinT+=dt)>=(has('bang')?6:12)){S.pinT=0;S.nades.push({x0:p.x,y0:p.y,x:p.x,y:p.y,tx:p.x,ty:p.y,t:.35})}
 if(has('safe')&&S.phase==='fight'&&p.hurtT>1.5&&p.hp<p.maxHp){let ok=0;for(const w of WINS)if(w.room===room){ok=1;if(w.boards<6){ok=0;break}}if(ok)p.hp=Math.min(p.maxHp,p.hp+2*dt)}
}
/* how fast a zombie moves right now, as a share of its own speed */
function pace(z,dt){
 let f=isWet(z)?.8:1;if(z.limp>0){z.limp-=dt;f*=.6}
 for(const s of S.oil)if(Math.abs(s.x-z.x)<15&&Math.abs(s.y-z.y)<13){f*=.5;if(s.f>0){hurtBurn(z,dt)}break}
 return f;
}
function hurtBurn(z,dt){z.burn=(z.burn||0)+dt;if(z.burn>=.25){z.burn=0;hurtZ(z,(z.k==='boss'?S.M.hp(S.round):z.max)*.09+10,{arc:9,pay:false})}}
function drawOil(ox,oy){for(const s of S.oil){const x=s.x-ox|0,y=s.y-oy|0;if(x<-16||x>VW+16||y<-16||y>VH+16)continue;g.globalAlpha=Math.min(.75,s.t*.6);g.fillStyle='#14121c';g.fillRect(x-11,y-5,22,10);g.fillRect(x-7,y-8,14,16);g.fillStyle='#4a4f78';g.fillRect(x-6,y-4,6,2);
  if(s.f>0){g.globalAlpha=1;const k=(S.t*12+s.x|0)&3;g.fillStyle='#ff8a2a';g.fillRect(x-7,y-7-k,5,9+k);g.fillRect(x+1,y-10+k,5,12-k);g.fillStyle='#ffd86b';g.fillRect(x-5,y-3-k,2,5+k);g.fillRect(x+3,y-5+k,2,7-k)}}g.globalAlpha=1}
const icon=k=>glyph(CARDS[k][3]),glyph=h=>{let o='';for(let y=0;y<8;y++){const v=parseInt(h.substr(y*2,2),16);for(let x=0;x<8;x++)if(v>>(7-x)&1)o+=`M${x} ${y}h1v1h-1z`}return`<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><path d="${o}"/></svg>`};
const chips=()=>S.guns.filter(w=>extras(w).length).map(w=>`<p class="pair"><b>${gname(w)}:</b> ${extras(w).join(', ')}</p>`).join('')+`<div class="chips">${owned().map(k=>`<span style="--c:${FAM[CARDS[k][0]][1]}">${CARDS[k][1]}${S.c[k]>1?' x'+S.c[k]:''}</span>`).join('')}</div>`+PAIRS.filter(q=>both(q[0],q[1])).map(q=>`<p class="pair"><b>${q[2]}:</b> ${q[3]}</p>`).join('');
