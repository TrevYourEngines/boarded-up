/* ===== 5e. Run log. Each run is one small record, Holdout's too, so the balance can be tuned from real play. =====
   f holds one row per floor: number, place (a map name in Holdout; from version 6 d0 to d9 are the ten floors in order, before that d0 to d4 were five older ones), seconds, seconds standing still, health lost, kills while still, kills, boards put up, cards offered, card taken, activity (+ and the second it was finished), gun in hand at the start (+ if upgraded).
   Kept in this browser only (Model Arcade syncs it for its players); hurt counts health lost by cause. buy counts heals bought, cash spent, rerolls bought, armor bought (those two from version 12, when the train replaced the bridge) and attachments bought (from version 13, which also has Holdout's new maps). from is the place the run started in, always 0 since version 1.4.0 of the game, when starting further on was removed. tw is 1 with twin sticks. A slash in a hand means a reroll. th counts grenades and Molotovs thrown. rl counts top-up reloads, how many had an enemy come into view before they finished, and how many of those within four steps. */
const LOGV=13,readRuns=()=>{try{const a=JSON.parse(localStorage.getItem('bu_runs'));return Array.isArray(a)?a:[]}catch(e){return[]}};let RUNS=readRuns();
const newLog=()=>({id:Date.now().toString(36)+ri(1296).toString(36),v:LOGV,at:Date.now(),end:'',r:0,secs:0,why:'',guns:'',cards:'',hurt:{},rl:[0,0,0],th:[0,0],buy:[0,0,0,0,0],from:0,tw:0,f:[]});
const row=()=>S.log&&S.log.f[S.log.f.length-1];
function logFloor(){S.log.f.push([S.round,S.M.deep?S.at:CFG.map,0,0,0,0,0,0,'','',S.job?S.job.k+(S.job.done?'+0':''):'',S.guns[S.cur].id+(S.guns[S.cur].up?'+':'')])}
function endLog(end){
 const l=S&&S.log;if(!l||!l.f.length||l.done||(end!=='died'&&S.t<20))return;Object.assign(l,{end,tw:+CFG.twin,r:S.round,secs:S.t|0,why:end==='died'?S.why:'',guns:S.guns.map(w=>w.id+(w.up?'+':'')+MODS.filter(k=>mod(w,k)).map(k=>'.'+k+(mod(w,k)>1?mod(w,k):'')).join('')).join('/'),cards:owned().map(k=>k+(S.c[k]>1?S.c[k]:'')).join(' ')});
 const o={...l,f:l.f.map(q=>q.map(v=>typeof v==='number'?Math.round(v):v))};if(end!=='left')l.done=true;
 let a=readRuns();if(!a.length)a=RUNS;RUNS=a.filter(q=>q.id!==o.id).concat(o).slice(-40);try{localStorage.setItem('bu_runs',JSON.stringify(RUNS))}catch(e){}}
addEventListener('pagehide',()=>endLog('left'));
