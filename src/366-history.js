/* ===== 8d. Past runs, read from the run log ===== */
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CAUSE={claw:'a zombie',window:'a zombie at a window',hound:'a hound',acid:'a spitter',steam:'a burst of steam',coal:'fire',charge:BOSS[0].n,brine:'The Thing Below',lunge:'The Thing Below',lash:'The Thing Below',stag:'The Old Stag',wagon:'a loose wagon',signal:'The Watchman',tube:'a thrown tube',rubble:'flying concrete',leap:'Subject Forty'};
/* Night shift's floors have short keys such as w3. Holdout logs the name of its map */
const nightRun=l=>/^[dwtxl]\d/.test(l.f[0][1]);
const goodRun=l=>!!l&&typeof l.id==='string'&&Array.isArray(l.f)&&l.f.length>0&&l.f.every(Array.isArray)&&l.r>0;
let runOn='',recTab='runs';
/* 'smg+.ext.crit2/pump' as it is written in the log */
const gunText=t=>String(t||'').split('/').map(q=>{const[a,...m]=q.split('.'),up=a.endsWith('+'),G=GUNS[a.replace('+','')];return G&&(up?G.up:G.n)+(m.length?' ('+m.map(k=>{if(TWO[k])return TWO[k].n;const n=k.match(/\d*$/)[0],c=CARDS[k.replace(/\d+$/,'')];return c===CARDS.sight?sightName({id:a.replace('+','')},+n||1):c?c[1]+(n?' x'+n:''):''}).filter(Boolean).join(', ')+')':'')}).filter(Boolean).join(', ');
/* cards that older runs took and the game no longer has */
const GONE={hunt:'Hunted'};
const cardText=t=>String(t||'').split(' ').map(q=>{const n=q.match(/\d*$/)[0],k=q.replace(/\d+$/,''),c=CARDS[k];return c?c[1]+(n?' x'+n:''):GONE[k]||''}).filter(Boolean).join(', ');
function runCard(l){
 const night=nightRun(l),on=l.id===runOn,held=Object.values(SAVES).some(q=>q.s.log.id===l.id),kills=l.f.reduce((n,q)=>n+(+q[6]||0),0),d=new Date(+l.at||0),place=night?'':MAPS[l.f[0][1]]?', '+MAPS[l.f[0][1]].name:'';
 const by=l.why==='boss'&&night?l.v<26&&l.r>25?'a boss':BOSS[bossAt(l.r-l.r%5||5)].n:CAUSE[l.why],end=held?'Saved, not over yet':l.end==='died'?'Killed by '+(by||'a zombie'):'Left early',worst=Object.entries(l.hurt||{}).filter(q=>CAUSE[q[0]]||q[0]==='boss').sort((a,b)=>b[1]-a[1])[0];
 const line=(a,b)=>b?`<em><b>${a}</b> ${esc(b)}</em>`:'';
 return`<button class="run" data-run="${esc(l.id)}" aria-expanded="${on}"><b>${night?(l.day?'Daily run':'Night shift')+', floor '+(+l.r|0):'Holdout'+place+', round '+(+l.r|0)}</b><small>${esc(d.toLocaleDateString(undefined,{month:'short',day:'numeric'}))}, ${Math.max(1,Math.round((+l.secs||0)/60))} min. ${esc(end)}</small>${on?line('Kills',kills||'none')+line('Guns',gunText(l.guns))+line('Cards',cardText(l.cards))+line('Hurt most by',worst&&(CAUSE[worst[0]]||'a boss')+', '+Math.round(worst[1])+' health'):''}</button>`}
function runsScreen(){
 const l=RUNS.filter(goodRun).reverse(),tab=(k,t)=>`<button data-tab="${k}" aria-pressed="${k===recTab}">${t}</button>`;
 return`<h1>Records</h1><div class="maps tabs" role="group" aria-label="Records">${tab('runs','Runs')}${tab('ach','Achievements')}</div>${recTab==='ach'?achScreen():(l.length?`<p>The last ${l.length===1?'run':l.length+' runs'} on this device. Tap one for more. To send feedback, copy a run and paste it into a message.</p><div class="two">${btn('copyrun',runOn?'Copy this run':'Copy last run',1)}${btn('copyruns',l.length>MOST?'Copy last '+MOST:'Copy all',1)}</div>`:'<p>Nothing yet. Every run you play shows up here.</p>')+l.map(runCard).join('')}${btn('back','Done')}`}
/* past runs as text for a message, one line for each floor, because balance is judged floor by floor. all is the newest ten, otherwise it is the open run or the newest. Runs from before log version 27 have fewer details, and say nothing about the rest */
const MOST=10;
/* 'sharp gun-smg / pad' and 'ext>smg+pad' with the names a player knows. / is a reroll and + one more hand or card. nail is a card and a gun, so what comes before it decides */
const handNames=t=>String(t||'').split(/( \/ | ?\+ ?)/).map((h,i)=>i%2?h[1]==='/'?', then rerolled to ':' and ':h.split(' ').filter(Boolean).map(q=>{
 const[k,on]=q.split('>'),[a,b]=k.split('-'),n=k==='none'?'nothing':a==='gun'&&GUNS[b]?GUNS[b].n:a==='free'&&PERK[b]?PERK[b].n:CARDS[k]?CARDS[k][1]:k;return n+(on&&GUNS[on]?(k==='gun'?' for the ':' on the ')+GUNS[on].n:'')}).join(', ')).join('');
function floorLine(l,q,i){
 const n=l.f[i+1],has=v=>v!==undefined&&v!==null,o=[],job=String(q[10]||''),late=(a,b)=>Math.max(0,(n?n[a]:b)-q[a]);
 o.push(`${q[0]} ${MAPS[q[1]]?MAPS[q[1]].name:q[1]}: ${Math.round(q[2])} s, ${Math.round(q[3])} s still`,`${q[6]} kills`,`lost ${Math.round(q[4])} health`);
 if(has(q[19]))o.push(`began with ${Math.round(q[12])}/${q[13]} health and $${q[14]}`,`spent $${late(15,l.buy[1])}`,`threw ${late(16,l.th[0]+l.th[1])}`,`${q[17]||0} shots`,`${Math.round(q[18]||0)} s reloading`);
 if(q[21])o.push(`${Math.round(q[20]/q[21]*1000)} frames a second, ${q[22]?q[22]+' slow, ':''}longest ${Math.round(q[23])} ms`);
 if(q[7])o.push(q[7]+' boards');
 if(job)o.push(job[0]==='!'?'danger: '+(RISKS[job.slice(1)]?RISKS[job.slice(1)].n:job.slice(1)):job.slice(0,4)==='pair'?'two survivors: '+(['both died','one lived','both lived'][job[4]]||'not finished'):'activity: '+job.replace(/\+(\d+)$/,(m,s)=>+s?` done at ${s} s`:' done'));
 return o.join(', ')+`. Guns: ${gunText(has(q[19])?q[19]:q[11])}.`+(q[9]?` Took ${handNames(q[9])}, from ${handNames(q[8])}.`:'')}
function runText(l){
 const night=nightRun(l),held=Object.values(SAVES).some(q=>q.s.log.id===l.id),hurt=Object.entries(l.hurt||{}).sort((a,b)=>b[1]-a[1]).map(([k,v])=>(CAUSE[k]||'a boss')+' '+Math.round(v)).join(', '),B=l.buy||[],K=l.key||[],R=l.rl||[];
 return[`${night?(l.day?'Daily run':'Night shift')+', floor ':'Holdout, round '}${l.r}. ${new Date(+l.at||0).toLocaleDateString('en-US',{month:'short',day:'numeric'})}, ${Math.max(1,Math.round((+l.secs||0)/60))} min. ${held?'Saved, not over yet':l.end==='died'?'Killed by '+(CAUSE[l.why]||'a boss'):'Left early'}. Log version ${l.v}, ${l.tw===2?'mouse':l.tw?'twin sticks':'one stick'}.`,
 `Guns: ${gunText(l.guns)}`,`Cards: ${cardText(l.cards)||'none'}`,`Health lost by cause: ${hurt||'none'}`,
 `Bought: heals ${B[0]||0}, armor ${B[3]||0}, attachments ${B[4]||0}, gun upgrades ${l.ups||0}, rerolls ${B[2]||0}, for $${B[1]||0} in all. Keys found: ${K[0]||0}. Early reloads: ${R[0]||0}, cut short by an enemy: ${R[1]||0}.`,
 ...l.f.map((q,i)=>floorLine({...l,buy:l.buy||[0,0],th:l.th||[0,0]},q,i))].join('\n')}
const runsText=all=>{const l=RUNS.filter(goodRun).reverse();return'Boarded Up '+VERSION+', run history\n\n'+(all?l.slice(0,MOST):[l.find(q=>q.id===runOn)||l[0]]).map(runText).join('\n\n')};
/* tries the clipboard, and says if it worked */
function copyText(t,say){
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>say(true),()=>say(false));else say(false);
}
