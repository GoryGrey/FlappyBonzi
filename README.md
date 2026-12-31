# FlappyBonzi

**The world's most annoying desktop assistant is airborne — on stolen office cables!**

FlappyBonzi is a small, ridiculous browser game that pretends to be a lost 2004
shareware hit. It is Flappy Bird meets Tarzan in a retro Windows desktop: one
button, and every tap makes Bonzi grab the single overhead telephone, Ethernet
or USB cable that belongs to the gap ahead. The hand becomes the bob of a real
pendulum on that cable: the rope keeps its exact length and tension, the body
hangs from the gripping hand, and on the upswing the hand lets go with its
tangential velocity, so momentum carries Bonzi over the error-dialog gap and
into the next fall. Time the grab to cross the gap on the flat of the arc. Grab bananas, survive five increasingly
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

- **One-button pendulum swing.** Each press or tap grips the overhead cable of
  the gap ahead and starts a swing. The hand follows `theta'' = -(g/L) sin(theta)`
  from the grab angle; the energy is set once at the grab (target apex
  `SW.APEX = 69.9°`, capped at `SW.ENERGY_CAP = 1.12×`) and then gravity alone
  drives the arc. On the upswing at `SW.REL = 38.9°` the hand releases with its
  tangential velocity `vx = ωL cos θ`, `vy = -ωL sin θ`, so there is no speed
  jump, snap or teleport. A tap while attached lets go early. A tap that cannot
  reach the cable yet is buffered (`SW.BUFFER = 0.46 s`) and grabs it the moment
  it comes into reach, so no tap is lost. Holding a key or touch gives exactly
  one swing; if you stop tapping, Bonzi falls and loses — no autoplay, no timing
  prompt.
- **The run starts on your first gameplay tap.** After **PLAY NOW** or **Try
  Again**, Bonzi hovers in place with the world frozen and a `TAP / SPACE TO
  SWING` hint until you press or tap the first time. Nothing drops before that.
- **One cable per gap.** Each error-dialog column spawns together with exactly
  one overhead cable in the open space before it, at `SW.GRAB_FRAC = 0.347` of
  the open width. The cable scrolls with its column, is the only anchor for that
  gap, and always meets Bonzi's raised hand at the collar-to-hand distance. Once
  Bonzi passes a column, the next tap grips the next gap's cable (the old one
  springs back to dangle).
- **Fair, reachable gaps.** Gap centres are generated inside a verified fair
  band (`SW.GAP_LO..SW.GAP_HI`, 218–258 px on desktop; `GAP_LO` was raised from
  0.34 to 0.36 after real-touch mobile tests showed late grabs cleared high gaps
  too low) that the swing and its
  tangential exit can reach with margin; the first three gaps are taller and
  later gaps narrow and alternate between the band's high and low side. The
  layout was tuned and checked with a headless bot over desktop and phone
  widths, 30/60/120 Hz step rates and tap latencies up to 50 ms.
- **Soft-follow camera.** The world scrolls at the level base speed plus a
  bounded pull toward the home line (`SW.FOLLOW = 1.32`), so the swing can move
  Bonzi forward on screen without ever drifting off the playfield.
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
| Windows 98 | 454 → 480 | 258 → 238 | 1.20 → 1.14 |
| Windows XP | 480 → 500 | 236 → 218 | 1.14 → 1.09 |
| Internet Explorer Chaos | 500 → 519 | 216 → 200 | 1.09 → 1.05 |
| Malware Takeover | 519 → 539 | 198 → 184 | 1.05 → 1.00 |
| Blue Screen of Death | 539 → 558 | 182 → 168 | 1.00 → 0.96 (keeps going) |

Column spacing is `speed × interval`, about 540 px, and one tap per gap gives a
steady rhythm of about 1.1 s per swing. The same base speed is used on desktop
and phone widths; the soft-follow camera keeps Bonzi on screen. The first three
gaps get bonus height (+24/+16/+8 units).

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
  load) and respects the audio settings (master switch, Bonzi voice switch and
  its own volume slider); muting stops the voice and shows the subtitle only.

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
- Your **personal best**, **audio settings** (master, music, Bonzi voice and
  sound effects switches and volumes), **achievements** and **highest era** are
  stored in `localStorage` on your own device. Nothing is sent anywhere.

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
  level-up ribbons, Bonzi voice lines and era badges.
- Original procedural soundtrack: a menu theme ("Press Any Key to Begin",
  100 BPM) plus one distinct track per era ("Teal Desktop Shuffle", 132 BPM;
  "Blissful Hills Forever", 112 BPM; "Pop-Up Polka Panic", 160 BPM;
  "Something in the RAM", 124 BPM; "Blue Screen Finale", 142 BPM). Each track
  is a 32-bar loop with its own key, lead, bass, arpeggio, pad, bells, drums,
  fills and a varied second pass. Era changes switch track on the next bar line,
  the music ducks while Bonzi speaks, and win/lose stings play on game over.
  All notes are written for this game and synthesized live with Web Audio; no
  samples or copyrighted melodies.
- Accessible **Audio Settings** dialog (gear button next to mute, every state,
  or `Esc` to close): independent on/off switch and volume slider for Master,
  Music, Bonzi voice and Sound FX, retro Windows styling, 44 px touch targets,
  focus outlines and ARIA labels. Changes apply live and persist across
  reloads. Touching the panel never swings Bonzi; opening it during a run
  pauses play and closing resumes it.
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
- **Cable swings (real pendulum):** `SW = { HAND_X: -16, HAND_Y: -58,
  HAND_D: 60.2, ROT0: 0.2686, GRAB_FRAC: 0.347, ANCHOR_Y: 14, COLLAR: 19,
  GAP_LO: 0.36, GAP_HI: 0.426, APEX: 69.9°, REL: 38.9°, ENERGY_CAP: 1.12,
  REACH_FWD: 190, REACH_BACK: 76, MAX_TH: 61.3°, MAX_TH_BACK: 55°,
  MAX_ROPE: 414, BUFFER: 0.46, ADV_FRAC: 0.72, FOLLOW: 1.32, ROT_RATE: 18 }`.
  `syncHand()` computes the raised-hand palm from body tilt
  (`hand = body + rotate((-16, -58), rot)`). `spawnPipe()` creates the column's
  gap and its single cable anchor together. On a tap the hand grips the visible
  cable; the hand moves on a rigid pendulum around the collar with gravity and
  energy derived from the grab, capped at `ENERGY_CAP`, and releases
  automatically on the upswing at `REL` with its tangential velocity. A tap
  while attached lets go early; a tap that cannot reach yet waits up to
  `SW.BUFFER`. `drawCables()` draws the taut cable to the exact hand position or
  the dangling/released cable; it never writes physics state.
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
- **Audio:** the soundtrack (six `TRACKS`, one per menu/era), game-over cues
  (`CUES.win` / `CUES.lose`) and all SFX are original and synthesized at runtime
  with Web Audio oscillators and noise; `musicSetEra({quantize})` crossfades on
  the next bar line, `musicDuck` lowers the music while Bonzi talks. Voice lines
  are 22.05 kHz mono MP3s (full sentences, trimmed at both ends) decoded with
  Web Audio at boot. A small voice manager handles priorities and gaps.
  `audioUnlock(hold)` resumes the context without starting game music. The
  four-channel mix (master, music, voice, sfx) lives in `store.audio`
  (`masterOn/Vol`, `musicOn/Vol`, `voiceOn/Vol`, `sfxOn/Vol`) and is saved with
  the rest of the profile in `localStorage` (`flappybonzi.v1`).
- **Persistence key:** `flappybonzi.v1` in `localStorage`
  (`best`, `muted`, `ach`, `plays`, `bestBananas`, `seenBsod`, `level`).

## Credits and disclaimer

FlappyBonzi is a free, non-commercial fan parody. It is not affiliated with,
sponsored by or endorsed by Bonzi Software, Inc. or Microsoft Corporation.
BonziBuddy, Bonzi, Clippy and Microsoft Agent are the property of their
respective owners. See [ASSETS.md](ASSETS.md) for full asset provenance and
redistribution notes.
