/* ===== 8b. How to play, one short page for each mode and one for the controls ===== */
let helpOn='';
const HELP={classic:()=>['Holdout',[
  ['Move','by dragging anywhere. Your gun aims, fires and reloads by itself. The farther off a zombie is, the longer it takes to lock on, and some long shots miss, most of all from guns that spray. A sight, a grip or a Headhunter on the gun makes it surer.'],
  ['Windows','are the only way in. Stand right beside a broken one to board it up again and earn points. If a board is missing, a zombie outside can claw you.'],
  ['Points','buy guns, doors, perks and the mystery box. Walk up to one and tap the gold button.'],
  ['Power',`is ${MAPS[CFG.map].power}. Perks and the upgrade bench need it.`],
  ...MAPS[CFG.map].hazard?[MAPS[CFG.map].hazard]:[],
  ['Attachments','for your guns are on the workbench, marked A on the pause map.'],
  ['Keep moving.',MAPS[CFG.map].loop+' Every fifth round is hounds.']]],
 night:()=>['Night shift',[
  ['Go down.','Clear a floor, take one card, then find the way out. Cards make you stronger, one floor at a time.'],
  ['Health','doesn\'t come back by itself. Kills pay cash, and a machine on every second floor sells healing and armor. The workbench beside it sells gun attachments.'],
  ['Bosses','wait on every fifth floor. Beating one heals you fully and takes you somewhere new. The next floor has a bench that upgrades one gun for cash, marked U on the pause map.'],
  ['Daily run:','the same floors and luck for everyone that day, and a card to start with. The first try counts.'],
  ['Dangers','are offered at some stairs: a harder floor for a prize. You can always say no.'],
  ['Rings','on the floor: stand in a glowing one to do its job. Get out of one that zombies spit at.'],
  ['Boards','go up while you stand right beside a window and your gun is quiet. If one is missing, a zombie outside can claw you.'],
  ['Leaving?','Continue on the start screen takes you back to the start of the floor you were on.']]],
 keys:()=>['Controls',[
  ['Touch:','drag to move. Buttons at the bottom throw and swap. A gold one shows up in the other corner when there is something to use: tap it, because dragging from it only moves you.'],
  ['Twin sticks:','turn them on in Settings to aim with your other thumb. Your gun then fires where you point, with no wait to lock on.'],
  ['Keyboard:','WASD to move, E use, G grenade, Q swap, P pause. Arrows also move, or aim with twin sticks.'],
  ['Controller:','left stick to move. On Xbox, A use, X throw, Y swap, Menu pause.']]]};
const helpScreen=()=>{const h=HELP[helpOn||=CFG.mode]();return`<h1>How to play</h1><div class="maps three" role="group" aria-label="Topic">${['night','classic','keys'].map(k=>`<button data-h="${k}" aria-pressed="${k===helpOn}">${HELP[k]()[0]}</button>`).join('')}</div><ul>${h[1].map(([a,b])=>`<li><b>${a}</b> ${b}</li>`).join('')}</ul>${btn('back','Got it')}`};
