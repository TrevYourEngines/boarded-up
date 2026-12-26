/* ===== 8c. Offline copy, on the website only (the arcade copy has no ISSUES link). src/site/sw.js does the saving ===== */
const WEB=!!ISSUES&&/^http/.test(location.protocol)&&'serviceWorker'in navigator;
if(WEB){navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>offLine(),()=>{});
 // from a Home Screen icon, ask the browser not to clear the copy and the saves when space runs low. In a tab this could show a question
 if(matchMedia('(display-mode: standalone)').matches)navigator.storage?.persist?.().catch(()=>{})}
/* the line in Settings that says if the game will open with no signal */
async function offLine(){let ok=false;try{ok=!!await caches.match(new URL('./',location).href)}catch(e){}
 const e=document.getElementById('offst');if(e)e.textContent=ok?'Ready to play offline':'Not saved for offline play yet'}
/* only Safari on an iPhone or iPad has navigator.standalone, and it is true only for the Home Screen app */
if(navigator.standalone===true)document.body.classList.add('ios');
