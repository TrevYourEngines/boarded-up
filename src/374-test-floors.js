/* ===== 9d. Test floors: unfinished floors to try, from Settings. =====
   What happens here stays in bu_test: the last ten tries, the build and the switch. No score, no run history, no achievement. */
const TRIES=10;
let TEST={build:'typical',warn:false,log:[]};
try{const q=JSON.parse(localStorage.getItem('bu_test'))||{};if(BUILDS_[q.build])TEST.build=q.build;TEST.warn=!!q.warn;if(Array.isArray(q.log))TEST.log=q.log.filter(l=>l&&typeof l==='object'&&BUILDS_[l.build]&&Array.isArray(l.folk)).slice(-TRIES)}catch(e){}
const saveTest=()=>{try{localStorage.setItem('bu_test',JSON.stringify(TEST))}catch(e){}};
function startTest(){CFG.mode='night';newGame(MODES.test);startStand(TEST.build,TEST.warn);camera()}
/* the floor is over: write down how it went */
function endStand(won){
 const T=S.stand;if(!T||T.over)return;T.over=true;const hurt=Object.values(S.log.hurt).reduce((a,b)=>a+b,0);
 TEST.log.push({v:1,at:Date.now(),game:VERSION,build:T.build,warn:T.warn,won,wave:T.wave,secs:Math.round(S.t),waves:T.log,folk:T.folk.map(q=>[q.n,q.gone?q.lostAt+' '+q.wave:'']),hurt:Math.round(hurt),kills:S.kills,theirs:T.theirs,fell:T.fell,gear:T.gear||[],big:T.wave>2?T.big:'',tw:+CFG.twin});
 TEST.log=TEST.log.slice(-TRIES);saveTest();
}
function leaveStand(){endStand(true);sfx('bell');mode='title';deadAt=performance.now();joyEnd();for(const k in keys)keys[k]=false;screen('tested')}
const savedOf=l=>l.folk.filter(q=>!q[1]).length,when=l=>`${l.secs/60|0}:${String(l.secs%60).padStart(2,'0')}`;
const testScreen=()=>`<h1>Test floors</h1><p>Unfinished ideas to try. Nothing here counts toward records, runs or achievements.</p><div class="set trial"><span>Last stand<small>Four people are barricaded in on floor 22. Hold three sides with them for three waves. You can't be everywhere.</small></span></div>
<div class="opt"><b id="l-build">What you carry</b><div role="group" aria-labelledby="l-build">${Object.keys(BUILDS_).map(k=>`<button data-b="${k}" aria-pressed="${k===TEST.build}">${BUILDS_[k].n}</button>`).join('')}</div><p id="bd">${BUILDS_[TEST.build].d}, and $500</p></div>
<button class="set" role="switch" aria-checked="${TEST.warn}" data-a="testwarn"><span>Warn me about the big one<small>A shout and an arrow 5 seconds ahead. When this is off, nobody says a word.</small></span><i></i></button>
${btn('test','Start')}${TEST.log.length?`<div class="tries"><h2>Last tries</h2>${TEST.log.slice(-5).reverse().map(l=>`<p>${l.won?'Held':'Died in wave '+Math.max(1,l.wave)}, ${savedOf(l)} of 4 safe, ${when(l)}, ${BUILDS_[l.build].n.toLowerCase()}</p>`).join('')}</div>${btn('copytests','Copy all tries',1)}`:''}${btn('back','Back',1)}`;
/* the end of a try. The last one in the list is the one just played */
function testedScreen(){
 const l=TEST.log[TEST.log.length-1],n=savedOf(l);
 return`<h1>${l.won?n>3?'Everyone lives':n?'The room holds':'You held it alone':'You died'}</h1><p>${l.won?n?`${n} of 4 people stay behind, alive.`:'Nobody is left to stay behind.':`In wave ${Math.max(1,l.wave)}, with ${n} of 4 people still there.`}</p>
<div class="fates">${l.folk.map(([m,w])=>`<p class="${w?'lost':'safe'}"><b>${m}</b> ${w?'taken at the '+w.replace(' ',', wave '):'safe'}</p>`).join('')}</div><div class="st"><span>Time</span><b>${when(l)}</b><span>Health lost</span><b>${l.hurt}</b><span>Your kills</span><b>${l.kills-l.theirs}</b><span>Their kills</span><b>${l.theirs}</b><span>Sides broken</span><b>${l.fell}</b></div>
<p class="best">Later this could change the tower: people you save would help on the roof, and the ones you lose would turn up in the labs.</p>${btn('test','Try again')}<div class="two">${btn('copytest','Copy result',1)}${btn('tests','Test floors',1)}</div>${btn('quit','Main menu',1)}`}
const tryText=l=>`Last stand, ${BUILDS_[l.build].n.toLowerCase()} build, big one ${l.warn?'announced':'not announced'}. ${l.won?'Held':'Died in wave '+Math.max(1,l.wave)}, ${savedOf(l)} of 4 safe, ${when(l)}, ${l.tw?'twin sticks':'one stick'}.
Waves (seconds, people left): ${l.waves.map(q=>q.join(' s, ')).join(' / ')||'none finished'}. Lost: ${l.folk.filter(q=>q[1]).map(q=>q[0]+' '+q[1]).join(', ')||'nobody'}.
Upgrades: ${l.gear.join(', ')||'none'}. Big one came from: ${l.big||'not yet'}. Sides broken: ${l.fell}. Health lost: ${l.hurt}. Kills: you ${l.kills-l.theirs}, they ${l.theirs}.`;
const testText=all=>'Boarded Up '+VERSION+', test floor\n\n'+(all?TEST.log.slice().reverse():TEST.log.slice(-1)).map(tryText).join('\n\n');
/* the buttons of both screens. True when it was one of them */
function testTap(b,a){
 if(b.dataset.b){TEST.build=b.dataset.b;saveTest();for(const q of b.parentNode.children)q.setAttribute('aria-pressed',q===b);$('bd').textContent=BUILDS_[TEST.build].d+', and $500';sfx('step');return true}
 if(a==='testwarn'){TEST.warn=!TEST.warn;b.setAttribute('aria-checked',TEST.warn);saveTest();return true}
 if(a==='copytest'||a==='copytests'){copyText(testText(a==='copytests'),ok=>{b.textContent=ok?'Copied':'Copying is blocked here'});return true}
 if(a==='tests'){if(S.stand){mode='title';CFG.mode='night';newGame()}upTo='settings';screen('tests');return true}
 if(a==='test'||a==='start'&&S.stand){enter(startTest);return true}
 return false;
}
