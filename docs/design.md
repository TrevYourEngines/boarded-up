# Design rules

These are the choices behind the game. Change them on purpose, not by accident.

## Both modes

- One thumb is enough. The gun aims and fires by itself, and twin sticks are an option.
- Character looks and settings never change the rules, so scores stay comparable. There are no difficulty levels.
- A reload that has started is never cancelled.
- When a new gun replaces one, the player chooses which.
- Decoration never blocks movement.
- Rooms should differ from each other in shape. Avoid levels that feel like one big square.

## Holdout

- Night shift is the standard mode. Holdout is the other one: one place, round after round, with nothing in between.
- It has one map for each place Night shift goes through. All five work the same way: loops, doors you buy as you go, and no dead ends. A map gets more than one floor only where the place calls for it, so the hotel has two and the tower three.
- Each map after the hotel has one mild hazard, and the power tames it. The hazard must not make a map harder than the hotel: check with `tests/holdsim.js`.
- Leave out what only makes it harder: no spitters, no bosses, and boards go up even while you shoot.

## Attachments

- They are Night shift's four gun mods, for sale at a workbench in both modes. One goes on one gun, stays there, and is lost with that gun. Say so before a swap.
- The game waits while the shop is open. Buying needs a Confirm tap, like cards.

## Night shift

- It has no last floor. One floor is one round, and doors lock behind you.
- Lost health stays lost. Cash buys healing and armor from a machine that asks more each time.
- Cards are the upgrades. A card needs a Confirm tap, because stray taps used to pick them. A gun mod goes on one gun and stays there.
- Loaded dice, the random gun, is meant to be this strong.
- Every fifth floor has a boss. Beating it leads somewhere new, and that place can then be a starting point. Only runs from the top count as a record.
- Standing still must not win. Boards go up only while the gun is quiet, zombies spread over all the windows, and some of them spit.
- Early floors are small and later ones grow with the crowd.

## Screens

- Restart and Main menu on the pause screen need two taps. The death screen ignores taps at first.
- Menus hide the play readouts. Health and cash sit in the top bar, clear of the moving thumb.
- Buttons that would do nothing are dimmed.
