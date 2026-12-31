# Boarded Up

A top-down pixel art zombie survival game. Board the windows, buy guns and see how many rounds you last.

**[Play it in your browser](https://trevyourengines.github.io/boarded-up/)** on a phone or a computer, with touch, a mouse and keyboard, or a game controller. There is nothing to install and no account.

![The start screen](preview.png)

- **Night shift:** go down through the hotel basement, one floor at a time. Take a card after each floor, and see what lies beyond the boss.
- **Daybreak** (beta): keep a house and the people in it alive. Search other places for food, scrap, fuel and ammo, defend the windows, and hold out until a helicopter can come.
- **Holdout:** hold one of five places, round after round: a hotel, a waterworks, the woods, a rail yard or a tower. Points buy guns, attachments, doors and perks.

To play with no signal, open the game once with internet and check that Settings says "Ready to play offline". On an iPhone, open it in Safari, tap Share, then Add to Home Screen, and open it from the new icon once with internet. The icon keeps its own scores, apart from Safari's.

Scores, achievements and settings are kept in your browser, on the device you play on.

Found a problem? [Report it](https://github.com/TrevYourEngines/boarded-up/issues/new). [CHANGELOG.md](CHANGELOG.md) lists what changed in each version.

## Work on the game

You need Python 3, and Node with npm. The tests also need Playwright (`npm install playwright`, then `npx playwright install chromium`).

```
python3 build.py     # makes index.html from src/ and data/
python3 check.py     # runs every check, about 4 minutes
```

Never edit `index.html` by hand, because the next build replaces it.

- [docs/developing.md](docs/developing.md): what is where, how to test, how to release
- [docs/design.md](docs/design.md): the rules the game follows and why
