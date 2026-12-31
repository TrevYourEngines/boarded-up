/* ===== 10. Input ===== */
const joy={on:false,id:null,bx:0,by:0,dx:0,dy:0},keys={};
const stickEnd=q=>{q.on=false;q.id=null;q.dx=q.dy=0};
function joyEnd(){stickEnd(joy);stickEnd(aim);for(const k in arrows)arrows[k]=false}
/* a finger starts the stick for its half of the screen, or the only stick */
function grabStick(e,x,y){if(mouse.on&&e.pointerType==='mouse')return;const r=cv.getBoundingClientRect(),q=CFG.twin&&(x-r.left>r.width/2)!==CFG.left?aim:joy;if(q.id!==null||mode!=='play')return;q.id=e.pointerId;q.on=true;q.bx=x-r.left;q.by=y-r.top;q.dx=q.dy=0}
const capture=e=>{try{cv.setPointerCapture(e.pointerId)}catch(q){}};
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();grabStick(e,e.clientX,e.clientY);capture(e)});
/* The use button pops up while you play, sometimes right where a thumb comes down to steer. So it works on a short tap,
   when the finger lifts, and a finger that slides from it steers instead.
   A thumb that rests on it doesn't spend anything either, but a slow tap still opens a shop.
   The rest of a touch is read on the window. The canvas used to capture it, but an iPhone may keep sending it to the button it began on
   (WebKit bug 220196), and then the button did nothing */
let tap=null;const SLIDE=18,TAPMS=700;
$('use').addEventListener('pointerdown',e=>{e.preventDefault();audio();const u=mode==='play'&&useInfo();if(!u)return;tap={id:e.pointerId,x:e.clientX,y:e.clientY,t:u.t,at:performance.now()}});
$('use').addEventListener('click',e=>{if(e.detail===0)use()});
function tapEnd(e){if(!tap||e.pointerId!==tap.id)return;const q=tap,u=useInfo();tap=null;if(e.type==='pointerup'&&u&&u.t===q.t&&(!u.cost||performance.now()-q.at<TAPMS))use()}
addEventListener('pointermove',e=>{if(tap&&e.pointerId===tap.id){if(hyp(e.clientX-tap.x,e.clientY-tap.y)<SLIDE)return;const t=tap;tap=null;grabStick(e,t.x,t.y)}
 const q=e.pointerId===joy.id?joy:e.pointerId===aim.id?aim:null;if(!q)return;const r=cv.getBoundingClientRect();let x=(e.clientX-r.left-q.bx)/44,y=(e.clientY-r.top-q.by)/44;const m=hyp(x,y);if(m>1){x/=m;y/=m}q.dx=x;q.dy=y});
for(const n of['pointerup','pointercancel','lostpointercapture'])addEventListener(n,e=>{if(n!=='lostpointercapture')tapEnd(e);if(e.pointerId===joy.id)stickEnd(joy);if(e.pointerId===aim.id)stickEnd(aim)});
function flipMute(){mute=!mute;$('bmute').textContent=mute?'OFF':'SND';try{localStorage.setItem('bu_mute',mute?1:0)}catch(e){}}
const press=(id,fn)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();audio();fn()});b.addEventListener('click',e=>{if(e.detail===0)fn()})};
press('bgren',throwNade);press('bpack',openPack);$('bpack').style.setProperty('--i',`url(${packIcon()})`);press('bswap',()=>mode==='play'&&swap());press('bpause',pause);press('bmute',flipMute);$('bmute').textContent=mute?'OFF':'SND';
for(const n of['touchstart','touchmove'])stage.addEventListener(n,e=>{if(!$('ov').contains(e.target))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{
 if(mode==='scene'&&(e.code==='Enter'||e.code==='Space')&&!$('ov').contains(document.activeElement)){e.preventDefault();if(!e.repeat)sceneTap('');return}
 const m=ARROW[e.code],k=keyDoes(e.code),to=m||MOVES[k];if(to){if(mode!=='play')return;(m&&CFG.twin?arrows:keys)[to]=true;e.preventDefault();return}
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Escape')return pause();if(!k)return;if(mode==='play')e.preventDefault();DOES[k]()});
addEventListener('keyup',e=>{const m=ARROW[e.code]||MOVES[keyDoes(e.code)];if(m)keys[m]=arrows[m]=false});addEventListener('pointerup',()=>{if(AC)audio()},true);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pad.on)stayAwake();if(document.hidden&&mode==='play')pause()});
