/* ===== 10. Input ===== */
const joy={on:false,id:null,bx:0,by:0,dx:0,dy:0},keys={};
const stickEnd=q=>{q.on=false;q.id=null;q.dx=q.dy=0};
function joyEnd(){stickEnd(joy);stickEnd(aim);for(const k in arrows)arrows[k]=false}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const r=cv.getBoundingClientRect(),q=CFG.twin&&(e.clientX-r.left>r.width/2)!==CFG.left?aim:joy;if(q.id!==null||mode!=='play')return;q.id=e.pointerId;q.on=true;q.bx=e.clientX-r.left;q.by=e.clientY-r.top;q.dx=q.dy=0;try{cv.setPointerCapture(e.pointerId)}catch(q){}});
cv.addEventListener('pointermove',e=>{const q=e.pointerId===joy.id?joy:e.pointerId===aim.id?aim:null;if(!q)return;const r=cv.getBoundingClientRect();let x=(e.clientX-r.left-q.bx)/44,y=(e.clientY-r.top-q.by)/44;const m=hyp(x,y);if(m>1){x/=m;y/=m}q.dx=x;q.dy=y});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(e.pointerId===joy.id)stickEnd(joy);if(e.pointerId===aim.id)stickEnd(aim)});
const press=(id,fn)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();audio();fn()});b.addEventListener('click',e=>{if(e.detail===0)fn()})};
press('bgren',throwNade);press('bswap',()=>mode==='play'&&swap());press('use',use);press('bpause',pause);press('bmute',()=>{mute=!mute;$('bmute').textContent=mute?'OFF':'SND';try{localStorage.setItem('bu_mute',mute?1:0)}catch(e){}});$('bmute').textContent=mute?'OFF':'SND';
for(const n of['touchstart','touchmove'])stage.addEventListener(n,e=>{if(!$('ov').contains(e.target))e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('contextmenu',e=>e.preventDefault());
const KM={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'};
addEventListener('keydown',e=>{if(KM[e.code]){if(mode!=='play')return;(CFG.twin&&e.code[0]==='A'?arrows:keys)[KM[e.code]]=true;e.preventDefault();return}if(e.repeat)return;if(e.code==='KeyE')use();if(e.code==='KeyG')throwNade();if(e.code==='KeyQ'&&mode==='play')swap();if(e.code==='KeyP'||e.code==='Escape')pause()});
addEventListener('keyup',e=>{if(KM[e.code])keys[KM[e.code]]=arrows[KM[e.code]]=false});addEventListener('pointerup',()=>{if(AC)audio()},true);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joyEnd()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&pad.on)stayAwake();if(document.hidden&&mode==='play')pause()});
