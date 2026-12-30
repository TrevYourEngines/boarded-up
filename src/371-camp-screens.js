/* ===== 9b2. Daybreak's screens: one for the morning, the day's jobs, tonight, the stairs of a trip, and coming home. =====
   All of them are screen('camp') with a view of their own, and every button names what it does in data-k. Nothing is spent until night falls */
let campView='',campFrom='',campGo={k:'',who:0,ammo:0,look:false},campLeave='';
const TRAILGLYPH='0808087f3e1c0800',HOMEGLYPH='183c7effe7e7e7ff',PACKGLYPH='3c42ffc3dbc3ffff',NIGHTGLYPH='0c183060fe0c1830',JOBGLYPH={rest:'187e66c3c3667e18',board:'3c7e5bdfdb5b7e3c',press:'081c3e1c1c1c1c3e',light:'3c7ec3dbdb7e3c18',stove:'0c18183c7e7e7e3c',pack:PACKGLYPH,muffler:'183c7effe7e7e7ff'};
function openCamp(v){
 if(v==='pack')campFrom=mode==='camp'?campView:'';campView=v;mode='camp';joyEnd();for(const k in keys)keys[k]=false;dealtAt=performance.now();
 if(v==='night')campGo={k:attacked()?'raid':wanted(),who:canWalk(S.camp.me)?S.camp.me:(aliveFolk().find(q=>canWalk(q.i))||{i:S.camp.me}).i,ammo:0,look:false},attacked()&&(campGo.who=S.camp.me),fitAmmo();if(v==='home')campLeave='';screen('camp');
}
function closeCamp(){mode='play';screen();acc=0;hud()}
const cBtn=(k,t,kind='wood',off)=>`<button class="go f-${kind}" data-k="${k}"${off?' disabled':''}>${t}</button>`;
const cCard=(k,i,b,t,em,c='#ffb14a',on,off)=>`<button class="card" data-k="${k}"${on===undefined?'':` aria-pressed="${!!on}"`} style="--c:${c}"${off?' disabled':''}>${glyph(i)}<span><b>${b}</b>${t}${em?`<em>${em}</em>`:''}</span></button>`;
const goodsLine=(o=S.camp,but=0)=>GOODKEYS.map(k=>`<span style="--c:${GOODS[k][1]}">${GOODS[k][0]} ${plainN((o[k]||0)-(k==='scrap'?but:0))}</span>`).join('');
const noiseText=n=>n>=CAMP.noise?'They will come the night after.':`Noise will be ${n} of ${CAMP.noise} in the morning.`;
const tonightNoise=lit=>S.camp.noise+Math.max(1,LIGHTSAT[lit].noise-(S.camp.built.muffler?1:0));
const gunOf=i=>S.camp.folk[i].guns.find(w=>w.id!=='pistol');
const fitAmmo=()=>{const w=gunOf(campGo.who),a=Math.floor(S.camp.ammo+(1e-6));campGo.ammo=w?Math.min(a,campGo.ammo||2):0};
const healthOf=q=>`${Math.ceil(q.i===S.camp.me&&athome()&&campView!=='lost'?S.p.hp:q.f.hp)} of ${fullOf(q.f)} health`;
const nameOf=q=>q.i===S.camp.me?q.i?q.n+' (you)':'You':q.i?q.n:'Your friend',dayText=n=>n===1?'1 day':n+' days';
const folkLine=()=>aliveFolk().map(q=>`${nameOf(q)}: ${Math.ceil(q.i===S.camp.me?S.p.hp:q.f.hp)} health`).join('. ')+'.';
/* where most people would go tonight: for food when it runs low, else for scrap */
const wanted=()=>S.camp.day===2||foodDays(S.camp.food)<4?'hotel':'cellars';
/* the cards of this trip that could stay with you. Attachments and guns stay anyway */
const keepable=()=>S.camp.trip?[...new Set(S.camp.trip.gain)]:[];
/* what the bar under the cards asks about a new gun */
const modList=w=>modNames(w).join(', ')||'No attachments',campGunAsk=()=>{const w=S.guns[1],n=GUNS[S.roll.gun].n;return`<p>Nothing is lost. The other gun goes on the rack at home.</p><div class="guns" role="group" aria-label="What to do with it"><button data-w="1" aria-pressed="${selGun===1}"><b>Use it now</b><small>${modNames(w).length?'Attachments that fit move over':gname(w)+' goes home'}</small></button><button data-w="0" aria-pressed="${selGun===0}"><b>Carry it home</b><small>Keep using your ${gname(w)}</small></button></div>`};
/* the gun of whoever goes out, and the way to the rack */
const gunRow=i=>{const w=gunOf(i),n=S.camp.rack.length;return n?`<p class="lab">Gun</p><div class="guns one"><button data-k="guns"><b>${w?gname(w):'Pistol only'}</b><small>${w?modList(w)+'. ':''}Tap to change, ${n} on the rack</small></button></div>`:''};
/* a card taken on a trip lasts until you are home. pickCard tells us which */
function campCard(k){const T=S.camp.trip;if(S.camp.step==='trip'&&T&&S.c[k]>0&&!MODS.includes(k)&&k!=='gun')T.gain.push(k)}
function campStairs(){const C=S.camp;if(C.step==='n1'){C.leg++;C.leg<4?toFloor():toRaid(true);return}S.p.y+=26;openCamp('stairs')}
/* ----- the views ----- */
const CV={
 dawn(){const C=S.camp,l=C.report||[];
  return`<h1>Day ${C.day}</h1>${l.map(t=>`<p>${t}</p>`).join('')}<div class="chips goods">${goodsLine()}</div>${C.sign?`<p class="have">${signText()}</p>`:''}<p class="have">${C.noise>=CAMP.noise?'You were too loud. They are coming tonight.':`Noise ${C.noise} of ${CAMP.noise}. At ${CAMP.noise} they come for you.`}</p>${cBtn('ok','Get up')}`},
 plan(){const C=S.camp,l=jobList(),n=handsUp(),free=n-l.length,rest=aliveFolk().filter(q=>q.f.job==='rest').map(q=>nameOf(q)),help=aliveFolk().filter(q=>q.t&&q.i!==REED&&q.i!==JOAN&&q.i!==TAMSIN&&q.i!==SOL&&q.i!==NELL);return`<h1>Day ${C.day}</h1><p class="have">${n>1?`Pick up to ${n} jobs. ${free?free+' left':'That is all for today'}.`:free?'Pick one job.':'That is your job for today.'}</p><div class="chips goods">${goodsLine(C,setAside())}</div>
  ${jobsToday().map(k=>{const on=l.filter(j=>j===k).length,w=aliveFolk().filter(q=>q.f.job===k),i=w.length?w[0].i:k==='board'&&C.folk[1].alive?1:k!=='press'&&k!=='board'&&C.folk[2].alive?2:0,[a,b]=jobSay(i,k),c=jobCost(k),can=toggleJob(k,true);return cCard('job'+k,JOBGLYPH[k],a+(on>1?' x'+on:'')+` <small>${c?c*Math.max(1,on)+' scrap':'free'}</small>`,b,on?w.map(nameOf).join(' and ')+(on&&k==='press'&&free&&spare()>=c?'. Tap for more':''):can?'':free?'Not enough scrap':'','#ffb14a',on>0,!can&&!on)}).join('')}
  <p class="lab">${rest.length?`${list(rest)} ${rest.length>1||rest[0]==='You'?'rest':'rests'} and ${rest.length>1||rest[0]==='You'?'heal':'heals'} ${rested()}.`:'Nobody rests today.'} ${folkLine()}</p>${help.length?`<p class="lab">${help.map(q=>`${q.n}: ${q.t[0].toLowerCase()+q.t.slice(1)}`).join(' ')}</p>`:''}<div class="take"><div class="duo">${cBtn('ok','Close','steel')}${cBtn('night',attacked()?'Tonight: attack':'Tonight')}</div></div>`},
 pack(){const C=S.camp,T=C.trip,room=packRoom(),any=GOODKEYS.some(here),stairs=campFrom==='stairs';return`<h1>Your pack</h1><p class="have">${packed()} of ${packCap()}. ${room>0?`Room for ${room} more.`:any?'Full. Drop something to take what is here.':'Full. Drop something to make room.'}</p>
  <div class="packs">${GOODKEYS.map(k=>{const n=T.pack[k]||0,h=here(k),m=plainN(C[k]);return`<div class="pk" style="--c:${GOODS[k][1]}"><b>${n}</b><span><strong>${GOODS[k][0]}</strong><small>${C.step==='n1'?'Marta has':'Home has'} ${m}${k==='food'?`, enough for ${dayText(foodDays(C.food))}`:''}${h?`<em>${h} more here</em>`:''}</small></span><button data-k="drop${k}" aria-label="Drop one ${k}"${n?'':' disabled'}>Drop</button><button data-k="take${k}" aria-label="Take one ${k}"${h&&room>0?'':' disabled'}>Take</button></div>`}).join('')}</div>
  <p class="lab">What you drop stays on this floor until you leave it.</p>${cBtn('packok',stairs?'Back to the stairs':'Close')}`},
 night(){const C=S.camp;if(attacked())return`<h1>Night ${nightNo()}</h1><p>They heard you. Three waves will come to the windows of every room you have light in.</p><p class="have">If somebody goes down, stand still beside them within ${CAMP.down} seconds. If you go down, you carry on as somebody else.</p>${campJobs()}${gunRow(C.me)}<div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('raid','Hold the house')}</div>`;
  const G=campGo,l=aliveFolk(),w=gunOf(G.who),lit=C.lit,ks=C.day===2?['hotel']:Object.keys(PLACES),ammo=[...new Set([0,2,4,6].map(n=>Math.min(n,Math.floor(C.ammo+1e-6))))];
  return`<h1>Night ${nightNo()}</h1><div class="chips goods">${goodsLine(C,setAside())}</div><p class="have">Food at home lasts ${dayText(foodDays(C.food))}.</p>
  ${ks.map(k=>placeCard(k,G.k===k)).join('')}${C.day>2?cCard('gostay',HOMEGLYPH,'Stay in','Everyone heals 25 more.','','#7de08a',G.k==='stay'):''}
  ${C.places[G.k]>0&&C.places[G.k]<5?`<p class="lab">How far in</p><div class="guns" role="group" aria-label="How far in"><button data-k="far0" aria-pressed="${!G.look}"><b>Floor ${C.places[G.k]+1}</b><small>${C.places[G.k]===4?'Something big lives there':'You haven\'t been there yet'}</small></button><button data-k="far1" aria-pressed="${G.look}"><b>A quick look</b><small>A floor you cleared. ${CAMP.quick} ${PLACES[G.k].get}</small></button></div>`:''}
  ${G.k==='stay'?'':`<p class="lab">Who goes out?</p><div class="guns trio" role="group" aria-label="Who goes out">${l.map(q=>`<button data-k="out${q.i}" aria-pressed="${q.i===G.who}"${canWalk(q.i)?'':' disabled'}><b>${q.i===C.me&&!q.i?'You':q.n}</b><small>${canWalk(q.i)?Math.ceil(dusk(q))+' health'+(outText[q.i]?', '+outText[q.i]:''):'Can\'t walk yet'}</small></button>`).join('')}</div>`}
  ${G.k==='stay'?'':gunRow(G.who)}
  ${w&&G.k!=='stay'?`<p class="lab">Ammo for the ${gname(w)}. What you don't use comes home.</p><div class="guns trio" role="group" aria-label="Ammo to take">${ammo.map(n=>`<button data-k="amm${n}" aria-pressed="${n===G.ammo}"><b>${n}</b><small>${Math.floor(n*CAMP.per[w.id])} mags</small></button>`).join('')}</div>`:''}
  ${C.light?`<p class="lab">Light at home</p><div class="guns trio" role="group" aria-label="Light at home">${LIGHTSAT.slice(0,C.light+1).map((L,i)=>`<button data-k="lit${i}" aria-pressed="${i===lit}"${C.fuel<L.fuel?' disabled':''}><b>${L.n}</b><small>${L.fuel?L.fuel+' fuel, ':''}noise ${Math.max(1,L.noise-(C.built.muffler?1:0))}</small></button>`).join('')}</div>`:''}
  <p class="have">${noiseText(tonightNoise(lit))}</p><div class="take"><div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('go',G.k==='stay'?'Stay in':G.k?'Go to '+PLACES[G.k].s.replace('the flooded under','the pipes'):'Pick a place','wood',!G.k)}</div></div>`},
 guns(){const C=S.camp,i=campGo.who,w=gunOf(i),q={i,...FOLK[i]},row=(k,w,on)=>cCard(k,JOBGLYPH.press,gname(w),GUNS[w.id].say,modList(w),'#ffb14a',on);return`<h1>${nameOf(q)==='You'?'Your gun':nameOf(q)+': gun'}</h1><p class="have">Attachments move along to the gun you take, as far as they fit. The pistol is always there.</p>${w?row('gunback',w,true):''}${C.rack.map((g,n)=>row('rack'+n,g,false)).join('')}${cBtn('gunback','Back','steel')}`},
 stairs(){const C=S.camp,T=C.trip,P=PLACES[T.k],last=T.quick||T.f>3,left=S.cans.filter(q=>q.n>0).length,room=packRoom(),hp=S.p.hp/S.p.maxHp,n=S.camp.trip.gain.length,m=magsLeft(),big=T.f===3,days=foodDays(C.food+(T.pack.food||0));
  /* one plain sentence of advice, the most pressing thing first */
  const w=stray(),tip=w?`${w.n} is still here. Talk to them before you leave, or they stay behind.`:last?'':signHere()||!C.sign||C.sign.k!==T.k||C.sign.f!==T.f+1||hp<.4||m===0?last?'':hp<.4?'You are badly hurt. Going home is the safe choice.':m===0?'You are out of ammo. Going home is the safe choice.':room<1?'Your pack is full, so going deeper only wins you a card and a cleared floor. Go home, unless you would swap something.':big&&hp<.8?'Something big is next, and you are hurt. Going home is the safe choice.':left?`${left} ${left>1?'places':'place'} here still ${left>1?'blink':'blinks'}. Search ${left>1?'them':'it'} before you leave.`:big?'Something big is next. You can come back for it another night.':`You are in good shape, and there is room for ${room} more.`:'Somebody is alive on the next floor.';
  return`<h1>${last?'That was all of it':'Go home?'}</h1><div class="facts"><span${hp<.4?' class="bad"':''}><b>${Math.ceil(S.p.hp)}</b>health</span><span${room<1?' class="bad"':''}><b>${packed()}/${packCap()}</b>pack</span>${m>=0?`<span${m<2?' class="bad"':''}><b>${m}</b>${m===1?'mag':'mags'}</span>`:''}</div>${tip?`<p class="have">${tip}</p>`:''}
  ${cCard('home',HOMEGLYPH,'Go home',(packed()?`Brings home ${GOODKEYS.filter(k=>T.pack[k]>0).map(k=>T.pack[k]+' '+k).join(', ')}.`:'Your pack is empty.')+` Food then lasts ${dayText(days)}.`,n?`Keep ${n>1?n-1+' of your '+n+' new cards':'your new card'}`:'','#7de08a')}${last?'':cCard('deeper',TRAILGLYPH,'One floor deeper',`${MAPS[P.floors[T.f+1]].name}, floor ${T.f+2} of 5. About ${CAMP.haul[T.f+1]} ${P.get}, and it is harder.${big?' Something big lives there.':''}`,room<1?'No room for what you find':'If you die there, your pack stays there','#ff8a5a')}<div class="duo">${cBtn('ok','Stay here','steel')}${cBtn('pack','Open pack','steel')}</div>`},
 home(){const C=S.camp,T=C.trip,l=keepable(),n=T.gain.length;return`<h1>Home</h1><p>You are back before sunrise.</p><div class="chips goods">${goodsLine(T.pack)}</div>${T.guns.length?`<p>For the rack: ${list(T.guns.map(gname))}.</p>`:''}${l.length?`<p class="have">${n>1?`Pick one card to leave behind. You keep the other${n>2?' '+(n-1):''} for good.`:'You took one card, and you keep it for good.'}</p>${l.map(k=>{const c=card(k);const x=T.gain.filter(q=>q===k).length;return cCard('leave'+k,CARDS[k][3],c[1]+(x>1?' x'+x:''),c[2],k===campLeave?x>1?'One of them stays behind':'Stays behind':'',FAM[c[0]][1],n>1?k===campLeave:undefined,n<2)}).join('')}`:''}<div class="take">${cBtn('unpack',campLeave?'Leave '+card(campLeave)[1]:n>1?'Pick a card to leave':'Go in','wood',n>1&&!campLeave)}</div>`},
 lost(){const C=S.camp,G=C.fell,o=aliveFolk(),n=G.i?myName(G.i):'You',P=PLACES[G.k];return`<h1>${n==='You'?'You are':n+' is'} not coming home</h1><p class="tale">${n==='You'?'You':n} died on floor ${G.f+1} of ${P.s}, with everything ${n==='You'?'you':'they'} carried.${G.pack?` The pack and the guns are still there. Whoever goes back can find them.`:''}</p>${o.map(q=>cCard('be'+q.i,JOBGLYPH.rest,'Carry on as '+q.n,healthOf(q)+(gunOf(q.i)?', '+gname(gunOf(q.i)):', pistol only'),q.t,'#8fd0ff',q.i===C.me)).join('')}${cBtn('mourn','Go on')}`}};
/* the light somebody left on, and how long it is likely to last */
const signText=()=>{const s=S.camp.sign,n=s.until-S.camp.day+1;return`Somebody is alive ${s.f===9?'in':'on floor '+(s.f+1)+' of'} ${PLACES[s.k].s}. ${n>1?'You have about '+n+' nights to find them.':'Tonight is the last chance to find them.'}`};
/* what the day's jobs come to, in a line */
const campJobs=()=>`<p>${aliveFolk().map(q=>`${q.i===S.camp.me&&!q.i?'You':q.n}: ${jobSay(q.i,q.f.job)[0].toLowerCase()}`).join('. ')}.</p>`;
/* health at nightfall, once a day's rest is counted */
const dusk=q=>Math.min(fullOf(q.f),(q.i===S.camp.me?S.p.hp:q.f.hp)+(q.f.job==='rest'&&!S.camp.hungry?rested():0));
function placeCard(k,on){const C=S.camp,P=PLACES[k],n=C.places[k],out=n>4;return cCard('go'+k,k==='hotel'?JOBGLYPH.stove:JOBGLYPH.board,P.n,out?`Picked clean. A quick look still gives ${CAMP.quick} ${P.get}.`:`${GOODS[P.get][0]}. Floor ${n+1} of 5, ${MAPS[P.floors[n]].name.toLowerCase()}.${k==='cellars'?' Harder than the hotel.':''}`,[C.sign&&C.sign.k===k?C.sign.f===9?'Somebody is alive in there':'Somebody is alive on floor '+(C.sign.f+1):'',C.lost&&C.lost.k===k?C.lost.n+'\'s pack is there':''].filter(Boolean).join('. '),GOODS[P.get][1],on)}
const outText={[REED]:'carries 4 more',[JOAN]:'10% faster',[TAMSIN]:'finds 1 more'};
const campScreen=()=>CV[campView]();
/* one tap on any of them */
function campTap(k){
 if(mode!=='camp'||performance.now()-dealtAt<350)return;const C=S.camp,y=$('ov').scrollTop,again=()=>{sfx('step');screen('camp');$('ov').scrollTop=y;if(pad.on)padFocus(document.querySelector(`#ov [data-k="${k}"]`))},num=n=>+k.slice(n);
 if(k==='ok'){sfx('step');return closeCamp()}
 if(k==='packok'){sfx('step');return campFrom==='stairs'?openCamp('stairs'):closeCamp()}
 if(k.startsWith('drop')){dropOne(k.slice(4));return again()}
 if(k.startsWith('take')){takeOne(k.slice(4));return again()}
 if(k==='plan'||k==='night'||k==='pack'){sfx('step');return openCamp(k)}
 if(k.startsWith('job')){const j=k.slice(3);if(!jobsToday().includes(j)||!toggleJob(j))return;sfx('board');return again()}
 if(k==='guns'){sfx('step');return openCamp('guns')}
 if(k==='gunback'||k.startsWith('rack')){if(k!=='gunback'){takeRack(campGo.who,num(4));if(campGo.k!=='raid')fitAmmo();sfx('buy')}else sfx('step');campView='night';dealtAt=performance.now();return screen('camp')}
 if(k.startsWith('out')){campGo.who=num(3);campGo.ammo=0;fitAmmo();return again()}
 if(k.startsWith('far')){campGo.look=k==='far1';return again()}
 if(k.startsWith('amm')){campGo.ammo=clamp(num(3),0,Math.floor(C.ammo+1e-6));return again()}
 if(k.startsWith('lit')){C.lit=num(3);return again()}
 if(k==='go'){const G=campGo;if(!G.k)return;if(G.k==='stay')return stayIn();closeCamp();goOut(G.k,G.who,G.ammo,G.look);return hud()}
 if(k.startsWith('go')){campGo.k=k.slice(2);campGo.look=false;return again()}
 if(k==='raid'){closeCamp();return toRaid()}
 if(k==='deeper'){C.trip.f++;closeCamp();return toFloor()}
 if(k==='home'){putAway();return openCamp('home')}
 if(k.startsWith('leave')){campLeave=k.slice(5);return again()}
 if(k==='unpack'){const T=C.trip,f=me();if(T.gain.length>1&&!T.gain.includes(campLeave))return;for(const g of GOODKEYS)C[g]+=T.pack[g]||0;C.rack.push(...T.guns);C.ammo=Math.floor((C.ammo+Math.max(0,S.amm))*10)/10;if(T.gain.length>1)T.gain.splice(T.gain.indexOf(campLeave),1);for(const g of T.gain)f.c[g]=(f.c[g]||0)+1;f.hp=Math.min(f.hp,fullOf(f));campLeave='';sfx('buy');C.trip=null;return toMorning()}
 if(k.startsWith('be')){C.me=num(2);return again()}
 if(k==='mourn'){C.fell=null;return toMorning()}
}
/* Escape, or a controller's back button: only where nothing has to be decided */
function campBack(){if(campView==='guns')return campTap('gunback');if(campView==='pack')return campTap('packok');if(['plan','night','stairs','dawn'].includes(campView))campTap('ok')}
/* the last person is gone */
function campDead(){const C=S.camp,n=C.step==='n1'&&C.leg<4;return`<h1>${n?'You died':'Nobody is left'}</h1>${S.record?'<p class="rec">Your longest yet!</p>':''}${gotNow()}<div class="st"><span>${n?'Floor':'Nights'}</span><b>${n?C.leg+1:C.day}</b><span>Most nights</span><b>${campBest()}</b><span>Kills</span><b>${S.kills}</b></div>${chips()}${btn('start','Play again')}${btn('quit','Main menu',1)}`}
