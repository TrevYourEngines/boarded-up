/* ===== 5e3. Achievements. =====
   Goals that last from run to run. They pay nothing, so scores stay comparable, and nothing in play depends on them.
   Kept on this device only, in bu_ach: got holds when each was earned (0 if it was earned before the game kept track), kills every kill so far.
   Never rename a key here, or players lose what they earned. has, if there is one, says whether the scores and past
   runs on this device already prove it. at says how far along you are. */
const holdBest=k=>bestOf(MODES.classic,MAPS[k]),HOLDMAPS=Object.keys(MAPS).filter(k=>MAPS[k].pick);
/* harder floors cleared: the run log marks them with ! and, once cleared, a + */
const daresIn=l=>l.f.filter(q=>/^!.+\+/.test(q[10])).length;
const beat=i=>()=>bestOf(MODES.night,MAPS[ROUTE[0]])>5*i;
const ACHIEVE={
 nade5:['','Fire in the hole','Kill 5 zombies with one grenade or one Molotov.'],
 nade8:['','Strike','Kill 8 zombies with one grenade or one Molotov.'],
 shot4:['','Through and through','Kill 4 zombies with one shot.'],
 clean:['','Untouched','Clear floor 10 or round 10, or a later one, without losing any health.'],
 k1000:['','Pest control','Kill 1,000 zombies, counting every run.',{at:()=>[ACH.kills,1000]}],
 k10000:['','Exterminator','Kill 10,000 zombies, counting every run.',{at:()=>[ACH.kills,10000]}],
 boss1:['night','Checked out','Beat the boss of the hotel, on floor 5.',{has:beat(1)}],
 boss2:['night','Head above water','Beat the boss of the flooded under, on floor 10.',{has:beat(2)}],
 boss3:['night','Out of the woods','Beat the boss of the woods, on floor 15.',{has:beat(3)}],
 boss4:['night','End of the line','Beat the boss of the train, on floor 20.',{has:beat(4)}],
 boss5:['night','Lights on','Beat the boss of the tower, on floor 25.',{has:beat(5)}],
 boss6:['night','Last on the list','Beat the boss of the labs, on floor 30.'],
 pistol:['night','Old faithful','Beat a boss while the pistol is your only gun.'],
 door:['night','Room service','Find a hidden key and take what is behind its door.',{has:()=>RUNS.some(l=>l.key&&l.key[1]+l.key[2]>0)}],
 dares:['night','The hard way','Clear 3 harder floors in one run.',{has:()=>RUNS.some(l=>goodRun(l)&&daresIn(l)>2)}],
 close:['night','Close call','Clear a floor with 10 health or less left.'],
 daily:['night','Daily bread','Reach floor 6 in a daily run.',{has:()=>Object.values(DAYS).some(q=>q.r>5)}],
 hold10:['classic','Holding on','Reach round 10 on any map.',{has:()=>HOLDMAPS.some(k=>holdBest(k)>9)}],
 hold20:['classic','Still standing','Reach round 20 on any map.',{has:()=>HOLDMAPS.some(k=>holdBest(k)>19)}],
 holdall:['classic','Grand tour','Reach round 10 on all five maps.',{has:()=>HOLDMAPS.every(k=>holdBest(k)>9),at:()=>[HOLDMAPS.filter(k=>holdBest(k)>9).length,HOLDMAPS.length]}],
 doors:['classic','Open house','Open every door on a map and turn the power on, in one run.']};
const ACHKEYS=Object.keys(ACHIEVE),count=v=>isFinite(v)&&v>0?Math.floor(v):0;
/* keeps a key it doesn't know: an older copy of the game, saved for offline play, must not drop what a newer one stored */
const readAch=t=>{const o={got:{},kills:0};try{const a=JSON.parse(t)||{};o.kills=count(a.kills);for(const k in a.got||{})if(/^[a-z]+\d*$/.test(k)&&Number.isFinite(a.got[k]))o.got[k]=a.got[k]}catch(e){}return o};
const heldAch=()=>{try{return localStorage.getItem('bu_ach')}catch(e){return null}};
const ACH=readAch(heldAch()),earned=k=>Object.hasOwn(ACH.got,k),earnedN=()=>ACHKEYS.filter(earned).length;
/* the game can be open twice, so this adds to what is stored and never takes away */
function saveAch(){const q=readAch(heldAch());ACH.kills=Math.max(ACH.kills,q.kills);ACH.got={...ACH.got,...q.got};try{localStorage.setItem('bu_ach',JSON.stringify({got:ACH.got,kills:ACH.kills}))}catch(e){}}
addEventListener('pagehide',saveAch);document.addEventListener('visibilitychange',()=>document.hidden&&saveAch());
/* ---- earning one ---- */
/* what is waiting to be shown. It takes the radio's place on the screen, once the radio is quiet */
const NEWS=[];
const radioOn=()=>S.M.deep&&S.sayT>0;
function award(k){if(earned(k)||mode==='title')return;ACH.got[k]=Date.now();S.got.push(k);NEWS.push({k,t:4,rung:false});saveAch()}
function stepNews(dt){const q=NEWS[0];if(!q||radioOn())return;if(!q.rung){q.rung=true;sfx('up')}if((q.t-=dt)<=0)NEWS.shift()}
function countKill(o){ACH.kills++;if(ACH.kills>=1000)award('k1000');if(ACH.kills>=10000)award('k10000');if(o.by)oneThrow(++o.by.n)}
/* n zombies killed by the same grenade, or by the flames of the same Molotov */
function oneThrow(n){if(n>4)award('nade5');if(n>7)award('nade8')}
function oneShot(n){if(n>3)award('shot4')}
/* the last zombie of a floor or round has fallen, and nothing has been paid or healed for it yet */
function clearedOne(){
 const q=row();if(S.camp)return saveAch();if(q&&S.round>9&&!q[4])award('clean');
 if(S.M.deep){if(S.p.hp<=10)award('close');if(daresIn(S.log)+(RISKS[S.risk]?1:0)>2)award('dares')}
 saveAch();
}
function beatBoss(){if(S.camp)return;award('boss'+((S.round/5-1)%6+1));if(S.guns.length===1&&S.guns[0].id==='pistol')award('pistol')}
/* as a floor or round begins, after its number has been saved as a best */
function reachedOne(){
 if(S.M.deep){if(S.daily&&S.round>5)award('daily');return}
 if(!MP.pick)return;if(S.round>9)award('hold10');if(S.round>19)award('hold20');if(ACHIEVE.holdall[3].has())award('holdall');
}
function openedAll(){if(!S.M.deep&&MP.pick&&S.power&&Object.keys(DOORS).every(k=>S.open[k]))award('doors')}
/* what older scores and runs prove counts too, quietly */
function pastAch(){
 if(heldAch()===null)ACH.kills=RUNS.filter(goodRun).reduce((n,l)=>n+l.f.reduce((m,q)=>m+count(q[6]),0),0);
 for(const k of ACHKEYS){const m=ACHIEVE[k][3]||{};if(!earned(k)&&(m.has?m.has():m.at&&m.at()[0]>=m.at()[1]))ACH.got[k]=0}
}
/* ---- the list ---- */
const STAR='1818ff7e3c7e6642';
const newsText=()=>'<b>ACHIEVEMENT</b> '+ACHIEVE[NEWS[0].k][1];
function achRow(k){
 const[,n,d,m={}]=ACHIEVE[k],on=earned(k),at=!on&&m.at&&m.at(),t=ACH.got[k],s=on?'Done'+(t?' '+new Date(t).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):''):at?Math.min(...at).toLocaleString()+' of '+at[1].toLocaleString():'';
 return`<div class="run ach${on?' on':''}">${glyph(STAR)}<span><b>${n}</b><small>${d}</small>${s&&`<em>${s}</em>`}</span></div>`}
function achScreen(){
 const part=(g,t)=>`<h2>${t}</h2>${ACHKEYS.filter(k=>ACHIEVE[k][0]===g).map(achRow).join('')}`;
 return`<p>${earnedN()} of ${ACHKEYS.length} done, on this device.</p>${part('','Both modes')}${part('night','Night shift')}${part('classic','Holdout')}`}
const gotNow=()=>{const l=S.got.filter(k=>ACHIEVE[k]);return l.length?`<p class="rec">New achievement${l.length>1?'s':''}: ${l.map(k=>ACHIEVE[k][1]).join(', ')}</p>`:''};
