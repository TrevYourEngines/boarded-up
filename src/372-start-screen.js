/* ===== 9c. The start screen, Holdout's map screen, and the moves between them and into the game =====
   'title' starts Night shift. 'pick' is the street further along, one stop for each Holdout map.
   The picture is src/368-title-scene.js. A slide or the move through the door only changes VIEW. */
const VIEW={at:0,from:0,to:0,t0:0,ms:0,door:0,then:null,key:'',gy:0},DOORMS=1400;
const calmMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const stopOf=k=>Math.max(1,STOPS.findIndex(q=>q.k===k));
const plate=(a,t,kind,cls='')=>`<button class="go f-${kind}${cls?' '+cls:''}" data-a="${a}">${t}</button>`;
/* a saved run comes first. Starting a new one leaves it alone until the new run has something to save */
const runButtons=(saved,fresh)=>saved?`<div class="again">${plate('resumerun','Continue<small>'+saved+'</small>','wood','main')}${plate('start','New run','steel')}</div>`:plate('start',fresh,'wood','main');
function titleScreen(){
 const deep=bestOf(MODES.night),held=SAVES.classic,day=SAVES.daily,s=DAYS[today()];
 return`<canvas id="art" aria-hidden="true"></canvas><h1 class="hid">Boarded Up</h1><div class="home">${runButtons(SAVES.night&&saveName('night'),'Night shift<small>'+(deep?'Deepest floor: '+deep:'How deep can you get?')+'</small>')}<div class="two three">${plate('dawn','Daybreak<small>'+(CAMPHELD?'Saved: '+campSaid(CAMPHELD).toLowerCase():campBest()?'Best: '+campBest()+' nights':'Hold a home')+'</small>','steel')}${plate('holdout','Holdout<small>'+(held?'Round '+(held.s.round+1):'Five maps')+'</small>','steel')}${plate('daily','Daily run<small>'+(day?'Saved: floor '+(day.s.round+1):s?'Today: floor '+s.r:'Scored once')+'</small>','teal','daily')}</div><div class="two low">${RUNS.some(goodRun)?plate('runs','Records','slate'):plate('help','How to play','slate')}${plate('settings','Settings','slate')}</div></div>`}
function pickScreen(){
 return`<canvas id="art" aria-hidden="true"></canvas><div class="bar">${plate('back','Back','slate')}<h1>Holdout</h1></div>${plate('prev','&lsaquo;','slate','arrow l')}${plate('next','&rsaquo;','slate','arrow r')}<div class="home"><div id="stop" role="status"></div><div class="stops" role="group" aria-label="Map">${STOPS.slice(1).map(q=>`<button data-m="${q.k}" aria-label="${q.n}"><i></i></button>`).join('')}</div><div id="go"></div></div>`}
/* what the map screen says about the stop you are at */
function pickInfo(){
 const i=stopOf(CFG.map),q=STOPS[i],b=bestOf(MODES.classic,MAPS[q.k]),s=SAVES.classic,o=$('ov');
 $('stop').innerHTML=`<h2>${q.n}</h2><p>${q.d}</p><p class="best">${b?'Best round: '+b:'Not played yet'}</p>`;
 $('go').innerHTML=runButtons(s&&s.map===q.k&&'Round '+(s.s.round+1),'Play');
 for(const e of o.querySelectorAll('[data-m]'))e.setAttribute('aria-pressed',e.dataset.m===q.k);
 for(const[a,v]of[['prev',i<2],['next',i>4]]){const e=o.querySelector(`[data-a=${a}]`);e.disabled=v;e.setAttribute('aria-label',a==='prev'?'Previous map':'Next map')}
}
/* ---- moves ---- */
const moving=()=>VIEW.at!==VIEW.to||!!VIEW.then;
function slideTo(i){
 if(i===VIEW.to)return;VIEW.from=VIEW.at;VIEW.to=i;VIEW.t0=performance.now();VIEW.ms=600+Math.abs(i-VIEW.at)*170;if(calmMotion())VIEW.at=i;
}
function stand(i){VIEW.at=VIEW.from=VIEW.to=i;VIEW.then=null;VIEW.door=0}
function openPick(){
 const s=SAVES.classic,k=s?s.map:CFG.map;CFG.mode='classic';if(MAPS[k].pick)CFG.map=k;loadMap(CFG.map);newGame();saveCfg();warm(1200);screen('pick');slideTo(stopOf(CFG.map));
}
function openTitle(){CFG.mode='night';newGame();saveCfg();warm(1200);const at=VIEW.at;screen('title');stand(at);slideTo(0)}
function pickMap(k){
 if(k===CFG.map||!MAPS[k]||VIEW.then)return;CFG.map=k;loadMap(k);newGame();saveCfg();sfx('step');warm(1200);pickInfo();slideTo(stopOf(k));
}
const stepMap=d=>{const q=STOPS[stopOf(CFG.map)+d];if(q&&q!==STOPS[0])pickMap(q.k)};
/* through the door, then start. A tap skips it, and so does a phone set to reduce motion */
function enter(start){
 const go=()=>{VIEW.then=null;VIEW.door=0;document.body.classList.remove('going');start();if(mode!=='scene'){mode='play';screen()};acc=0;hud();if(!calmMotion()&&cv.animate)cv.animate([{opacity:0},{opacity:1}],{duration:300})};
 if(scr!=='title'&&scr!=='pick'||calmMotion())return go();
 VIEW.at=VIEW.to;VIEW.t0=performance.now();VIEW.then=go;document.body.classList.add('going');sfx('board');
}
const skipDoor=()=>{const f=VIEW.then;if(f)f()};
/* a swipe on the map screen. A tap that ends one must not press the button under it */
let swipe=null,swiped=-1e3;
$('ov').addEventListener('pointerdown',e=>{swipe=scr==='pick'&&!VIEW.then?{id:e.pointerId,x:e.clientX,y:e.clientY}:null});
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
 if(VIEW.at!==VIEW.to){const q=Math.min(1,(now-VIEW.t0)/VIEW.ms);VIEW.at=q<1?VIEW.from+(VIEW.to-VIEW.from)*smooth(Math.max(0,q)):VIEW.to}
 if(VIEW.then)VIEW.door=clamp((now-VIEW.t0)/DOORMS,0,1);
 paintScene(c,w,h,VIEW.gy,{at:VIEW.at,dir:Math.sign(VIEW.to-VIEW.at),door:VIEW.door,name:scr==='title'&&VIEW.at===0&&!VIEW.then?clamp(VIEW.gy-140,6,17):0},now/1000);
 if(VIEW.then&&VIEW.door===1)VIEW.then();
}
