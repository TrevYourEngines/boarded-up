# Design rules

These are the choices behind the game. Change them on purpose, not by accident.

## House style

Check every change against this list. The sections below give the reasons and the exceptions. If you change a rule there, change it here too.

When two rules pull apart, this order decides: the player can read the fight, then the place is believable, then it is pretty.

### Art

- Everything is seen from above at a slant, from the south. Show the top and a little of the front.
- Size things against the survivor. Beds, cars, doors and guns are close to true size.
- Give solid things depth: a lit top edge, a dark lower edge and a shadow. Nothing solid looks like a sticker.
- Every object stands where a person would put it and faces whoever uses it.
- Nothing leads nowhere. Carpets, tracks, creeks, pipes and roads run on to something or off the map.
- Fences, walls and rails are continuous lines, with diagonals where the ground curves.
- What you can walk over looks flat. What blocks you looks solid. If a player could wonder, change it.
- Light has one source and the shape of what it passes through. Keep it small.
- Fire, water and fans move quietly, and less with Reduce motion on.
- One pixel size for everything in play.
- A thing keeps its look, side and scale from map to map and mode to mode.

### Words

- Plain words and numbers: "50% more zombies".
- Say what helps with this choice, and nothing a picture or number beside it already says.
- Prices are lines with have and need, "3/11".
- If something can't be done, say why on the screen.
- People in Daybreak talk tired and blunt.

### Screens and controls

- One thumb is enough, and nothing important sits under it.
- The same readout sits in the same place in every mode.
- A stray tap never spends, picks or ends anything.
- Few buttons on each screen. The game decides what the player doesn't need to.

### Fairness

- Standing still must not win, and neither must running in circles.
- A red mark shows the full reach of the hit.
- Nothing appears next to you out of nowhere.
- A person or a full pack is never something to miss. A hidden key may be.
- No gun or attachment is lost without warning.
- A new gun, card or zombie does something no other does.
- Harder means new situations, not zombies that soak up bullets. Armor on a few soldiers and guards is the one exception, and it breaks.

### Before release

- Is the same flaw in another level or mode?
- Did you look at it at phone size, in the game?
- Does it add a word, a button or a choice that could go?

## All modes

- One thumb is enough. The gun aims and fires by itself, and twin sticks are an option.
- On a computer the mouse aims and a click fires, because people expect that there (`src/322-mouse.js`). Like twin sticks it has no wait and no wide shots, since the aim is your own. The gun never fires by itself while the mouse is in use. A finger or a controller switches back, and a setting brings back auto aim. Auto reload can be turned off there too. An empty gun still reloads, and the setting only counts with a mouse or keyboard, because touch and controllers have no reload button.
- Keys follow what other shooters use, and every one can be changed (`src/375-keys.js`). Whatever only matters with a mouse or keyboard goes on that screen, not in the main list of settings. The arrows and Escape always work, so nobody can lock themselves out.
- Auto aim is the easy way to play, so it pays for it (`src/325-lock-on.js`). The gun turns at one and a half turns a second until the zombie is in the torch beam, 35 degrees to each side, so one behind you costs about a third of a second. Then comes a moment to lock on, and a few shots go wide, both only from a distance. Each attachment has one job: a grip speeds up the turn by half, a sight takes away half of the wait and the misses, and a long gun's second sight takes the rest. Headhunter is only for headshots. By hand there is no turn to speed up, so a grip fires 10% faster there. Twin sticks have neither, because a thumb misses by itself. How often a gun misses is its character: a Magnum or a rifle that fires slowly almost never does, and the guns that spray do it most (`wild` in `src/010-maps.js`). So a small gun always keeps some of its misses. Compare the two with `tests/aimsim.js`.
- Apart from that, character looks and settings never change the rules, so scores stay comparable. There are no difficulty levels.
- Armor is the only thing a zombie wears that changes a rule, and it always looks the same: a steel blue vest and helmet, the blue of the player's own. A quarter of the soldiers and guards wear it from round or floor 5 on, never more than 8% of a place's zombies, and places without soldiers or guards have none (`src/171-zombie-armor.js`). It follows the player's rule: it takes the hits first, then breaks, and fire, steam and electricity go through. While it holds there are no headshots. Someone in armor never spits.
- Sprinters are there so that walking away is not always an answer. One runs at 4.2 squares a second and you at 3.6. Because of that it has half the health, a hit of 25 instead of 40, red eyes and a screech as it arrives. About 6% from round or floor 4 on, never more than two at once, never in armor and never a spitter (`src/173-sprinters.js`). The runner with the cash box runs the same way but keeps yellow eyes, because it never attacks.
- A reload that has started is never cancelled.
- An unfinished run is kept from the start of its floor or round, never from the middle of a fight. Death ends it for good.
- When a new gun replaces one, the player chooses which.
- Every gun's upgrade is the same, except the Bolt Rifle's, which also doubles its pace and shoots through everything. It is slow on purpose until then.
- The Magnum is the headshot gun and the Nail Gun is the one that slows a crowd. Neither slows or stops a boss, and neither comes out of Loaded dice, because they would lower its odds of a strong gun. A new gun must do something no other gun does.
- The Arc Blaster is far ahead of the other guns. It is the rare prize.
- You board up a window only from right beside it. A zombie there claws through once a board is missing, and its arm reaches as far as you do, so boarding up in its face costs health. It swings for less than a zombie in the room does, and it isn't tearing while it swings.
- In the bowling alley the zombies come in where the pins stand. The pins fall over when someone walks into them, but they are decoration: they block nobody and stop no shot.
- Rooms should differ from each other in shape. Avoid levels that feel like one big square.

## Art

- Every place has zombies of its own, dressed for it, next to a few ordinary ones (`types` on each map). An outfit is looks only: it never makes a zombie faster, tougher or harder to hit, and a short one is as easy to hit as a tall one. So no outfit may look like protection.
- Acid, brine and hot coal leave a small dull spot on the floor when they are gone, for the rest of the floor, 40 at most. It has no glow and no clear edge, so nobody takes it for something to step out of, and Blood off doesn't change it (`etch` in `src/200-bosses.js`).
- Blood shows what happened and never what to do. It follows the shot, it is darker than any warning mark, lies flat under everybody and dries within 26 seconds. Fire, steam, electricity and armor draw none. Blood in Settings turns all of it off (`src/172-blood.js`).
- You look down on every room from the south, at a slant. Furniture shows its top and a little of its south side, at the size a person would need, and its doors and locks face whoever uses it, not the camera (`src/116-furniture.js`). What looks solid stays on the tiles that block you, so a chair is tucked in, not standing loose.
- A container is what people in that place would keep things in, and it stays recognizable from shut to searched. It shows its top and its front, which faces you because you open it from there (`src/309-containers.js`). Machines, benches and floor jobs follow the same rule (`src/312-machines.js`).
- What hangs on a wall has depth: a lit edge at the top, a dark one at the bottom, and a shadow on the wall.
- A room should make sense as a place. Carpets, tracks and creeks lead somewhere: they line up with the doors and stairs they serve, end at a doorway, and never run into a wall. Two floors meet at the wall's edge, with no strip or line across the doorway. A place people walk into from the street has a front door, set with `front` on its map. The far wall shows its inside, the side walls a panelled strip, and the wall nearest to you its outside.
- What lies outside the walls belongs to the place, and keeps its side. You always walk up the map, so a river on the right stays on the right on every floor of that place. A phone shows about four squares to each side of you, so anything worth seeing touches the wall or stands within two squares of it. It never looks like a way out, and zombies need a clear or broken way to each window.
- A fence is one line, not a row of tiles. `src/092-fences.js` works it out from the map: pickets always stand upright, corners and steps become diagonals, and it ends in a post at every opening. A railway is one line too: it comes from somewhere, leaves somewhere, and bends to go through doorways (`src/105-tracks.js`).
- A round room's wall runs diagonally across the steps in its tiles (`src/128-slants.js`). It is drawing only, so you can stop up to half a tile short of it. A roof has no walls or windows, only a ledge with gaps: list its rooms in `sky` (`src/129-roof-edge.js`).
- Keep the floor readable. Something you walk over must not look like something you'd bump into, so no pipes, ducts, cables or heaps across a floor. A machine stands on its own. Tracks, rugs, drains and puddles are fine because everyone knows them as flat.
- Decoration never blocks movement.
- Fire burns, fans turn and machine lights blink, but quietly: small, slow, and only at the thing itself. What moves fast should be what can hurt you. With Reduce motion on, fires slow down and the rest stands still.

## Words

- Say what a thing does in plain words and give amounts as numbers: "50% more zombies", never "half again as many". Say what it costs you too. A hand of three cards should fit an upright phone without scrolling, so keep a card to about five lines.
- Keep menus short: say what helps with the choice on that screen, and leave out what a number or picture beside it already says.
- A price shows a line for each thing it takes, with what you have and what it needs, "3/11", red until there is enough.

## Holdout

- Night shift is the standard mode. Holdout is the other one: one place, round after round, with nothing in between.
- It has one map for each place Night shift goes through. All five work the same way: loops, doors you buy as you go, and no dead ends. A map gets more than one floor only where the place calls for it, so the hotel has two and the tower three.
- Each map after the hotel has one mild hazard, and the power tames it. The hazard must not make a map harder than the hotel: check with `tests/holdsim.js`.
- Leave out what only makes it harder: no spitters, no bosses, and boards go up even while you shoot.
- Zombies are seen on the stairs for the whole flight, and can be shot there. Nothing may appear next to you out of nowhere. With bots it changed nothing: the hotel and the tower end at the same round as before.

## Attachments

- What is fitted shows on the gun, in dark metal with one small spot of color each, at the same pixel size as everything else. A new gun needs its parts placed in `src/042-gun-parts.js`.
- Long guns take two sights, one after the other: a holo sight, then an ACOG that replaces it (the Semi-Auto, the Assault Rifle and the Light Machine Gun). The Bolt Rifle already has a small scope, so it gets a scope and then a long scope. Each adds 30% of the gun's own range, because a computer's screen shows farther than a phone's. The second one costs half as much again. Shotguns and small guns take one slim red dot, so short range stays what makes them short. Fog and darkness limit the second sight like the first.
- A grip halves the spread, or makes an accurate gun fire 15% faster, and helps with the aim as described above. The Arc Blaster takes no grip, and the Magnum no longer magazine. A double mag needs a magazine to double, so the Magnum and the Pump Shotgun can't have one.
- They are Night shift's five gun mods, for sale at a workbench in both modes. One goes on one gun, stays there, and is lost with that gun. Say so before a swap. From the tower on, only the bench sells a second Extended mag and a fourth Headhunter, at half as much again, because by then cash has little else to go on.
- The game waits while the shop is open. Buying takes a pick and then a Buy tap, like cards. You choose the gun first, and Leave is always beside Buy.

## Daybreak

- It opens with a short scene that says how you got to the hotel, who is on the radio and where you are going. The first night's four floors already use the rules of the rest: a pack, blinking containers, nothing to buy. Rules that change halfway punish whoever learned the first ones.
- Every night is a choice between staying and going out, made on a map. Each of the five places holds mostly one thing and a little of the rest: the hotel food, the flooded under and the tower scrap, the woods fuel, the train ammo. Ammo stays with the train alone, because it is the hardest place. The icon on the map says which.
- Every trip starts on floor 1, so a boss means five floors in a row with one health bar, one pack and the ammo you brought. A floor gives its card the first time only, and holds 1 less each time it is cleared, never less than 1, until some days have passed. That way going back is never worthless and never the best plan. Every place gets one floor harder each three days.
- Food has to stay a reason to go out. A container holds one food at most, the hotel has one or two of them on a floor, and other places seldom have any, so five floors of the hotel bring about 7 food. Three people eat 2 a day, or 1 with the second stove. Until 1.41 it was 16, and nobody was ever short. In every place, side finds lean away from what the house has 8 or more of. `CAMP='{"food":.3}' node tests/daybreaksim.js` tries other numbers, and prints how much food there is each morning.
- There is no cash, not on the first night either. Food, scrap, ammo and fuel are the only things that count, and the screen for tonight shows what each choice costs before anything is spent.
- Only a few containers on a floor are worth searching, and each has a small light that blinks until it is empty. Never make a player try every cupboard. Searching takes two seconds of standing still, and the gun is silent meanwhile, so it is a risk in a fight.
- A cleared floor stays quiet for 20 seconds. After that zombies come in two at a time, so greed has a price but no clock on the screen.
- Going home keeps everything, every card of the trip too, for good, so a deeper trip makes a stronger person. Until 1.44.1 one card had to be left behind, which was one more screen and felt like a punishment. With bots it changed nothing: 12 of 42 runs won before and after. If it gets too easy, make the zombies tougher (`CAMP.tough`). Dying out there costs the person and leaves the pack where it fell, once, for whoever goes back.
- A full pack must lead to a choice, never to a guess. Searching with a full pack opens it, every kind says what home has, and the stairs give one sentence of advice with the most pressing reason first.
- The pack's screen shows the pack above and what lies here below, in one column for each kind, so a thing goes down when it is dropped and up when it is taken. Nothing changes place while you tap. A search that finds no room opens it with the new thing picked, and one tap on something in the pack swaps the two. Whatever stays behind can be had again: next to it, the use button offers it for as long as you are on the floor.
- What a card says something costs is what it costs. Owen makes every build 1 scrap cheaper and Marta makes boards free for the whole house, whoever does the work, and only while they live.
- People are found, never given. The morning says when somebody is alive on a floor of the hotel or the flooded under, for three nights or so. They hold a window there, they can die, and they come home only if you ask. The floor's title says somebody is there, and a mark with their name stays on the screen until they leave or die, over them or at the edge: a person is never something to miss, unlike a key. They walk out by themselves instead of following you, so finding one doesn't turn the rest of the trip into guard duty. Whoever dies out there is gone for good and drops the gun they would have brought, never more, so a dead survivor is never worth more than a living one. The house holds six. Each has one simple trait and a gun, eats, holds a window of their own in an attack, and is somebody to carry on as.
- What the house has can be seen in the house: a tin on the shelf for each food, a can by the generator for each fuel.
- The story is told by people who walk and talk in the room, in scenes under a minute with Skip always there. An ordinary morning gets no scene. Nothing in a scene may matter to the rules.
- People in Daybreak talk tired and blunt: short lines that say what they mean. No speeches, no jokes to fill a silence, no swearing, and nobody explains what the player can see. A man in a red scarf knocked in the first week and Marta didn't open, so the story is about doors: she opens for you, tells you about him around day 4, and leaves the door open when the helicopter comes. Who you are stays open. Any line can go missing when its speaker is dead, so a scene has to make sense without it.
- The day is one list of jobs for the whole house, with a pick for each person, three at most. The game decides who does what, so the player decides what, not who.
- A job is picked at the thing it is about: walk up to the generator, the stove, the press, a broken window. A sign floats over each, gold when there is enough scrap, grey when there isn't, green once picked. The plan on the table is the same house from above with the same signs, so nothing has to be learned twice. It shows locked rooms from the first day, with what they give and what opens them.
- A gun is never thrown away. Everybody carries the pistol and one more, the others hang on the rack, and attachments move to the gun that is taken up. A dead person's guns wait with their pack.
- An attack comes by chance at the end of a night, once whoever was out is home, and never takes the place of a trip. The risk is always shown in percent before the choice: 6% more each night and 3% for each floor walked, 90% at most, and the night after an attack is quiet. The luck of a night is drawn in the morning and saved, so loading again changes nothing. A scene opens each attack. There is no attack on a night somebody died. The house keeps what the attack leaves outside: 2 ammo and 2 scrap.
- Light is part of the house. A room that was opened stays open and lit, and nobody is asked to turn it down at night. Fuel is spent once, on opening rooms, and after that on grenades.
- The house is a house: seven rooms of different sizes around a hall, with two ways out of every room that is open, and windows on every side. Nobody should be able to hold it from one spot. Each of the three waves of an attack comes mostly through two rooms, named on the screen, and never the same two again in the next wave.
- The others fight. They leave their window for a zombie inside, step back from claws, help up whoever is down and shoot with the gun they own, and they take the best one nobody picked by themselves, every morning and whenever you change yours. You only ever choose the gun of whoever goes out, from every gun in the house. With bots they get about a third of the kills. The number of zombies follows the number of people, 10 for each, and they come faster too, so a full house is safer and never idle. If you stand still, the others lose people.
- The sun coming up is the reward for an attack: seven seconds from night to gold, and a golden day after it. The lamps and your torch fade while the sun rises, and the last moment of the sunrise has exactly the light of the golden day, so nothing jumps. The sun stands in one place, so only windows that face it put light on the floor, close by and in the shape of the panes or the gaps between boards. The open front door lets in one plain beam as wide as the doorway, from the step on, and bands of it when it is boarded. Long beams from every window looked fake.
- At home nobody dies at once. Somebody who goes down can be helped up for 20 seconds, and if it is you, you carry on as somebody else.
- Ammo found on a trip can be fired at once. It takes room in the pack until a reload needs it, and whatever is left comes home. Holding nine ammo and one magazine made no sense to anybody.
- The pistol never runs out, so being out of ammo is bad and never hopeless.
- Zombie health stops growing at about Night shift floor 20, because no later gun comes along here.
- It can be won. The tower stands on the map from the first day with a light on its mast, so the goal is in sight long before it opens on day 5. The radio is on its third floor, so the way out never asks for a boss: the Watchman on floor 5 is there for whoever wants a card more. The 2 fuel come along by themselves when the house has them, because forgetting them would only be a wasted night.
- The call starts a countdown of 10 days, so the length of a run is the player's to choose: earlier is shorter, later is stronger. A run ends near night 16 or 17. The countdown shows every morning, and the pilot calls halfway and on the last day. Each day adds a little to every attack.
- The last night has no trip, so everything saved up has one use. Five waves instead of three, each at every window at once, with 15% more zombies in all than any other attack. The number follows the number of people, so somebody alone can still win it.
- The helicopter takes everybody who is alive. The end screen names them, and names whoever was left behind. A choice of who gets a seat is for later, with a place that asks for it.
- The Arc Blaster is not among the cards here.
- `tests/daybreaksim.js` plays whole runs with bots. The median run ends after 14 nights, and 24 of 84 runs ended in the helicopter. Two of three bots that see the last night win it. If you stand in one spot that night, a house of three falls every time and a full one mostly does. Bots seldom reach a fifth floor.

## Night shift

- It has no last floor. One floor is one round, and doors lock behind you.
- Lost health stays lost. Cash buys healing and armor from machines that ask more each time.
- A floor sells one or two things, and only a boss's floor has healing, armor and attachments together. Stalls stand apart and never overlap. Which floor sells what is `STALLS` in `src/260-healing.js`, and `tests/stalls.js` checks it.
- Each place hides one key, and its boss's floor has a door only that key opens (`src/318-keys.js`). The key hangs on a hook on a far wall, or on a post outdoors. It looks like a key and is lit like the wall around it: no shine, glint or marker. It is always off the direct way, so you find it by looking around, not by luck. The game never says which floor it is on, and it isn't on the pause map. The door opens after the fight, so it can't make its own boss easier, and gives one attachment or 25 full health. If keys make runs too easy, cut the prize, not the hiding. `tests/keys.js` checks that no spot is ever covered.
- Cards are the main way to get stronger. A card needs a Confirm tap, because stray taps used to pick them. A gun mod goes on one gun and stays there.
- The first floor after each boss has a bench that upgrades one gun for cash. It is the only way to upgrade a gun apart from Loaded dice, so it is earned and never luck. The first costs $500, about all the cash the hotel pays, so it competes with healing and armor. At $250 nearly every run had it by floor 7, and it made the next floors too easy. From floor 21 on, the bench can upgrade the same gun a second time for $1,500: Blast rounds for crowds or Quick trigger for bosses, never both. The tower itself stays as it is, because there it is the guns that fall behind. The Bolt Rifle can't take Quick trigger and the Arc Blaster takes neither, or they would make the roof easy.
- Cluster grenades are for later floors, where one grenade no longer kills. The card and Molotovs rule each other out.
- Loaded dice, the random gun, is meant to be this strong.
- Some stairs offer a danger: a harder floor for a named prize. Saying no is always free. Every danger must cost bots more than a plain floor: check with `tests/risksim.js`.
- A boss is not a big zombie in a uniform. Each has an outline of its own, shaped by its job, that you know at a glance. `src/205-boss-art.js` draws them with round shapes on the same pixel grid, with four walking frames and one pose for the moment before an attack. How big one looks never changes where it can be hit.
- A red mark on the floor is a promise: off it you are safe. It must show the full reach of the hit. A charge is played ahead with the boss's own steps to draw it (`src/198-charge-line.js`), and `tests/charge.js` checks both the end and the edge.
- The train is a trip with a start and an end: through the station, aboard, away from the platform, through the carriages, and off in the switchyard where it stops. Inside, you know it moves by the ground beside it, the lamps that sweep through the windows and the sound of the rails. The room itself never shakes or sways, because that makes people sick.
- Every fifth floor has a boss. Beating it leads somewhere new. Every run starts at the top.
- A night has six places and 30 floors (`NIGHT` in `src/030-modes.js`), and the last place leads back into the first, so the road is a loop with a reason. The roof's tape has a second side that sends you down to the labs. The voice on the radio turns out to be the last name on its own list, and that is Subject Forty. The way out of the labs climbs into the hotel's kitchen, your own message plays there, and some zombies wear a lab gown from then on. The microphone is in the labs, not on the roof, so what you record is what you hear next.
- The labs' test tubes (`src/303-play-labs.js`) are solid cover until one lights up, bubbles for two seconds and bursts. Its zombie is one of the floor's own, never an extra. Shooting it through the glass does double damage, and auto aim must go for it, or one thumb wouldn't be enough. Labs have no other hazard.
- Subject Forty has three trials, and a speaker names each one: it throws tubes, it leaps to where you are heading, and it bursts the tubes that are left. The leap is its own, because it is the answer to running in circles. No other boss should get one.
- The second night should be hard because of what you meet, not because zombies soak up bullets or a doorway pins you. Past floor 25 health grows 10% a floor instead of 17% (`LATE` in `src/190-descent.js`), because no better gun comes after the tower. From floor 31 on, doorways two steps wide become three where the wall has room (`wideOf`), and the hotel and the flooded under send 30% fewer zombies (`crowdOf`). Without that cut, the way out of the labs met twice as many zombies as the floor before it.
- No hounds. They are Holdout's, where every fifth round is theirs.
- Running in circles must not win either. A boss's floor needs something to steer around: the ballroom has four tables on floor 5 and six from the second night on (`late` in `src/080-basement-floors.js`). Keep every gap at least two tiles wide, so the boss never gets stuck and you never get pinned.
- Standing still must not win. Boards go up only while the gun is quiet, zombies spread over all the windows, and some of them spit.
- Early floors are small and later ones grow with the crowd.

## Screens

- The start screen has five buttons: an equal sign for Holdout, Night shift and Daybreak, in that order, then Records and Settings. A sign has the name, one line on what it is, and the saved run or the best so far. Nothing starts from here. Continue and New run are on the mode's own screen, which costs one more tap and makes every mode work the same way. Each mode's screen moves the picture to its own place: the hotel's doors open on red light for Night shift, the hospital at sunrise for Daybreak, the five maps for Holdout. All of them are drawn at the same scale. How to play takes the place of Records until there is a first run.
- A Holdout map's screen has only its name and your best round. Lines about the map's hazard, and then lines of story, were both tried and dropped.
- The survivor on these screens has the player's own look and holds the plain pistol that every mode starts with, so the menu flows into the run. It is the gun's own picture from play, held by the grip in the right hand and pointing up to the right.
- Daybreak is marked as beta, with `beta` in its row in `PLAYS`. The label is the maintainer's call: don't take it off because a feature got finished.
- A new run leaves a saved one alone until it has something to save. Daybreak saves as its first floor begins, so there New run asks first.
- The game had a daily run until 1.36.0. It was dropped when the third mode came.
- The move through the door plays only from a mode's screen. A tap skips it, and it never stands between dying and playing again.
- Wood with nails is for the main thing to press, painted metal for the rest.
- Achievements pay nothing, so scores stay comparable. They last from run to run on the device. Each says exactly what to do, works however you like to play, and never asks for luck alone. News of one shows for four seconds in the radio's place, after the radio, so nothing new covers the fight. A new one is a row in `src/214-achievements.js` and a call to `award`. Keep the list short: it had 20 at the start.
- Records copies runs as text, for feedback only. Nothing reads them back in.
- The character screen keeps your character in view and scrolls only the choices. A shape shows as a picture of your own character with it on, a color as a square. A color that would do nothing isn't shown.
- There is no backup code. Scores live on the device they were made on.
- Restart and Main menu on the pause screen need two taps. The death screen ignores taps at first.
- Menus hide the play readouts. The readouts are the same in every mode: place, health and cash or points in the top bar, clear of the moving thumb. Below it, your gun, its ammo and then its attachments on the left, what is going on on the right, and the radio under both. On a Daybreak trip the pack is a button at the top of the right side, in the style of the pause button above it, so the corner by the thumb is only for what stands next to you. They share one grid (`#hud`), so nothing can cover anything else. `tests/hud.js` checks the fullest case of each mode.
- Buttons that would do nothing are dimmed.
- The use button pops up in the corner across from the other buttons, and ammo sits at the top. With twin sticks it stays above the others, because a thumb rests in each corner. It works when a tap ends, and a finger that slides from it steers. A thumb that rests on it spends nothing. Read a touch on the window, never through pointer capture, which iPhones can get wrong.
- Background sound stays well under guns and tearing boards, because those tell you where the danger is. `tests/ambience.js` measures it.
- Wider view only changes what is drawn. Aiming and spitting go by the normal view (`S.eye`), so it can't help a score.

## Two survivors

- They are an activity like the safe or the fuse, about twice a night from floor 3 on, and took the place of the survivor in the locker. Never on the train, with a danger, or on floor 24.
- The question is where you stand. Bots that stay with them keep both alive and lose the most health. Bots that forget them lose almost none, and usually one or both people. `tests/pair.js` checks that.
- Every zombie goes for whoever is nearest, you or them. A rule where only their own window's zombies attack them was tried on Test floors in 1.26.0. The other one asked more of where you stand.
- They stand still, so the map makes the choice. `pairSpots` looks for a corner that sees few other windows, lies well away from the stairs, and is open from more than one side.
- They are never a chore: they don't follow, block you or need healing. Acid only ever falls where you stand, and never hurts them.
- The guard usually falls first. The friend then has a few seconds alone, long enough to run back for.
- Both alive is worth an attachment, one is worth cash, and nobody is worth nothing. The floor counts as cleared either way.
- The night remembers them. Whoever lives speaks on the radio as floor 24 ends and holds a window on the roof. Whoever dies is in a tube on floor 29. Someone who never met them notices nothing. Their help on the roof has to stay a help: with four of them, bots win that fight about twice as often as alone, and they must not win it for you.

## Tried and turned down

Don't bring these back without a new reason.

### The game as a whole

- A daily run, a backup code for scores, a leaderboard, and runs sent to a server. The game needs no account and keeps everything on the device.
- Easy, normal and hard, and power that carries over from run to run. A best floor would stop meaning anything.
- Starting Night shift at a place you had reached before.

### Places

- A bridge as Night shift's fourth place. It looked wrong with its mixed cars and gates, and became the train.
- A baggage car as the train's first level. It was too much like the coaches after it.
- The last stand: four people, three barricades and 68 zombies on a floor of its own. The two survivors took its place.
- Square rooms under the hotel, and every floor sized to its round.
- Windows in the side wall of the bowling lanes.
- Gas in the labs, and a labs map for Holdout.
- The hospital as a sixth Holdout map. It became Daybreak's house.

### Fights

- Six tables on floor 5. A bot that keeps its distance lost about twice the health it did with none.
- Healing by itself in Night shift. It made the mode too easy.
- Grenades and Molotovs together.
- A flamethrower. It does much the same as Molotovs.
- Tougher tower zombies to go with the second upgrade. They cancelled much of the gain.
- Guns that turn one full turn a second with auto aim. A bot that stood still lost about a quarter of its kills.
- A sight, a grip and Headhunter that all steady the same aim. Together they made any gun perfect.
- A key drawn as a few dull pixels on the floor. Nobody could find it.

### Looks

- Oversized guns in bright colors, and finer pixels for guns than for the rest.
- Bosses drawn as large zombies in uniform.
- A Conductor who is half engine. He looked like a train.
- Moving grass, trees and wall lamps. There are too many, and they hide zombies.
- A strip of floor across each doorway.
- Pipes and cables from each machine to a wall.
- Side walls with a plain painted top, thin ones and black ones.
- Furniture that belongs against a wall was left where you circle around it: the hotel beds, the ranger's bed, the numbered drawers, the wash basins and the kitchen stoves. Moving it changes how six rooms play.

### Daybreak

- Losing the pack for good when somebody dies on a trip.
- Leaving a card behind after each trip.
- Recipes, farming, placing furniture, hunger bars, trading and moods. Each is a reason to be in a menu instead of the house.
