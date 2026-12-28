# Z3R0 D4Y Films — Studio Introduction Component

A reusable, self-contained animated studio ident for Z3R0 D4Y Films games.
It reconstructs the studio artwork entirely with inline SVG, CSS and JavaScript
(no raster images, no external fonts, no dependencies, no network requests),
synchronizes it with an original procedural Web Audio ident, and ends on an
interactive **WATCH ON YOUTUBE** button.

This folder is the source of truth for the intro used by FlappyBonzi: the game
build inlines `studio-intro/studio-intro.js` into the single `index.html`.
`index.html` in this folder is a standalone demo/test page.

## Files

| File | Purpose |
| --- | --- |
| `studio-intro.js` | The complete component (SVG, animation, audio, DOM, CSS). Zero dependencies. |
| `index.html` | Standalone demo page with duration/reduced-motion controls and the API notes. |

## Quick start

```html
<script src="studio-intro.js"></script>
<script>
  var intro = Z3R0StudioIntro.create({
    duration: 5,                                   // 3 .. 5 seconds (configurable)
    link: 'https://www.youtube.com/@zerodayfilms88',
    audio: true,                                   // procedural Web Audio ident
    reducedMotion: 'auto',                         // true | false | 'auto'
    onStart: function () { /* pause your game */ },
    onComplete: function (info) { /* info.skipped; start gameplay */ }
  });
  intro.start();
</script>
```

## API

`Z3R0StudioIntro.create(options)` returns an instance. The same methods also
exist on the default singleton (`Z3R0StudioIntro.start()`, `.skip()`, ...),
which attaches itself to `document.body` on first use.

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `duration` | number | `5` | Total length in seconds. Clamped to `3`–`5`. |
| `link` | string | `https://www.youtube.com/@zerodayfilms88` | Destination of the YouTube button. |
| `audio` | boolean | `true` | Enable the procedural audio ident. |
| `audioCtx` | AudioContext | `null` | Reuse an existing context (FlappyBonzi passes its game context). |
| `audioDest` | AudioNode | `null` | Optional destination node (FlappyBonzi passes its mute-controlled master gain). |
| `getMuted` | function | `null` | `() => boolean`; checked when the intro starts. |
| `muted` | boolean | `false` | Static mute alternative to `getMuted`. |
| `reducedMotion` | boolean \| `'auto'` | `'auto'` | `'auto'` follows `prefers-reduced-motion: reduce`. |
| `onStart` | function | `null` | Called when the intro begins. |
| `onSkip` | function | `null` | Called when the player skips. |
| `onComplete` | function | `null` | Called with `{ skipped }` after the end transition or skip. |
| `mount` | Element | `document.body` | Where to append the overlay. |

### Instance methods

| Method | Description |
| --- | --- |
| `start(opts?)` | Starts the intro. `opts` may override `duration` and `link` for this run. Ignored while already active. |
| `skip()` | Stops audio and jumps straight to the end transition, then completes. |
| `stop()` | Aborts immediately; hides the overlay and fires no callbacks. |
| `finish()` | Jumps to the final frame and completes normally. |
| `pause()` / `resume()` | Freeze / continue the countdown (also automatic on tab hide, window blur and while the player is on YouTube). |
| `setDuration(sec)` | Sets the duration (clamped to 3–5 s); returns the clamped value. |
| `setLink(url)` | Changes the YouTube destination. |
| `setAudio(opts)` | `true`/`false` or `{ enabled, ctx, dest, getMuted, muted }`. |
| `setReducedMotion(v)` | `true`, `false` or `'auto'`. |
| `isActive()` / `getState()` | Intro state: `active, tl, duration, paused, skipped, reduced, ctaOn, audio, link, phase`. |
| `destroy()` | Stops and removes the overlay from the DOM. |

DOM hooks: `element` (root), `svg`, `stage`, `linkEl`, `skipEl`.

## Behaviour

- **Timeline (fraction of `duration`):** 0–10 % CRT power-on; 10–30 % terminal
  (prompt typing, cursor, skull reveal, camera settle); 30–50 % studio identity
  (title glitch-in, red banner, headline, categories, bass impact); 50–100 %
  hold with the completed artwork and the illuminated YouTube button. The last
  0.3 s is a CRT-collapse transition to gameplay.
- **YouTube button:** a real `<a target="_blank" rel="noopener noreferrer">`
  overlay positioned over the SVG button, with keyboard focus ring, hover
  illumination, press state and a large touch target. It is disabled until it
  appears at the hold. In a Telegram Mini App the click uses
  `Telegram.WebApp.openLink` when available; otherwise the normal new-tab link
  is used. The intro never navigates on its own and never embeds YouTube.
- **Skip:** a small `SKIP INTRO ›` button (top right) or the `Esc` key.
- **Pausing:** the countdown pauses on tab hide, on window blur and when the
  YouTube link is opened. Clicking the dark backdrop, focusing the window or
  pressing Space/Enter resumes it.
- **Resources:** one `requestAnimationFrame` loop while visible; SVG, audio
  graph and listeners are torn down on completion/skip, so the component costs
  nothing when hidden.
- **Reduced motion:** `prefers-reduced-motion` (or `reducedMotion: true`)
  removes glitch jitter, static flicker, RGB pulses, camera drift, scan band
  and CRT collapse; phases resolve with simple opacity steps.
- **Accessibility:** the overlay is a modal dialog (`role="dialog"`,
  `aria-modal="true"`), includes hidden text with the exact promotional copy,
  and blocks stray pointer/keyboard input from reaching the game beneath.

## Promotional text (preserved)

- `Z3R0 D4Y` / `Films`
- `THE INTERNET HAS A DARK HISTORY.`
- `Hackers. Malware.` / `Forgotten software.` / `Internet legends.`
- `WATCH ON YOUTUBE`

Official channel: https://www.youtube.com/@zerodayfilms88
