# FlappyBonzi

**The world's most annoying desktop assistant is airborne!**

FlappyBonzi is a small, ridiculous browser game that pretends to be a lost 2004
shareware hit. It is Flappy Bird meets BonziBuddy: flap the original purple
gorilla through stacks of Windows error dialogs, grab bananas, survive five
increasingly chaotic eras of Windows desktops, and beat your high score.
Everything — the real extracted BonziBuddy animations, the original TruVoice
"Sydney" voice lines, the chiptune soundtrack and the graphics — lives in one
self-contained `index.html`.

> 100% more gameplay. 100% less spyware.*
> *Now with absolutely no toolbars!

**Play online:** https://gorygrey.github.io/FlappyBonzi/

---

## How to play

| Action | Desktop | Mobile |
| --- | --- | --- |
| Flap upward | `Space`, `↑`, `W`, `Enter`, or click / tap | Tap the play field |
| Start / restart | Same as flap, or press the on-screen buttons | Tap **PLAY NOW** / **Try Again** |
| Mute / unmute | Speaker button (top right) or `M` | Speaker button (top right) |

- Gravity pulls Bonzi down. Every flap gives one upward kick.
- Dodge the columns of error dialogs. Each one you pass is **+1 point**.
- Collect bananas for **+1**. Rare golden bananas are worth **+5**.
- Speed rises and the gap narrows inside every era, so each new era starts a
  little faster and tighter than the last.
- Game over shows a fake Windows dialog: **Try Again** restarts instantly,
  **Blame Microsoft** starts a short blame-shifting chain, and **Share** builds a
  downloadable score card.

### Five eras of Windows

The run is endless: new eras unlock by score, the desktop changes around you,
and the current era is shown in the HUD badge (`LV 2 · WIN XP`). A level-up
never pauses the game and never touches the player or existing obstacles — a
ribbon slides in, Bonzi says something, and only newly spawned obstacles use the
next era's dialogs and difficulty.

| # | Era | Score | Backdrop | Obstacles | Badge unlocked |
| --- | --- | --- | --- | --- | --- |
| 1 | Windows 98 | 0 | Classic teal desktop, dated dither pattern, pale hills | Runtime errors, illegal operations, Win98 dialogs | — |
| 2 | Windows XP | 8 | The classic blue Bliss sky and green hills | XP activation / new hardware / update dialogs plus the old favourites | *Escape from 1998* |
| 3 | Internet Explorer Chaos | 18 | White web-page sky, drifting pop-up ads, giant faded "e" | IE toolbar windows, pop-up prize ads, Bonzi toolbars, downloads | *Pop-up Survivor* |
| 4 | Malware Takeover | 30 | Toxic purple sky, falling green code rain, red sun | Scareware alerts, antivirus warnings, the Bonzi Worm, pop-ups | *Infected (Not Spyware)* |
| 5 | Blue Screen of Death | 45 | The classic BSOD blue, drifting kernel text, blue clouds | Blue screens of death, fatal exceptions, not-responding ghosts | *Blue in the Face* |

Difficulty per era (speed in units/s, gap in units, spacing in seconds; each era
ramps from its start values to its end values):

| Era | Speed | Gap | Spacing |
| --- | --- | --- | --- |
| Windows 98 | 210 → 236 | 214 → 202 | 1.52 → 1.42 |
| Windows XP | 240 → 266 | 200 → 188 | 1.40 → 1.32 |
| Internet Explorer Chaos | 270 → 296 | 186 → 176 | 1.30 → 1.24 |
| Malware Takeover | 300 → 324 | 174 → 164 | 1.22 → 1.17 |
| Blue Screen of Death | 328 → 352 | 162 → 152 | 1.16 → 1.10 (keeps going) |

Your highest era is saved locally together with your best score and badges, so
the menu shows how many eras you have unlocked.

### Bonzi talks a lot

- **62 pre-rendered voice lines** in the original L&H TruVoice "Sydney" voice
  (adult male #2, pitch 140, speed 157). Every line has a matching on-screen
  subtitle in the speech balloon.
- Bonzi comments on the start of a run, near misses (`CLOSE ONE!`), clean
  streaks, bananas and golden bananas, every new era, badges, golden Bonzi,
  Clippy, the fake Windows Update and antivirus, and your death — with several
  sarcastic death lines and extra lines for every reaction pool.
- One mouth, one line: lines never overlap. Important lines (level-up, death,
  new record, fake BSOD) may interrupt lesser ones, chatter and reactions only
  play when Bonzi is quiet and a gap has passed, and repeated categories avoid
  their last two lines, so he nags without ever exhausting you.
- Voice starts working after the very first click or tap (clips are decoded at
  load) and respects the mute setting; muting stops the voice and shows the
  subtitle only.

### Things to look out for

- **Rare events** (never end your run): Bonzi puts on sunglasses, a golden Bonzi
  appears (double points), a giant banana flies past, Clippy drops by with
  terrible advice, a fake Windows Update interrupts the view, and a fake
  antivirus warning flags `BONZI.EXE (Not spyware)`.
- **Achievements** at 10, 20, 30, 50, 75 and 100 points — including
  *Definitely Not Spyware* at 30 — plus one badge for every era you reach.
  Unlock notifications only appear for badges that are genuinely new.
- **Rare Blue Screen of Death** after a good run (score 8+). It is drawn inside
  the game canvas only. It never touches your real computer.
- **New best?** Bonzi celebrates on his vine.
- Your **personal best**, **mute setting**, **achievements** and **highest era**
  are stored in `localStorage` on your own device. Nothing is sent anywhere.

---

## Features

- One file: `index.html` (~1.35 MB), all art and voice embedded as Base64 / data URIs.
- Vanilla HTML, CSS and JavaScript. Canvas 2D. No frameworks, no build step to play.
- Zero backend, zero API calls, zero external requests, zero accounts, free to play.
- Works offline, on GitHub Pages, and on phones and desktops.
- 60 FPS time-based physics with fixed sub-steps (stable across tab switches).
- Auto-pauses when the tab is hidden and resumes on tap.
- Procedural Web Audio chiptune soundtrack + sound effects, started after the
  first tap (respects autoplay rules), with a persistent mute setting.
- Five themed eras with unique backgrounds, obstacle dialogs, music cues,
  level-up ribbons, Bonzi voice lines and era badges.
- 62 pre-rendered Bonzi voice lines with priority, spacing, anti-repetition and
  matching subtitles.
- All buttons (menu, mute, pause, game-over, blame chain, score-card modal) are
  hit-tested through the active canvas transform, so the clickable area always
  matches the drawn button, including the animated game-over dialog scaling and
  every screen size. The score card is a true modal: it discards the game-over
  hitboxes underneath and swallows backdrop clicks.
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
  chunky pixel look. Dialog windows and era backdrop tiles are pre-rendered once
  and tiled.
- **Levels:** `LEVELS` in the game defines five eras (thresholds 0/8/18/30/45),
  each with its own speed/gap/spacing ramp, obstacle mix, voice lines, badge and
  backdrop recipe. `levelFor(score)` picks the era; `difficulty()` interpolates
  inside it. `maybeLevelUp()` fires only when a scored obstacle pushes the score
  over a threshold.
- **Physics:** gravity 1780 u/s², flap impulse −505 u/s, max fall 850 u/s,
  sub-stepped at 120 Hz.
- **Collision:** forgiving ellipse-vs-rectangle test (42×48 unit hitbox against
  dialog columns inset by 5 units, 3 units of slack at the gap edge).
- **Scoring popups:** `gainScore()` doubles the points in golden mode *before*
  building the floating `+N` label, so the popup always shows what was earned.
- **UI hit-testing:** `hot(id, x, y, w, h)` registers a region in the canvas's
  current user space and maps its corners through `ctx.getTransform()` into
  logical canvas space. Buttons drawn inside `translate()`/`scale()` (game-over
  dialog pop-in, blame dialog, pause dialog) therefore line up exactly with what
  is on screen. `G.hot` is rebuilt every frame; the score card clears it and
  registers only its own controls plus a full-screen blocker.
- **Audio:** music and SFX are synthesized at runtime; voice lines are 22.05 kHz
  mono MP3s (full sentences, trimmed at both ends) decoded with Web Audio at
  boot. A small voice manager handles priorities and gaps.
- **Persistence key:** `flappybonzi.v1` in `localStorage`
  (`best`, `muted`, `ach`, `plays`, `bestBananas`, `seenBsod`, `level`).

## Credits and disclaimer

FlappyBonzi is a free, non-commercial fan parody. It is not affiliated with,
sponsored by or endorsed by Bonzi Software, Inc. or Microsoft Corporation.
BonziBuddy, Bonzi, Clippy and Microsoft Agent are the property of their
respective owners. See [ASSETS.md](ASSETS.md) for full asset provenance and
redistribution notes.
