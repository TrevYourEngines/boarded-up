/* ===== 9b. Title art and menus ===== */
const FONT={B:'11110100011000111110100011000111110',O:'01110100011000110001100011000101110',A:'01110100011000111111100011000110001',R:'11110100011000111110101001001010001',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',U:'10001100011000110001100011000101110',P:'11110100011000111110100001000010000'};
let art=null,artT=0;const inHotel=()=>CFG.map==='hotel'||CFG.mode==='night';
/* the still part of the title scene; what moves is drawn over it in drawArt */
function buildArt(w,h,low){
 const c=mkc(w,h),g=c.getContext('2d'),r=seeded(9),X_=CFG.holiday,R=(x,y,a,b,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))};
 const BR=inHotel()?'#361f24':'#2c2732',gy=Math.max(96,Math.min(h-low-32,Math.round(h*.72))),m=w>>1,sky=['#0b1024','#0f1730','#15203e','#1d2c4c','#27395a'];
 for(let y=0;y<gy;y+=2){const q=y/gy*4,i=q|0;for(let x=0;x<w;x+=2)R(x,y,2,2,sky[Math.min(4,i+((q-i)*4>((x>>1&1)*2+(y>>1&1)*1+((x+y)>>2&1)*.8)?1:0))])}
 for(let i=0;i<w*.35;i++)R(r()*w,r()*gy*.7,1,1,i%5?'#5f6f96':'#c9d6f0');
 {const mx=m+Math.min(w*.36,90),my=h*.3;g.fillStyle='#93a9d022';for(const q of[24,18]){g.beginPath();g.arc(mx,my,q,0,TAU);g.fill()}for(let y=-11;y<=11;y++){const q=Math.sqrt(121-y*y)|0;R(mx-q,my+y,q*2,1,'#e6e4d2')}R(mx-5,my-4,4,3,'#c4c3b4');R(mx+2,my+2,5,4,'#c4c3b4');R(mx-2,my+6,3,2,'#c4c3b4')}
 /* tree line */
 for(let layer=0;layer<2;layer++)for(let x=-6;x<w+6;x+=layer?13:9){const t=(layer?34:48)+r()*20|0,q=layer?'#0f1a20':'#16243a';for(let i=0;i<t;i++){const s=2+(i%9)*.7+i*.12;R(x-s,gy-t+i,s*2,1,q);if(X_&&layer&&i%9<2)R(x-s,gy-t+i,s,1,'#6f86a4')}}
 /* the hospital */
 const bw=118,bh=clamp(gy-Math.max(8,Math.round(h*.07))-56,44,78)|0,bx=m-(bw>>1),by=gy-bh;R(bx-5,by-5,bw+10,7,'#15131a');R(bx-4,by-4,bw+8,3,X_?'#dfeaf3':'#4a4652');R(bx,by+2,bw,bh,inHotel()?'#4a2c30':'#3a3340');
 for(let y=0;y<bh-3;y+=5){R(bx,by+3+y,bw,1,BR);for(let x=(y/5&1)*5;x<bw;x+=11)R(bx+x,by+3+y,1,5,BR)}
 R(bx,by+2,3,bh,'#544b5c');R(bx+bw-4,by+2,4,bh,'#231f29');
 const win=(x,y)=>{R(x-2,y-2,26,24,'#15131a');R(x,y,22,20,'#f0b24a');R(x,y,22,6,'#ffd987');for(const[a,b,q]of[[-2,3,'#8f6a42'],[-1,10,'#9b754a'],[-3,16,'#84603a']]){R(x+a-1,y+b-1,27,5,'#15131a');R(x+a,y+b,25,3,q);R(x+a,y+b,25,1,shade(q,1.25))}if(X_)R(x-3,y+21,28,3,'#e8f0f6')};
 win(bx+11,by+17);win(bx+bw-33,by+17);
 const dy=gy-34;R(m-13,dy-2,26,36,'#15131a');R(m-11,dy,22,34,'#5f3c22');R(m-11,dy,22,2,'#8a6240');for(let i=0;i<3;i++)R(m-6+i*6,dy+2,1,32,'#452b17');if(!X_){g.save();g.translate(m,dy+13);g.rotate(-.35);R(-16,-3,32,6,'#15131a');R(-15,-2,30,4,'#9b754a');g.restore()}
 else{R(m-6,dy+5,12,11,'#2f7a48');R(m-4,dy+3,8,15,'#2f7a48');R(m-3,dy+7,6,7,'#5f3c22');R(m-3,dy+15,6,4,'#c8302c')}
 R(m-5,dy-9,10,4,'#c9cfd8');R(m-1,dy-11,2,3,'#c9cfd8');
 if(inHotel()){const Q={H:'101101111101101',O:'111101101101111',T:'111010010010010',E:'111100110100111',L:'100100100100111'};R(m-24,by+3,48,13,'#15131a');R(m-23,by+4,46,11,'#3a1418');[...'HOTEL'].forEach((ch,n)=>{for(let i=0;i<15;i++)if(Q[ch][i]==='1')R(m-20+n*8+i%3*2,by+5+(i/3|0)*2-(i>11?1:0),2,2,'#ff7a5c')});for(let i=0;i<12;i++)R(m-23+i*4,by+3,1,1,'#ffd257')}
 else if(h>200){R(m-9,by+5,18,11,'#e6e4d8');R(m-2,by+6,4,9,'#c23b2c');R(m-5,by+9,10,3,'#c23b2c')}
 /* ground */
 for(let y=gy;y<h;y+=2)for(let x=0;x<w;x+=2){const q=r();R(x,y,2,2,X_?q<.15?'#dce8f1':q<.5?'#a8bdd1':'#9db4ca':q<.15?'#2c4030':q<.5?'#1f2d24':'#1a261f')}
 for(let i=0;i<h-gy;i++){const q=14+i*.7;g.fillStyle=X_?'#7f93a855':'#4a3f3466';g.fillRect(m-q|0,gy+i,q*2|0,1)}
 {const q=g.createRadialGradient(m,gy-2,3,m,gy+6,62);q.addColorStop(0,'rgba(255,205,120,.5)');q.addColorStop(1,'rgba(255,205,120,0)');g.fillStyle=q;g.fillRect(m-64,gy-40,128,104)}
 for(const s of[-1,1])for(let i=0;i<Math.ceil(w/2/11);i++){const x=m+s*(52+i*11);R(x,gy+4,4,15,'#15131a');R(x+1,gy+4,2,14,'#54483a');R(x+(s>0?0:-7),gy+8,11,3,'#15131a');R(x+(s>0?0:-7),gy+9,11,1,'#54483a');if(X_)R(x,gy+3,4,2,'#e8f0f6')}
 if(X_){const x=m-42,q=mkc(40,62);g.drawImage(TREE,x-20,gy+12-60)}
 /* plank letters */
 const word=(s,y)=>{const W=s.length*18-3;let x=m-(W>>1);for(const ch of s){const F=FONT[ch];for(const pass of[0,1,2])for(let i=0;i<35;i++)if(F[i]==='1'){const X=x+i%5*3,Y=y+(i/5|0)*3;if(pass===0)R(X-1,Y-1,5,6,'#0d0b10');else if(pass===1)R(X,Y+1,3,3,'#6b2018');else{R(X,Y,3,3,(i/5|0)%2?'#d8483a':'#e25a48');if(i<5||F[i-5]==='0')R(X,Y,3,1,'#ff9a80')}}
  R(x+1,y+1,1,1,'#3a1410');if(X_)for(let i=0;i<5;i++)if(F[i]==='1'){R(x+i*3-(i===0),y-2,3+(i===0),2,'#f2f7fb');if(i&1)R(x+i*3,y,1,1,'#f2f7fb')}x+=18}};
 const ty=Math.max(8,Math.round(h*.07));word('BOARDED',ty);word('UP',ty+27);
 return{c,gy,m,by,bx,bw,dy};
}
function drawArt(now){
 const cv=$('art');if(!cv)return;const W=cv.clientWidth,H=cv.clientHeight;if(W<2||H<2)return;
 const z=Math.max(1,Math.floor(Math.min(W/125,H/190))),w=Math.ceil(W/z),h=Math.ceil(H/z),key=[w,h,CFG.holiday,inHotel()].join();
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
 if(kind==='fx')LIGHTS=[];if(OUT)OUT.gain.value=CFG.vol/7;document.body.classList.toggle('left',CFG.left);document.body.classList.toggle('twin',CFG.twin);dirty=true;
}
const btn=(a,t,alt)=>`<button class="go${alt?' alt':''}" data-a="${a}">${t}</button>`;
const TOG=[['twin','Twin sticks','One thumb moves, the other aims and fires. Buttons move up out of the way.'],['holiday','Holiday decor','Lights, a tree, snow and festive zombies'],['fx','Detailed lighting','Torch beam, shadows and glow. Turn off if the game stutters.'],['shake','Screen shake',''],['blood','Blood',''],['left','Left-handed buttons','Puts the action buttons under your left thumb']];
/* the bar under the cards. Nothing is taken until its button is pressed */
function takeBar(){
 for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);
 const ask=sel&&sel!=='none'&&asksGun(sel),swapping=sel==='gun',ok=sel&&(!ask||selGun>=0),w=ask&&selGun>=0?S.guns[selGun]:null;
 $('take').innerHTML=(ask?`<p>${swapping?'Which gun do you give up? Its mods go with it.':'Which gun gets it? It stays on that gun.'}</p><div class="guns" role="group" aria-label="Guns">`+S.guns.map((q,i)=>{const can=swapping||takes(q,sel),l=modNames(q);return`<button data-w="${i}" aria-pressed="${i===selGun}"${can?'':' disabled'}><b>${gname(q)}</b><small>${can?l.join(', ')||'No mods':sel==='grip'&&!GUNS[q.id].spread?'Already accurate':'Already has it'}</small></button>`}).join('')+'</div>':'')+
  `<button class="go" data-a="take"${ok?'':' disabled'}>${!sel?'Pick a card':sel==='none'?'Confirm: take nothing':sel==='reroll'?'Confirm: deal new cards'+(S.rolls>0?'':' for $'+rollCost()):!ok?'Pick a gun':w?swapping?'Confirm: give up '+gname(w):'Confirm: put it on '+gname(w):'Confirm: '+card(sel)[1]}</button>`;
}
function screen(k){
 const o=$('ov');scr=k||null;dirty=true;document.body.classList.toggle('menu',!!k&&mode==='title');document.body.classList.toggle('over',!!k);o.className=k?'on '+k:'';o.innerHTML='';o.scrollTop=0;if(!k)return;const add=h=>o.insertAdjacentHTML('beforeend',h);
 const B=bestOf(S.M);
 if(k==='title')add(`<canvas id="art" aria-hidden="true"></canvas><h1 class="hid">Boarded Up</h1><div class="menu"><p>${S.M.deep?'Take a card, go deeper':'How many rounds can you last?'}</p><div class="pick"><div class="maps" role="group" aria-label="Mode">${Object.keys(MODES).map(m=>`<button data-g="${m}" aria-pressed="${CFG.mode===m}">${MODES[m].name}</button>`).join('')}</div>${S.M.deep?`<p class="best">${B?'Deepest floor: '+B:'How deep can you get?'}</p>${reached()?`<div class="maps starts" role="group" aria-label="Start from">${BIOMES.slice(0,reached()+1).map((b,i)=>`<button data-b="${i}" aria-pressed="${Math.min(startAt,reached())===i}">${b.n}<small>${i?'Floor '+(i*5+1)+', no record':'Full run'}</small></button>`).join('')}</div>`:''}`:''}<div class="maps" role="group" aria-label="Map"${S.M.deep?' hidden':''}>${Object.keys(MAPS).filter(m=>MAPS[m].pick).map(m=>{const b=bestOf(S.M,MAPS[m]);return`<button data-m="${m}" aria-pressed="${CFG.map===m}">${MAPS[m].name}<small>${b?'Best round '+b:'Not played yet'}</small></button>`}).join('')}</div></div>${btn('start','Play')}<div class="row">${btn('look','Character',1)}${btn('settings','Settings',1)}${btn('help','How to play',1)}</div></div>`);
 if(k==='look'){
  add(`<h1>Character</h1><button class="pv" data-a="turn" aria-label="Turn around"><canvas id="prev" width="44" height="46"></canvas></button><div class="row">${btn('random','Randomize',1)}${btn('back','Done')}</div>`+
  Object.keys(LABEL).map(q=>`<div class="opt"><b id="l-${q}">${LABEL[q]}</b><div role="group" aria-labelledby="l-${q}">`+OPT[q].map((v,i)=>`<button data-o="${q}" data-i="${i}" aria-pressed="${CFG.look[q]===i}"${v[0]==='#'?` class="sw" style="background:${v}" aria-label="${NAMES[q][i]}">`:'>'+(v||'None')}</button>`).join('')+'</div></div>').join(''))}
 if(k==='settings')add(`<h1>Settings</h1><label class="set" for="vol"><span>Volume</span><input id="vol" type="range" min="0" max="10" step="1" value="${CFG.vol}"></label>`+
  TOG.map(([q,n,d])=>`<button class="set" role="switch" aria-checked="${CFG[q]}" data-t="${q}"><span>${n}${d?`<small>${d}</small>`:''}</span><i></i></button>`).join('')+'<div class="set"><span>Controller<small id="padst"></small></span></div>'+`<p class="ver">Version ${VERSION}${ISSUES?` <a href="${ISSUES}?body=${encodeURIComponent('Version '+VERSION+'\n\nWhat happened: ')}" target="_blank" rel="noopener">Report a problem</a>`:''}</p>`+btn('back','Done')),padLine();
 if(k==='help')add(`<h1>How to play</h1><ul><li><b>Move</b> by dragging anywhere. Your gun aims and fires by itself. Prefer to aim? Turn on twin sticks in Settings.</li><li><b>Windows</b> are the only way in. Stand by a broken one to board it back up and earn points.</li><li><b>Points</b> buy guns off the walls, doors, perks and the mystery box. Walk up to one and tap the gold button.</li><li><b>Power</b> is ${MAPS[CFG.map].power}. Perks and the upgrade bench need it.</li><li><b>Reloads</b> start by themselves when there is time for one. About one shot in 20 is a headshot for double damage.</li><li><b>Grenades</b> fly at the biggest group nearby. You get two more each round.</li><li><b>Night shift</b> goes down through the hotel basement. Clear a floor, take one card, then use the stairs. You don't heal by yourself down there. Kills pay cash, and a machine on every second floor sells healing, a bit dearer each time, with body armor beside it. Once your free reroll is gone you can buy more, each $100 dearer than the last. Beating a boss heals you fully. The cards are your only upgrades. Every fifth floor has a boss, and beating it takes you somewhere new. Once you reach a place you can start there, but only runs from the top count for your deepest floor. Under the hotel the water rises while you fight and slows you down, and zombies come up through the drains. From floor 3, zombies with a green throat spit acid at where you stand, so move when you see a ring. Mods stay on the gun you put them on. Some floors give you something to do: stand in the glowing ring until it fills. A radio is noisy and draws a crowd. Someone hiding will follow you, and pays if they reach the stairs. A fuse keeps your hands full, so you can't shoot until you plug it in or tap DROP. A runner has a cash box and 22 seconds to escape. Nobody tells you where the breaker is. If the valves run out of time, steam bursts from the open ones until you shut them. Boards only go up while your gun is quiet. Some pairs combine, and cursed cards have a price.</li><li><b>Keep moving.</b> ${MAPS[CFG.map].loop} Every fifth round is hounds.</li></ul><p>Keyboard: WASD to move, arrows to aim with twin sticks, E use, G grenade, Q swap, P pause.</p><p>Controller: left stick to move. On Xbox, A use, X throw, Y swap, Menu pause. With twin sticks on, the right stick aims. In menus, A picks and B goes back.</p>${btn('back','Got it')}`);
 if(k==='cards'){dealtAt=performance.now();add(`<h1>${S.skip?'Catching up':MP.name+' cleared'}</h1><p>${S.skip?'Card '+(S.from*5-S.skip+1)+' of '+S.from*5+' for the floors you skip':S.extra?'The safe pays out: take two':dark()?'Take one, then reset the breaker':'Take one, then find the '+(MP.way||'stairs')}</p><p class="have">Health ${Math.ceil(S.p.hp)} of ${S.p.maxHp}. Cash $${S.points}.</p>`+S.hand.map(q=>{const c=card(q),m=pairOf(q).filter(e=>S.c[e[0]===q?e[1]:e[0]]);return`<button class="card" data-c="${q}" aria-pressed="false" style="--c:${FAM[c[0]][1]}">${icon(q)}<span><b>${c[1]}</b>${c[2]} <small>${FAM[c[0]][0]}</small>${m.map(e=>`<em>With ${CARDS[e[0]===q?e[1]:e[0]][1]}: ${e[3]}</em>`).join('')}</span></button>`}).join('')+`<div class="duo"><button class="go alt" data-c="none" aria-pressed="false">Take nothing</button><button class="go alt" data-c="reroll" aria-pressed="false"${S.points>=rollCost()?'':' disabled'}>Reroll (${S.rolls>0?S.rolls+' free':'$'+rollCost()})</button></div>`+chips()+'<div class="take" id="take"></div>');sel=null;selGun=-1;takeBar()}
 if(k==='end')add(endScreen());
 if(k==='pause'){add('<h1>Paused</h1><p>'+(S.M.deep?'Floor '+(S.phase==='calm'?S.round+1:S.round)+', ':'')+MP.name+': '+MP.rooms[roomOf(S.p.x/TS|0,S.p.y/TS|0)][0]+'</p>'+(S.M.cards?chips():'')+'<div class="row">'+btn('resume','Resume')+btn('settings','Settings',1)+'</div>'+(S.M.deep&&S.line?'<p class="heard">Radio: '+S.line+'</p>':''));o.append(miniMap());
  if(!S.M.deep)add('<table>'+[1,2,3,4,5,6].map(i=>`<tr><td>${i}</td><td>${GUNS[WALLGUN[i]].n}</td><td>${GUNS[WALLGUN[i]].cost}</td></tr>`).join('')+Object.keys(PERK).map(c=>`<tr><td>${c}</td><td>${PERK[c].n}: ${PERK[c].d.toLowerCase()}</td><td>${PERK[c].cost}</td></tr>`).join('')+'<tr><td>G</td><td>Power switch</td><td>free</td></tr><tr><td>U</td><td>Upgrade bench</td><td>5000</td></tr><tr><td>X</td><td>Mystery box</td><td>'+boxCost()+'</td></tr></table>');
  add('<div class="row ends">'+btn('start','Restart',1)+btn('quit','Main menu',1)+'</div>')}
 if(k==='dead')add(`<h1>You died</h1>${S.record?'<p class="rec">'+(S.M.deep?'Deepest yet!':'New best round!')+'</p>':''}<div class="st">${S.M.deep?`<span>Floor</span><b>${S.round||1}</b><span>Deepest floor</span>`:`<span>Round</span><b>${S.round}</b><span>Best round</span>`}<b>${B}</b><span>Kills</span><b>${S.kills}</b>${S.M.deep?'':`<span>Points earned</span><b>${S.earned}</b>`}</div>${S.M.cards?chips():''}${btn('start','Play again')}${btn('quit','Main menu',1)}`);
}
$('ov').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;audio();const a=b.dataset.a;
 if(scr==='dead'&&performance.now()-deadAt<1400)return;
 if(scr==='pause'&&(a==='start'||a==='quit')&&!sure(b))return;
 if(b.dataset.o){CFG.look[b.dataset.o]=+b.dataset.i;for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);apply('look');return}
 if(b.dataset.t){const k=b.dataset.t;CFG[k]=!CFG[k];b.setAttribute('aria-checked',CFG[k]);apply(k);return}
 if(b.dataset.g){if(b.dataset.g!==CFG.mode){CFG.mode=b.dataset.g;art=null;newGame();apply('mode');screen('title')}return}
 if(b.dataset.c){if(performance.now()-dealtAt<350||mode!=='cards')return;sel=b.dataset.c;selGun=-1;sfx('step');takeBar();return}
 if(b.dataset.r){if(performance.now()-dealtAt>500)record(+b.dataset.r);return}
 if(b.dataset.w){selGun=+b.dataset.w;sfx('step');takeBar();return}
 if(a==='take'){if(!sel||mode!=='cards')return;const k=sel,i=selGun;if(k!=='none'&&asksGun(k)&&i<0)return;sel=null;sfx('buy');if(k==='reroll'){reroll();return}pickCard(k==='none'?undefined:k,i<0?undefined:i);return}
 if(b.dataset.b){startAt=+b.dataset.b;for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);return}
 if(b.dataset.m){if(b.dataset.m!==CFG.map){CFG.map=b.dataset.m;loadMap(CFG.map);art=null;newGame();apply('map');warm();screen('title')}return}
 if(a==='turn'){turn++;return}
 if(a==='random'){for(const k in CFG.look)CFG.look[k]=ri(OPT[k].length);apply('look');document.querySelectorAll('[data-o]').forEach(q=>q.setAttribute('aria-pressed',CFG.look[q.dataset.o]===+q.dataset.i));return}
 if(a==='look'||a==='settings'||a==='help')return screen(a);
 if(a==='back')return screen(mode==='pause'?'pause':'title');
 if(a==='quit'){mode='title';newGame();return screen('title')}
 if(a==='start')newGame();mode='play';screen();acc=0;if(S.skip)catchUp();hud()});
$('ov').addEventListener('input',e=>{if(e.target.id==='vol'){CFG.vol=+e.target.value;apply('vol')}});
$('ov').addEventListener('change',e=>{if(e.target.id==='vol')sfx('buy')});
/* the first tap asks, the second one does it. The question goes away after 4 seconds */
let sureT=0;
function sure(b){
 if(b.dataset.sure)return performance.now()-b.dataset.sure>300;
 const reset=()=>{for(const q of document.querySelectorAll('#ov .sure')){q.textContent=q.dataset.was;delete q.dataset.sure;q.classList.remove('sure')}};
 reset();b.dataset.was=b.textContent;b.dataset.sure=performance.now();b.classList.add('sure');b.textContent='End this run? Tap again';sfx('step');clearTimeout(sureT);sureT=setTimeout(reset,4000);return false;
}
function pause(){if(mode==='play'){mode='pause';joyEnd();for(const k in keys)keys[k]=false;screen('pause')}else if(mode==='pause'){mode='play';screen();acc=0}}
