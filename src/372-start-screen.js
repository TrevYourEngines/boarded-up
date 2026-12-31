/* ===== 9c. The start screen, a screen for each mode, and the moves between them and into the game =====
   'title' has a sign for each mode. 'pick' is the screen of one mode, named in picked: what it is, Continue and New run.
   Holdout's is the street further along, one stop for each map. Night shift's stays put and the hotel's doors open,
   and Daybreak's goes the other way, to the hospital.
   The picture is src/368-title-scene.js. A slide or the move through the door only changes VIEW. */
const VIEW={at:HOME,from:HOME,to:HOME,near:0,nearFrom:0,nearTo:0,t0:0,ms:0,door:0,then:null,key:'',gy:0},DOORMS=1400;
const calmMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const FIRSTMAP=STOPS.findIndex(q=>MAPS[q.k]),stopOf=k=>Math.max(FIRSTMAP,STOPS.findIndex(q=>q.k===k));
const plate=(a,t,kind,cls='')=>`<button class="go f-${kind}${cls?' '+cls:''}" data-a="${a}">${t}</button>`;
/* one row for each mode. d is on its sign, more on its own screen. saved and best say how far you are, or nothing.
   fresh and resume start it, once you are through the door */
const PLAYS={
 night:{n:'Night shift',d:'A roguelike journey through the city.',more:'A roguelike journey through the city. Clear a floor, pick a card that makes you stronger, and move on. Every fifth floor has a boss. Die and you start over.',
  saved:()=>SAVES.night&&saveName('night'),best:()=>{const b=bestOf(MODES.night);return b?'Best: floor '+b:''},
  fresh(){CFG.mode='night';dropSave();newGame()},resume:()=>loadRun('night')},
 dawn:{n:'Daybreak',beta:true,d:'A survival game with a home to defend.',more:'A survival game with a home to defend. By day, fix up the house and give people jobs. By night, go out for food, fuel and ammo. Some nights the zombies come to you.',
  saved:()=>CAMPHELD&&campSaid(CAMPHELD),best:()=>{const b=campBest();return b?'Best: '+b+(b===1?' night':' nights'):''},fresh:startCamp,resume:campLoad},
 holdout:{n:'Holdout',d:'A classic zombie defense mode.',more:'Board up the windows, earn points and buy guns. Every round is harder.',
  saved:()=>SAVES.classic&&'Round '+(SAVES.classic.s.round+1),best:()=>{const b=Math.max(...STOPS.slice(FIRSTMAP).map(q=>bestOf(MODES.classic,MAPS[q.k])));return b?'Best: round '+b:''},
  fresh(){dropSave();newGame()},resume:()=>loadRun('classic')}};
let picked='night';
const beta=q=>q.beta?' <i class="beta">Beta</i>':'';
/* a saved run comes first. Starting a new one leaves it alone until the new run has something to save */
const runButtons=(saved,fresh)=>saved?`<div class="again">${plate('resumerun','Continue<small>'+saved+'</small>','wood','main')}${plate('start','New run','steel')}</div>`:plate('start',fresh,'wood','main');
const modeSign=k=>{const q=PLAYS[k],s=q.saved(),b=q.best();return plate(k,`<b>${q.n}${beta(q)}</b><small>${q.d}</small>${s||b?`<small class="far">${s?'Saved: '+s[0].toLowerCase()+s.slice(1):b}</small>`:''}`,'wood','mode')};
function titleScreen(){
 return`<canvas id="art" aria-hidden="true"></canvas><h1 class="hid">Boarded Up</h1><div class="home"><div class="modes">${Object.keys(PLAYS).map(modeSign).join('')}</div><div class="two low">${RUNS.some(goodRun)?plate('runs','Records','slate'):plate('help','How to play','slate')}${plate('settings','Settings','slate')}</div></div>`}
function pickScreen(){
 const q=PLAYS[picked],top=h=>`<canvas id="art" aria-hidden="true"></canvas><div class="bar">${plate('back','Back','slate')}${h}</div>`;
 if(picked!=='holdout')return top('')+`<div class="home one"><div id="stop"><h1>${q.n}${beta(q)}</h1><p class="more">${q.more}</p><p class="best">${q.best()||(q.saved()?'':'Not played yet')}</p></div><div id="go">${runButtons(q.saved(),'New run')}</div></div>`;
 return top('<h1>Holdout</h1>')+`${plate('prev','&lsaquo;','slate','arrow l')}${plate('next','&rsaquo;','slate','arrow r')}<div class="home"><div id="stop" role="status"></div><div class="stops" role="group" aria-label="Map">${STOPS.slice(FIRSTMAP).map(q=>`<button data-m="${q.k}" aria-label="${q.n}"><i></i></button>`).join('')}</div><div id="go"></div></div>`}
/* what the map screen says about the stop you are at */
function pickInfo(){
 if(picked!=='holdout')return;
 const i=stopOf(CFG.map),q=STOPS[i],b=bestOf(MODES.classic,MAPS[q.k]),s=SAVES.classic,o=$('ov');
 $('stop').innerHTML=`<h2>${q.n}</h2><p>${q.d}</p><p class="more">${PLAYS.holdout.more}</p><p class="best">${b?'Best round: '+b:'Not played yet'}</p>`;
 $('go').innerHTML=runButtons(s&&s.map===q.k&&'Round '+(s.s.round+1),'New run');
 for(const e of o.querySelectorAll('[data-m]'))e.setAttribute('aria-pressed',e.dataset.m===q.k);
 for(const[a,v]of[['prev',i<=FIRSTMAP],['next',i>=STOPS.length-1]]){const e=o.querySelector(`[data-a=${a}]`);e.disabled=v;e.setAttribute('aria-label',a==='prev'?'Previous map':'Next map')}
}
/* ---- moves ---- */
const moving=()=>VIEW.at!==VIEW.to||VIEW.near!==VIEW.nearTo||!!VIEW.then;
function slideTo(i,near=0){
 if(i===VIEW.to&&near===VIEW.nearTo)return;VIEW.from=VIEW.at;VIEW.nearFrom=VIEW.near;VIEW.to=i;VIEW.nearTo=near;VIEW.t0=performance.now();VIEW.ms=600+Math.abs(i-VIEW.at)*170;if(calmMotion()){VIEW.at=i;VIEW.near=near}
}
function stand(i,near=0){VIEW.at=VIEW.from=VIEW.to=i;VIEW.near=VIEW.nearFrom=VIEW.nearTo=near;VIEW.then=null;VIEW.door=0}
/* from the start screen to the screen of one mode */
function openMode(k){
 picked=k;if(k!=='holdout'){sfx('step');screen('pick');return slideTo(STOPS.findIndex(q=>q.k===k),k==='night'?1:0)}
 const s=SAVES.classic,m=s?s.map:CFG.map;CFG.mode='classic';if(MAPS[m].pick)CFG.map=m;loadMap(CFG.map);newGame();saveCfg();warm(1200);screen('pick');slideTo(stopOf(CFG.map));
}
function openTitle(){CFG.mode='night';newGame();saveCfg();warm(1200);const{at,near}=VIEW;screen('title');stand(at,near);slideTo(HOME)}
function pickMap(k){
 if(k===CFG.map||!MAPS[k]||VIEW.then)return;CFG.map=k;loadMap(k);newGame();saveCfg();sfx('step');warm(1200);pickInfo();slideTo(stopOf(k));
}
const stepMap=d=>{const q=STOPS[stopOf(CFG.map)+d];if(picked==='holdout'&&q&&MAPS[q.k])pickMap(q.k)};
/* through the door, then start. A tap skips it, and so does a phone set to reduce motion */
function enter(start){
 const go=()=>{VIEW.then=null;VIEW.door=0;document.body.classList.remove('going');start();if(mode!=='scene'){mode='play';screen()};acc=0;hud();if(!calmMotion()&&cv.animate)cv.animate([{opacity:0},{opacity:1}],{duration:300})};
 if(scr!=='title'&&scr!=='pick'||calmMotion())return go();
 VIEW.at=VIEW.to;VIEW.near=VIEW.nearTo;VIEW.t0=performance.now();VIEW.then=go;document.body.classList.add('going');sfx('board');
}
const skipDoor=()=>{const f=VIEW.then;if(f)f()};
/* a swipe on the map screen. A tap that ends one must not press the button under it */
let swipe=null,swiped=-1e3;
$('ov').addEventListener('pointerdown',e=>{swipe=scr==='pick'&&picked==='holdout'&&!VIEW.then?{id:e.pointerId,x:e.clientX,y:e.clientY}:null});
addEventListener('pointerup',e=>{const q=swipe;if(!q||q.id!==e.pointerId)return;swipe=null;const dx=e.clientX-q.x;if(scr==='pick'&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(e.clientY-q.y)){swiped=performance.now();stepMap(dx<0?1:-1)}});
addEventListener('pointercancel',()=>swipe=null);
/* the arrow keys change the map, and Escape goes back */
addEventListener('keydown',e=>{if(scr!=='pick'||VIEW.then||e.repeat)return;if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();stepMap(e.code==='ArrowLeft'?-1:1)}else if(e.code==='Escape')openTitle()});
/* ---- drawing, 12 times a second, or every frame while something moves ---- */
let artT=0;
function drawArt(now){
 const c=$('art');if(!c)return;const W=c.clientWidth,H=c.clientHeight;if(W<2||H<2)return;
 const z=Math.max(1,Math.floor(Math.min(W/125,H/200))),w=Math.ceil(W/z),h=Math.ceil(H/z),key=[W,H].join();
 /* the street sits just above the buttons, at the same height on both screens */
 if(VIEW.key!==key){VIEW.key=key;VIEW.gy=clamp(Math.min(h*.72,(document.querySelector('#ov .home').offsetTop+26)/z-38)|0,60,h-20)}
 if(VIEW.at!==VIEW.to||VIEW.near!==VIEW.nearTo){const q=Math.min(1,(now-VIEW.t0)/VIEW.ms),go=(a,b)=>q<1?a+(b-a)*smooth(Math.max(0,q)):b;VIEW.at=go(VIEW.from,VIEW.to);VIEW.near=go(VIEW.nearFrom,VIEW.nearTo)}
 if(VIEW.then)VIEW.door=clamp((now-VIEW.t0)/DOORMS,0,1);
 paintScene(c,w,h,VIEW.gy,{at:VIEW.at,dir:Math.sign(VIEW.to-VIEW.at),door:VIEW.door,near:VIEW.near,name:scr==='title'&&VIEW.at===HOME&&!VIEW.near&&!VIEW.then?clamp(VIEW.gy-140,6,17):0},now/1000);
 if(VIEW.then&&VIEW.door===1)VIEW.then();
}
