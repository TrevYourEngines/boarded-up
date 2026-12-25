# Developing Boarded Up

## What is where

| Path | What it holds |
| --- | --- |
| `src/` | The game. `build.py` joins the `.js` files in name order into one script. The numbers go up in tens, so a new file fits between two others, for example `105-map-road.js`. `page.html` and `style.css` are the page around the script. |
| `data/` | Tile maps and floor data. Don't edit them. Change `tools/plans.py` and run `tools/gen_floors.py`, or change `tools/gen_hotel.py` or `tools/gen_holdout.py` and run it. The last one makes Holdout's other four maps, and stops if a room can't be reached or is a dead end. `--show` prints them. |
| `tests/` | `check.py` runs the ones that pass or fail. `*sim.js` compares balance with bots, and `*shots.js` takes pictures. |
| `tools/` | Map generators, picture sheets, the link preview, and `release.sh`. |
| `index.html` | The built game, which GitHub Pages serves. |
| `out/` | Test pictures and the arcade copy. Git ignores it. |

All the files in `src/` share one scope, so a `const` must come before the file that uses it while the page loads. The game loads nothing from the web to play, and it must still run when the browser blocks saving.

## Change the game

1. Edit `src/`.
2. Run `python3 build.py`. For an error with real line numbers, run `python3 build.py --readable`, and build again without it before you release.
3. Run `python3 check.py`. To repeat only some checks, name them: `python3 check.py uitest sizes`. After a new button or readout, `uitest` matters most.

## Release

1. Add an entry at the top of `CHANGELOG.md`: the next version, the date, and what a player would notice. The build reads the version from there. Raise the last number for fixes, the middle one for new things to play or use.
2. Build and check.
3. Run `bash tools/release.sh`. It makes one commit named after the version, with its changelog entry, and pushes it to `main`.
4. GitHub Pages rebuilds in a minute or two. Run `node tests/livecheck.js` to check the real page.

To go back to an earlier version, revert its commit, which is named `Release` and the version.

## Saved data

The game writes only to `localStorage`: `bu_cfg` (settings and look), `bu_best*` (Holdout's best rounds: `bu_best` is the hospital, the others end in the map's `sfx`) and `bu_deep` (Night shift's deepest floor), `bu_biome` (places reached), `bu_runs` (the last 40 runs, for balance work), `bu_story`, `bu_msg` and `bu_mute`. Never rename a key, or players lose what it holds. For the same reason Holdout is still `classic` in the code and in `bu_cfg`, and the hospital stays in the code though the start screen doesn't offer it.

## Tuning from real play

Each run adds a small record to `bu_runs`. The comment at the top of `src/210-run-log.js` explains the format. Raise `LOGV` with each balance change, so old and new runs can be told apart, and trust only big patterns.
