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

**Demo recording (menu → PLAY → studio intro → gameplay):**
[demo/studio-intro-demo.mp4](demo/studio-intro-demo.mp4) (11.6 s, 1280×800,
no audio track).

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

### Studio introduction (Z3R0 D4Y Films)

FlappyBonzi opens with a short animated studio ident, like a publisher
introduction at the start of a 2000s game. It promotes the Z3R0 D4Y Films
YouTube channel: https://www.youtube.com/@zerodayfilms88

The flow is:

```
Main menu → PLAY NOW → animated Z3R0 D4Y Films intro (5 s) → gameplay
Game over → Try Again → gameplay immediately (no intro)
```

- **Never on its own.** The intro does not play when the page loads, during
  gameplay, after a death, after Try Again, or on any schedule. It plays only
  when you click/tap **PLAY NOW** (or press Space/Enter) on the main menu.
  Return to the menu (reload) and press PLAY again to see it again.
- **Artwork entirely in inline SVG.** A beige CRT monitor with a typing DOS
  prompt (`C:\>`), a blinking cursor and a dot-matrix green ASCII skull; a
  vintage keyboard; the pixel **Z3R0 D4Y Films** wordmark; the distressed red
  **THE INTERNET HAS A DARK HISTORY.** banner; the three category lines; the red
  YouTube play icon and the glowing green **WATCH ON YOUTUBE.** button. Scanlines,
  procedural static, analog streaks, RGB channel separation and a CRT vignette
  run over the top. No raster copy of the reference artwork is embedded.
- **Timeline (5 s, configurable 3–5 s):** 0–0.5 s CRT power-on (black, electron
  beam, startup sound); 0.5–1.5 s terminal wakes up (prompt types, cursor
  blinks, skull draws in, phosphor glow, camera settles); 1.5–2.5 s studio
  identity (letters glitch into place, banner and headline arrive, category
  text appears, bass impact); 2.5–5 s completed artwork holds while the YouTube
  button illuminates and stays clickable. A 0.3 s CRT collapse ends the ident.
- **WATCH ON YOUTUBE** is a real link with a large touch target, hover
  illumination, press state, visible keyboard focus ring and pointer cursor. It
  opens https://www.youtube.com/@zerodayfilms88 in a new tab, pauses the
  countdown while you are away, and resumes when you come back. In a Telegram
  Mini App it uses `Telegram.WebApp.openLink` when that exists, with the normal
  link as fallback; the Telegram SDK is never required. The intro never
  redirects on its own.
- **SKIP INTRO ›** (top right, or `Esc`) jumps straight into gameplay.
- **Sound design:** a procedural Web Audio ident (CRT power-on, startup beeps,
  typing ticks, skull whirr, glitch burst, cinematic bass impact, button chime,
  faint static bed) scheduled on the audio clock, synced to the visuals,
  respecting the mute setting, stopped at the end or on skip. The game
  soundtrack starts only after the ident finishes, so the two never overlap.
- **Accessibility:** modal dialog role, hidden text with the exact promotional
  copy for screen readers, full keyboard support (Tab to the button, Enter to
  open, Esc to skip), and `prefers-reduced-motion` support (glitch, static
  flicker, RGB pulses, camera drift and CRT collapse are switched off; phases
  resolve cleanly).
- **Single-purpose component:** the intro lives in
  [`studio-intro/studio-intro.js`](studio-intro/studio-intro.js) with a standalone
  demo at [`studio-intro/index.html`](studio-intro/index.html). The same file is
  inlined into `index.html` for production. See
  [`studio-intro/README.md`](studio-intro/README.md) for the API.
- **Permanent menu credit:** a small **A Z3R0 D4Y Films Production** link sits
  at the bottom of the main menu and opens the same channel in a new tab. It is
  the only other promotion; there are no intro ads, game-over ads or cooldowns.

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

- One file: `index.html` (~1.4 MB), all art, voice and the studio intro
  embedded as Base64 / data URIs / inline SVG.
- Vanilla HTML, CSS and JavaScript. Canvas 2D. No frameworks, no build step to play.
- Zero backend, zero API calls, zero external requests, zero accounts, free to play.
- Works offline, on GitHub Pages, and on phones and desktops.
- 60 FPS time-based physics with fixed sub-steps (stable across tab switches).
- Auto-pauses when the tab is hidden and resumes on tap.
- Procedural Web Audio chiptune soundtrack + sound effects, started after the
  first tap (respects autoplay rules), with a persistent mute setting.
- Animated Z3R0 D4Y Films studio introduction before gameplay: native inline
  SVG artwork, cinematic CRT timeline, synchronized procedural audio, an
  interactive WATCH ON YOUTUBE link and a SKIP INTRO control. All animation
  loops, timers and audio stop when the intro ends; it costs nothing during
  gameplay.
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
  index.html                 complete self-contained game (the only thing Pages serves)
  README.md                  this file
  ASSETS.md                  asset sources, extraction methods, voice details and provenance
  studio-intro/
    studio-intro.js          reusable Z3R0 D4Y Films intro component (inlined by the build)
    index.html               standalone demo / test page for the component
    README.md                component API and usage
  demo/
    studio-intro-demo.mp4    recording of menu → PLAY → intro → gameplay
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
- **Studio intro:** a dedicated `G.state = 'intro'` freezes gameplay (no
  physics, obstacle or score updates) while the intro overlay is visible. On
  completion (or skip) the component tears down its animation loop, timers and
  audio graph, and the game starts the run and its soundtrack. The component
  (`studio-intro/studio-intro.js`) is dependency-free and reusable: it exposes
  `start`, `skip`, `stop`, `finish`, `pause`, `resume`, `setDuration(3–5)`,
  `setLink`, `setAudio`, `setReducedMotion`, `isActive`, `getState`, plus the
  callbacks `onStart`, `onSkip`, `onComplete`.
- **Audio:** music and SFX are synthesized at runtime; voice lines are 22.05 kHz
  mono MP3s (full sentences, trimmed at both ends) decoded with Web Audio at
  boot. A small voice manager handles priorities and gaps. `audioUnlock(hold)`
  can resume the context for the intro without starting the game music.
- **Persistence key:** `flappybonzi.v1` in `localStorage`
  (`best`, `muted`, `ach`, `plays`, `bestBananas`, `seenBsod`, `level`).

## Credits and disclaimer

FlappyBonzi is a free, non-commercial fan parody. It is not affiliated with,
sponsored by or endorsed by Bonzi Software, Inc. or Microsoft Corporation.
BonziBuddy, Bonzi, Clippy and Microsoft Agent are the property of their
respective owners. See [ASSETS.md](ASSETS.md) for full asset provenance and
redistribution notes.
