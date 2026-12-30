/* ===== 9b2. Daybreak's screens: one for the morning, the day's jobs, tonight, the stairs of a trip, and coming home. =====
   All of them are screen('camp') with a view of their own, and every button names what it does in data-k. Nothing is spent until night falls */
let campView='',campJob=0,campGo={k:'',who:0,ammo:0,look:false},campKeep='';
const TRAILGLYPH='0808087f3e1c0800',HOMEGLYPH='183c7effe7e7e7ff',PACKGLYPH='3c42ffc3dbc3ffff',NIGHTGLYPH='0c183060fe0c1830',JOBGLYPH={rest:'187e66c3c3667e18',board:'3c7e5bdfdb5b7e3c',press:'081c3e1c1c1c1c3e',light:'3c7ec3dbdb7e3c18',stove:'0c18183c7e7e7e3c',pack:PACKGLYPH,muffler:'183c7effe7e7e7ff'};
function openCamp(v){
 campView=v;mode='camp';joyEnd();for(const k in keys)keys[k]=false;dealtAt=performance.now();
 if(v==='night')campGo={k:attacked()?'raid':'',who:canWalk(S.camp.me)?S.camp.me:(aliveFolk().find(q=>canWalk(q.i))||{i:S.camp.me}).i,ammo:0,look:false},fitAmmo();if(v==='home')campKeep=keepable()[0]||'';screen('camp');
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
/* the cards of this trip that could stay with you. Attachments and guns stay anyway */
const keepable=()=>S.camp.trip?[...new Set(S.camp.trip.gain)]:[];
/* a card taken on a trip lasts until you are home. pickCard tells us which */
function campCard(k){const T=S.camp.trip;if(S.camp.step==='trip'&&T&&S.c[k]>0&&!MODS.includes(k)&&k!=='gun')T.gain.push(k)}
function campStairs(){const C=S.camp;if(C.step==='n1'){C.leg++;C.leg<4?toFloor():toRaid(true);return}S.p.y+=26;openCamp('stairs')}
/* ----- the views ----- */
const CV={
 dawn(){const C=S.camp,l=C.report||[];
  if(C.day===1)return`<h1>Sunrise</h1><p class="tale">The street goes quiet, one groan at a time. Then there is light in the window, and none of them are in it.</p><p class="tale">Marta slides down the wall and laughs. Owen feeds your cash to the stove, ${C.cash?'all $'+C.cash:'what there is of it'}. It burns well.</p><p class="tale">Nobody is coming for you today. But the windows are open, and it will get dark again.</p>${cBtn('ok','Day 1')}`;
  if(C.day===2)return`<h1>Day 2</h1><p class="tale">You are still here. So are ${aliveFolk().filter(q=>q.i!==C.me).map(q=>q.n).join(' and ')||'the walls'}.</p><p class="tale">Owen counts the shelf twice. ${C.food} tins left, and it takes one to feed two people for a day. The hotel had a kitchen, he says. It would be a shame to leave it all to them.</p><p class="have">Everyone can do one job a day. Plan it at the table, then go out tonight.</p>${cBtn('ok','Get up')}`;
  return`<h1>Day ${C.day}</h1>${l.map(t=>`<p>${t}</p>`).join('')}<div class="chips goods">${goodsLine()}</div><p class="have">${C.noise>=CAMP.noise?'You were too loud. They are coming tonight.':`Noise ${C.noise} of ${CAMP.noise}. At ${CAMP.noise} they come for you.`}</p>${cBtn('ok','Get up')}`},
 plan(){const C=S.camp;return`<h1>Day ${C.day}</h1><p class="have">One job each. They are done as night falls.</p><div class="chips goods">${goodsLine(C,setAside())}</div>${aliveFolk().map(q=>{const j=jobSay(q.i,q.f.job),c=jobCost(q.i,q.f.job);return cCard('who'+q.i,JOBGLYPH[q.f.job],q.i===C.me?(q.i?q.n+' (you)':'You'):q.i?q.n:'Your friend',`${healthOf(q)}. ${q.t}`,`Today: ${j[0]}${c?`, ${c} scrap`:''}`,q.f.job==='rest'?'#7de08a':'#ffb14a')}).join('')}<div class="take"><div class="duo">${cBtn('ok','Close','steel')}${cBtn('night',attacked()?'Tonight: attack':'Tonight')}</div></div>`},
 job(){const i=campJob,q={i,...FOLK[i],f:S.camp.folk[i]},left=spare(i);return`<h1>${i===S.camp.me?'You':q.n}</h1><p class="have">${healthOf(q)}. ${left} scrap to spend.</p>${jobsFor(i).map(k=>{const[a,b]=jobSay(i,k),c=jobCost(i,k);return cCard('job'+k,JOBGLYPH[k],a+(c?` <small>${c} scrap</small>`:''),b,'',k==='rest'?'#7de08a':'#ffb14a',q.f.job===k,c>left)}).join('')}${cBtn('plan','Back','steel')}`},
 night(){const C=S.camp;if(attacked())return`<h1>Night ${nightNo()}</h1><p>They heard you. Three waves will come to the windows of every room you have light in.</p><p class="have">If somebody goes down, stand still beside them within ${CAMP.down} seconds. If you go down, you carry on as somebody else.</p>${campJobs()}<div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('raid','Hold the house')}</div>`;
  const G=campGo,l=aliveFolk(),w=gunOf(G.who),lit=C.lit,ks=C.day===2?['hotel']:Object.keys(PLACES),ammo=[...new Set([0,2,4,6].map(n=>Math.min(n,Math.floor(C.ammo+1e-6))))];
  return`<h1>Night ${nightNo()}</h1>${campJobs()}<p class="lab">Who goes out?</p><div class="guns trio" role="group" aria-label="Who goes out">${l.map(q=>`<button data-k="out${q.i}" aria-pressed="${q.i===G.who}"${canWalk(q.i)?'':' disabled'}><b>${q.i===C.me&&!q.i?'You':q.n}</b><small>${canWalk(q.i)?Math.ceil(dusk(q))+' health':'Can\'t walk yet'}</small></button>`).join('')}</div>
  ${ks.map(k=>placeCard(k,G.k===k)).join('')}${C.day>2?cCard('gostay',HOMEGLYPH,'Stay in','Nobody goes out. Everyone heals 25 more.','','#7de08a',G.k==='stay'):''}
  ${C.places[G.k]>0&&C.places[G.k]<5?`<p class="lab">How far in</p><div class="guns" role="group" aria-label="How far in"><button data-k="far0" aria-pressed="${!G.look}"><b>Floor ${C.places[G.k]+1}</b><small>${C.places[G.k]===4?'Something big lives there':'You haven\'t been there yet'}</small></button><button data-k="far1" aria-pressed="${G.look}"><b>A quick look</b><small>A floor you cleared. ${CAMP.quick} ${PLACES[G.k].get}</small></button></div>`:''}
  ${w&&G.k!=='stay'?`<p class="lab">Ammo for the ${gname(w)}. What you don't use comes home.</p><div class="guns trio" role="group" aria-label="Ammo to take">${ammo.map(n=>`<button data-k="amm${n}" aria-pressed="${n===G.ammo}"><b>${n}</b><small>${Math.floor(n*CAMP.per[w.id])} mags</small></button>`).join('')}</div>`:''}
  ${C.light?`<p class="lab">Light at home</p><div class="guns trio" role="group" aria-label="Light at home">${LIGHTSAT.slice(0,C.light+1).map((L,i)=>`<button data-k="lit${i}" aria-pressed="${i===lit}"${C.fuel<L.fuel?' disabled':''}><b>${L.n}</b><small>${L.fuel?L.fuel+' fuel, ':''}noise ${Math.max(1,L.noise-(C.built.muffler?1:0))}</small></button>`).join('')}</div>`:''}
  <p class="have">${noiseText(tonightNoise(lit))}</p><div class="take"><div class="duo">${cBtn('ok','Not yet','steel')}${cBtn('go',G.k==='stay'?'Stay in':G.k?'Go to '+PLACES[G.k].s.replace('the flooded under','the pipes'):'Pick a place','wood',!G.k)}</div></div>`},
 stairs(){const C=S.camp,T=C.trip,P=PLACES[T.k],last=T.quick||T.f>3,left=S.cans.filter(q=>q.n>0).length;return`<h1>${last?'That was all of it':'Go home?'}</h1><p class="have">${Math.ceil(S.p.hp)} health. Pack ${packed()} of ${packCap()}.${left?` ${left} ${left>1?'places':'place'} here not searched yet.`:''}</p><div class="chips goods">${goodsLine(T.pack)}</div>
  ${cCard('home',HOMEGLYPH,'Go home',packed()?'Everything in your pack is safe at home.':'Your pack is empty.','You keep one of the cards from this trip','#7de08a')}${last?'':cCard('deeper',TRAILGLYPH,'One floor deeper',`${MAPS[P.floors[T.f+1]].name}, floor ${T.f+2} of 5. About ${CAMP.haul[T.f+1]} ${P.get}, and it is harder.${T.f===3?' Something big lives there.':''}`,'If you die out there, your pack stays there too','#ff8a5a')}${cBtn('ok','Stay on this floor','steel')}`},
 home(){const C=S.camp,T=C.trip,l=keepable();return`<h1>Home</h1><p>You are back before sunrise.${C.fresh?` ${C.fresh}`:''}</p><div class="chips goods">${goodsLine(T.pack)}</div>${l.length?`<p class="have">Keep one card for good. The others are gone.</p>${l.map(k=>{const c=card(k);return cCard('keep'+k,CARDS[k][3],c[1],c[2],'',FAM[c[0]][1],k===campKeep)}).join('')}`:''}<div class="take">${cBtn('unpack',campKeep?'Keep '+card(campKeep)[1]:'Go in')}</div>`},
 lost(){const C=S.camp,G=C.gone,o=aliveFolk(),n=G.i?myName(G.i):'You',P=PLACES[G.k];return`<h1>${n==='You'?'You are':n+' is'} not coming home</h1><p class="tale">The others sat up until sunrise. Nobody said it.</p><p class="tale">${n==='You'?'You':n} died on floor ${G.f+1} of ${P.s}, with everything ${n==='You'?'you':'they'} carried.${G.pack?` The pack is still there. Whoever goes back can find it.`:''}</p>${o.map(q=>cCard('be'+q.i,JOBGLYPH.rest,'Carry on as '+q.n,healthOf(q)+(gunOf(q.i)?', '+gname(gunOf(q.i)):', pistol only'),'','#8fd0ff',q.i===C.me)).join('')}${cBtn('mourn','Go on')}`}};
/* what the day's jobs come to, in a line */
const campJobs=()=>`<p>${aliveFolk().map(q=>`${q.i===S.camp.me&&!q.i?'You':q.n}: ${jobSay(q.i,q.f.job)[0].toLowerCase()}`).join('. ')}.</p>`;
/* health at nightfall, once a day's rest is counted */
const dusk=q=>Math.min(fullOf(q.f),(q.i===S.camp.me?S.p.hp:q.f.hp)+(q.f.job==='rest'&&!S.camp.hungry?rested():0));
function placeCard(k,on){const C=S.camp,P=PLACES[k],n=C.places[k],out=n>4,H=P.at+Math.min(n,4);return cCard('go'+k,k==='hotel'?JOBGLYPH.stove:JOBGLYPH.board,P.n,out?`Picked clean. A quick look still gives ${CAMP.quick} ${P.get}.`:`For ${P.get}. Starts on floor ${n+1} of 5, ${MAPS[P.floors[n]].name.toLowerCase()}. About as hard as Night shift floor ${H}.`,C.lost&&C.lost.k===k?C.lost.n+'\'s pack is there':'',GOODS[P.get][1],on)}
const campScreen=()=>CV[campView]();
/* one tap on any of them */
function campTap(k){
 if(mode!=='camp'||performance.now()-dealtAt<350)return;const C=S.camp,y=$('ov').scrollTop,again=()=>{sfx('step');screen('camp');$('ov').scrollTop=y;if(pad.on)padFocus(document.querySelector(`#ov [data-k="${k}"]`))},num=n=>+k.slice(n);
 if(k==='ok'){sfx('step');return closeCamp()}
 if(k==='plan'||k==='night'){sfx('step');return openCamp(k)}
 if(k.startsWith('who')){campJob=num(3);sfx('step');return openCamp('job')}
 if(k.startsWith('job')){const j=k.slice(3);if(!jobsFor(campJob).includes(j)||jobCost(campJob,j)>spare(campJob))return;C.folk[campJob].job=j;sfx('board');return openCamp('plan')}
 if(k.startsWith('out')){campGo.who=num(3);campGo.ammo=0;fitAmmo();return again()}
 if(k.startsWith('far')){campGo.look=k==='far1';return again()}
 if(k.startsWith('amm')){campGo.ammo=clamp(num(3),0,Math.floor(C.ammo+1e-6));return again()}
 if(k.startsWith('lit')){C.lit=num(3);return again()}
 if(k==='go'){const G=campGo;if(!G.k)return;if(G.k==='stay')return stayIn();closeCamp();goOut(G.k,G.who,G.ammo,G.look);return hud()}
 if(k.startsWith('go')){campGo.k=k.slice(2);campGo.look=false;return again()}
 if(k==='raid'){closeCamp();return toRaid()}
 if(k==='deeper'){C.trip.f++;closeCamp();return toFloor()}
 if(k==='home'){putAway();return openCamp('home')}
 if(k.startsWith('keep')){campKeep=k.slice(4);return again()}
 if(k==='unpack'){const T=C.trip,f=me();for(const g of GOODKEYS)C[g]+=T.pack[g]||0;C.ammo=Math.floor((C.ammo+Math.max(0,S.amm))*10)/10;if(campKeep)f.c[campKeep]=(f.c[campKeep]||0)+1;f.hp=Math.min(f.hp,fullOf(f));campKeep='';sfx('buy');C.trip=null;return toMorning()}
 if(k.startsWith('be')){C.me=num(2);return again()}
 if(k==='mourn'){C.gone=null;return toMorning()}
}
/* Escape, or a controller's back button: only where nothing has to be decided */
function campBack(){if(campView==='job')return campTap('plan');if(['plan','night','stairs','dawn'].includes(campView))campTap('ok')}
/* the last person is gone */
function campDead(){const C=S.camp,n=C.step==='n1'&&C.leg<4;return`<h1>${n?'You died':'Nobody is left'}</h1>${S.record?'<p class="rec">Your longest yet!</p>':''}${gotNow()}<div class="st"><span>${n?'Floor':'Nights'}</span><b>${n?C.leg+1:C.day}</b><span>Most nights</span><b>${campBest()}</b><span>Kills</span><b>${S.kills}</b></div>${chips()}${btn('start','Play again')}${btn('quit','Main menu',1)}`}
