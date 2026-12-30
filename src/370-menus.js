/* ===== 9b. Menus ===== */
/* the character preview walks and turns by itself; tapping it turns it now */
let turn=0;
function drawPrev(now){const c=$('prev');if(!c)return;const g=c.getContext('2d'),t=now/1000,q=((t/1.8|0)+turn)%4,f=[0,2,1,2][q];g.setTransform(1,0,0,1,0,0);g.fillStyle='#3b2a1c';g.fillRect(0,0,44,46);for(let i=0;i<8;i++){g.fillStyle=i&1?'#6b4a30':'#64452c';g.fillRect(0,i*6,44,5)}g.drawImage(glow,-6,-6,56,56);g.fillStyle='#6b4a30cc';g.fillRect(0,0,44,46);g.fillStyle='#0006';g.fillRect(14,39,16,4);if(q===3){g.translate(44,0);g.scale(-1,1)}g.drawImage(chr('player',0,f,(t*7|0)&3).c,7,4)}
let sel=null,selGun=-1,scr=null,dirty=true,dealtAt=0,deadAt=0;
const refreshLook=()=>{delete CH.player;artT=0};
function apply(kind){
 saveCfg();if(kind==='look')refreshLook();
 if(kind==='holiday'||kind==='blood'){CH={};BGS=[];art=null;dressZ()}
 if(kind==='fx')LIGHTS=[];if(kind==='wide')resize();if(OUT)OUT.gain.value=CFG.vol/7;document.body.classList.toggle('left',CFG.left);mouseMode(mouse.on);dirty=true;
}
const btn=(a,t,alt)=>`<button class="go f-${alt?'steel':'wood'}" data-a="${a}">${t}</button>`;
const TOG=[['air','Background sound','Wind, dripping water and creaking metal, a different mix in each place'],['wide','Wider view','Shows about a third more of the room, drawn smaller. Guns don\'t shoot any farther.'],['twin','Twin sticks','One thumb moves, the other aims and fires. The buttons move up to make room.'],['holiday','Holiday decor','Lights, a tree, snow and festive zombies'],['fx','Detailed lighting','Torch beam, shadows and glow. Turn off if the game stutters.'],['shake','Screen shake',''],['blood','Blood',''],['left','Left-handed buttons','Puts the action buttons under your left thumb']];
/* these two are on the screen for mouse and keyboard */
const HANDS=[['mouse','Mouse aiming','Your gun points at the cursor and fires while you hold the button. Turn off for auto aim.'],['reload','Auto reload','Tops up your gun in quiet moments. Turn off to do that yourself with the key. An empty gun always reloads.']];
const toggle=([q,n,d])=>`<button class="set" role="switch" aria-checked="${CFG[q]}" data-t="${q}"><span>${n}${d?`<small>${d}</small>`:''}</span><i></i></button>`;
/* the bar under the cards. Nothing is taken until its button is pressed */
const picking=()=>mode==='cards'||mode==='shop'||mode==='risk';
function takeBar(){
 if(mode==='shop')return shopBar();if(mode==='risk')return riskBar();
 for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);
 const ask=sel&&sel!=='none'&&asksGun(sel),swapping=sel==='gun',ok=sel&&(!ask||selGun>=0),w=ask&&selGun>=0?S.guns[selGun]:null;
 $('take').innerHTML=(ask&&swapping&&S.camp?campGunAsk():ask?`<p>${swapping?'Which gun do you give up? You lose its attachments too.':S.camp?'Which gun gets it?':'Which gun gets it? You can\'t move it later.'}</p><div class="guns" role="group" aria-label="Guns">`+S.guns.map((q,i)=>{const can=swapping||takes(q,sel),l=sel==='sight'&&can&&sightNames().length>1?['Gets: '+nextName(q,sel)]:modNames(q);return`<button data-w="${i}" aria-pressed="${i===selGun}"${can?'':' disabled'}><b>${gname(q)}</b><small>${can?l.join(', ')||'No attachments':mod(q,sel)?'Already has it':'Doesn\'t fit'}</small></button>`}).join('')+'</div>':'')+
  `${ask?'<div class="duo"><button class="go f-steel" data-a="unpick">Back</button>':''}<button class="go f-wood" data-a="take"${ok?'':' disabled'}>${!sel?'Pick a card':sel==='none'?'Confirm: take nothing':sel==='reroll'?'Confirm: deal new cards'+(S.rolls>0?'':' for $'+rollCost()):!ok?'Pick a gun':w?swapping&&S.camp?selGun?'Confirm: use it now':'Confirm: carry it home':swapping?'Confirm: give up '+gname(w):'Confirm: put it on '+gname(w):'Confirm: '+card(sel)[1]}</button>${ask?'</div>':''}`;
}
/* Your look and How to play open from Settings, and go back there */
let upTo='';
function screen(k){
 const o=$('ov');scr=k||null;dirty=true;document.body.classList.toggle('menu',!!k&&mode==='title');document.body.classList.toggle('over',!!k);o.className=k?'on '+(k==='shop'||k==='risk'||k==='camp'?'cards '+k+(k==='shop'&&looting?' loot':''):k==='pick'?'title pick':k):'';o.innerHTML='';o.scrollTop=0;if(!k)return;const add=h=>o.insertAdjacentHTML('beforeend',h);
 const B=bestOf(S.M);
 if(k==='title')add(titleScreen()),stand(0);
 if(k==='pick')add(pickScreen()),pickInfo();
 if(k==='camp'){add(campScreen());paintMap();paintHouse()}
 if(k==='scene')add(sceneScreen());
 if(k==='look'){
  add(`<h1>Character</h1><button class="pv" data-a="turn" aria-label="Turn around"><canvas id="prev" width="44" height="46"></canvas></button><div class="row">${btn('random','Randomize',1)}${btn('back','Done')}</div>`+
  Object.keys(LABEL).map(q=>`<div class="opt"><b id="l-${q}">${LABEL[q]}</b><div role="group" aria-labelledby="l-${q}">`+OPT[q].map((v,i)=>`<button data-o="${q}" data-i="${i}" aria-pressed="${CFG.look[q]===i}"${v[0]==='#'?` class="sw" style="background:${v}" aria-label="${NAMES[q][i]}">`:'>'+(v||'None')}</button>`).join('')+'</div></div>').join(''))}
 if(k==='settings')add(`<h1>Settings</h1><div class="two">${btn('look','Your look',1)}${btn('help','How to play',1)}</div><label class="set" for="vol"><span>Volume</span><input id="vol" type="range" min="0" max="10" step="1" value="${CFG.vol}"></label>`+
  (hasMouse()?'<button class="set more" data-a="keys"><span>Mouse and keyboard<small>Mouse aiming, auto reload, and which key does what</small></span></button>':'')+TOG.map(toggle).join('')+'<div class="set"><span>Controller<small id="padst"></small></span></div>'+`<p class="ver">Version ${VERSION}${ISSUES?` <a href="${ISSUES}?body=${encodeURIComponent('Version '+VERSION+'\n\nWhat happened: ')}" target="_blank" rel="noopener">Report a problem</a>`:''}</p>`+(WEB?'<p class="ver" id="offst" role="status"></p>':'')+btn('back','Done')),padLine(),WEB&&offLine();
 if(k==='keys')add(keysScreen());
 if(k==='help')add(helpScreen());
 if(k==='runs')add(runsScreen());
 if(k==='risk'){dealtAt=performance.now();add(riskScreen());sel=null;riskBar()}
 if(k==='cards'){dealtAt=performance.now();add(`<h1>${MP.name+' cleared'}</h1><p>${S.extra?(S.risk?'You cleared it in the dark':'You opened the safe')+': take two cards':dark()?'Take one card, then turn the power back on':'Take one card, then find the '+(MP.way||'stairs')}</p><p class="have">${stallText(S.round+1)}</p>`+S.hand.map(q=>{const c=card(q),m=pairOf(q).filter(e=>S.c[e[0]===q?e[1]:e[0]]);return`<button class="card" data-c="${q}" aria-pressed="false" style="--c:${FAM[c[0]][1]}">${icon(q)}<span><b>${c[1]}</b>${c[2]} <small>${FAM[c[0]][0]}</small>${onlyFits(q)}${m.map(e=>`<em>With ${CARDS[e[0]===q?e[1]:e[0]][1]}: ${e[3]}</em>`).join('')}</span></button>`}).join('')+`<div class="duo"><button class="go f-steel" data-c="none" aria-pressed="false">Take nothing</button><button class="go f-steel" data-c="reroll" aria-pressed="false"${S.points>=rollCost()?'':' disabled'}>${S.camp&&S.rolls<1?'No rerolls left':`Reroll (${S.rolls>0?S.rolls+' free':'$'+rollCost()})`}</button></div>`+chips()+'<div class="take" id="take"></div>');sel=null;selGun=-1;takeBar()}
 if(k==='shop')add(shopScreen()),takeBar()
 if(k==='end')add(endScreen());
 if(k==='pause'){add('<h1>Paused</h1><p>'+(S.camp?campWhere()+', ':S.M.deep?'Floor '+(S.phase==='calm'?S.round+1:S.round)+', ':'')+MP.name+': '+MP.rooms[roomOf(S.p.x/TS|0,S.p.y/TS|0)][0]+'</p>'+(S.key?'<p class="have">You carry a key. It opens a door on this place\'s last floor.</p>':'')+(S.M.cards?chips():'')+'<div class="row">'+btn('resume','Resume')+btn('settings','Settings',1)+'</div>'+(S.M.deep&&S.line?'<p class="heard">'+(S.camp?S.who:'Radio')+': '+S.line+'</p>':''));o.append(miniMap());
  if(!S.M.deep)add('<table>'+[1,2,3,4,5,6].map(i=>`<tr><td>${i}</td><td>${GUNS[WALLGUN[i]].n}</td><td>${GUNS[WALLGUN[i]].cost}</td></tr>`).join('')+Object.keys(PERK).map(c=>`<tr><td>${c}</td><td>${PERK[c].n}: ${PERK[c].d.toLowerCase()}</td><td>${PERK[c].cost}</td></tr>`).join('')+'<tr><td>G</td><td>Power switch</td><td>free</td></tr><tr><td>U</td><td>Upgrade bench</td><td>5000</td></tr><tr><td>A</td><td>Attachments</td><td>'+MODCOST.grip+' to '+MODCOST.crit+'</td></tr><tr><td>X</td><td>Mystery box</td><td>'+boxCost()+'</td></tr></table>');
  add('<div class="row ends">'+btn('start','Restart',1)+btn('quit','Main menu',1)+'</div>')}
 if(k==='dead')add(S.camp?campDead():`<h1>You died</h1>${S.daily?`<p class="rec">Daily run, ${dayName(S.daily)}${S.scored?'':'. Only the first try counts'}</p>`:''}${S.record?'<p class="rec">'+(S.M.deep?'Deepest yet!':'New best round!')+'</p>':''}${gotNow()}<div class="st">${S.M.deep?`<span>Floor</span><b>${S.round||1}</b><span>${S.daily?'Today\'s score':'Deepest floor'}</span>`:`<span>Round</span><b>${S.round}</b><span>Best round</span>`}<b>${S.daily?'Floor '+(DAYS[S.daily]||{r:1}).r:B}</b><span>Kills</span><b>${S.kills}</b>${S.M.deep?'':`<span>Points earned</span><b>${S.earned}</b>`}</div>${S.M.cards?chips():''}${S.daily?btn('share','Share result')+btn('daily','Play it again',1):btn('start','Play again')}${btn('quit','Main menu',1)}`);
}
$('ov').addEventListener('click',e=>{
 if(mode==='scene')return sceneTap(e.target.closest('[data-k=skip]')?'skip':'');
 if(VIEW.then)return skipDoor();if(performance.now()-swiped<250)return;
 const b=e.target.closest('button');if(!b)return;audio();const a=b.dataset.a;
 if(scr==='dead'&&performance.now()-deadAt<1400)return;
 if(scr==='pause'&&(a==='start'||a==='quit')&&!sure(b))return;
 if(b.dataset.k)return campTap(b.dataset.k);if(b.dataset.o){CFG.look[b.dataset.o]=+b.dataset.i;for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);apply('look');return}
 if(b.dataset.t){const k=b.dataset.t;CFG[k]=!CFG[k];b.setAttribute('aria-checked',CFG[k]);apply(k);return}
 if(b.dataset.c){if(performance.now()-dealtAt<350||!picking())return;sel=b.dataset.c;if(mode!=='shop')selGun=-1;sfx('step');takeBar();return}
 if(b.dataset.r){if(performance.now()-dealtAt>500)record(+b.dataset.r);return}
 if(b.dataset.w){sfx('step');selGun=+b.dataset.w;if(mode==='shop'){if(smithing)sel=canBuy('up')?'up':null;else if(!canBuy(sel))sel=null;screen('shop');pad.on&&padFocus(document.querySelector(`[data-w="${selGun}"]`))}else takeBar();return}
 if(a==='unpick'){sel=null;selGun=-1;takeBar();return}
 if(a==='leave'){if(performance.now()-dealtAt>350)closeShop();return}
 if(a==='take'){if(!sel||!picking())return;const k=sel,i=selGun;if(mode==='shop'){looting?takeLoot(k):buyMod(k,i);return}if(mode==='risk'){sel=null;sfx('step');takeRisk(k);return}if(k!=='none'&&asksGun(k)&&i<0)return;sel=null;sfx('buy');if(k==='reroll'){reroll();return}pickCard(k==='none'?undefined:k,i<0?undefined:i);return}
 if(b.dataset.m)return pickMap(b.dataset.m);if(a==='prev'||a==='next')return stepMap(a==='prev'?-1:1);if(a==='holdout')return openPick();
 if(a==='turn'){turn++;return}
 if(a==='random'){for(const k in CFG.look)CFG.look[k]=ri(OPT[k].length);apply('look');document.querySelectorAll('[data-o]').forEach(q=>q.setAttribute('aria-pressed',CFG.look[q.dataset.o]===+q.dataset.i));return}
 if(a==='help')helpOn='';if(b.dataset.key)return askKey(b.dataset.key);if(a==='defkeys'){CFG.keys={...DEFKEYS};waitKey='';saveCfg();capKeys();return showKeys()}
 if(a==='keys')waitKey='';if(a==='look'||a==='settings'||a==='help'||a==='runs'||a==='keys'){if(a==='runs'){runOn='';recTab='runs'}upTo=scr==='settings'?scr:'';return screen(a)}
 if(b.dataset.tab){recTab=b.dataset.tab;screen('runs');pad.on&&padFocus(document.querySelector(`[data-tab=${recTab}]`));return}
 if(b.dataset.run){runOn=runOn===b.dataset.run?'':b.dataset.run;const y=$('ov').scrollTop;screen('runs');$('ov').scrollTop=y;return}
 if(a==='resumerun'){const k=scr==='pick'?'classic':'night';return enter(()=>loadRun(k))}
 if(b.dataset.h){helpOn=b.dataset.h;screen('help');pad.on&&padFocus(document.querySelector(`[data-h=${helpOn}]`));return}
 if(a==='back'){if(scr==='pick')return openTitle();const k=scr!=='settings'&&upTo;upTo='';return screen(k||(mode==='pause'?'pause':'title'))}
 if(a==='quit'){mode='title';CFG.mode='night';newGame();warm();return screen('title')}
 if(a==='share')return shareDaily(b);if(a==='copyrun'||a==='copyruns')return copyText(runsText(a==='copyruns'),ok=>{b.textContent=ok?'Copied':'Copying is blocked here'});
 if(a==='daily'&&scr==='title'&&SAVES.daily&&SAVES.daily.s.daily===today())return enter(()=>loadRun('daily'));
 if(a==='resume')return pause();
 if(a==='daily'||a==='start'&&S.daily)return enter(()=>{dropSave();startDaily()});
 if(a==='dawn'||a==='start'&&S.camp)return enter(()=>{if(a==='start')campDrop();CAMPHELD?campLoad():startCamp()});if(a==='start'){if(scr==='title')CFG.mode='night';enter(()=>{dropSave();newGame()})}});
$('ov').addEventListener('input',e=>{if(e.target.id==='vol'){CFG.vol=+e.target.value;apply('vol')}});
$('ov').addEventListener('change',e=>{if(e.target.id==='vol')sfx('buy')});
/* the first tap asks, the second one does it. The question goes away after 4 seconds */
let sureT=0;
function sure(b){
 if(b.dataset.sure)return performance.now()-b.dataset.sure>300;
 const reset=()=>{for(const q of document.querySelectorAll('#ov .sure')){q.textContent=q.dataset.was;delete q.dataset.sure;q.classList.remove('sure')}};
 reset();b.dataset.was=b.textContent;b.dataset.sure=performance.now();b.classList.add('sure');b.textContent=b.dataset.a==='quit'&&(S.camp?CAMPHELD:mySave())?'Saved: '+(S.camp?campSaid(CAMPHELD):saveName(slotOf())).toLowerCase()+'. Tap again':'End this run? Tap again';sfx('step');clearTimeout(sureT);sureT=setTimeout(reset,4000);return false;
}
function pause(){if(mode==='scene')return sceneTap('skip');if(mode==='camp')return campBack();if(mode==='shop')return closeShop();if(mode==='play'){mode='pause';joyEnd();for(const k in keys)keys[k]=false;screen('pause')}else if(mode==='pause'){mode='play';screen();acc=0}}
