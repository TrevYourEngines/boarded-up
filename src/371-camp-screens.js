/* ===== 9b2. Daybreak's screens: one for the morning, the day's jobs, tonight, the stairs of a trip, and coming home. =====
   All of them are screen('camp') with a view of their own, and every button names what it does in data-k. Nothing is spent until night falls */
let campView='',campFrom='',campGo={k:'',who:0,ammo:0},packFor='';/* packFor: what you want from the floor while the pack is full */
const TRAILGLYPH='0808087f3e1c0800',HOMEGLYPH='183c7effe7e7e7ff',PACKGLYPH='3c42ffc3dbc3ffff',DROPGLYPH='1818187e3c1800ff',TAKEGLYPH='183c7e18181800ff',SWAPGLYPH='66f6666666666f66',NIGHTGLYPH='0c183060fe0c1830',JOBGLYPH={desk:'ff81bd81bd81bdff',rest:'187e66c3c3667e18',board:'3c7e5bdfdb5b7e3c',press:'081c3e1c1c1c1c3e',light:'3c7ec3dbdb7e3c18',fire:'1c083c7e7e7e7e3c',stove:'0c18183c7e7e7e3c',pack:PACKGLYPH,muffler:'183c7effe7e7e7ff'};
const GOODPICS={},goodPic=k=>GOODPICS[k]||(GOODPICS[k]=(()=>{const c=mkc(17,16);drawGood(k,8,12,c.getContext('2d'));return c.toDataURL()})());
function openCamp(v,want=''){
 if(v==='pack'){campFrom=mode==='camp'?campView:'';packFor=want}campView=v;mode='camp';joyEnd();for(const k in keys)keys[k]=false;dealtAt=performance.now();
 if(v==='night')campGo={k:wanted(),who:canWalk(S.camp.me)?S.camp.me:(aliveFolk().find(q=>canWalk(q.i))||{i:S.camp.me}).i,ammo:0},fitAmmo();if(v==='plan')planOn='';screen('camp');
}
function closeCamp(){mode='play';screen();acc=0;hud()}
const cBtn=(k,t,kind='wood',off)=>`<button class="go f-${kind}" data-k="${k}"${off?' disabled':''}>${t}</button>`;
const cCard=(k,i,b,t,em,c='#ffb14a',on,off)=>`<button class="card" data-k="${k}"${on===undefined?'':` aria-pressed="${!!on}"`} style="--c:${c}"${off?' disabled':''}>${glyph(i)}<span><b>${b}</b>${t}${em?`<em>${em}</em>`:''}</span></button>`;
const goodsLine=(o=S.camp,but=0,oil=0)=>GOODKEYS.map(k=>`<span style="--c:${GOODS[k][1]}">${GOODS[k][0]} ${plainN((o[k]||0)-(k==='scrap'?but:k==='fuel'?oil:0))}</span>`).join('');
/* the attack risk in a sentence, for the place that is picked */
const riskText=k=>!S.camp.noise?'No attack tonight.':k==='stay'?`Attack risk tonight: ${riskAt()}%.`:`Attack risk: ${riskAt(1)}%, and ${CAMP.risk}% more for each floor you go down.`;
const gunOf=i=>S.camp.folk[i].guns.find(w=>w.id!=='pistol');
const fitAmmo=()=>{const w=gunOf(campGo.who),a=Math.floor(S.camp.ammo+(1e-6));campGo.ammo=w?Math.min(a,campGo.ammo||2):0};
const healthOf=q=>`${Math.ceil(q.i===S.camp.me&&athome()&&campView!=='lost'?S.p.hp:q.f.hp)} of ${fullOf(q.f)} health`;
const nameOf=q=>q.i===S.camp.me?q.i?q.n+' (you)':'You':q.i?q.n:'Your friend',dayText=n=>n===1?'1 day':n+' days';
/* only who is hurt */
const folkLine=()=>aliveFolk().filter(q=>Math.ceil(q.i===S.camp.me?S.p.hp:q.f.hp)<fullOf(q.f)).map(q=>`${nameOf(q)}: ${Math.ceil(q.i===S.camp.me?S.p.hp:q.f.hp)} health.`).join(' ');
/* where most people would go tonight: for food when it runs low, else for scrap */
const wanted=()=>{const C=S.camp;return C.day>=ENDING.day&&!C.call&&C.fuel>=ENDING.fuel&&foodDays(C.food)>2&&C.ammo>=3?'tower':C.day===2||foodDays(C.food)<3?'hotel':C.scrap<3?'cellars':C.ammo<3?'train':C.light<3&&C.fuel<LIGHTSAT[C.light+1].fuel?'woods':C.sign?C.sign.k:foodDays(C.food)<5?'hotel':'cellars'};
/* what the bar under the cards asks about a new gun */
const modList=w=>modNames(w).join(', ')||'No attachments',campGunAsk=()=>{const w=S.guns[1],n=GUNS[S.roll.gun].n;return`<p>Nothing is lost. The other gun goes on the rack at home.</p><div class="guns" role="group" aria-label="What to do with it"><button data-w="1" aria-pressed="${selGun===1}"><b>Use it now</b><small>${modNames(w).length?'Attachments that fit move over':gname(w)+' goes home'}</small></button><button data-w="0" aria-pressed="${selGun===0}"><b>Carry it home</b><small>Keep using your ${gname(w)}</small></button></div>`};
/* the gun of whoever goes out, and the way to the rack */
const gunRow=i=>{const w=gunOf(i),n=houseGuns(i).length;return n?`<p class="lab">Gun</p><div class="guns one"><button data-k="guns"><b>${w?gname(w):'Pistol only'}</b><small>${w?modList(w)+'. ':''}Tap to change</small></button></div>`:''};
/* a card taken on a trip lasts until you are home. pickCard tells us which */
function campCard(k){const T=S.camp.trip;if(S.camp.step==='trip'&&T&&S.c[k]>0&&!MODS.includes(k)&&k!=='gun')T.gain.push(k)}
function campStairs(){const C=S.camp;if(C.step==='n1'){C.leg++;C.leg<4?toFloor():toRaid(true);return}S.p.y+=26;openCamp('stairs')}
/* ----- the views ----- */
const CV={
 dawn(){const C=S.camp,l=C.report||[];
  return`<h1>Day ${C.day}</h1>${outsideText()?`<p class="have">${outsideText()}</p>`:''}${l.map(t=>`<p>${t}</p>`).join('')}<div class="chips goods">${goodsLine()}</div>${C.sign?`<p class="have">${signText()}</p>`:''}${lastNight()?'':`<p class="have">${riskText('stay')}</p>`}${cBtn('ok','Get up')}`},
 plan(){const C=S.camp,l=jobList(),n=handsUp(),free=n-l.length,rest=aliveFolk().filter(q=>q.f.job==='rest').map(q=>nameOf(q)),all=['light','fire','muffler','pack','press','stove','board'],today=jobsToday(),be=rest.length>1||rest[0]==='You';
  const slots=aliveFolk().filter(q=>q.f.job!=='rest').map(q=>`<span class="on"><b>${jobSay(0,q.f.job)[0]}</b>${nameOf(q)}</span>`),short=k=>jobBill(k).map(([n,need,have])=>`<i class="${have<need?'short':'enough'}">${need} ${n.toLowerCase()}</i>`).join('')||'<i class="enough">Free</i>';
  while(slots.length<n)slots.push(`<span><b>Job ${slots.length+1}</b>Tap a sign</span>`);
  return`<h1>Day ${C.day}${nightsLeft()?', '+leftText().toLowerCase():''}</h1><p class="have">${free?`Pick ${n>1?'up to '+n+' jobs':'one job'} for today.`:'All set for today.'}</p><div class="slots">${slots.join('')}</div><div class="chips goods">${goodsLine(C,setAside(),fuelAside())}</div>
  <div class="cmap plan"><canvas id="hmap" width="384" height="320" aria-hidden="true"></canvas>${all.map(k=>{const[x,y]=PLAN_AT[k],on=l.filter(j=>j===k).length,done=!today.includes(k),can=!done&&(on||toggleJob(k,true));return`<button data-k="job${k}" class="${done?'done':on?'on':can?'':'cant'}" style="left:${x}%;top:${y}%" aria-pressed="${on>0}" aria-disabled="${!can}">${glyph(JOBGLYPH[k])}<b>${k==='light'?['Generator','Ward light','Shop light','Lights'][C.light]:SIGNSAY[k]}</b><span>${done?'<i>'+(k==='board'?'All up':'Built')+'</i>':on?`<i>${on>1?'Picked x'+on:'Picked'}</i>`:short(k)}</span></button>`}).join('')}${[['ward',2],['shop',3]].map(([k,o])=>`<button data-k="room${k}" class="room${C.light<o?' shut':''}" style="left:70%;top:${o<3?17:66}%"><b>${o<3?'Ward':'Workshop'}</b>${C.light<o?'<small>Locked</small>':''}</button>`).join('')}</div>
  ${planText()}<p class="lab">${rest.length?`${l.length?rest.length>1?'Everyone else rests':rest[0]+(be?' rest':' rests'):'Everyone rests'} and ${be&&rest.length<2&&l.length?'heal':'heals'} ${rested()}.`:''} ${folkLine()}</p><div class="take"><div class="duo">${cBtn('ok','Close','steel')}${cBtn('night','Tonight')}</div></div>`},
 /* the pack above, the floor below, one column for each kind, so a thing goes down when it is dropped and up when it is taken. Nothing moves about while you tap */
 pack(){const C=S.camp,T=C.trip,full=packRoom()<1,l=GOODKEYS.filter(here),stairs=campFrom==='stairs',w=full&&here(packFor)?packFor:'',say=l.map(k=>here(k)+' '+k).join(', ');
  const cell=(k,n,a,t,i,off,small,on)=>`<button data-k="${a+k}" style="--c:${GOODS[k][1]}" aria-label="${t} one ${k}, ${n} ${a==='drop'?'in the pack':'here'}"${on===undefined?'':` aria-pressed="${on}"`} class="${n?'':'none'}"${off?' disabled':''}><span><img src="${goodPic(k)}" alt=""><b>${n}</b></span><strong>${GOODS[k][0]}</strong>${small?`<small>${small}</small>`:''}<em>${glyph(i)}${t}</em></button>`;
  return`<h1>Your pack</h1><p class="have packsay" role="status">${w?`Your pack is full. Tap what to leave behind for 1 ${w}.`:full?l.length?`Full. Tap what you want from here: ${say}.`:'Full.':l.length?`Room for ${packRoom()}. Here: ${say}.`:`Room for ${packRoom()}.`}</p>
  <div class="packs"><section><p class="lab">In your pack <b${full?' class="bad"':''}>${packed()}/${packCap()}</b></p><div class="cells">${GOODKEYS.map(k=>{const n=T.pack[k]||0;return cell(k,n,'drop',w&&w!==k?'Swap':'Drop',w&&w!==k?SWAPGLYPH:DROPGLYPH,!n||w===k,`${plainN(C[k])} ${C.step==='n1'?'at Marta\'s':'at home'}`)}).join('')}</div></section>
  <section class="floor"><p class="lab">Here</p><div class="cells">${GOODKEYS.map(k=>{const n=here(k);return cell(k,n,'take','Take',TAKEGLYPH,!n,'',full&&n?w===k:undefined)}).join('')}</div></section></div>
  ${cBtn('packok',stairs?'Back to the stairs':'Close')}`},
 night(){const C=S.camp;if(lastNight())return`<h1>The last night</h1><div class="chips goods">${goodsLine(C,setAside(),fuelAside())}</div><p>Nobody goes out. ${ENDING.waves} waves come at every window, and the helicopter lands at sunrise.</p><p class="have">You fight with all the ammo in the house. ${2+C.fire+doing('fire').length*CAMP.fire} grenades.</p>${gunRow(C.me)}<div class="take"><div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('last','Nightfall')}</div></div>`;
  const G=campGo,l=aliveFolk(),w=gunOf(G.who),ammo=[...new Set([0,2,4,6].map(n=>Math.min(n,Math.floor(C.ammo+1e-6))))];
  return`<h1>Night ${nightNo()}${nightsLeft()?', '+leftText().toLowerCase():''}</h1><div class="chips goods">${goodsLine(C,setAside(),fuelAside())}</div>${foodDays(C.food)<4?`<p class="have">Food lasts ${dayText(foodDays(C.food))}.</p>`:''}
  <div class="cmap"><canvas id="cmap" width="360" height="248" aria-hidden="true"></canvas><i class="mast"></i>${Object.keys(PLACES).map(k=>`<button data-k="go${k}" style="left:${PINS_AT[k][0]}%;top:${PINS_AT[k][1]}%" aria-pressed="${G.k===k}"${C.day===2&&k!=='hotel'?' disabled':''} aria-label="${PLACES[k].n}, mostly ${PLACES[k].get}">${PLACES[k].pin}</button>`).join('')}<button data-k="gostay" style="left:35%;top:33%" aria-pressed="${G.k==='stay'}"${C.day===2?' disabled':''}>Home</button></div>
  ${G.k==='stay'?'<p>Stay in. Everyone heals 25 more.</p>':G.k?placeText(G.k):''}
  ${G.k==='stay'||G.k&&!placeOpen(G.k)?'':`<p class="lab">Who goes out?</p><div class="guns trio" role="group" aria-label="Who goes out">${l.map(q=>`<button data-k="out${q.i}" aria-pressed="${q.i===G.who}"${canWalk(q.i)?'':' disabled'}><b>${q.i===C.me&&!q.i?'You':q.n}</b><small>${canWalk(q.i)?Math.ceil(dusk(q))+' health'+(outText[q.i]?', '+outText[q.i]:''):'Can\'t walk yet'}</small></button>`).join('')}</div>`}
  ${G.k==='stay'||G.k&&!placeOpen(G.k)?'':gunRow(G.who)}
  ${w&&G.k!=='stay'&&(!G.k||placeOpen(G.k))?`<p class="lab">Ammo for the ${gname(w)}</p><div class="guns trio" role="group" aria-label="Ammo to take">${ammo.map(n=>`<button data-k="amm${n}" aria-pressed="${n===G.ammo}"><b>${n}</b><small>${Math.floor(n*CAMP.per[w.id])} mags</small></button>`).join('')}</div>`:''}
  ${G.k&&!placeOpen(G.k)?'':`<p class="have">${riskText(G.k)}</p>`}<div class="take"><div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('go',G.k==='stay'?'Stay in':G.k?'Go out':'Pick a place','wood',!G.k||G.k!=='stay'&&!placeOpen(G.k))}</div></div>`},
 guns(){const C=S.camp,i=campGo.who,w=gunOf(i),q={i,...FOLK[i]},row=(k,w,on,who=-1)=>cCard(k,JOBGLYPH.press,gname(w),GUNS[w.id].say+(who<0?'':` ${who?FOLK[who].n:'Your friend'} has it now.`),modList(w),'#ffb14a',on);return`<h1>${nameOf(q)==='You'?'Your gun':nameOf(q)+': gun'}</h1><p class="have">Attachments that fit move over.</p>${w?row('gunback',w,true):''}${houseGuns(i).map((o,n)=>row('rack'+n,o.w,false,o.who)).join('')}${cBtn('gunback','Back','steel')}`},
 stairs(){const C=S.camp,T=C.trip,P=PLACES[T.k],last=T.f>3,left=S.cans.filter(q=>q.n>0).length,room=packRoom(),hp=S.p.hp/S.p.maxHp,n=S.camp.trip.gain.length,m=magsLeft(),big=T.f===3&&C.places[T.k]<5;
  /* one plain sentence of advice, the most pressing thing first */
  const w=stray(),tip=w?`${w.n} is still here. Talk to them, or they stay behind.`:S.relic?`${S.relic.n}'s gun is still on the floor.`:last?'':T.k==='tower'&&!C.call&&T.f<=ENDING.floor&&hp>=.4&&m!==0?T.f<ENDING.floor?`The radio is on floor ${ENDING.floor+1}.`:'The radio is still on this floor.':signHere()||!C.sign||C.sign.k!==T.k||C.sign.f!==T.f+1||hp<.4||m===0?last?'':hp<.4?'You are badly hurt. Home is safer.':m===0?'You are out of ammo. Home is safer.':room<1?'Your pack is full.':big&&hp<.8?'A boss is next, and you are hurt. Home is safer.':left?`${left} ${left>1?'places':'place'} left to search here.`:big?`${BOSS[P.boss].n} is next. From home it is five floors to get back here.`:'':'Somebody is alive on the next floor.';
  return`<h1>${last?'That was all of it':'Go home?'}</h1><div class="facts"><span${hp<.4?' class="bad"':''}><b>${Math.ceil(S.p.hp)}</b>health</span><span${room<1?' class="bad"':''}><b>${packed()}/${packCap()}</b>pack</span>${m>=0?`<span${m<2?' class="bad"':''}><b>${m}</b>${m===1?'mag':'mags'}</span>`:''}</div>${tip?`<p class="have">${tip}</p>`:''}
  ${cCard('home',HOMEGLYPH,'Go home',(MP.moving?'The train slows down, and you jump off. ':'')+(packed()?`Brings home ${GOODKEYS.filter(k=>T.pack[k]>0).map(k=>T.pack[k]+' '+k).join(', ')}.`:'Your pack is empty.')+(T.guns.length?` For the rack: ${list(T.guns.map(gname))}.`:'')+`${riskAt(T.f+1)?` Attack risk ${riskAt(T.f+1)}%.`:''}`,n?`Keep your ${n>1?n+' new cards':'new card'}`:'','#7de08a')}${last?'':cCard('deeper',TRAILGLYPH,'One floor deeper',`${MAPS[P.floors[T.f+1]].name}, floor ${T.f+2} of 5. About ${haulOf(T.k,T.f+1)} to find. ${T.f+1<C.places[T.k]?'No new card.':'A new card.'}${big?` ${BOSS[P.boss].n} waits there.`:''}${riskAt(1)?` ${CAMP.risk}% more attack risk.`:''}`,room<1?'No room for what you find':'If you die there, your pack stays there','#ff8a5a')}<div class="duo">${cBtn('ok','Stay here','steel')}${cBtn('pack','Open pack','steel')}</div>`},
 lost(){const C=S.camp,G=C.fell,o=aliveFolk(),n=G.i?myName(G.i):'You',P=PLACES[G.k];return`<h1>${n==='You'?'You are':n+' is'} not coming home</h1><p class="tale">${n==='You'?'You':n} died on floor ${G.f+1} of ${P.s}, with everything ${n==='You'?'you':'they'} carried.${G.pack?` The pack and the guns are still there.`:''}</p>${o.map(q=>cCard('be'+q.i,JOBGLYPH.rest,'Carry on as '+q.n,healthOf(q)+(gunOf(q.i)?', '+gname(gunOf(q.i)):', pistol only'),q.t,'#8fd0ff',q.i===C.me)).join('')}${cBtn('mourn','Go on')}`}};
/* the light somebody left on, and how long it is likely to last */
const signText=()=>{const s=S.camp.sign,n=s.until-S.camp.day+1;return`Somebody is alive ${'on floor '+(s.f+1)+' of'} ${PLACES[s.k].s}. ${n>1?'About '+n+' nights left.':'Tonight is the last chance.'}`};
/* health at nightfall, once a day's rest is counted */
const dusk=q=>Math.min(fullOf(q.f),(q.i===S.camp.me?S.p.hp:q.f.hp)+(q.f.job==='rest'&&!S.camp.hungry?rested():0));
/* ----- the plan of the house: the real rooms from above, smaller, with a button on everything that can be done, also on what nobody can do yet. PLAN_AT is each button's corner in percent ----- */
const PLAN_AT={muffler:[.5,1],light:[.5,22],fire:[23,22],pack:[33.5,43],press:[9,50],stove:[47,3],board:[.5,75]},SIGNSAY={fire:'Grenades',muffler:'Exhaust',pack:'Packs',press:'Press ammo',stove:'Stove',board:'Windows'},PLANSAY={light:'Full light',fire:'Make grenades',muffler:'Quiet exhaust',pack:'Bigger packs',press:'Press ammo',stove:'Second stove',board:'Windows'};
let planOn='';
/* what the thing you tapped last is about. Nothing tapped yet: what the signs mean */
function planText(){
 const C=S.camp,k=planOn,t=(a,b,c)=>`<p class="what"><b>${a}.</b> ${b}${c?` <em>${c}</em>`:''}</p>`,step=n=>LIGHTSAT.slice(C.light+1,n+1).map((L,i)=>`${['the generator','light in the ward','light in the workshop'][C.light+i]} (${L.cost-(inHouse(OWEN)?1:0)} scrap, ${L.fuel} fuel)`).join(', then ');
 if(k==='ward'||k==='shop'){const n=k==='ward'?2:3,what=n<3?'Resting heals twice as much.':'Pressing makes twice as much ammo.';return t(n<3?'The ward':'The workshop',what,C.light<n?`Locked. It opens with ${step(n)}.`:'Open. Hold its windows in an attack.')}
 if(!PLANSAY[k])return'<p class="what">Tap a sign to pick a job, and again to take it back. Red means you don\'t have enough.</p>';
 if(!jobsToday().includes(k))return t(PLANSAY[k],k==='board'?'Every window has all its boards.':FIXUPS[k]?FIXUPS[k].d:'Every room has light.',k==='board'?'Nothing to do.':'Built.');
 const[a,b]=jobSay(0,k),c=jobCost(k),w=doing(k),can=toggleJob(k,true);const l0=jobList().length,bill=jobBill(k),paidFor=w.length>0&&k!=='press';return(paidFor||!bill.length?t(a+', '+jobPrice(k),b,T0()):`<p class="what"><b>${a}</b>${billRows(bill)}<span>${b}</span>${T0()?` <em>${T0()}</em>`:''}</p>`);function T0(){return w.length?`${list(w.map(nameOf))} will do it by dark.${k==='press'&&jobList().length<handsUp()&&spare()>=c?' Tap again for more.':' Tap again to take it back.'}`:can||bill.some(q=>q[2]<q[1])&&l0<handsUp()?'':noHands(k)+'.'}
}
function paintHouse(){
 const c=$('hmap');if(!c)return;const K=c.getContext('2d'),q=384/(24*TS),W=(x,y,w,h,f)=>{K.fillStyle=f;K.fillRect((x-2)*TS*q,(y-2)*TS*q,w*TS*q,h*TS*q)};K.imageSmoothingEnabled=true;K.imageSmoothingQuality='high';K.fillStyle='#10161a';K.fillRect(0,0,384,320);K.drawImage(bg(1),2*TS,2*TS,24*TS,20*TS,0,0,384,320);
 K.save();K.scale(q,q);const G0=g;g=K;try{drawStores(2*TS,2*TS);drawSites(2*TS,2*TS)}finally{g=G0}K.restore();
 K.fillStyle='#0a0c1159';K.fillRect(0,0,384,320);for(const[o,x,y,w,h]of[[2,18.5,2.5,7,10],[3,19.5,12.5,6,8]])if(S.camp.light<o)W(x,y,w,h,'#07080cb8');
}
/* what a place is worth tonight, under the map */
function placeText(k){
 const C=S.camp,P=PLACES[k],n=C.places[k],q=stock(k);if(!placeOpen(k))return`<p><b>${P.n}.</b> A red light blinks on its mast. The street is full of them until day ${ENDING.day}.</p>`;const radio=k!=='tower'||C.call?'':`<p class="have">The radio is on floor ${ENDING.floor+1}. ${radioFuel()?`You take ${ENDING.fuel} fuel for it.`:`It needs ${ENDING.fuel} fuel, and you have ${plainN(C.fuel)}.`}</p>`;const on=[C.sign&&C.sign.k===k?`Somebody is alive on floor ${C.sign.f+1}`:'',C.lost&&C.lost.k===k?`${C.lost.n}'s pack is on floor ${(C.lost.f||0)+1}`:''].filter(Boolean);
 return`<p><b>${P.n}.</b> Mostly ${P.get}. ${P.say}${q>.8?'':q>.5?' Less to find for now.':' Almost picked clean.'}${n>4?' No new cards left.':n?` New cards from floor ${n+1}.`:''}</p>${radio}${on.length?`<p class="have">${on.join('. ')}.</p>`:''}`;
}
/* ----- the map: home in the middle, the five places around it. PINS_AT is each button's corner in percent. The picture is drawn once a screen, with a trail to the place you picked ----- */
const PINS_AT={tower:[35,64],hotel:[1,2],woods:[69,2],cellars:[1,64],train:[69,64]};
function paintMap(){
 const c=$('cmap');if(!c)return;const K=c.getContext('2d'),R=(x,y,w,h,q)=>{K.fillStyle=q;K.fillRect(x|0,y|0,w,h)},rs=(i,m)=>(i*7919+i*i*31)%m,C=S.camp;
 R(0,0,360,248,'#18221d');for(let i=0;i<420;i++)R(rs(i,180)*2,rs(i+77,124)*2,2,2,i%3?'#1f2c25':'#131b17');
 /* streets, and the creek */
 for(const[x,y,w,h]of[[0,116,360,16],[150,0,14,248],[232,116,14,132]]){R(x,y,w,h,'#2a2c33');if(w>h)for(let i=6;i<w;i+=16)R(x+i,y+h/2-1,8,2,'#54565e');else for(let i=6;i<h;i+=16)R(x+w/2-1,y+i,2,8,'#54565e')}
 for(let y=0;y<248;y+=4){const x=206+Math.sin(y/26)*9;if(y<114||y>132)R(x,y,9,4,'#24485a'),R(x+3,y,2,2,'#3f7488')}
 /* the old town: roofs, a few with a light on */
 for(const[x,y,w,h,q]of[[116,8,28,24,'#33303a'],[116,74,28,30,'#3a3230'],[170,8,26,30,'#30353a'],[8,102,40,12,'#30353a'],[70,102,40,12,'#3a3230'],[116,140,28,26,'#30353a'],[116,204,28,30,'#3a3230'],[172,150,40,26,'#33303a'],[172,204,46,30,'#30353a']]){R(x+2,y+3,w,h,'#0c100e');R(x,y,w,h,'#0d0b10');R(x+2,y+2,w-4,h-6,q);R(x+2,y+2,w-4,2,'#4c4a55')}
 /* the hotel */
 R(28,20,62,54,'#0d0b10');R(30,22,58,50,'#6a2a2a');R(30,22,58,4,'#94443e');for(let i=0;i<4;i++)for(let j=0;j<3;j++)R(36+i*13,31+j*11,7,7,(i*3+j*5)%7===2?'#ffd257':'#2a1518');R(52,62,14,10,'#1a0d10');R(24,14,70,9,'#0d0b10');R(26,16,66,5,'#c9a04e');
 /* the woods */
 for(let i=0;i<13;i++){const x=252+(i%5)*20+(i/5|0)*8,y=10+(i/5|0)*19+i%2*5;R(x+7,y+20,4,6,'#4a3322');R(x+3,y+12,12,10,'#0f2016');R(x+4,y+11,10,9,'#24523a');R(x+6,y+3,6,9,'#2f6a49');R(x+7,y,4,4,'#3f8a5f')}
 /* the way down to the pipes */
 R(26,166,68,42,'#0d0b10');R(28,168,64,38,'#46505a');R(28,168,64,4,'#6b7885');K.fillStyle='#0a0d10';K.beginPath();K.arc(60,190,16,0,TAU);K.fill();R(46,192,28,9,'#2f6f78');R(50,194,9,2,'#6fc0c4');R(62,197,8,2,'#6fc0c4');for(let i=0;i<4;i++)R(49+i*7,176,2,28,'#6b7885');
 /* the train on its line */
 for(let i=0;i<116;i+=8)R(246+i,198,4,14,'#4a3a2a');R(246,200,114,2,'#8a9298');R(246,208,114,2,'#8a9298');for(const x of[256,304]){R(x,170,44,34,'#0d0b10');R(x+2,172,40,28,'#7a3a24');R(x+2,172,40,4,'#b0603c');for(let i=0;i<4;i++)R(x+5+i*9,180,6,8,i===1?'#ffd257':'#241d1c');R(x+6,200,8,5,'#22252c');R(x+30,200,8,5,'#22252c')}
 /* the tower, with the light on its mast */
 R(157,164,46,80,'#0d0b10');R(159,166,42,78,'#26324a');R(159,166,42,3,'#6b7690');for(let j=0;j<8;j++)for(let i=0;i<5;i++)R(162+i*8,172+j*9,5,6,(i*5+j*3)%11===3?'#ffd257':'#3f5674');R(178,142,4,23,'#0d0b10');R(179,142,2,23,'#8a939c');
 /* the trail, then home on top of it */
 const at={hotel:[59,74],woods:[300,76],cellars:[60,164],train:[300,168],tower:[180,166]}[campGo.k];if(at){const l=[[180,124],[at[0],124],at];K.fillStyle='#ffd257';for(let i=0;i<2;i++){const[a,b]=l[i],[u,v]=l[i+1],m=hyp(u-a,v-b);for(let d=i?0:26;d<m;d+=9)K.fillRect(a+(u-a)*d/m-2|0,b+(v-b)*d/m-2|0,4,4)}}
 R(152,92,56,44,'#0d0b10');R(154,94,52,40,'#8f8468');R(154,94,52,5,'#b8ac8a');R(173,102,14,14,'#e8e2cf');R(178,104,4,10,'#c23b2c');R(175,107,10,4,'#c23b2c');for(const x of[159,194])R(x,106,8,8,'#ffd257');R(172,122,16,12,'#4a3322');
 /* what is most common there, the light somebody left on, and a lost pack */
 for(const k in PLACES){const x=PINS_AT[k][0]*3.6+82|0,y=(PINS_AT[k][1]>50?160:6)|0;R(x-3,y,22,24,'#0d0b10');R(x-1,y+2,18,20,'#ece6d4');drawGood(PLACES[k].get,x+8,y+17,K);if(C.sign&&C.sign.k===k){R(x-3,y+28,22,22,'#0d0b10');R(x-1,y+30,18,18,'#24506a');R(x+5,y+32,6,6,'#ffe9b0');R(x+3,y+39,10,7,'#ffe9b0')}if(C.lost&&C.lost.k===k){R(x-3,y+54,22,18,'#0d0b10');R(x-1,y+56,18,14,'#6b7a3c');R(x+3,y+59,10,3,'#9aac5a')}}
}
const outText={[REED]:'carries 4 more',[JOAN]:'10% faster',[TAMSIN]:'finds 1 more'};
const campScreen=()=>CV[campView]();
/* one tap on any of them */
function campTap(k){
 if(mode!=='camp'||performance.now()-dealtAt<350)return;const C=S.camp,y=$('ov').scrollTop,again=()=>{sfx('step');screen('camp');$('ov').scrollTop=y;if(pad.on)padFocus(document.querySelector(`#ov [data-k="${k}"]`))},num=n=>+k.slice(n);
 if(k==='ok'){sfx('step');return closeCamp()}
 if(k==='packok'){sfx('step');return campFrom==='stairs'?openCamp('stairs'):closeCamp()}
 if(k.startsWith('drop')){const o=k.slice(4);if(packRoom()<1&&here(packFor)){swapOne(o,packFor);if(!here(packFor))packFor=''}else dropOne(o);return again()}
 if(k.startsWith('take')){const o=k.slice(4);if(packRoom()<1)packFor=packFor===o?'':o;else{packFor='';takeOne(o)}return again()}
 if(k==='plan'||k==='night'||k==='pack'){sfx('step');return openCamp(k)}
 if(k.startsWith('job')){planOn=k.slice(3);if(!pickJob(planOn))sfx('no');return again()}
 if(k.startsWith('room')){planOn=k.slice(4);return again()}
 if(k==='guns'){sfx('step');return openCamp('guns')}
 if(k==='gunback'||k.startsWith('rack')){if(k!=='gunback'){takeRack(campGo.who,num(4));if(campGo.k!=='raid')fitAmmo();sfx('buy')}else sfx('step');campView='night';dealtAt=performance.now();return screen('camp')}
 if(k.startsWith('out')){campGo.who=num(3);campGo.ammo=0;fitAmmo();return again()}
 if(k.startsWith('amm')){campGo.ammo=clamp(num(3),0,Math.floor(C.ammo+1e-6));return again()}
 if(k==='go'){const G=campGo;if(!G.k)return;if(G.k==='stay')return stayIn();closeCamp();goOut(G.k,G.who,G.ammo);return hud()}
 if(k.startsWith('go')){campGo.k=k.slice(2);return again()}
 if(k==='deeper'){C.trip.f++;closeCamp();return toFloor()}
 /* home: the pack is emptied, and every card of the trip stays */
 if(k==='home'){putAway();const T=C.trip,f=me();for(const g of GOODKEYS)C[g]+=T.pack[g]||0;C.rack.push(...T.guns);C.ammo=Math.floor((C.ammo+Math.max(0,S.amm))*10)/10;for(const g of T.gain)f.c[g]=(f.c[g]||0)+1;f.hp=Math.min(f.hp,fullOf(f));sfx('buy');C.fire+=Math.max(0,S.gren-2);C.trip=null;return nightEnds(T.k,T.f+1)}
 if(k.startsWith('be')){C.me=num(2);return again()}
 if(k==='last')return startLast();
 /* no attack on top of a death */if(k==='mourn'){C.noise+=tonight()+(C.fell?C.fell.f+1:1);C.fell=null;return toMorning()}
}
/* Escape, or a controller's back button: only where nothing has to be decided */
function campBack(){if(campView==='guns')return campTap('gunback');if(campView==='pack')return campTap('packok');if(['plan','night','stairs','dawn'].includes(campView))campTap('ok')}
/* the last person is gone */
function campDead(){const C=S.camp,n=C.step==='n1'&&C.leg<4;return`<h1>${n?'You died':'Nobody is left'}</h1>${S.record?'<p class="rec">Your longest yet!</p>':''}${gotNow()}<div class="st"><span>${n?'Floor':'Nights'}</span><b>${n?C.leg+1:C.day}</b><span>Most nights</span><b>${campBest()}</b><span>Kills</span><b>${S.kills}</b></div>${chips()}${btn('start','Play again')}${btn('quit','Main menu',1)}`}
