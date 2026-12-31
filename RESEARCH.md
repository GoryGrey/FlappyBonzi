# Research: why FlappyBonzi's swing felt wrong, and what game development literature says

This note is the research summary for the cable-swing redesign. Each section gives
the practical takeaway, the equations or patterns used, and the primary sources it
comes from. The reusable version lives in the Freebuff `game-mechanics` skill
(`cloud_manage_skills`: list / read `game-mechanics`).

## 1. Why the old swing looked unnatural (audit)

The live build before this change (commit `1ce16cc`) used a tap impulse
(`vy = -470` px/s, gravity 1620, 0.30 s cosmetic grip `SW.DUR`) plus a purely
visual cable attached to the hand. The hand was glued to a rope whose length
changed every frame, the body followed a parabola, and the sprite tilt was a
function of vertical speed only. The earlier pendulum attempt (`3908516`) did
integrate a pendulum, but its anchors were dense (one every ~0.66 s), it auto-grabbed
near the dangling plug and it did not chain one cable per gap.

Both are incoherent for the same reason: **a taut rope constrains motion**. If the
hand is on a cable, the hand must move on a circle around the anchor, its speed must
follow energy conservation, and at release its velocity must be the tangent of that
circle. The visual cable in `1ce16cc` violates all three (length changes, arc is a
parabola, release is not tangential). That is what the eye reads as "unnatural".

## 2. Movement, pendulums, rope constraints

- A taut rope with a bob: `theta'' = -(g/L) sin(theta)`, energy per unit mass
  `E = 0.5 ω² + (g/L)(1 - cos theta)`, turning angle from `cos(theta_a) = 1 - E L/g`,
  speed `v = sqrt(2 g L (cos theta - cos theta_a))`. Release tangent:
  `vx = ωL cos theta`, `vy = -ωL sin theta`. This is the classic simple-pendulum
  equation (Mungan, "Swinging over the water hole", Am. J. Phys. teaching note;
  any undergraduate mechanics text).
- Real-time rope games keep rope length **fixed during the taut phase** and only
  change it by constraint projection; they never draw a "stretchy" cable while
  claiming tension. Jakobsen (GDC 2001, "Advanced Character Physics") and
  Müller et al. (PBD tutorial) give the position-based constraint pattern;
  Sheahan (GDC 2019, "Swinging with Spider-Man") describes the production version:
  high tick rate, several constraint iterations, no slack lines while swinging,
  and a deliberate free-release so momentum is preserved.
- For a one-button arcade game we need one more rule on top of physics: an
  **energy manager at the grab**. It sets the swing energy to a target apex angle
  (so a late, fast grab cannot catapult the player) and then lets the integrator
  run untouched. This is the "assist" Spider-Man uses, reduced to one scalar.
- Implementation choices used here: the hand is the pendulum bob at the exact
  collar-to-hand distance at grab time; the body hangs below the hand at the
  raised-hand sprite offset, rotated by `ROT0 - theta` blended at 18/s; release at
  `REL` on the upswing (or apex), with the tangential velocity copied into the free
  state (`vy` gets no extra kick, gravity applies from the next step).

## 3. Collision, step and frame rate

- Fixed timestep with substeps: Fiedler, "Fix Your Timestep!"; Nystrom, *Game
  Programming Patterns* (Game Loop chapter). The game steps `stepPlay` in 1/120 s
  slices inside an accumulator clamped to 0.06 s per frame.
- Character vs. rectangle uses an ellipse-rectangle test (clamp centre to the
  rectangle, compare `(dx/rx)² + (dy/ry)² < 1`). Colliders are slightly smaller
  than the art (27×38 vs. the ~60×80 sprite), which reads as fair.
- Continuous collision (swept AABB, Erin Catto / "Swept AABB" references) is not
  needed here because the fastest body speed (~700 px/s) travels < 6 px per
  substep, far below the 96 px column width. The test suite checks this bound.

## 4. Responsive controls and input buffering

- The whole feel of Flappy Bird is latency and forgiveness: Dong Nguyen rebuilt
  the game repeatedly for "under 17 ms" local response, tuned by feel rather than
  by a plan (Polygon / PocketGamer / Rolling Stone interviews), and the touch
  latency literature (Ng et al., UIST 2012; Spjut et al. 2019) shows that every
  extra millisecond of delay is felt as less control.
- Forgiveness patterns: coyote time (~0.1 s) and jump buffering (4–6 frames) in
  *Celeste* (`Player.cs` constants; Thorson's "Celeste & Forgiveness" talk).
  For a one-button swing the equivalent is a **grab buffer**: a tap that cannot
  reach the cable yet waits `SW.BUFFER = 0.46 s` and grabs on arrival. It never
  fires by itself (no autoplay, no hold control).
- A tap while attached is an early release — the player's only skill lever besides
  timing the grab. The same button always acts immediately, so no tap is ever lost.
- The first gameplay tap starts the run (existing rule, kept).

## 5. Obstacle placement, fairness, difficulty

- Procedural placement must be **path-first**: generate the trajectory the
  mechanic can actually produce, then put the gaps on it (reachability-based
  generation; see also the "Flappy Bird is hard because the gap spacing is just
  below human comfort" analyses in the press).
- The swing + release trajectory reaches a limited vertical band. Placing gaps
  across the whole screen (the old generator) creates unreachable layouts once the
  swing is real. The redesign limits gap centres to `GAP_LO..GAP_HI` of the
  playfield and keeps the first three gaps taller (+24/+16/+8 px).
- Difficulty curve: speed rises 454 → 558 px/s and gap height falls 258 → 168 px
  across five eras; column spacing stays ~540 px so the rhythm is stable while the
  window narrows. This mirrors the "teach, then test" pattern from Fullerton's
  *Game Design Workshop* and the standard arcade difficulty-curve advice.
- Risk/reward: bananas sit in the gap line; golden bananas are rarer and worth 5×,
  with "golden Bonzi" doubling all points — kept from the previous build.

## 6. Game feel / juice (kept separate from physics)

- "Juice it or lose it" (Jonasson & Purho, GDC 2012) and GMTK's "Juice" episodes:
  squash/stretch ≤ 10 %, particles that inherit velocity, sound per action with
  pitch jitter, anticipation and follow-through.
- Trauma-squared screen shake (Eiserloh, GDC 2016), used only on hits and
  milestones; never on a normal grab.
- Easing (Penner): cubic ease-out for UI pops and cable spring-back.
- One dedicated pose per state: raised-hand `Wave` frame while attached, calm
  glide frame while free — no frame flicker of the face mid-swing.
- Speech bubbles were moved **below** Bonzi so they never cover the cable or the
  raised hand; the level-up ribbon is above the play line and fades.

## 7. Desktop, mobile, accessibility, testing

- Pointer Events (`pointerdown`) cover mouse, touch and pen; `touch-action: none`
  and `preventDefault` stop scroll/zoom on the canvas; held input repeats nothing.
- Audio unlocks only after a user gesture; a persistent mute button and an
  Audio Settings dialog (master, music, Bonzi voice, sound effects — each with
  its own switch and volume slider, saved in `localStorage`) are reachable in
  every state; keyboard has full parity (`Space`, `↑`, `W`, `Enter`, `M`,
  `Escape`).
- Real-input checks: desktop keyboard and emulated-mobile touch playtests send
  only normal inputs, clear 14+ gaps, and record gameplay with the game's actual
  audio (Web Audio master routed to MediaRecorder, muxed with ffmpeg). Emulated
  touch is not a physical-phone test.
- Mobile tuning evidence: real-touch traces showed tap dispatch within 1–2 ms;
  the remaining early deaths came from high gaps sitting too low for late
  grabs. Raising `GAP_LO` from 0.34 to 0.36 (high gap centre 218 px instead of
  226 px) gave the seeded policy 20/20 gaps on all six seeds at 60 Hz.
- Performance: one canvas, pre-rendered sprite atlas and background tiles,
  boolean image smoothing off, particle arrays reused, no per-frame allocations of
  scale.
- Playtesting (Fullerton): verify with real inputs and a bot, not with intuition.
  The redesigned swing is verified by:
  - `dev/test/swing.mjs`: deterministic invariants on the real game code — rope
    length constant while attached, hand exactly at the rope end, hand follows
    `theta'' = -(g/L) sin theta`, release at `REL` with `ω > 0`, tangential
    velocity, velocity continuity across release, buffered tap, early release,
    one cable per gap, gap band, 120/60/30 Hz step agreement, 12+ gaps cleared.
  - `dev/test/playtest.mjs`: fresh save, real Playwright keyboard (desktop) and
    touch (mobile), works only with the bot reading `__FB` state; cleared 12 gaps
    desktop and 11 gaps mobile in the recorded runs, with clips
    `dev/test/shots/flappybonzi_playtest_clip.mp4` (desktop) and
    `flappybonzi_playtest_mobile.mp4` (mobile).
  - `dev/swing_lab_search*.mjs` (offline design lab, dev only): random search +
    local refinement over 16 constants, scored on the **minimum** passes across
    widths (1034, 800, 600, 360 px), seeds, 30/60/120 Hz and tap latency up to
    50 ms. 216 verification runs: mean 30 gaps, minimum 20 gaps.

## 8. Common mistakes found along the way

- Tuning to the simulator's step rate: the first good-looking config cleared 25
  gaps at 1/120 s bot cadence but only 1–6 when the bot made decisions at 60 Hz
  and 0–1 at 30 Hz. Always evaluate at real frame rates with jitter.
- Knife-edge layouts: a layout that passed the pipe by 6 px is not fair. The
  search now maximises the worst case, and the gap band was narrowed to the
  reachable corridor instead of tuning decimals.
- Double taps on touch: a second tap within ~30 ms of the first releases the new
  swing at once. The test bot waits for the first grab before tapping again, as a
  player would.
- Trusting a "looks right" swing: the old visual cable looked plausible in stills
  but changed length every frame. Recording and frame-by-frame inspection (and the
  rope-length invariant test) caught it.

## Primary sources

- Dong Nguyen / Flappy Bird: Polygon, PocketGamer and Rolling Stone interviews
  (latency, empirical tuning, one-button design).
- Jonasson & Purho, "Juice it or lose it" (GDC 2012); GMTK, "Why Mario's controls
  feel good", "The art of screenshake", "How to make a good game feel" videos.
- Maddy Thorson & Noel Berry, *Celeste* `Player.cs` constants and the "Celeste &
  Forgiveness" talk (coyote time, input buffer).
- Glenn Fiedler, "Fix Your Timestep!" (also "Integration Basics").
- Robert Nystrom, *Game Programming Patterns* (Game Loop).
- Thomas Jakobsen, "Advanced Character Physics" (GDC 2001); Matthias Müller et al.,
  "Position Based Dynamics".
- Brian Sheahan, "Swinging with Spider-Man" (GDC 2019).
- Carl Mungan, "Swinging over the water hole" (simple pendulum kinematics).
- Erin Catto, continuous collision / swept AABB references.
- Squirrel Eiserloh, "Math for Game Programmers: Juicing Your Cameras with Math"
  (GDC 2016); Robert Penner's easing functions.
- Game Accessibility Guidelines; WCAG 2.2 (timing, controls, target size).
- Tracy Fullerton, *Game Design Workshop* (playtesting).
- MDN: `requestAnimationFrame`, Canvas 2D optimization, Pointer Events.
