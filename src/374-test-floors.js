/* ===== 9d. Test floors: unfinished floors to try, from Settings. =====
   What happens here stays in bu_test: the last ten tries, the floor and the build. No score, no run history, no achievement. */
const TRIES=10,KITS={light:'Light',typical:'Typical',strong:'Strong'};
let TEST={floor:0,build:'typical',any:false,log:[]};
try{const q=JSON.parse(localStorage.getItem('bu_test'))||{};if(KITS[q.build])TEST.build=q.build;if(PAIRS_[q.floor])TEST.floor=q.floor;TEST.any=!!q.any;if(Array.isArray(q.log))TEST.log=q.log.filter(l=>l&&l.v===2&&PAIRS_[l.floor]&&KITS[l.build]&&Array.isArray(l.folk)&&l.folk.length===2).slice(-TRIES)}catch(e){}
const saveTest=()=>{try{localStorage.setItem('bu_test',JSON.stringify(TEST))}catch(e){}};
function startTest(){CFG.mode='night';newGame(MODES.test);startPair(TEST.floor,TEST.build,TEST.any);camera()}
/* the floor is over: write down how it went */
function endTest(won){
 const P=S.pair;if(!P||P.done)return;P.done=true;
 TEST.log.push({v:2,at:Date.now(),game:VERSION,floor:P.n,build:P.build,any:!!P.any,won,secs:Math.round(P.fight),folk:P.folk.map(q=>q.dead?q.at:-1),hp:P.folk.map(q=>Math.max(0,Math.round(100*q.hp/q.max))),near:Math.round(100*P.near/Math.max(1,P.fight)),hurt:Math.round(Object.values(S.log.hurt).reduce((a,b)=>a+b,0)),kills:S.kills,theirs:P.theirs,tw:+CFG.twin});
 TEST.log=TEST.log.slice(-TRIES);saveTest();
}
function leaveTest(){endTest(true);sfx('bell');mode='title';deadAt=performance.now();joyEnd();for(const k in keys)keys[k]=false;screen('tested')}
const savedOf=l=>l.folk.filter(q=>q<0).length,when=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`,floorOf=n=>MAPS[PAIRS_[n].k].name;
const kitLine=()=>{const K=PAIRS_[TEST.floor];return`Floor ${K.r}. You carry: ${K[TEST.build][0]}.`};
const testScreen=()=>`<h1>Test floors</h1><p>Unfinished ideas to try. Nothing here counts toward records, runs or achievements.</p><div class="set trial"><span>Two survivors<small>One guards a window, and a wounded friend sits in the corner. Stay close, or leave them to it and clear the floor.</small></span></div>
<div class="opt"><b id="l-floor">Floor</b><div role="group" aria-labelledby="l-floor">${PAIRS_.map((K,i)=>`<button data-f="${i}" aria-pressed="${i===TEST.floor}">${floorOf(i)}</button>`).join('')}</div></div>
<div class="opt"><b id="l-build">Your guns</b><div role="group" aria-labelledby="l-build">${Object.keys(KITS).map(k=>`<button data-b="${k}" aria-pressed="${k===TEST.build}">${KITS[k]}</button>`).join('')}</div><p id="bd">${kitLine()}</p></div>
<button class="set" role="switch" aria-checked="${TEST.any}" data-a="testany"><span>Any zombie can attack them<small>Off: only the ones from their window, or any that bump into them. On: every zombie goes for whoever is nearest, you or them.</small></span><i></i></button>
${btn('test','Start')}${TEST.log.length?`<div class="tries"><h2>Last tries</h2>${TEST.log.slice(-5).reverse().map(l=>`<p>${floorOf(l.floor)}, ${KITS[l.build].toLowerCase()}${l.any?', any zombie':''}: ${l.won?['both died','one lived','both lived'][savedOf(l)]:'you died'}, ${when(l.secs)}</p>`).join('')}</div>${btn('copytests','Copy all tries',1)}`:''}${btn('back','Back',1)}`;
/* the end of a try. The last one in the list is the one just played */
function testedScreen(){
 const l=TEST.log[TEST.log.length-1],n=savedOf(l),K=PAIRS_[l.floor];
 return`<h1>${l.won?['Nobody left','One of them lives','Both of them live'][n]:'You died'}</h1><p>${floorOf(l.floor)}, floor ${K.r}</p>
<div class="fates">${K.who.map((m,i)=>`<p class="${l.folk[i]<0?'safe':'lost'}"><b>${m}</b> ${l.folk[i]<0?l.won?'lived':'was still alive':'died after '+when(l.folk[i])}</p>`).join('')}</div><div class="st"><span>Time</span><b>${when(l.secs)}</b><span>Time near them</span><b>${l.near}%</b><span>Health lost</span><b>${l.hurt}</b><span>Your kills</span><b>${l.kills-l.theirs}</b><span>Their kills</span><b>${l.theirs}</b></div>
<p class="best">${l.won?['In a real run you would leave with nothing.','In a real run you would get cash.','In a real run you would get an attachment.'][n]:'In a real run this would be the end.'}</p>${btn('test','Try again')}<div class="two">${btn('copytest','Copy result',1)}${btn('tests','Test floors',1)}</div>${btn('quit','Main menu',1)}`}
const tryText=l=>`Two survivors, ${floorOf(l.floor)} (floor ${PAIRS_[l.floor].r}), ${KITS[l.build].toLowerCase()} guns, ${l.any?'any zombie':'only their window\'s zombies'} could attack them. ${l.won?'Cleared':'Died'} after ${when(l.secs)}, ${l.tw?'twin sticks':'one stick'}.
${PAIRS_[l.floor].who.map((m,i)=>`${m} (${i?'wounded':'guard'}) ${l.folk[i]<0?'lived with '+l.hp[i]+'% health':'died after '+when(l.folk[i])}`).join(', ')}.
Time near them: ${l.near}%. Health lost: ${l.hurt}. Kills: you ${l.kills-l.theirs}, they ${l.theirs}.`;
const testText=all=>'Boarded Up '+VERSION+', test floor\n\n'+(all?TEST.log.slice().reverse():TEST.log.slice(-1)).map(tryText).join('\n\n');
/* the buttons of both screens. True when it was one of them */
function testTap(b,a){
 if(b.dataset.b||b.dataset.f){if(b.dataset.b)TEST.build=b.dataset.b;else TEST.floor=+b.dataset.f;saveTest();for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);$('bd').textContent=kitLine();sfx('step');return true}
 if(a==='testany'){TEST.any=!TEST.any;b.setAttribute('aria-checked',TEST.any);saveTest();return true}
 if(a==='copytest'||a==='copytests'){copyText(testText(a==='copytests'),ok=>{b.textContent=ok?'Copied':'Copying is blocked here'});return true}
 if(a==='tests'){if(S.M.test){mode='title';CFG.mode='night';newGame()}upTo='settings';screen('tests');return true}
 if(a==='test'||a==='start'&&S.M.test){enter(startTest);return true}
 return false;
}
