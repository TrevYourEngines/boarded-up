/* ===== 5e1. The daily run: Night shift, dealt from the date. =====
   Everyone who plays on the same date meets the same floors in the same order, with the same activities, dangers and
   luck at the card table, and starts with the same card. Zombies still come as they like. Offers also depend on what
   you carry, so two people who choose differently drift apart. The first try of the day counts. It keeps its own
   score, because a card to start with would make a deepest floor too easy. */
const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DAY=/^\d{4}-\d\d-\d\d$/,hashOf=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h|0};
/* runs f with luck that depends only on the day and the tag. In any other run f just runs */
function dealt(tag,f){if(!S.daily)return f();const was=luck;luck=seeded(hashOf(S.daily+' '+tag));try{return f()}finally{luck=was}}
const readDays=t=>{const o={};try{const a=JSON.parse(t)||{};for(const k of Object.keys(a).filter(k=>DAY.test(k)&&a[k]&&a[k].r>0).sort().slice(-60))o[k]={r:a[k].r|0,k:a[k].k|0,id:String(a[k].id)}}catch(e){}return o};
let DAYS={};try{DAYS=readDays(localStorage.getItem('bu_daily'))}catch(e){}
const writeDays=()=>{try{localStorage.setItem('bu_daily',JSON.stringify(DAYS))}catch(e){}};
/* the card of the day: any that isn't cursed, can't stack, and is some use with a pistol */
const giftOf=day=>{const l=Object.keys(CARDS).filter(k=>!CARDS[k][4]&&CARDS[k][0]!=='x'&&k!=='swap');return l[(hashOf(day+' gift')>>>0)%l.length]};
function startDaily(){CFG.mode='night';newGame(MODES.night);S.daily=S.log.day=today();S.scored=!DAYS[S.daily];takeCard(giftOf(S.daily))}
/* leaving on the first floor doesn't use up the day's try */
function scoreDaily(over){
 if(!S.daily||!S.scored||S.round<2&&!over)return;const q=DAYS[S.daily];if(q&&q.id!==S.log.id){S.scored=false;return}
 DAYS[S.daily]={r:Math.max(1,S.round),k:S.kills,id:S.log.id};writeDays();
}
/* the first night's floors, in an order for the day. The lobby always comes first and the boss last */
function dailyFloor(n){const l=BIOMES[n/5|0].floors;if(n%5===4||!n)return l[n%5];
 return dealt('route'+(n/5|0),()=>{const a=l.slice(n<5?1:0,4);for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a})[n%5-(n<5?1:0)]}
const dayName=d=>new Date(d+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'});
function dailyButton(){
 const d=today(),q=SAVES.daily,s=DAYS[d];
 return`<button class="daily" data-a="daily"><b>Daily run</b><small>${q&&q.s.daily===d?'Continue: floor '+(q.s.round+1):s?'Today: floor '+s.r+'. Playing again isn\'t scored':'Start with '+CARDS[giftOf(d)][1]+'. Only your first try is scored'}</small></button>`}
const dailyText=()=>'Boarded Up daily run, '+dayName(S.daily)+': floor '+Math.max(1,S.round)+', '+S.kills+' kills.'+(WEB?' '+location.origin+location.pathname:'');
function shareDaily(b){
 const t=dailyText(),say=ok=>{b.textContent=ok?'Copied':'Copying is blocked here'};
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t}).catch(e=>e.name==='AbortError'||copyText(t,null,say));else copyText(t,null,say);
}
