/* ===== 5c2. Choose your danger. At the stairs before some floors you can take a harder floor for a prize. =====
   Each one makes the floor harder in its own way and pays when the last zombie falls. A floor with a danger has no
   activity, so there is one thing to think about at a time. The plain way down is always on offer.
   The prize is named before you choose, and it never comes from chance: what it says is what you get. */
const RISKS={
 lights:{n:'Lights out',more:1.25,d:()=>'The lights are off, so you see and shoot only a few steps. 25% more zombies.',p:()=>'Two cards instead of one',c:'#8fd4ff',i:'3c7e5a7e3c183c18',pay(){S.extra=1}},
 full:{n:'Full house',more:1.5,d:()=>'50% more zombies than usual.',p:()=>'$'+fullPay()+' in cash',c:'#ffd257',i:'66ff66006666ff66',pay(){const c=fullPay();S.points+=c;S.earned+=c}},
 dogs:{n:'Hound night',d:()=>'On top of the zombies, '+houndsDue(S.round+1)+' hounds come one by one.',p:()=>'40 health',c:'#7de08a',i:'a5ffdbff7e3c1800',pay(){heal(40)}},
 fast:{n:'Wide awake',more:1.2,d:()=>'20% more zombies, and all of them are 20% faster.',p:()=>'Body armor and two free rerolls',c:'#ff8a5a',i:'0c183060fe0c1830',pay(){S.armor=2;S.rolls+=2}}};
/* S.round only moves up when a fight begins, so at the stairs the floor being chosen is the next one */
const fullPay=()=>100+20*(S.phase==='fight'?S.round:S.round+1);
const houndsDue=r=>5+(r/3|0);
const lightsOut=()=>S.risk==='lights'&&!S.power;
/* two dangers to choose from, or nothing. Never before a boss, hounds, or the first two floors of a place */
function riskHand(){
 const r=S.round+1,q=((r-1)%25)/5|0;if(r<3||r%5<3||S.M.hounds(r)||rnd()>.75)return null;
 /* the woods have their own dark, and the train's lamps are part of its walls. Health is no prize to someone unhurt */
 const l=Object.keys(RISKS).filter(k=>!(k==='lights'&&(q===2||q===3))&&!(k==='dogs'&&S.p.maxHp-S.p.hp<20)&&!(k==='fast'&&S.armor>1));while(l.length>2)l.splice(ri(l.length),1);return l;
}
/* on the stairs. Asks once, then goes down */
function takeStairs(){
 settleRescue();S.risk='';const l=dealt('risk'+S.round,riskHand);if(!l)return goDown();
 S.risks=l;mode='risk';joyEnd();for(const k in keys)keys[k]=false;screen('risk');sfx('radio');
}
function goDown(){descend();if(S.paid){float(S.p.x,S.p.y-34,S.paid,'#7dffa0',1);S.paid=''}}
function takeRisk(k){if(mode!=='risk')return;S.risk=RISKS[k]&&S.risks.includes(k)?k:'';mode='play';screen();acc=0;goDown()}
/* the floor itself, once it is laid out */
function settleRisk(){S.dogs=0;S.dogT=5;if(!RISKS[S.risk])S.risk='';if(S.risk==='lights'){S.power=false;bg(0);light(0)}}
function startRisk(){if(S.risk==='dogs')S.dogs=houndsDue(S.round)}
/* a hound that finds no room to appear is let go, so the floor can always end */
function stepRisk(dt){if(S.dogs>0&&S.phase==='fight'&&(S.dogT-=dt)<=0){spawnHound();S.dogs--;S.dogT=4}}
/* runs before the phase leaves the fight, so fullPay still means this floor */
function payRisk(){
 const K=RISKS[S.risk];if(!K)return;S.phase='fight';const t=K.p(),q=row();K.pay();if(S.risk==='lights'){S.power=true;S.powT=1.2;sfx('hum')}else sfx('buy');
 float(S.p.x,S.p.y-48,t.toUpperCase(),K.c,1);if(q)q[10]='!'+S.risk+'+'+Math.round(q[2]);
}
const riskCard=k=>{const K=RISKS[k];return`<button class="card" data-c="${k}" aria-pressed="false" style="--c:${K.c}">${glyph(K.i)}<span><b>${K.n}</b>${K.d()}<em>Prize: ${K.p()}</em></span></button>`};
const riskScreen=()=>`<h1>Choose the next floor</h1><p class="have">A harder floor pays its prize when you clear it.</p>${S.risks.map(riskCard).join('')}<button class="card" data-c="none" aria-pressed="false" style="--c:#c9c5b4">${glyph('0808087f3e1c0800')}<span><b>Normal floor</b>No extra danger, and no prize.</span></button><div class="take" id="take"></div>`;
function riskBar(){for(const b of document.querySelectorAll('#ov [data-c]'))b.setAttribute('aria-pressed',b.dataset.c===sel);$('take').innerHTML=`<button class="go f-wood" data-a="take"${sel?'':' disabled'}>${sel?'Confirm: '+(RISKS[sel]?RISKS[sel].n:'normal floor'):'Pick a floor'}</button>`}
