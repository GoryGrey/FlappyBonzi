# FlappyBonzi

**The world's most annoying desktop assistant is airborne!**

FlappyBonzi is a small, ridiculous browser game that pretends to be a lost 2004
shareware hit. It is Flappy Bird meets BonziBuddy: flap the original purple
gorilla through stacks of Windows error dialogs, grab bananas, and beat your
high score. Everything — the real extracted BonziBuddy animations, the original
TruVoice "Sydney" voice lines, the chiptune soundtrack and the graphics — lives
in one self-contained `index.html`.

> 100% more gameplay. 100% less spyware.*
> *Now with absolutely no toolbars!

**Play online:** https://gorygrey.github.io/FlappyBonzi/

---

## How to play

| Action | Desktop | Mobile |
| --- | --- | --- |
| Flap upward | `Space`, `↑`, `W`, `Enter`, or click / tap | Tap anywhere on the game |
| Start / restart | Same as flap, or press the on-screen buttons | Tap **PLAY NOW** / **Try Again** |
| Mute / unmute | Speaker button (top right) or `M` | Speaker button (top right) |

- Gravity pulls Bonzi down. Every flap gives one upward kick.
- Dodge the columns of error dialogs. Each one you pass is **+1 point**.
- Collect bananas for **+1**. Rare golden bananas are worth **+5**.
- Speed rises and the gap narrows as your score grows.
- Game over shows a fake Windows dialog: **Try Again** restarts instantly,
  **Blame Microsoft** starts a short blame-shifting chain, and **Share** builds a
  downloadable score card.

### Things to look out for

- **Rare events** (never end your run): Bonzi puts on sunglasses, a golden Bonzi
  appears (double points), a giant banana flies past, Clippy drops by with
  terrible advice, a fake Windows Update interrupts the view, and a fake
  antivirus warning flags `BONZI.EXE (Not spyware)`.
- **Achievements** at 10, 20, 30, 50, 75 and 100 points — including
  *Definitely Not Spyware* at 30. They are saved locally.
- **Rare Blue Screen of Death** after a good run (score 8+). It is drawn inside
  the game canvas only. It never touches your real computer.
- **New best?** Bonzi celebrates on his vine.
- Your **personal best**, **mute setting** and **achievements** are stored in
  `localStorage` on your own device. Nothing is sent anywhere.

---

## Features

- One file: `index.html` (~472 KB), all art and voice embedded as Base64 / data URIs.
- Vanilla HTML, CSS and JavaScript. Canvas 2D. No frameworks, no build step to play.
- Zero backend, zero API calls, zero external requests, zero accounts, free to play.
- Works offline, on GitHub Pages, and on phones and desktops.
- 60 FPS time-based physics with fixed sub-steps (stable across tab switches).
- Auto-pauses when the tab is hidden and resumes on tap.
- Procedural Web Audio chiptune soundtrack + sound effects, started after the
  first tap (respects autoplay rules), with a persistent mute setting.
- 32 pre-rendered Bonzi voice lines with on-screen subtitles, randomized
  chatter and event reactions.
- Share Score generates a 720×960 PNG score card on a canvas and uses the native
  Web Share API where available, with a clipboard + PNG download fallback.
- Mouse, keyboard and touch controls. No page scroll, zoom or text selection
  while playing. Responsive layout from narrow phones to wide monitors.

---

## Run it locally

Open `index.html` in any modern browser — that is all. Or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000/
```

## Deploy with GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In the repository: **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. Wait a minute and open `https://<user>.github.io/FlappyBonzi/`.

No build step, no secrets, no server code. The site is just `index.html`.

## Repository layout

```
FlappyBonzi/
  index.html   complete self-contained game (the only thing Pages serves)
  README.md    this file
  ASSETS.md    asset sources, extraction methods, voice details and provenance
```

Development-only scripts (ACS extraction, sprite packing, voice rendering,
playtest automation) and intermediate files are kept outside this distribution.

## Tech notes

- **Rendering:** one low-resolution Canvas 2D back buffer (640 units tall, width
  follows the viewport aspect) is upscaled with nearest-neighbor sampling for a
  chunky pixel look. Dialog windows are pre-rendered once and tiled as obstacles.
- **Physics:** gravity 1780 u/s², flap impulse −505 u/s, max fall 850 u/s,
  sub-stepped at 120 Hz. Obstacle speed ramps from 218 to 332 u/s, gap from 208
  to 158 units, spacing from 1.50 s to 1.17 s.
- **Collision:** forgiving ellipse-vs-rectangle test (42×48 unit hitbox against
  dialog columns inset by 5 units, 3 units of slack at the gap edge).
- **Audio:** music and SFX are synthesized at runtime; voice lines are 22.05 kHz
  mono MP3s decoded with Web Audio.
- **Persistence key:** `flappybonzi.v1` in `localStorage`.

## Credits and disclaimer

FlappyBonzi is a free, non-commercial fan parody. It is not affiliated with,
sponsored by or endorsed by Bonzi Software, Inc. or Microsoft Corporation.
BonziBuddy, Bonzi, Clippy and Microsoft Agent are the property of their
respective owners. See [ASSETS.md](ASSETS.md) for full asset provenance and
redistribution notes.
