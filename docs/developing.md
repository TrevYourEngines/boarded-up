# Developing Boarded Up

## What is where

| Path | What it holds |
| --- | --- |
| `src/` | The game. `build.py` joins the `.js` files in name order into one script. The numbers go up in tens, so a new file fits between two others, for example `105-map-road.js`. `page.html` and `style.css` are the page around the script. |
| `data/` | Tile maps and floor data. Don't edit them. Change `tools/plans.py` and run `tools/gen_floors.py`, or change `tools/gen_hotel.py` or `tools/gen_holdout.py` and run it. The last one makes Holdout's other four maps, and stops if a room can't be reached or is a dead end. `--show` prints them. |
| `tests/` | `check.py` runs the ones that pass or fail. `*sim.js` compares balance with bots, and `*shots.js` takes pictures. |
| `guide/` | The design guide: its page, its few texts of its own, and the command that builds it. See "Design guide". |
| `tools/` | Map generators, picture sheets, the link preview, and `release.sh`. |
| `index.html`, `sw.js` | The built game, which GitHub Pages serves, and the worker that keeps it for offline play. `build.py` makes both. |
| `manifest.webmanifest`, `*.png` icons | The Home Screen name and icons. After a change to `icon.svg`, run `node tools/icons.js`. |
| `out/` | Test pictures. Git ignores it. |

All the files in `src/` share one scope, so a `const` must come before the file that uses it while the page loads. The game loads nothing from the web to play, and it must still run when the browser blocks saving.

## Change the game

1. Edit `src/`.
2. Run `python3 build.py`. For an error with real line numbers, run `python3 build.py --readable`, and build again without it before you release.
3. Run `python3 check.py`. To repeat only some checks, name them: `python3 check.py uitest sizes`. "Testing" below says which checks a change needs.

## The start screen

`src/368-title-scene.js` draws one long street with seven stops: Daybreak's hospital, Night shift's hotel, where the start screen stands (`HOME`), then one stop for each Holdout map. `src/372-start-screen.js` has the buttons and the moves, and `VIEW` says where the camera stands. `near` in it is how far the hotel's doors stand open. A new Holdout map needs a row in `STOPS`, its building and its ground in `buildStreet`, and a line of holiday lights in `EAVES`.

`PLAYS` has a row for each mode: its texts, what is saved, its best, and how it starts and continues. A new mode needs a row there and a stop.

Button faces are drawn in `src/369-buttons.js`. Give a button the class `f-wood` for the main action, or `f-steel`, `f-teal` or `f-slate`.

A device set to reduce motion gets no slides and no door. `tests/lib.js` asks for that in every test, so a tap on Play starts at once. Only `tests/start.js` tests the moves.

## People

`src/043-people.js` draws everybody who walks: the player, the survivors and the zombies. `chr(kind, variant, side, step, options)` gives a picture of 48 by 52, to be drawn at x-24, y-47 (`PX`, `PY`), with 8 steps in a walk. Each picture is drawn once, when it is first needed, and kept. A body is made of round limbs with knees and elbows. An elbow points back when an arm hangs, down when it reaches forward, and out when you see somebody from the front or the back. Clothes are painted onto it afterwards, on a 24 by 29 grid, and take its light and shape.

- `src/044-zombie-clothes.js` has an entry in `LOOKS` (colors) and `DRESS` (how to paint it) for each zombie outfit. A new one needs both, and a place in `types` on a map.
- A zombie's hat number fixes its build, walk, hair and sex (`numOf`), so nothing about looks is saved or uses the game's dice.
- `holdGun()` puts both hands on the gun. The arms of a zombie at a window are in `src/174-window-arms.js`.
- `src/172-blood.js` has the drops, streaks, pools, runs on walls and boot prints. It uses dice of its own, so a run plays out the same with and without it. `tests/blood.js` checks that.
- `tests/people.js` draws every outfit in every build and walk, and checks the armor rules.

## The character screen

The choices are the lists in `OPT`, `src/020-choices.js`. A save keeps the place of each choice in its list, so add new ones at the end and never move one. `LOOKTABS` says which tab a list is on. `src/041-wear.js` draws tops, beards, glasses, the newer hair and hats, each from the front, the back and the side. A new hat that takes a color needs a row in `HATCOL`. The female body is the same drawing through `slim`, which narrows it, so a new top fits both. The screen is `src/373-look-screen.js`. `tests/look.js` checks that every choice looks different and stays inside its frame.

## Two survivors

`src/304-play-pair.js` has all of it, with every number in `PAIR` and the people in `DUOS`. `pairSpots` finds a window and a corner on any map, so a new floor needs nothing. `S.met` keeps who lived this night, three characters for each pair met: the pair, then 1 or 0 for the guard and the friend. `tests/pair.js` checks it. `node tests/pairsim.js 20 typical 4,8,13` compares staying, helping and leaving with the same floor without them in under half a minute, and `PAIR='{"share":0.5}'` before it tries other numbers.

## The train

Floors 16 to 20 tell one story, so they always come in the same order, on later nights too. `src/103-map-station.js` is the station. The train there is drawn over wall tiles, and `onTail` keeps stalls, keys and containers off it. On floors 17 to 19 (`moving` on the map) the map stands still and the ground rolls by behind it, so the ground tiles of these maps are left transparent. `src/292-moving-train.js` has all of it, with the numbers in `RIDE`: `depart` starts at the platform, and `brake` stops the train once the floor is clear. Zombies jump on at the windows (`hopOn`). A device set to reduce motion sees the ground barely move. `tests/ntest.js` checks the rules, and `tests/trshots.js` takes pictures.

## Beside the railway

`src/104-railside.js` draws what stands around the station (`stationSide`) and the switchyard (`yardSide`). The telegraph line is on the right all the way, also past the moving train, and the siding on the left. The switchyard's own tracks stay empty, because the boss sends wagons down them. `ballast()` is the ground beside a track.

## The city around the tower

`src/112-city.js` draws it. The ground floor has pavement, streets and parked cars (`townGround`, `towerFoot`). The floors above look down on one city, drawn by `cityPic()` as a picture that `CITY` copies tile by tile. `tall` on a map is the size of everything in it, 1 on the second floor and .46 on the roof, and distances are counted from the tower's own wall, so a street that lies along the wall stays there and the buildings behind it come into view. Each side has its own things: houses, a church and a fire on the left, a park on the right, the front street below, a parking lot above.

## The grounds of the lobby and the Holdout maps

`src/123-grounds.js` gives each of these maps its `outside`: hedges, benches, a fountain and parked cars around the hotel, a snowed-in or dry roof around its upper floor, a road with the ambulance at the hospital. The rail yard uses the pieces in `src/104-railside.js`, the waterworks is a basement seven floors deep (`sub:7`), and the tower uses the city: `talls` is the size of the city for each of its `floors`, and `street` the row where its front street begins. `outside` is cut off at the walls, so stand lamps beside the building and not in front of it, and keep the 40 pixels outside a window clear.

## Outside the fences

`src/094-woods-edge.js` draws what lies around the woods floors. A floor can have `creek:[[x,w,from row,to row]]`, `road` (the same four numbers), `lane:[row,height]` for a road across, `poles:[[x,row]]` for the power line, and `works:1` for the water works, which takes the place of the fence on the left. None of it changes where anyone can walk.

`water()` in `src/090-map-woods.js` paints a creek in the layers of `RIVERBED`, and `spring()` the place where one begins. `findCreeks()` in `src/345-moving-things.js` finds open water by its color, bluer than red by more than 15, so keep any new water color that way. `turf()` is the grass, for the woods and every lawn.

## In the earth around the basements

`src/096-underground.js` draws what lies outside the walls of the hotel's floors below the lobby. `MP.sub` is how deep a floor is, 1 to 9, and picks the soil, the finds in `LOSTIN` and how wet it all is. The storm drain is on the left and the water mains are on the right on every floor, also on the mirrored ones, so `underground()` draws in real map coordinates and never turns with `flip`. `buriedAt()` says whether a thing fits in the ground without touching a wall or a hole the dead come out of.

`src/119-labs-rock.js` does the same for the labs, which lie in bedrock. `MP.rock` is how deep, 1 to 5. The concrete shell follows the walls, the service tunnel is on the left and the cooling pipes are on the right, and more of them leak the deeper you go.

## The yard around Daybreak's house

`src/118-hideout-yard.js` draws the yard. `yard()` paints it once with the room, and keeps the ground 40 pixels out from every window clear, because zombies stand there. `sunMap()` works out once where the low sun reaches, from the house's tiles, `YARDTREES`, `SHEDAT` and `VANAT`, so a new tall thing needs an entry there to throw a shadow. `sunYard()` adds the sun to the light map and `sunAir()` shows its shafts. The map's margin on the right and at the bottom is wider than the others: add columns and rows only there, because everything else in the house is counted from the top left.

## Machines, wall decoration and doors

`src/312-machines.js` draws the machines, benches and floor jobs. `standPic()` keeps one picture for each look, so give a new look its own key. What a map hangs in `hang` is drawn on a sheet of its own by `hung()` in `src/125-wall-art.js`, which adds the shadow, so a new piece doesn't draw one. Pictures use `framed()`. `src/124-solid-furniture.js` has the building blocks for furniture with a top and a front, `mass()`, `doors()`, `tube()` and `board()`, and most of the furniture itself. `drawDoors()` in `src/140-props-and-glows.js` draws every shut door and lets a door swing for a moment once it opens. That is only a drawing: you can walk through at once.

## Things that move by themselves

A room is one finished picture, drawn once. `src/345-moving-things.js` draws fires, fans, blinking lights and running water over it, each frame, only for what is on screen. `STIRS` holds one function for each kind of furniture, drawn from its own top left corner. A map without a list of furniture can name its things in `live`, as the hideout does. A glow in a fire color, listed in `FIRELIGHT`, flickers. All of it is worked out from the clock and never uses the dice. `tests/moving.js` checks that, and that each thing moves, stays at its place, and holds still with Reduce motion on.

## Stairs

Only Holdout's hotel and tower have stairs between floors that you can see (`links` on the map). `src/165-stairs.js` moves zombies over them. A zombie walks to the far end of the flight, changes floors there, and walks the whole flight on the other side. `z.hop` is how far above its place on the floor it is drawn, and `stairClip` cuts off what the floor or the ceiling hides, so anything new that is drawn on a zombie has to use both. You still change floors at once, halfway up. `tests/stairs.js` checks every flight both ways, and `SHOTS=1` before it takes pictures.

## Daybreak

`src/306-camp.js` has the rules and `src/371-camp-screens.js` the screens. Everything that lasts is plain data in `S.camp`, and `S.camp.step` says where you are: `n1` (the first night), `day`, `trip` or `raid`. Other files ask `S.camp` only where the mode differs, and it is missing in every other mode. Trips use Night shift's maps as they are. `PLACES` lists each place's floors, and a new place needs an entry there. It also needs a pin in `PINS_AT` and a drawing in `paintMap`, both in `src/371-camp-screens.js`. What you search there is drawn in `src/309-containers.js`: `HOLDSIN` says which two kinds a place has, and a place without a row gets the tool chest and the locker. `campLoad` gives an old save a place it doesn't know. On maps with `push`, like the train, containers appear once the last carriage is clear. The numbers are in `CAMP`, `LIGHTSAT` and `FIXUPS`. The building is `MAPS.hide` in `src/117-map-hideout.js`. Move a wall there and `SITES`, `SPOTS`, `IDLE`, `PLAN_AT`, `HIDELIGHT`, `paintHouse` and the walks in `SCRIPT` have to follow. `fightMove` moves the others in an attack, `FIGHT` has its numbers, and `waveWindow` picks where a wave comes in. `drawBeams` and `sunrise` make the morning. Scenes are lists of steps in `SCRIPT`, `src/307-scenes.js`: a step moves somebody in `S.pair.folk` or shows a line. `__game.scenes(false)` turns them off for tests and bots. `FOLK` lists everybody who can live in the house, and `C.folk` keeps them in that order, so add new people at the end. A job done at a thing in the house needs an entry in `SITES` (where it stands) and in `PLAN_AT` (its button on the plan, which is the real room picture made smaller). `src/308-ending.js` has the way out: the tower and its radio, the countdown (`S.camp.due`, the day whose night is the last), the last night, the picture of the helicopter and the end screen. Its numbers are in `ENDING`. The picture uses the start screen's street (`streetArt`), and a `sky` step in a scene shows it. `tests/camp.js` checks the rules, saves, scenes and screens.

An idea that isn't ready for Night shift can go on a screen of its own first. 1.25.0 and 1.26.0 did that with Test floors, in Settings: see `src/374-test-floors.js` in 1.26.0.

## Release

1. Add an entry at the top of `CHANGELOG.md`: the next version, the date, and what a player would notice. The build reads the version from there. Raise the last number for fixes, the middle one for new things to play or use.
2. Build and check.
3. Run `bash tools/release.sh`. It makes one commit named after the version, with its changelog entry, and pushes it to `main`.
4. GitHub Pages rebuilds in a minute or two. Run `node tests/livecheck.js` to check the real page.

To go back to an earlier version, revert its commit, which is named `Release` and the version.

A change that leaves `index.html` and `sw.js` as they are, such as one to the docs or the tests, needs no version. Commit it to `main` with a plain message, in the same turn order as a release.

### Releasing beside other threads

Several people or Claude threads may work on the game at once.

1. While you work, run only the checks your change touches.
2. When you are ready, ask the other working threads whether one of them is releasing. If so, wait until it says it is done.
3. Say that the turn is yours. Pull `main`, and only now pick the version number.
4. Build, run every check, release and check the live page.
5. Say that the turn is free, and name the version and the files you changed.

Refresh the design guide only from the newest `main`.

Two changelog entries with the same number merge without a conflict, so read the headings after a merge.

Keep test pictures out of the repository.

## Testing

`check.py` runs every check, four at a time, in about four minutes. `tools/release.sh` stops unless each of them passed on the very build it releases. While you work, run only the ones your change touches. If one fails in the full run, fix it and rerun that one: a check that passed stays passed until the build or the check changes.

### What each kind of change needs

- **A rule, a number or a new thing to play:** a check in `tests/` that fails if it breaks. Extend the one that covers that part of the game, or add a file and its name to `JOBS` in `check.py`.
- **A bug:** first make it happen in a check, then fix it. The check stays.
- **Art:** pictures from the game itself, before and after, in play at phone size with the survivor beside the new thing. Look at them yourself. Looks must not change play, so tiles, collisions and `Math.random` stay as they were.
- **A screen, a button or a readout:** `uitest` and `sizes`. It has to fit from 320 pixels wide up to a computer, upright and sideways, for the left hand too. With a controller, `padtest`.
- **Balance:** bots on the old build and the new one, with the same settings. See below.
- **Saved data:** open a save from the released version in the new build. `saves` covers runs, `camp` covers Daybreak.
- **Something drawn every frame:** measure the time a frame takes, before and after, with `gprof.js`. For what is painted once for each floor, `dprof.js`.

### Writing a check

- Use `tests/lib.js` for the browser and the page. Print `BAD` and what went wrong, because `check.py` looks for that word and for a failed exit.
- Drive the game through `__game` step by step, not by waiting for real time.
- `check.py` gives every page the same dice, so a failure comes back and can be looked into. A new version of the game still rolls them differently, so luck must not decide a check: deal the cards the test needs, clear away what could get in its way, or run enough tries. Try yours with `SEED=2`, `SEED=3` and so on.
- Never loosen or remove a check to get a release out. If a rule changed on purpose, change the check and `design.md` together.

### What bots can and can't tell

- `GAME=/path/to/old.html` runs most of them on another build. Give the number of runs and the error with a result, and treat a difference inside the error as none.
- Test with a player who stands still too. Bots that move well can hide a mode that plays itself.
- They never get bored, seldom shop, and keep their distance, so they can't judge fun, prices or shotguns.

### What only a phone can tell

Stutter, sound, touch and how it feels aren't proven by a check here. Say in the report what wasn't tried on a real phone. A run copied from Records shows how smoothly each floor ran on that phone.

### When a check fails by chance

Run it alone with the same `SEED`. If it fails again, find out why: either the game is wrong or the check leaves something to luck. Repair it before you release, and don't rerun with other dice until it passes. `bugsoak` and `classicsoak` play something new every time on purpose, so what they find once is worth finding again.

## Design guide

A private page with pictures, numbers and rules, for looking at while the game is designed. It is built from the game, so nothing in it is kept up by hand that the game or `docs/` already says.

- `node guide/build.js` makes it in `out/guide/` in about half a minute. Floor names, radio lines, prices, health, cards, damage by distance, blueprints, maps, gun pictures and Daybreak's pictures come from the game, and the rules from `design.md`. `--play` also retakes the play views of the 30 floors, which come out different every time.
- `node guide/build.js --last <folder>` compares it with the guide as last published, copies over the older pictures that aren't made here, and lists the files to publish. It knows them by `made.json`, so keep that with the copy, but don't publish it. Those pictures (before and after, the art sheet) are kept with the published guide, not in the repository.
- `node guide/check.js` opens every view at four sizes after a build. Run it before publishing.
- Refresh the guide after a release that changes how something looks, a number or a rule. Skip it for fixes.
- What the game can't say about itself is in `guide/texts/`: a line on each floor, a line on each gun, and the art sheet. When art is approved, add the piece to `guide/texts/art.js` with the version it replaced. When an idea is turned down, put it under "Tried and turned down" in `design.md`.
- There is no list of decisions. A decision becomes a rule in `design.md`, with its reason.

## Offline play

`src/site/sw.js` saves `index.html` in the browser, and `src/367-offline.js` starts it and writes the line in Settings. Only the website has it. A visit plays the saved copy and fetches a newer one for the next visit, so after a release you see the new version on the second visit. The worker holds the hash of the page it belongs to and refuses any other, because GitHub can serve an old page beside a new worker for a few minutes. Never rename or delete `sw.js`: people who saved the game look for updates at that address.

Don't add `viewport-fit=cover` or a see-through status bar without trying them on a real iPhone. As of December 2026 iOS has open bugs with both in Home Screen apps (WebKit bugs 301994 and 313800).

## Saved data

The game writes only to `localStorage`: `bu_cfg` (settings and look), `bu_best*` (Holdout's best rounds: `bu_best` is the hospital, the others end in the map's `sfx`) and `bu_deep` (Night shift's deepest floor), `bu_biome` (places reached, from when a run could start further on; nothing reads it now), `bu_runs` (the last 40 runs, for balance work), `bu_save` (one unfinished run for each mode, see `src/215-saves.js`), `bu_dawn` (one unfinished run of Daybreak) and `bu_dawn_best` (its most nights) and `bu_dawn_out` (the most people flown out), `bu_daily` (the scores of the daily run, which the game had until 1.36.0; nothing reads it now), `bu_ach` (achievements and lifetime kills, see `src/214-achievements.js`), `bu_test` (tries on Test floors in 1.25.0 and 1.26.0; nothing reads it now), `bu_story`, `bu_msg` and `bu_mute`. Never rename a key, or players lose what it holds. For the same reason Holdout is still `classic` in the code and in `bu_cfg`, and the hospital stays in the code though the start screen doesn't offer it.

## Tuning from real play

Each run adds a small record to `bu_runs`. The comment at the top of `src/210-run-log.js` explains the format. Raise `LOGV` with each balance change, so old and new runs can be told apart, and trust only big patterns.
