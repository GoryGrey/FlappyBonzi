# Z3R0 D4Y Films — Studio Promo Panel Component

A reusable, self-contained animated studio promo panel for Z3R0 D4Y Films games.
It reconstructs the studio artwork entirely with inline SVG, CSS and JavaScript
(no raster images, no external fonts, no dependencies, no network requests, no
audio). It runs a continuous, silent CRT build → hold → collapse loop forever
and keeps a real **WATCH ON YOUTUBE** link clickable at all times.

It is a **non-modal panel**, not an intro. It never covers the game, never
captures keyboard or pointer input outside its own YouTube button, never pauses
the game, and never adds a timed delay.

This folder is the source of truth for the panel used by FlappyBonzi: the game
build inlines `studio-intro/studio-intro.js` into the single `index.html`.
`index.html` in this folder is a standalone demo/test page.

## Files

| File | Purpose |
| --- | --- |
| `studio-intro.js` | The complete component (SVG, animation, DOM, CSS). Zero dependencies. |
| `index.html` | Standalone demo page with loop-length / reduced-motion controls and API notes. |

## Quick start

```html
<div id="promo" style="width:320px;height:267px"></div>
<script src="studio-intro.js"></script>
<script>
  var panel = Z3R0StudioIntro.create({
    mount: '#promo',
    link: 'https://www.youtube.com/@zerodayfilms88',
    loop: 7.5,                 // loop length in seconds, 5 .. 16
    reducedMotion: 'auto'      // true | false | 'auto'
  });
  // starts automatically; pass autostart: false and call panel.start() to control it
</script>
```

## API

`Z3R0StudioIntro.create(options)` returns an instance. The helper
`Z3R0StudioIntro.mount(mount, options)` does the same and remembers the last
instance (`Z3R0StudioIntro.instance`, `.getState()`, `.destroy()`).

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `mount` | Element \| selector | `document.body` | Host element. The panel fills it (`width:100%; height:100%`). |
| `link` | string | `https://www.youtube.com/@zerodayfilms88` | Destination of the YouTube button. |
| `loop` | number | `7.5` | Loop length in seconds, clamped to `5`–`16`. |
| `reducedMotion` | boolean \| `'auto'` | `'auto'` | `'auto'` follows `prefers-reduced-motion: reduce` and reacts to changes. |
| `autostart` | boolean | `true` | Start the loop immediately. |
| `label` | string | `'Z3R0 D4Y Films promotional panel with a YouTube link'` | Accessible name of the panel region. |

### Instance methods and properties

| Member | Description |
| --- | --- |
| `start()` | Starts (or resumes) the loop. Returns `false` if already active. |
| `stop()` | Stops the animation loop. The last rendered frame stays visible. |
| `setLoop(sec)` | Sets the loop length (clamped to 5–16 s); returns the clamped value. |
| `setLink(url)` | Changes the YouTube destination. |
| `setReducedMotion(v)` | `true`, `false` or `'auto'`. |
| `isActive()` | `true` while the loop is running. |
| `getState()` | `{ panel: true, active, tl, duration, loop, reduced, ctaOn, link, phase }`. `phase` is `startup`, `terminal`, `identity` or `hold`. |
| `destroy()` | Stops the loop and removes the panel from the DOM. |
| `element` / `svg` / `linkEl` / `stage` | DOM hooks. |

## Behaviour

- **Timeline (fraction of the loop):** 0–10 % CRT power-on; 10–30 % terminal
  (prompt typing, cursor, skull reveal, camera settle); 30–50 % studio identity
  (title glitch-in, red banner, headline, categories); 50–100 % hold with the
  completed artwork and the illuminated YouTube button. The last part of the
  hold is a short CRT-collapse (bright line → black) and the loop restarts.
  SVG updates run at about 30 fps.
- **YouTube button:** a real `<a target="_blank" rel="noopener noreferrer">`
  overlay positioned over the SVG button, always visible and clickable, with
  keyboard focus ring, hover illumination, press state and a large touch target.
  In a Telegram Mini App the click uses `Telegram.WebApp.openLink` when
  available; otherwise the normal new-tab link opens. The panel never navigates
  on its own, never embeds YouTube and never delays the host page.
- **No input stealing:** only the YouTube anchor receives pointer events. The
  rest of the panel is inert, so clicks, taps and keys reach the game or page as
  usual. The component adds no global event listeners and no timers beyond its
  own `requestAnimationFrame` loop.
- **Reduced motion:** `prefers-reduced-motion: reduce` (or
  `reducedMotion: true`) renders one complete static hold frame with the CTA
  visible and does not advance the timeline. It switches automatically if the OS
  setting changes.
- **Resources:** one `requestAnimationFrame` loop while running; no audio graph,
  no timers, no network access.
- **Accessibility:** the host is a labelled `region`; a visually hidden text
  carries the promo copy for screen readers; the CTA has an
  `aria-label` and the text `WATCH ON YOUTUBE`.

## Promotional text (preserved)

- `Z3R0 D4Y` / `Films`
- `THE INTERNET HAS A DARK HISTORY.`
- `Hackers. Malware.` / `Forgotten software.` / `Internet legends.`
- `WATCH ON YOUTUBE`

Official channel: https://www.youtube.com/@zerodayfilms88
