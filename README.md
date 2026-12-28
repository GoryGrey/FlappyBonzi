# FlappyBonzi

**The world's most annoying desktop assistant is airborne — on stolen office cables!**

FlappyBonzi is a small, ridiculous browser game that pretends to be a lost 2004
shareware hit. It is Flappy Bird meets Tarzan in a retro Windows desktop: one
button, one immediate upward swing per tap, and every tap makes Bonzi grab the
single overhead telephone, Ethernet or USB cable that belongs to the open
stretch he is in, swing up on it, release automatically near the top of the arc
and fall under gravity. Time your swing to cross a high error-dialog gap on the
upswing or a low gap on the downswing. Grab bananas, survive five increasingly
chaotic eras of Windows desktops, and beat your high score. Everything — the
real extracted BonziBuddy animations, the original TruVoice "Sydney" voice
lines, the chiptune soundtrack, the cable art and the graphics — lives in one
self-contained `index.html`.

> 100% more gameplay. 100% less spyware.*
> *Now with absolutely no toolbars!

**Play online:** https://gorygrey.github.io/FlappyBonzi/

---

## How to play

| Action | Desktop | Mobile |
| --- | --- | --- |
| Swing / tap to lift | `Space`, `↑`, `W`, `Enter`, or click the play field | Tap the play field |
| Start / restart | Same keys, or the on-screen buttons | Tap **PLAY NOW** / **Try Again** |
| Mute / unmute | Speaker button (top right) or `M` | Speaker button (top right) |

- **One-button cable-swing control.** Each individual press or tap gives one
  immediate upward impulse and grips the overhead cable. There is no hold or
  release control: the cable lets go on its own after `SW.DUR = 0.30 s`, near
  the top of the arc, then gravity takes over until the next tap. Holding a key
  or touch does not repeat. If you stop tapping, Bonzi falls and loses — there
  is no autoplay, no timing prompt and no passive survival.
- **The run starts on your first gameplay tap.** After **PLAY NOW** or **Try
  Again**, Bonzi hovers in place with the world frozen and a `TAP / SPACE TO
  SWING` hint until you press or tap the first time. Nothing drops before that.
- **One cable per open space.** Levels are generated as pairs: each error-dialog
  column spawns together with exactly one overhead cable in the open space just
  before it. Cables scroll with their columns, are the only anchors on screen,
  and always grip in Bonzi's raised hand. A tap on the same cable restarts the
  swing at once; once Bonzi passes a column, the next tap grips the next open
  space's cable (the old one detaches and snaps back).
- **High and low gaps.** Gap centres alternate up and down so some gaps must be
  taken on the upswing and others while falling. The first three gaps are extra
  tall with small shifts; later gaps narrow and shift further with each era,
  always well within what a few taps or a short fall can reach in the time
  between two columns.
- **Connectors per era.** Win98 uses coiled beige telephone cords (RJ11) and
  thick blue Ethernet cables (RJ45); later eras add dark USB cables (USB-A).
  The compact wall plates, plugs and cable textures change with the era.
- Dodge the columns of error dialogs. Each one you pass is **+1 point**.
- Collect bananas for **+1**. Rare golden bananas are worth **+5**.
- Speed rises, gaps narrow and the time between columns shrinks inside every
  era, so each new era starts a little faster and tighter than the last.
- Game over shows a fake Windows dialog: **Try Again** restarts the run and
  waits for the first gameplay tap again, **Blame Microsoft** starts a short
  blame-shifting chain, and **Share** builds a downloadable score card.

### Z3R0 D4Y Films taskbar button (always visible, never blocking)

The Z3R0 D4Y Films promotion is a **compact running-app button inside the retro
Windows taskbar**, next to `FlappyBonzi.exe`. There is no separate side or
bottom panel; gameplay uses the entire available viewport.

- **Always there.** The button is drawn in the taskbar on the main menu, during
  gameplay, on pause, on game over, in the blame dialog and on the score card.
  It never blocks the game, never delays **PLAY NOW**, never steals focus or
  input and never causes a layout shift. There is no promotional intro overlay.
- **Animated CRT/skull icon + readable label.** A small beige CRT with a
  flickering green dot-matrix skull, rolling scanline, periodic glitch and a
  blinking red REC light sits beside the label **Z3R0 D4Y Films** (with a small
  red play triangle when there is room). It reads like a running application in
  the taskbar.
- **Responsive.** On narrow phone taskbars the label shrinks to fit and the
  `FlappyBonzi.exe` label shortens to `FlappyBonzi` so nothing overlaps.
- **Opens YouTube in a new tab.** Clicking or tapping the button opens
  https://www.youtube.com/@zerodayfilms88 in a new tab with
  `rel="noopener noreferrer"`, and never swings Bonzi, starts a run or
  restarts a game over. The button never redirects on its own.
- **Reduced motion:** the game's animation respects `prefers-reduced-motion`
  where applicable; the taskbar icon only animates subtly.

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

Difficulty per era (desktop reference speed in units/s, gap in units, seconds
between columns; each era ramps from its start values to its end values):

| Era | Speed | Gap | Column interval |
| --- | --- | --- | --- |
| Windows 98 | 188 → 210 | 258 → 238 | 2.35 → 2.12 |
| Windows XP | 214 → 238 | 236 → 218 | 2.12 → 1.94 |
| Internet Explorer Chaos | 242 → 266 | 216 → 200 | 1.94 → 1.80 |
| Malware Takeover | 270 → 294 | 198 → 184 | 1.80 → 1.70 |
| Blue Screen of Death | 298 → 322 | 182 → 168 | 1.70 → 1.58 (keeps going) |

Column spacing is `speed × interval`, about 440–520 px on desktop, which leaves
room for visible swing arcs. On narrow screens the world speed scales with the
viewport (`clamp(W / 820, 0.62, 1.0)`) and spacing is capped so exactly one
cable always stays on screen for every tap; the time between columns stays the
same as on desktop. The first three gaps get bonus height (+24/+16/+8 units).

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

- One file: `index.html` (~1.4 MB), all art, voice and the taskbar promo button
  embedded as Base64 / data URIs / inline canvas code.
- Vanilla HTML, CSS and JavaScript. Canvas 2D. No frameworks, no build step to play.
- Zero backend, zero API calls, zero external requests, zero accounts, free to play.
- Works offline, on GitHub Pages, and on phones and desktops.
- Classic one-button FlappyBonzi movement tuned for cable swings: constant
  forward scroll, gravity (`GRAV = 1620`), one upward impulse per Space press or
  tap (`IMPULSE = -470`), sub-stepped at 120 Hz, start-on-first-tap gate.
- One cable per gap, generated with its obstacle column: anchor, short dangling
  cable, compact era-specific connector (RJ11 / RJ45 / USB-A), sway, highlights
  and tension vibration.
- Cable-swing animation on every tap: grip in the raised hand, flex, upward arc,
  automatic release near the top and a snapped-back dangling cable.
- Consistent pose: one fixed raised-hand frame while gripping and one calm glide
  frame while free, so the hand and mouth never flicker inconsistently.
- Compact, animated Z3R0 D4Y Films running-app button inside the retro taskbar
  (CRT/skull icon + label), visible in every state, clickable with mouse or
  touch, opens YouTube in a new tab without swinging Bonzi; no separate panel.
- Five themed eras with unique backgrounds, obstacle dialogs, cable connectors,
  music cues, level-up ribbons, Bonzi voice lines and era badges.
- 62 pre-rendered Bonzi voice lines with priority, spacing, anti-repetition and
  matching subtitles.
- All buttons (menu, mute, pause, game-over, blame chain, score-card modal) are
  hit-tested through the active canvas transform, so the clickable area always
  matches the drawn button, including the animated game-over dialog scaling and
  every screen size. The score card is a true modal: it discards the game-over
  hitboxes underneath and swallows backdrop clicks. The taskbar promo keeps its
  own hit region on the taskbar.
- Share Score generates a 720×960 PNG score card on a canvas and uses the native
  Web Share API where available, with a clipboard + PNG download fallback.
- Mouse, keyboard and touch controls. No page scroll, zoom or text selection
  while playing. Responsive layout from narrow phones to wide monitors; the
  canvas fills the available viewport.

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
  index.html                 complete self-contained game (the only thing Pages serves)
  README.md                  this file
  ASSETS.md                  asset sources, extraction methods, voice details and provenance
```

Development-only scripts (ACS extraction, sprite packing, voice rendering,
playtest automation) and intermediate files are kept outside this distribution.

## Tech notes

- **Rendering:** one low-resolution Canvas 2D back buffer (640 units tall, width
  follows the full viewport aspect up to 1.9) is upscaled with nearest-neighbor
  sampling for a chunky pixel look. Dialog windows and era backdrop tiles are
  pre-rendered once and tiled.
- **Levels:** `LEVELS` in the game defines five eras (thresholds 0/8/18/30/45),
  each with its own speed/gap/interval ramp, obstacle mix, voice lines, badge and
  backdrop recipe. `levelFor(score)` picks the era; `difficulty()` interpolates
  inside it (scale the speed with the viewport). `maybeLevelUp()` fires only
  when a scored obstacle pushes the score over the next threshold.
- **Start gate:** `resetRun()` sets `G.started = false` and places Bonzi at
  `H * 0.42` with no velocity. `stepPlay()` returns early (with the HUD hint
  pulsing) until the first `flap()` in the run sets `G.started = true`.
- **Movement physics:** `GRAV = 1620`, `IMPULSE = -470`, `MAX_FALL = 780`,
  `TOP_Y = 104` keeps the whole sprite below the anchors. `stepPlay()` adds
  gravity, clamps at the ceiling, moves obstacles, cables and bananas at the era
  speed, and `flap()` applies the impulse once per valid input plus the cable
  grip. There is no hold/release state and no autoplay.
- **Cable swings:** `SW = { HAND_X: -16, HAND_Y: -58, DUR: 0.30, GRAB_FRAC: 0.68,
  ANCHOR_Y: 14, COLLAR: 19, IDLE_MIN: 86, IDLE_MAX: 128, PLUG: 0.72,
  ANCHOR: 0.82, REL_DUR: 0.28 }`. `syncHand()` computes the raised-hand palm from
  body tilt (`hand = body + rotate((-16, -58), rot)`). `spawnPipe()` creates the
  column's gap and its single `cableBefore` anchor together; `cableForPlayer()`
  picks the cable before the next column ahead. `grabCable()` holds it for
  `SW.DUR`; `detachCable()` releases it (the cable snaps back to dangling).
  `drawCables()` draws the taut cable from the anchor collar to the exact hand
  position, or the dangling/released cable; it never writes physics state.
- **Gap generator:** `pickGapCenter()` alternates high/low gap centres with a
  pen-like random flip, growing shifts from 46–76 px to 86–118 px across the eras,
  clamped to `[TOP_GAP + gap/2, GY - BOT_GAP - gap/2]` with `TOP_GAP = BOT_GAP = 62`.
  The first three columns get extra gap height and small shifts.
- **Collision:** ellipse-vs-rectangle test with the visible-body ellipse
  `PRX = 27`, `PRY = 38` against dialog columns inset by 2 units and exact gap
  edges. The ground is the taskbar; the ceiling clamps at `TOP_Y`.
- **Scoring popups:** `gainScore()` doubles the points in golden mode *before*
  building the floating `+N` label, so the popup always shows what was earned.
  `G.passLog` records each cleared column's phase (`up` / `apex` / `down`),
  vertical speed, gap and whether a swing was attached.
- **UI hit-testing:** `hot(id, x, y, w, h)` registers a region in the canvas's
  current user space and maps its corners through `ctx.getTransform()` into
  logical canvas space. Buttons drawn inside `translate()`/`scale()` (game-over
  dialog pop-in, blame dialog, pause dialog) therefore line up exactly with what
  is on screen. `G.hot` is rebuilt every frame; the score card clears it and
  registers only its own controls plus a full-screen blocker. The taskbar
  registers the `studio` region (drawn again bright on game over and BSOD) and
  `handleButton('studio')` opens the channel link in a new tab.
- **Taskbar button:** `drawStudioTaskbarButton()` in the taskbar draws the
  animated CRT/skull icon (`STUDIO_SKULL` bitmap, flicker, glitch, scanline,
  REC dot) and a self-fitting label; `fit()` gives the canvas the full viewport.
- **Audio:** music and SFX are synthesized at runtime; voice lines are 22.05 kHz
  mono MP3s (full sentences, trimmed at both ends) decoded with Web Audio at
  boot. A small voice manager handles priorities and gaps. `audioUnlock(hold)`
  can resume the context without starting the game music.
- **Persistence key:** `flappybonzi.v1` in `localStorage`
  (`best`, `muted`, `ach`, `plays`, `bestBananas`, `seenBsod`, `level`).

## Credits and disclaimer

FlappyBonzi is a free, non-commercial fan parody. It is not affiliated with,
sponsored by or endorsed by Bonzi Software, Inc. or Microsoft Corporation.
BonziBuddy, Bonzi, Clippy and Microsoft Agent are the property of their
respective owners. See [ASSETS.md](ASSETS.md) for full asset provenance and
redistribution notes.
