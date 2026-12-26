/* ===== 8d. Past runs, read from the run log, and a backup code for everything the game saves in this browser ===== */
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CAUSE={claw:'a zombie',window:'a zombie at a window',hound:'a hound',acid:'a spitter',steam:'a burst of steam',coal:'fire',charge:BOSS[0].n,brine:'The Thing Below',lunge:'The Thing Below',lash:'The Thing Below',stag:'The Old Stag',wagon:'a loose wagon',signal:'The Watchman'};
/* Night shift's floors have short keys such as w3. Holdout logs the name of its map */
const nightRun=l=>/^[dwtx]\d/.test(l.f[0][1]);
const goodRun=l=>!!l&&typeof l.id==='string'&&Array.isArray(l.f)&&l.f.length>0&&l.f.every(Array.isArray)&&l.r>0;
let runOn='';
/* 'smg+.ext.crit2/pump' as it is written in the log */
const gunText=t=>String(t||'').split('/').map(q=>{const[a,...m]=q.split('.'),up=a.endsWith('+'),G=GUNS[a.replace('+','')];return G&&(up?G.up:G.n)+(m.length?' ('+m.map(k=>{const n=k.match(/\d*$/)[0],c=CARDS[k.replace(/\d+$/,'')];return c?c[1]+(n?' x'+n:''):''}).filter(Boolean).join(', ')+')':'')}).filter(Boolean).join(', ');
const cardText=t=>String(t||'').split(' ').map(q=>{const n=q.match(/\d*$/)[0],c=CARDS[q.replace(/\d+$/,'')];return c?c[1]+(n?' x'+n:''):''}).filter(Boolean).join(', ');
function runCard(l){
 const night=nightRun(l),on=l.id===runOn,held=Object.values(SAVES).some(q=>q.s.log.id===l.id),kills=l.f.reduce((n,q)=>n+(+q[6]||0),0),d=new Date(+l.at||0),place=night?'':MAPS[l.f[0][1]]?', '+MAPS[l.f[0][1]].name:'';
 const by=l.why==='boss'&&night?BOSS[bossAt(l.r-l.r%5||5)].n:CAUSE[l.why],end=held?'Saved, not over yet':l.end==='died'?'Killed by '+(by||'a zombie'):'Left early',worst=Object.entries(l.hurt||{}).filter(q=>CAUSE[q[0]]||q[0]==='boss').sort((a,b)=>b[1]-a[1])[0];
 const line=(a,b)=>b?`<em><b>${a}</b> ${esc(b)}</em>`:'';
 return`<button class="run" data-run="${esc(l.id)}" aria-expanded="${on}"><b>${night?(l.day?'Daily run':'Night shift')+', floor '+(+l.r|0):'Holdout'+place+', round '+(+l.r|0)}</b><small>${esc(d.toLocaleDateString(undefined,{month:'short',day:'numeric'}))}, ${Math.max(1,Math.round((+l.secs||0)/60))} min. ${esc(end)}</small>${on?line('Kills',kills||'none')+line('Guns',gunText(l.guns))+line('Cards',cardText(l.cards))+line('Hurt most by',worst&&(CAUSE[worst[0]]||'a boss')+', '+Math.round(worst[1])+' health'):''}</button>`}
function runsScreen(){
 const l=RUNS.filter(goodRun).reverse();
 return`<h1>Your runs</h1>${l.length?`<p>The last ${l.length===1?'run':l.length+' runs'} on this device. Tap one for more.</p>`:'<p>Nothing yet. Every run you play shows up here.</p>'}${l.map(runCard).join('')}<div class="row">${btn('backup','Back up scores',1)}${btn('back','Done')}</div>`}
/* ----- the backup code. It holds the saves themselves, so nothing leaves the browser unless you copy it ----- */
const BEST=/^bu_(best(_[a-z]+)?|deep|biome|story|msg)$/;
const b64=a=>{let t='';for(let i=0;i<a.length;i+=8192)t+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(t)},un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const squeeze=async(a,S_)=>new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new S_('deflate-raw'))).arrayBuffer());
async function makeCode(){
 const o={};try{for(const k of Object.keys(localStorage))if(BEST.test(k)||['bu_cfg','bu_mute','bu_runs','bu_save','bu_daily'].includes(k))o[k]=localStorage.getItem(k)}catch(e){}
 const a=new TextEncoder().encode(JSON.stringify(o));try{return'BU2.'+b64(await squeeze(a,CompressionStream))}catch(e){return'BU1.'+b64(a)}
}
/* puts a code's saves in beside what is here: the better score wins, and runs from both are kept. Returns false for anything that isn't a code */
async function useCode(t){
 let o;try{t=t.replace(/\s/g,'');const a=un64(t.slice(4));o=JSON.parse(new TextDecoder().decode(t.startsWith('BU2.')?await squeeze(a,DecompressionStream):t.startsWith('BU1.')?a:null))}catch(e){return false}
 if(!o||typeof o!=='object')return false;const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},own=k=>{try{return localStorage.getItem(k)}catch(e){return null}},read=t=>{try{return JSON.parse(t)}catch(e){return null}};
 for(const k in o)if(BEST.test(k)&&isNum(+o[k])&&+o[k]>(+own(k)||0))put(k,String(Math.floor(+o[k])));
 const r=read(o.bu_runs);if(Array.isArray(r)){const m=new Map();for(const l of[...r,...RUNS])if(goodRun(l))m.set(l.id,l);RUNS=[...m.values()].sort((a,b)=>a.at-b.at).slice(-40);put('bu_runs',JSON.stringify(RUNS))}
 const s=readSaves(o.bu_save);for(const k in s)if(!SAVES[k])SAVES[k]=s[k];writeSaves();
 DAYS=readDays(JSON.stringify({...readDays(o.bu_daily),...DAYS}));writeDays();
 const c=read(o.bu_cfg);if(c){readCfg(c);if(MODES[CFG.mode0])CFG.mode=CFG.mode0;if(MAPS[CFG.map0]&&MAPS[CFG.map0].pick)CFG.map=CFG.map0;delete CFG.mode0;delete CFG.map0;for(const k of['look','holiday','fx'])apply(k)}
 mode='title';loadMap(CFG.map);newGame();warm();return true;
}
let code='';
function backupScreen(){return`<h1>Back up scores</h1><p>This code holds your best scores, past runs, saved runs and settings. Keep it in a note or a message to yourself.</p><textarea id="code" readonly rows="3" aria-label="Your backup code">Making the code...</textarea>${btn('copy','Copy code')}<p>Got a code? Paste it here. The better score wins, and your settings change to the ones in the code.</p><textarea id="paste" rows="3" aria-label="Paste a backup code" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>${btn('restore','Restore',1)}<p id="codest" role="status"></p>${btn('runs','Done',1)}`}
const codeSay=t=>{const e=$('codest');if(e){e.textContent=t;e.scrollIntoView({block:'nearest'})}};
/* made before the tap, because a phone only lets a page copy right away */
const showCode=()=>makeCode().then(t=>{code=t;const e=$('code');if(e)e.value=t});
function copyText(t,box,say){
 const old=()=>{let ok=false;if(box){box.focus();box.select();box.setSelectionRange(0,t.length);try{ok=document.execCommand('copy')}catch(e){}}say(ok)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>say(true),old);else old();
}
const copyCode=()=>code&&copyText(code,$('code'),ok=>codeSay(ok?'Copied. Paste it somewhere safe.':'Copying is blocked here. Hold the code above, select all of it and copy it.'));
const restoreCode=()=>useCode($('paste').value).then(ok=>{codeSay(ok?'Restored. Your scores are back.':'That isn\'t a full backup code. Copy it again and paste all of it.');if(ok){$('paste').value='';showCode()}});
