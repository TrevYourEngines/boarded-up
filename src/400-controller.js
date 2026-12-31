/* ===== 10b. Game controller, read once a frame. Buttons by position (the browsers' "standard" layout):
   0 bottom, 1 right, 2 left, 3 top, 4-7 shoulders and triggers, 9 menu, 12-15 d-pad.
   Shoulders only repeat other buttons, since iPads stop reporting them in full screen. ===== */
const pad={on:false,x:0,y:0,rx:0,ry:0,at:-1,was:{},dir:'',next:0,scr:null,seen:0,last:'',msgT:0};
const PADS={xbox:['A','B','X','Y'],sony:['✕','○','□','△'],nin:['B','A','Y','X']};
const padKind=id=>/dualsense|dualshock|playstation|054c|^wireless controller/i.test(id)?'sony':/nintendo|joy-?con|switch|057e/i.test(id)?'nin':'xbox';
function padSay(t){const e=$('padmsg');e.textContent=t;e.hidden=false;clearTimeout(pad.msgT);pad.msgT=setTimeout(()=>e.hidden=true,3000)}
let lock=null;
/* nobody touches the phone while a controller is in use, so ask it not to go to sleep */
function stayAwake(){try{if(!lock&&navigator.wakeLock)(lock=navigator.wakeLock.request('screen')).then(l=>l.addEventListener('release',()=>lock=null)).catch(()=>{})}catch(e){}}
function padMode(on,p){
 if(on===pad.on)return;pad.on=on;document.body.classList.toggle('pad',on);
 if(!on){pad.x=pad.y=pad.rx=pad.ry=0;return}
 mouseMode(false);const l=PADS[padKind(p.id)];for(const[id,i]of[['use',0],['bpack',0],['bgren',2],['bswap',3]])$(id).dataset.k=l[i];
 audio();stayAwake();padSay('Controller ready');setTimeout(()=>{if(pad.on&&AC&&AC.state!=='running')padSay('Controller ready. Tap the screen once for sound.')},700);
}
addEventListener('pointerdown',()=>{padMode(false);const e=document.activeElement;if(e&&$('ov').contains(e))e.blur()},true);
addEventListener('gamepadconnected',e=>{pad.found=e.gamepad.id;padLine()});
addEventListener('gamepaddisconnected',e=>{if(e.gamepad.index!==pad.at)return;pad.found='';pad.at=-1;pad.was={};padLine();const was=pad.on;padMode(false);if(was&&mode==='play'){pause();padSay('Controller disconnected')}});
/* the line in Settings that shows whether the game can hear the controller */
function padLine(){const e=$('padst');if(e)e.textContent=pad.found?pad.found.replace(/\s*(\(|extended gamepad).*/i,'')+(pad.last?', last press: '+pad.last:''):!navigator.getGamepads?'This browser does not let games read controllers':'No controller found yet. Press any button on it'}
/* ---- menus: the d-pad or stick moves to the nearest button that way ---- */
const padKey=e=>Object.entries(e.dataset).map(([k,v])=>k+v).join()||e.id;
const padList=()=>[...$('ov').querySelectorAll('button:not(:disabled),input,a')].filter(e=>e.offsetParent);
function padFocus(e){if(!e)return;e.focus({preventScroll:true});pad.key=padKey(e);if(!e.closest('.take'))e.scrollIntoView({block:'center'})}
function padHome(){
 const l=padList(),q=s=>l.find(e=>e.matches(s));
 return pad.scr===scr&&l.find(e=>padKey(e)===pad.key)||(picking()&&sel?mode==='cards'&&q('.guns button')||q('[data-a=take]'):null)||q(scr==='end'?'[data-r]':scr==='pause'?'[data-a=resume]':picking()?'[data-c]':scr==='settings'?'input':scr==='help'||scr==='runs'?'[data-a=back]':'[data-a=resumerun]')||q('[data-a=start]')||q('.mode')||l[0];
}
function padMove(d){
 const cur=document.activeElement,o=$('ov');
 if(cur.id==='vol'&&(d==='l'||d==='r')){cur.value=+cur.value+(d==='r'?1:-1);cur.dispatchEvent(new Event('input',{bubbles:true}));cur.dispatchEvent(new Event('change',{bubbles:true}));return}
 /* the confirm bar floats over the cards, so count it as below them */
 const box=e=>{const r=e.getBoundingClientRect(),k=e.closest('.take')?5000:0;return{l:r.left,r:r.right,t:r.top+k,b:r.bottom+k,x:(r.left+r.right)/2,y:(r.top+r.bottom)/2+k}},a=box(cur);let best=null,bd=1e9;
 for(const e of padList()){if(e===cur)continue;const b=box(e),v=d==='u'||d==='d',
   on=d==='u'?a.y-b.y:d==='d'?b.y-a.y:d==='l'?a.x-b.x:b.x-a.x,gap=v?Math.max(0,b.l-a.r,a.l-b.r):Math.max(0,b.t-a.b,a.t-b.b);
  if(on<4||(!v&&gap>0)||(v&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>8))continue;
  const s=on+gap*2+(v?Math.abs(a.x-b.x):Math.abs(a.y-b.y))*.3;if(s<bd){bd=s;best=e}}
 if(best){padFocus(best);sfx('step')}else if(d==='u'||d==='d')o.scrollTop+=d==='u'?-90:90;
}
function padBack(){
 if(scr==='look'||scr==='settings'||scr==='keys'||scr==='help'||scr==='runs'||scr==='pick')$('ov').querySelector('[data-a=back]').click();
 else if(scr==='pause')pause();
 else if(picking()&&sel){const k=sel;sel=null;if(mode==='cards')selGun=-1;takeBar();padFocus($('ov').querySelector(`[data-c="${k}"]`))}
 else if(mode==='scene')sceneTap('skip');
 else if(mode==='camp')campBack();
 else closeShop();
}
function padTick(now){
 let l=[];try{l=navigator.getGamepads?[...navigator.getGamepads()].filter(p=>p&&p.connected!==false):[]}catch(e){}
 if(!l.length){pad.x=pad.y=pad.rx=pad.ry=0;return}
 const down=(p,i)=>{const b=p.buttons[i];return!!b&&(b.pressed||b.value>.4)};
 /* the controller last touched is the one that counts */
 for(const p of l){const w=pad.was[p.index]||(pad.was[p.index]=[]);p.hit=[];for(let i=0;i<p.buttons.length;i++){const v=down(p,i);if(v&&!w[i])p.hit.push(i);w[i]=v}
  if(p.hit.length||Math.max(hyp(p.axes[0]||0,p.axes[1]||0),hyp(p.axes[2]||0,p.axes[3]||0))>.5){pad.at=p.index;pad.found=p.id;padMode(true,p)}
  if(p.hit.length){pad.last=(PADS[padKind(p.id)][p.hit[0]])||['left bumper','right bumper','left trigger','right trigger','view','menu','left stick','right stick','up','down','left','right'][p.hit[0]-4]||'button '+p.hit[0];if(scr==='settings')padLine()}}
 const p=l.find(q=>q.index===pad.at);if(!p||!pad.on)return;
 let x=p.axes[0]||0,y=p.axes[1]||0;const m=hyp(x,y);if(m<.2)x=y=0;else{const k=Math.min(1,(m-.2)/.7)/m;x*=k;y*=k}
 if(down(p,14))x=-1;if(down(p,15))x=1;if(down(p,12))y=-1;if(down(p,13))y=1;
 const hit=i=>p.hit.includes(i);
 if(pad.scr!==scr){pad.since=now;pad.next=now+450}
 if(mode==='play'){
  pad.scr=scr;pad.x=x;pad.y=y;pad.rx=p.axes[2]||0;pad.ry=p.axes[3]||0;
  if(hit(0))use();if([1,2,4,5,6,7].some(hit))throwNade();if(hit(3)&&mode==='play')swap();if(hit(9))pause();return}
 pad.x=pad.y=pad.rx=pad.ry=0;if(!scr)return;
 if(pad.scr!==scr||!$('ov').contains(document.activeElement))padFocus(padHome());pad.scr=scr;
 const d=Math.max(Math.abs(x),Math.abs(y))<.5?'':Math.abs(x)>Math.abs(y)?x<0?'l':'r':y<0?'u':'d';
 if(!d)pad.dir='';else if(d!==pad.dir&&now>=pad.since+150||now>=pad.next){pad.next=now+(d===pad.dir?130:380);pad.dir=d;padMove(d)}
 const ry=p.axes[3]||0;if(Math.abs(ry)>.25)$('ov').scrollTop+=ry*14;
 /* half a second before a new screen takes a press, so a button from the fight can't choose a card */
 if(now-pad.since<500)return;
 if(VIEW.then){if(p.hit.length)skipDoor();return}
 if(scr==='pick'&&(hit(4)||hit(5)))return stepMap(hit(4)?-1:1);
 if(hit(0)){const e=document.activeElement,k=e.dataset.c;if($('ov').contains(e)&&e.tagName==='BUTTON'){e.click();if(k&&picking()&&sel)padFocus(mode==='cards'&&$('ov').querySelector('.guns button:not(:disabled)')||$('ov').querySelector('[data-a=take]'));else if(e.dataset.w&&mode==='cards')padFocus($('ov').querySelector('[data-a=take]'))}}
 else if(hit(1))padBack();else if(hit(9)){if(mode==='pause'||mode==='shop'||mode==='camp')pause();else if(scr==='title'||scr==='pick')padHome().click()}
}
