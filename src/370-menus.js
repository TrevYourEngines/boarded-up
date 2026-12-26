/* ===== 9b. Title art and menus ===== */
const FONT={B:'11110100011000111110100011000111110',O:'01110100011000110001100011000101110',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',U:'10001100011000110001100011000101110',P:'11110100011000111110100001000010000'};
let art=null,artT=0;
/* the still part of the title scene; what moves is drawn over it in drawArt */
function buildArt(w,h,low){
 const c=mkc(w,h),g=c.getContext('2d'),r=seeded(9),X_=CFG.holiday,R=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
 const BR='#361f24',gy=Math.max(96,Math.min(h-low-32,Math.round(h*.72))),m=w>>1,sky=['#0b1024','#0f1730','#15203e','#1d2c4c','#27395a'];
 for(let y=0;y<gy;y+=2){const q=y/gy*4,i=q|0;for(let x=0;x<w;x+=2)R(x,y,2,2,sky[Math.min(4,i+((q-i)*4>((x>>1&1)*2+(y>>1&1)*1+((x+y)>>2&1)*.8)?1:0))])}
 for(let i=0;i<w*.35;i++)R(r()*w,r()*gy*.7,1,1,i%5?'#5f6f96':'#c9d6f0');
 {const mx=m+Math.min(w*.36,90),my=h*.3;g.fillStyle='#93a9d022';for(const q of[24,18]){g.beginPath();g.arc(mx,my,q,0,TAU);g.fill()}for(let y=-11;y<=11;y++){const q=Math.sqrt(121-y*y)|0;R(mx-q,my+y,q*2,1,'#e6e4d2')}R(mx-5,my-4,4,3,'#c4c3b4');R(mx+2,my+2,5,4,'#c4c3b4');R(mx-2,my+6,3,2,'#c4c3b4')}
 /* tree line */
 for(let layer=0;layer<2;layer++)for(let x=-6;x<w+6;x+=layer?13:9){const t=(layer?34:48)+r()*20|0,q=layer?'#0f1a20':'#16243a';for(let i=0;i<t;i++){const s=2+(i%9)*.7+i*.12;R(x-s,gy-t+i,s*2,1,q);if(X_&&layer&&i%9<2)R(x-s,gy-t+i,s,1,'#6f86a4')}}
 /* the hotel */
 const bw=118,bh=clamp(gy-Math.max(8,Math.round(h*.07))-56,44,78)|0,bx=m-(bw>>1),by=gy-bh;R(bx-5,by-5,bw+10,7,'#15131a');R(bx-4,by-4,bw+8,3,X_?'#dfeaf3':'#4a4652');R(bx,by+2,bw,bh,'#4a2c30');
 for(let y=0;y<bh-3;y+=5){R(bx,by+3+y,bw,1,BR);for(let x=(y/5&1)*5;x<bw;x+=11)R(bx+x,by+3+y,1,5,BR)}
 R(bx,by+2,3,bh,'#544b5c');R(bx+bw-4,by+2,4,bh,'#231f29');
 const win=(x,y)=>{R(x-2,y-2,26,24,'#15131a');R(x,y,22,20,'#f0b24a');R(x,y,22,6,'#ffd987');for(const[a,b,q]of[[-2,3,'#8f6a42'],[-1,10,'#9b754a'],[-3,16,'#84603a']]){R(x+a-1,y+b-1,27,5,'#15131a');R(x+a,y+b,25,3,q);R(x+a,y+b,25,1,shade(q,1.25))}if(X_)R(x-3,y+21,28,3,'#e8f0f6')};
 win(bx+11,by+17);win(bx+bw-33,by+17);
 const dy=gy-34;R(m-13,dy-2,26,36,'#15131a');R(m-11,dy,22,34,'#5f3c22');R(m-11,dy,22,2,'#8a6240');for(let i=0;i<3;i++)R(m-6+i*6,dy+2,1,32,'#452b17');if(!X_){g.save();g.translate(m,dy+13);g.rotate(-.35);R(-16,-3,32,6,'#15131a');R(-15,-2,30,4,'#9b754a');g.restore()}
 else{R(m-6,dy+5,12,11,'#2f7a48');R(m-4,dy+3,8,15,'#2f7a48');R(m-3,dy+7,6,7,'#5f3c22');R(m-3,dy+15,6,4,'#c8302c')}
 R(m-5,dy-9,10,4,'#c9cfd8');R(m-1,dy-11,2,3,'#c9cfd8');
 /* the name goes on one line where it fits, and the hotel's sign only where the name leaves it clear */
 const ty=Math.max(8,Math.round(h*.07)),wide=w>200;if(ty+(wide?26:53)<by+3){const Q={H:'101101111101101',O:'111101101101111',T:'111010010010010',E:'111100110100111',L:'100100100100111'};R(m-24,by+3,48,13,'#15131a');R(m-23,by+4,46,11,'#3a1418');[...'HOTEL'].forEach((ch,n)=>{for(let i=0;i<15;i++)if(Q[ch][i]==='1')R(m-20+n*8+i%3*2,by+5+(i/3|0)*2-(i>11?1:0),2,2,'#ff7a5c')});for(let i=0;i<12;i++)R(m-23+i*4,by+3,1,1,'#ffd257')}
 /* ground */
 for(let y=gy;y<h;y+=2)for(let x=0;x<w;x+=2){const q=r();R(x,y,2,2,X_?q<.15?'#dce8f1':q<.5?'#a8bdd1':'#9db4ca':q<.15?'#2c4030':q<.5?'#1f2d24':'#1a261f')}
 for(let i=0;i<h-gy;i++){const q=14+i*.7;g.fillStyle=X_?'#7f93a855':'#4a3f3466';g.fillRect(m-q|0,gy+i,q*2|0,1)}
 {const q=g.createRadialGradient(m,gy-2,3,m,gy+6,62);q.addColorStop(0,'rgba(255,205,120,.5)');q.addColorStop(1,'rgba(255,205,120,0)');g.fillStyle=q;g.fillRect(m-64,gy-40,128,104)}
 for(const s of[-1,1])for(let i=0;i<Math.ceil(w/2/11);i++){const x=m+s*(52+i*11);R(x,gy+4,4,15,'#15131a');R(x+1,gy+4,2,14,'#54483a');R(x+(s>0?0:-7),gy+8,11,3,'#15131a');R(x+(s>0?0:-7),gy+9,11,1,'#54483a');if(X_)R(x,gy+3,4,2,'#e8f0f6')}
 if(X_){const x=m-42,q=mkc(40,62);g.drawImage(TREE,x-20,gy+12-60)}
 /* plank letters */
 const word=(s,y,c=m)=>{const W=s.length*18-3;let x=c-(W>>1);for(const ch of s){const F=FONT[ch];for(const pass of[0,1,2])for(let i=0;i<35;i++)if(F[i]==='1'){const X=x+i%5*3,Y=y+(i/5|0)*3;if(pass===0)R(X-1,Y-1,5,6,'#0d0b10');else if(pass===1)R(X,Y+1,3,3,'#6b2018');else{R(X,Y,3,3,(i/5|0)%2?'#d8483a':'#e25a48');if(i<5||F[i-5]==='0')R(X,Y,3,1,'#ff9a80')}}
  R(x+1,y+1,1,1,'#3a1410');if(X_)for(let i=0;i<5;i++)if(F[i]==='1'){R(x+i*3-(i===0),y-2,3+(i===0),2,'#f2f7fb');if(i&1)R(x+i*3,y,1,1,'#f2f7fb')}x+=18}};
 if(wide){word('BOARDED',ty,m-24);word('UP',ty,m+69)}else{word('BOARDED',ty);word('UP',ty+27)}
 return{c,gy,m,by,bx,bw,dy};
}
function drawArt(now){
 const cv=$('art');if(!cv)return;const W=cv.clientWidth,H=cv.clientHeight;if(W<2||H<2)return;
 const z=Math.max(1,Math.floor(Math.min(W/125,H/190))),w=Math.ceil(W/z),h=Math.ceil(H/z),key=[w,h,CFG.holiday].join();
 if(!art||art.key!==key){art=buildArt(w,h,(cv.nextElementSibling.nextElementSibling.offsetHeight-18)/z);art.key=key}
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 const g=cv.getContext('2d'),t=now/1000,{gy,m}=art;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(art.c,0,0);
 if(Math.sin(t*2.1)+Math.sin(t*7.3)>1.55){g.fillStyle='#1a120caa';g.fillRect(art.bx+11,art.by+17,22,20)}
 const who=[['office',0,-54,30,2.6],['soldier',1,57,26,2.1],['patient',0,-86,42,2.9],['nurse',1,90,44,2.3],['punk',2,-122,34,2],['mech',1,128,30,2.7],['nurse',2,-168,40,2.2],['office',1,170,42,2.4]];
 for(const[k,v,x,y,s]of who){const X=m+x;if(X<-14||X>w+14)continue;const c=chr(k,CFG.holiday&&v?v+3:v,2,(t*s|0)&3).c,Y=gy+y+4,sw=Math.round(Math.sin(t*s*.8)*2);g.fillStyle='#0006';g.fillRect(X-8,Y-2,16,4);if(x>0){g.save();g.translate(X+sw,0);g.scale(-1,1);g.drawImage(c,-15,Y-37);g.restore()}else g.drawImage(c,X-15+sw,Y-37)}
 {const Y=gy+27,c=chr('player',0,0,(t*1.6|0)&1?0:2).c;g.fillStyle='#0007';g.fillRect(m-9,Y-2,18,4);g.drawImage(c,m-15,Y-37);g.drawImage(gunAt('pump',2),m-22,Y-41)}
 if(CFG.holiday){
  const B=(x,y,i)=>{const on=((t*1.5|0)+i)%3!==0;g.fillStyle=on?XC[i%5]:'#3a3440';g.fillRect(x,y,2,2);if(on){g.globalAlpha=.25;g.fillRect(x-1,y-1,4,4);g.globalAlpha=1}};
  for(let i=0;i<17;i++)B(art.bx-2+i*7.4|0,art.by+3+(i&1),i);TREEB.forEach(([x,y],i)=>B(m-62+x,gy-48+y,i));
  g.fillStyle='#fff';for(let i=0;i<70;i++){const s=8+i%5*4,x=(i*47.7+Math.sin(t*.7+i)*6+w)%w,y=(i*31.3+t*s)%h;g.fillRect(x|0,y|0,i%9?1:2,i%9?1:2)}}
}
/* the character preview walks and turns by itself; tapping it turns it now */
let turn=0;
function drawPrev(now){const c=$('prev');if(!c)return;const g=c.getContext('2d'),t=now/1000,q=((t/1.8|0)+turn)%4,f=[0,2,1,2][q];g.setTransform(1,0,0,1,0,0);g.fillStyle='#3b2a1c';g.fillRect(0,0,44,46);for(let i=0;i<8;i++){g.fillStyle=i&1?'#6b4a30':'#64452c';g.fillRect(0,i*6,44,5)}g.drawImage(glow,-6,-6,56,56);g.fillStyle='#6b4a30cc';g.fillRect(0,0,44,46);g.fillStyle='#0006';g.fillRect(14,39,16,4);if(q===3){g.translate(44,0);g.scale(-1,1)}g.drawImage(chr('player',0,f,(t*7|0)&3).c,7,4)}
let sel=null,selGun=-1,scr=null,dirty=true,dealtAt=0,deadAt=0;
const refreshLook=()=>{delete CH.player;art&&(artT=0)};
function apply(kind){
 saveCfg();if(kind==='look')refreshLook();
 if(kind==='holiday'||kind==='blood'){CH={};BGS=[];art=null;dressZ()}
 if(kind==='fx')LIGHTS=[];if(kind==='wide')resize();if(OUT)OUT.gain.value=CFG.vol/7;document.body.classList.toggle('left',CFG.left);document.body.classList.toggle('twin',CFG.twin);dirty=true;
}
const btn=(a,t,alt)=>`<button class="go${alt?' alt':''}" data-a="${a}">${t}</button>`;
const TOG=[['air','Background sound','Wind, dripping water and creaking metal, a different mix in each place'],['wide','Wider view','Shows about a third more of the room, drawn smaller. Guns reach no farther.'],['twin','Twin sticks','One thumb moves, the other aims and fires. Buttons move up out of the way.'],['holiday','Holiday decor','Lights, a tree, snow and festive zombies'],['fx','Detailed lighting','Torch beam, shadows and glow. Turn off if the game stutters.'],['shake','Screen shake',''],['blood','Blood',''],['left','Left-handed buttons','Puts the action buttons under your left thumb']];
/* the bar under the cards. Nothing is taken until its button is pressed */
const picking=()=>mode==='cards'||mode==='shop'||mode==='risk';
function takeBar(){
 if(mode==='shop')return shopBar();if(mode==='risk')return riskBar();
 for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);
 const ask=sel&&sel!=='none'&&asksGun(sel),swapping=sel==='gun',ok=sel&&(!ask||selGun>=0),w=ask&&selGun>=0?S.guns[selGun]:null;
 $('take').innerHTML=(ask?`<p>${swapping?'Which gun do you give up? Its mods go with it.':'Which gun gets it? It stays on that gun.'}</p><div class="guns" role="group" aria-label="Guns">`+S.guns.map((q,i)=>{const can=swapping||takes(q,sel),l=modNames(q);return`<button data-w="${i}" aria-pressed="${i===selGun}"${can?'':' disabled'}><b>${gname(q)}</b><small>${can?l.join(', ')||'No mods':sel==='grip'&&!GUNS[q.id].spread?'Already accurate':'Already has it'}</small></button>`}).join('')+'</div>':'')+
  `${ask?'<div class="duo"><button class="go alt" data-a="unpick">Back</button>':''}<button class="go" data-a="take"${ok?'':' disabled'}>${!sel?'Pick a card':sel==='none'?'Confirm: take nothing':sel==='reroll'?'Confirm: deal new cards'+(S.rolls>0?'':' for $'+rollCost()):!ok?'Pick a gun':w?swapping?'Confirm: give up '+gname(w):'Confirm: put it on '+gname(w):'Confirm: '+card(sel)[1]}</button>${ask?'</div>':''}`;
}
/* a saved run comes first. Starting a new one leaves it alone until the new run has something to save */
const playButtons=()=>{const k=slotOf();return SAVES[k]?`<div class="plays">${btn('resumerun','Continue<small>'+saveName(k)+'</small>')}${btn('start','New run',1)}</div>`:btn('start','Play')};
function screen(k){
 const o=$('ov');scr=k||null;dirty=true;document.body.classList.toggle('menu',!!k&&mode==='title');document.body.classList.toggle('over',!!k);o.className=k?'on '+(k==='shop'||k==='risk'?'cards '+k:k):'';o.innerHTML='';o.scrollTop=0;if(!k)return;const add=h=>o.insertAdjacentHTML('beforeend',h);
 const B=bestOf(S.M);
 if(k==='title')add(`<canvas id="art" aria-hidden="true"></canvas><h1 class="hid">Boarded Up</h1><div class="menu"><p>${S.M.deep?'Take a card, go deeper':'How many rounds can you last?'}</p><div class="pick"><div class="maps" role="group" aria-label="Mode">${['night','classic'].map(m=>`<button data-g="${m}" aria-pressed="${CFG.mode===m}">${MODES[m].name}</button>`).join('')}</div>${S.M.deep?`<p class="best">${B?'Deepest floor: '+B:'How deep can you get?'}</p>${dailyButton()}`:''}<div class="maps five" role="group" aria-label="Map"${S.M.deep?' hidden':''}>${Object.keys(MAPS).filter(m=>MAPS[m].pick).map(m=>{const b=bestOf(S.M,MAPS[m]);return`<button data-m="${m}" aria-pressed="${CFG.map===m}">${MAPS[m].name}<small>${b?'Best '+b:'Not played'}</small></button>`}).join('')}</div></div>${playButtons()}<div class="row">${btn('runs','Runs',1)}${btn('look','Your look',1)}${btn('settings','Settings',1)}${btn('help','How to play',1)}</div></div>`);
 if(k==='look'){
  add(`<h1>Character</h1><button class="pv" data-a="turn" aria-label="Turn around"><canvas id="prev" width="44" height="46"></canvas></button><div class="row">${btn('random','Randomize',1)}${btn('back','Done')}</div>`+
  Object.keys(LABEL).map(q=>`<div class="opt"><b id="l-${q}">${LABEL[q]}</b><div role="group" aria-labelledby="l-${q}">`+OPT[q].map((v,i)=>`<button data-o="${q}" data-i="${i}" aria-pressed="${CFG.look[q]===i}"${v[0]==='#'?` class="sw" style="background:${v}" aria-label="${NAMES[q][i]}">`:'>'+(v||'None')}</button>`).join('')+'</div></div>').join(''))}
 if(k==='settings')add(`<h1>Settings</h1><label class="set" for="vol"><span>Volume</span><input id="vol" type="range" min="0" max="10" step="1" value="${CFG.vol}"></label>`+
  TOG.map(([q,n,d])=>`<button class="set" role="switch" aria-checked="${CFG[q]}" data-t="${q}"><span>${n}${d?`<small>${d}</small>`:''}</span><i></i></button>`).join('')+'<div class="set"><span>Controller<small id="padst"></small></span></div>'+`<p class="ver">Version ${VERSION}${ISSUES?` <a href="${ISSUES}?body=${encodeURIComponent('Version '+VERSION+'\n\nWhat happened: ')}" target="_blank" rel="noopener">Report a problem</a>`:''}</p>`+(WEB?'<p class="ver" id="offst" role="status"></p>':'')+btn('back','Done')),padLine(),WEB&&offLine();
 if(k==='help')add(helpScreen());
 if(k==='runs')add(runsScreen());
 if(k==='backup'){add(backupScreen());showCode()}
 if(k==='risk'){dealtAt=performance.now();add(riskScreen());sel=null;riskBar()}
 if(k==='cards'){dealtAt=performance.now();add(`<h1>${MP.name+' cleared'}</h1><p>${S.extra?(S.risk?'You made it in the dark':'The safe pays out')+': take two':dark()?'Take one, then reset the breaker':'Take one, then find the '+(MP.way||'stairs')}</p><p class="have">Health ${Math.ceil(S.p.hp)} of ${S.p.maxHp}. Cash $${S.points}.${bossFloor(S.round)&&!has('dice')?' The next floor has an upgrade bench.':''}</p>`+S.hand.map(q=>{const c=card(q),m=pairOf(q).filter(e=>S.c[e[0]===q?e[1]:e[0]]);return`<button class="card" data-c="${q}" aria-pressed="false" style="--c:${FAM[c[0]][1]}">${icon(q)}<span><b>${c[1]}</b>${c[2]} <small>${FAM[c[0]][0]}</small>${onlyFits(q)}${m.map(e=>`<em>With ${CARDS[e[0]===q?e[1]:e[0]][1]}: ${e[3]}</em>`).join('')}</span></button>`}).join('')+`<div class="duo"><button class="go alt" data-c="none" aria-pressed="false">Take nothing</button><button class="go alt" data-c="reroll" aria-pressed="false"${S.points>=rollCost()?'':' disabled'}>Reroll (${S.rolls>0?S.rolls+' free':'$'+rollCost()})</button></div>`+chips()+'<div class="take" id="take"></div>');sel=null;selGun=-1;takeBar()}
 if(k==='shop')add(shopScreen()),takeBar()
 if(k==='end')add(endScreen());
 if(k==='pause'){add('<h1>Paused</h1><p>'+(S.M.deep?'Floor '+(S.phase==='calm'?S.round+1:S.round)+', ':'')+MP.name+': '+MP.rooms[roomOf(S.p.x/TS|0,S.p.y/TS|0)][0]+'</p>'+(S.M.cards?chips():'')+'<div class="row">'+btn('resume','Resume')+btn('settings','Settings',1)+'</div>'+(S.M.deep&&S.line?'<p class="heard">Radio: '+S.line+'</p>':''));o.append(miniMap());
  if(!S.M.deep)add('<table>'+[1,2,3,4,5,6].map(i=>`<tr><td>${i}</td><td>${GUNS[WALLGUN[i]].n}</td><td>${GUNS[WALLGUN[i]].cost}</td></tr>`).join('')+Object.keys(PERK).map(c=>`<tr><td>${c}</td><td>${PERK[c].n}: ${PERK[c].d.toLowerCase()}</td><td>${PERK[c].cost}</td></tr>`).join('')+'<tr><td>G</td><td>Power switch</td><td>free</td></tr><tr><td>U</td><td>Upgrade bench</td><td>5000</td></tr><tr><td>A</td><td>Attachments</td><td>'+MODCOST.grip+' to '+MODCOST.crit+'</td></tr><tr><td>X</td><td>Mystery box</td><td>'+boxCost()+'</td></tr></table>');
  add('<div class="row ends">'+btn('start','Restart',1)+btn('quit','Main menu',1)+'</div>')}
 if(k==='dead')add(`<h1>You died</h1>${S.daily?`<p class="rec">Daily run, ${dayName(S.daily)}${S.scored?'':'. Only the first try counts'}</p>`:''}${S.record?'<p class="rec">'+(S.M.deep?'Deepest yet!':'New best round!')+'</p>':''}<div class="st">${S.M.deep?`<span>Floor</span><b>${S.round||1}</b><span>${S.daily?'Today\'s score':'Deepest floor'}</span>`:`<span>Round</span><b>${S.round}</b><span>Best round</span>`}<b>${S.daily?'Floor '+(DAYS[S.daily]||{r:1}).r:B}</b><span>Kills</span><b>${S.kills}</b>${S.M.deep?'':`<span>Points earned</span><b>${S.earned}</b>`}</div>${S.M.cards?chips():''}${S.daily?btn('share','Share result')+btn('daily','Play it again',1):btn('start','Play again')}${btn('quit','Main menu',1)}`);
}
$('ov').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;audio();const a=b.dataset.a;
 if(scr==='dead'&&performance.now()-deadAt<1400)return;
 if(scr==='pause'&&(a==='start'||a==='quit')&&!sure(b))return;
 if(b.dataset.o){CFG.look[b.dataset.o]=+b.dataset.i;for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);apply('look');return}
 if(b.dataset.t){const k=b.dataset.t;CFG[k]=!CFG[k];b.setAttribute('aria-checked',CFG[k]);apply(k);return}
 if(b.dataset.g){if(b.dataset.g!==CFG.mode){CFG.mode=b.dataset.g;art=null;newGame();apply('mode');screen('title')}return}
 if(b.dataset.c){if(performance.now()-dealtAt<350||!picking())return;sel=b.dataset.c;if(mode!=='shop')selGun=-1;sfx('step');takeBar();return}
 if(b.dataset.r){if(performance.now()-dealtAt>500)record(+b.dataset.r);return}
 if(b.dataset.w){sfx('step');selGun=+b.dataset.w;if(mode==='shop'){if(smithing)sel=canBuy('up')?'up':null;else if(!canBuy(sel))sel=null;screen('shop');pad.on&&padFocus(document.querySelector(`[data-w="${selGun}"]`))}else takeBar();return}
 if(a==='unpick'){sel=null;selGun=-1;takeBar();return}
 if(a==='leave'){if(performance.now()-dealtAt>350)closeShop();return}
 if(a==='take'){if(!sel||!picking())return;const k=sel,i=selGun;if(mode==='shop'){buyMod(k,i);return}if(mode==='risk'){sel=null;sfx('step');takeRisk(k);return}if(k!=='none'&&asksGun(k)&&i<0)return;sel=null;sfx('buy');if(k==='reroll'){reroll();return}pickCard(k==='none'?undefined:k,i<0?undefined:i);return}
 if(b.dataset.m){if(b.dataset.m!==CFG.map){CFG.map=b.dataset.m;loadMap(CFG.map);art=null;newGame();apply('map');warm();screen('title')}return}
 if(a==='turn'){turn++;return}
 if(a==='random'){for(const k in CFG.look)CFG.look[k]=ri(OPT[k].length);apply('look');document.querySelectorAll('[data-o]').forEach(q=>q.setAttribute('aria-pressed',CFG.look[q.dataset.o]===+q.dataset.i));return}
 if(a==='help')helpOn='';if(a==='look'||a==='settings'||a==='help'||a==='runs'||a==='backup'){if(a==='runs')runOn='';return screen(a)}
 if(b.dataset.run){runOn=runOn===b.dataset.run?'':b.dataset.run;const y=$('ov').scrollTop;screen('runs');$('ov').scrollTop=y;return}
 if(a==='copy')return copyCode();if(a==='restore')return void restoreCode();
 if(a==='resumerun'){loadRun(slotOf());mode='play';screen();acc=0;hud();return}
 if(b.dataset.h){helpOn=b.dataset.h;screen('help');pad.on&&padFocus(document.querySelector(`[data-h=${helpOn}]`));return}
 if(a==='back')return screen(mode==='pause'?'pause':'title');
 if(a==='quit'){mode='title';newGame();return screen('title')}
 if(a==='share')return shareDaily(b);if(a==='daily'&&scr==='title'&&SAVES.daily&&SAVES.daily.s.daily===today())loadRun('daily');
 else if(a==='daily'||a==='start'&&S.daily){dropSave();startDaily()}else if(a==='start'){dropSave();newGame()}mode='play';screen();acc=0;hud()});
$('ov').addEventListener('input',e=>{if(e.target.id==='vol'){CFG.vol=+e.target.value;apply('vol')}});
$('ov').addEventListener('change',e=>{if(e.target.id==='vol')sfx('buy')});
/* the first tap asks, the second one does it. The question goes away after 4 seconds */
let sureT=0;
function sure(b){
 if(b.dataset.sure)return performance.now()-b.dataset.sure>300;
 const reset=()=>{for(const q of document.querySelectorAll('#ov .sure')){q.textContent=q.dataset.was;delete q.dataset.sure;q.classList.remove('sure')}};
 reset();b.dataset.was=b.textContent;b.dataset.sure=performance.now();b.classList.add('sure');b.textContent=b.dataset.a==='quit'&&mySave()?'Saved: '+saveName(slotOf()).toLowerCase()+'. Tap again':'End this run? Tap again';sfx('step');clearTimeout(sureT);sureT=setTimeout(reset,4000);return false;
}
function pause(){if(mode==='shop')return closeShop();if(mode==='play'){mode='pause';joyEnd();for(const k in keys)keys[k]=false;screen('pause')}else if(mode==='pause'){mode='play';screen();acc=0}}
