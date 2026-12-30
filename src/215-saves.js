/* ===== 5e2. Saved runs, one for each mode and one for the daily run, which is good only on its day. =====
   Night shift saves as you arrive on a floor and Holdout as a round ends and as the next begins, so a run
   always continues from the start of a fight. Everything in S is kept except what a new floor or round makes
   again, so a new counter in S is saved without a change here. Dying or restarting drops the save.
   A save can come from an older version of the game, so nothing in it is trusted: see fits below. */
const UNSAVED=new Set('M pair who said eye z nades pu oil warn boom haz pud fire boss target lock job mach bench smith lost hook vault flood glass tubes lift mic carts hand roll risks cam rooms line place paid sayT crackle p vel px py phase calm reload cd relMax idle muz inv shake flash warp roundN'.split(' '));
let SAVES={};
const goodSave=q=>!!q&&q.v===1&&!!q.s&&!!q.p&&Number.isInteger(q.s.round)&&q.s.round>0&&q.s.round<1e4&&Array.isArray(q.s.guns)&&q.s.guns.length>0&&q.s.guns.every(w=>w&&GUNS[w.id])&&!!q.s.log&&Array.isArray(q.s.log.f)&&(q.map?!!MAPS[q.map]&&!MAPS[q.map].deep:!!MAPS[q.s.at]);
const readSaves=t=>{const o={};try{const a=JSON.parse(t)||{};for(const k of['night','classic','daily'])if(goodSave(a[k])&&(k!=='daily'||a[k].s.daily===today()))o[k]=a[k]}catch(e){}return o};
try{SAVES=readSaves(localStorage.getItem('bu_save'))}catch(e){}
const writeSaves=()=>{try{localStorage.setItem('bu_save',JSON.stringify(SAVES))}catch(e){}};
const slotOf=()=>S.daily?'daily':S.M.deep?'night':'classic';
/* the save that belongs to the run being played. A new run leaves an older save alone until it makes its own */
const mySave=()=>{const q=SAVES[slotOf()];return q&&q.s.log.id===S.log.id?q:null};
function saveRun(){
 if(!S.round||S.camp)return;const s={},p=S.p,q={v:1,at:Date.now(),s,p:{hp:p.hp,maxHp:p.maxHp,x:p.x,y:p.y}};for(const k in S)if(!UNSAVED.has(k))s[k]=S[k];
 if(!S.M.deep){q.map=CFG.map;q.boards=WINS.map(w=>w.boards);if(S.glass)q.glass=S.glass.map(c=>c.on?c.hp:0)}
 /* a copy, so the save doesn't change while you play on */
 try{SAVES[slotOf()]=JSON.parse(JSON.stringify(q));writeSaves()}catch(e){}
}
function dropSave(){if(S.camp)return campDrop();if(mySave()){delete SAVES[slotOf()];writeSaves()}}
const isNum=v=>typeof v==='number'&&isFinite(v),counts=(o,ok)=>{const r={};for(const k in o||{})if(ok(k)&&(isNum(o[k])||o[k]===true))r[k]=o[k];return r};
/* a night had 25 floors before version 1.23.0. A run saved past the tower goes on in the place that now has its floor's number */
function rightPlace(){const b=BIOMES[S.round%NIGHT/5|0],k=S.at.slice(0,2);if(b.floors.some(f=>f.slice(0,2)===k))return;S.bag=[];S.at=nextFloor(S.round)}
function loadRun(slot){
 const q=JSON.parse(JSON.stringify(SAVES[slot])),deep=slot!=='classic';CFG.mode=slot==='classic'?'classic':'night';
 if(!deep){CFG.map=q.map;loadMap(q.map)}newGame(MODES[CFG.mode]);
 /* a value goes in only if it is the kind of thing a new game has in that place */
 const fits=(k,v)=>UNSAVED.has(k)?false:!(k in S)?['number','string','boolean'].includes(typeof v):S[k]===null||v===null?typeof v!=='object':typeof v===typeof S[k]&&Array.isArray(v)===Array.isArray(S[k]);
 for(const k in q.s)if(k!=='guns'&&k!=='log'&&fits(k,q.s[k]))S[k]=q.s[k];
 {const l=newLog();for(const k in l){const v=q.s.log[k];if(typeof v===typeof l[k]&&Array.isArray(v)===Array.isArray(l[k])&&(k==='f'||!Array.isArray(v)||v.length===l[k].length&&v.every(isNum)))l[k]=v}l.f=l.f.filter(Array.isArray);S.log=l}
 const p=S.p;p.maxHp=isNum(q.p.maxHp)?q.p.maxHp:100;p.hp=clamp(isNum(q.p.hp)?q.p.hp:p.maxHp,1,p.maxHp);
 if(!/^([0-9][01][01])*$/.test(S.met))S.met='';S.c=counts(S.c,k=>!!CARDS[k]);S.perks=counts(S.perks,k=>!!PERK[k]);S.guns=q.s.guns.slice(0,2).map(w=>({id:w.id,up:!!w.up,mag:isNum(w.mag)?w.mag:0,m:counts(w.m,k=>MODS.includes(k)),...w.up&&TWO[w.two]?{two:w.two}:{}}));S.cur=S.guns[S.cur]?S.cur:0;for(const w of S.guns)w.mag=clamp(w.mag,0,maxMag(w));
 if(deep){S.open={};if(q.s.at)rightPlace();hideKey();settleFloor();return}
 S.phase='calm';S.calm=5;S.open=counts(S.open,k=>!!DOORS[k]);WINS.forEach((w,i)=>{w.boards=clamp((q.boards||[])[i]|0,0,6)});if(S.glass)S.glass.forEach((c,i)=>{c.hp=clamp((q.glass||[])[i]|0,0,4);c.on=c.hp>0});
 if(!BOXES[S.box.spot]||S.box.gun&&!GUNS[S.box.gun])Object.assign(S.box,{spot:0,state:'idle',gun:null});
 openRooms();grid();if(isNum(q.p.x)&&isNum(q.p.y)&&WALK[tile(q.p.x,q.p.y)]===0){p.x=q.p.x;p.y=q.p.y}flow(true);camera();
}
const saveName=(slot,q=SAVES[slot])=>slot==='classic'?MAPS[q.map].name+', round '+(q.s.round+1):'Floor '+(q.s.round+1);
