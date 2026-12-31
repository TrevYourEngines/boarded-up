/* ===== 8b. How to play, one short page for each mode and one for the controls ===== */
let helpOn='';
const HELPSPRINT=['Red eyes','mean a zombie that runs faster than you. You hear it screech when it arrives. It has half the health of the others, so turn around and shoot it first.'];
const HELPARMOR=['Armor','is a blue vest and helmet that a few soldiers and guards wear. It stops headshots and takes the first hits, then breaks. Fire, steam and electricity go through it.'];
const HELP={classic:()=>['Holdout',[
  ['Move','by dragging anywhere. Your gun aims, fires and reloads by itself. It is slower to aim at a zombie far away, and some long shots miss. A Sight, a Steady grip or a Headhunter on the gun helps with both.'],
  ['Windows','are the only way in. Stand right beside one with boards missing to put them back and earn points. If a board is missing, a zombie outside can claw you.'],
  ['Points','buy guns, doors, perks and the mystery box. Walk up to one and tap the gold button.'],
  ['The power switch',`is ${MAPS[CFG.map].power}. Until you turn it on, the upgrade bench and most perks don't work.`],
  ...MAPS[CFG.map].hazard?[MAPS[CFG.map].hazard]:[],
  ['Attachments','for your guns are on the workbench, marked A on the pause map.'],
  ...MAPS[CFG.map].types.some(k=>PLATE.odds[k])?[HELPARMOR]:[],HELPSPRINT,
  ['Keep moving.',MAPS[CFG.map].loop+' In every fifth round only hounds come.']]],
 night:()=>['Night shift',[
  ['Go down.','Clear a floor, take one card, then find the way out. Cards make you stronger, one floor at a time.'],
  ['Health','doesn\'t come back by itself. Kills pay cash, and most floors sell something for it: healing, body armor or gun attachments. The card screen says what the next floor has, and the pause map shows where it is.'],
  ['Bosses','wait on every fifth floor. Beating one heals you fully and takes you somewhere new. The next floor has a bench that upgrades one gun for cash, marked U on the pause map. From the tower on, it can upgrade the same gun a second time. The boss\'s floor also has a locked door, and its key hangs on a hook on one of the four floors before it.'],
  ['Harder floors','are offered at some stairs. Each one says what makes it harder and what you win for clearing it. You can always pick a normal floor instead.'],
  ['Rings:','stand in one beside a valve, a safe or a radio until it fills up. If one appears under you, something is about to land there, so move.'],
  ['Test tubes','in the labs block your way and your shots. One that lights up bursts two seconds later. Shoot what is inside before that, and each hit counts double.'],
  HELPARMOR,HELPSPRINT,
  ['Boards','go back up while you stand right beside a window and your gun has nothing to shoot at. If a board is missing, a zombie outside can claw you.'],
  ['Leaving?','Tap Night shift on the start screen, then Continue. It takes you back to the start of the floor you were on.']]],
 dawn:()=>['Daybreak',[
  ['Get there.','The first night is four floors, from the hotel to an old hospital. Take what you can find on the way. There is no money.'],
  ['Search','by standing still for two seconds beside anything with a blinking light. Your gun is silent while you do. Every blinking light holds something, and nothing else does.'],
  ['By day','you pick up to three jobs. Walk up to anything with a sign over it, or use the plan on the table, which also shows the rooms you can still open. Food goes every morning, and one food feeds two people.'],
  ['By night','one person goes out while the others stay in. Pick the place on the map. Its icon shows what it holds most of. Every trip starts on floor 1, and a boss waits on floor 5. Ammo you find can be fired at once. Go home from any stairs, or go deeper with more to lose.'],
  ['Find people.','The morning tells you when somebody is alive out there, and on which floor. Clear that floor with them alive, then ask them home. Everybody is good at something, and everybody eats.'],
  ['Attacks','come by chance, at the end of a night. The screen for tonight shows the risk: it grows every night and with every floor you walk, and starts over after an attack. Help anybody who goes down within 20 seconds.'],
  ['The way out','is a radio. The tower opens on day 5, and the radio on its third floor takes 2 fuel. A pilot answers and needs 10 days. Until then every attack is bigger. On the last night nobody goes out, five waves come at every window, and the helicopter lands at sunrise.'],
  ['If you die','on a trip, that person is gone, and you carry on as somebody else. Their pack stays where they fell.']]],
 keys:()=>['Controls',[
  ['Touch:','drag to move. Buttons at the bottom throw and swap. When there is something to use, a gold button shows up in the other corner. Tap it: if your finger slides, you move instead.'],
  ['Twin sticks:','turn them on in Settings to aim with your other thumb. Your gun then fires where you point, right away.'],
  ['Mouse:','click a zombie to shoot it, or hold the button to keep firing. Right click throws a grenade at the cursor. The wheel swaps guns. Turn it off in Settings if you want auto aim.'],
  ['Keyboard:',`${['up','left','down','right'].map(keyName).join(' ')} to move, ${keyName('gun1')} and ${keyName('gun2')} pick a gun, ${keyName('nade')} grenade, ${keyName('reload')} reload, ${keyName('use')} use, ${keyName('pause')} or Esc pause. Arrows also move, or aim with twin sticks. Change the keys in Settings, under Mouse and keyboard. Auto reload can be turned off there too, and then only an empty gun reloads by itself.`],
  ['Controller:','left stick to move. On Xbox, A use, X throw, Y swap, Menu pause.']]]};
const helpScreen=()=>{const h=HELP[helpOn||=S&&S.camp?'dawn':CFG.mode]();return`<h1>How to play</h1><div class="maps tabs" role="group" aria-label="Topic">${['night','dawn','classic','keys'].map(k=>`<button data-h="${k}" aria-pressed="${k===helpOn}">${HELP[k]()[0]}</button>`).join('')}</div><ul>${h[1].map(([a,b])=>`<li><b>${a}</b> ${b}</li>`).join('')}</ul>${btn('back','Got it')}`};
