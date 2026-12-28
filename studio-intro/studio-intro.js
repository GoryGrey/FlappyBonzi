/* ============================================================================
   Z3R0 D4Y Films — animated studio introduction component
   ----------------------------------------------------------------------------
   Self-contained, reusable, zero dependencies. Reconstructs the studio ident
   entirely with inline SVG, CSS and JavaScript (no raster artwork, no external
   fonts, no network requests).

   Usage:
     Z3R0StudioIntro.start({ duration: 5, link: 'https://www.youtube.com/@zerodayfilms88' });
     Z3R0StudioIntro.skip();
     Z3R0StudioIntro.stop();
     const inst = Z3R0StudioIntro.create({ duration: 4, onComplete(info) {} });
     inst.start();

   Options:
     duration     3 .. 5 seconds (configurable, clamped)
     link         YouTube destination URL
     audio        true/false (default true)
     audioCtx     optional existing AudioContext to reuse
     audioDest    optional AudioNode destination (e.g. a master gain)
     getMuted     optional () => boolean, checked when the intro starts
     reducedMotion true | false | 'auto' (default 'auto')
     onStart      called when the intro begins
     onSkip       called when the intro is skipped
     onComplete   called when the intro ends: ({ skipped: boolean })
     mount        optional element to append the overlay to (default body)

   Instance API:
     start(opts)  skip()  stop()  finish()  destroy()
     setDuration(sec)  setLink(url)  setAudio(opts)  setReducedMotion(v)
     isActive()  getState()  element  svg  linkEl  skipEl
   ========================================================================== */
(function (global) {
  'use strict';

  var DEFAULT_LINK = 'https://www.youtube.com/@zerodayfilms88';
  var MIN_DURATION = 3, MAX_DURATION = 5, DEFAULT_DURATION = 5;
  var OUT_DUR = 0.30;                    /* CRT collapse at the end (seconds) */
  var P_START = 0.10, P_TERM = 0.30, P_ID = 0.50; /* phase boundaries (fraction of duration) */
  var VW = 1200, VH = 1000;

  /* ---------------------------------------------------------------- helpers */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeIn(t) { t = clamp(t, 0, 1); return t * t; }
  function easeOutBack(t) { t = clamp(t, 0, 1); var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function hash2(a, b) { return hash(a * 57.31 + b * 13.77 + 1.234); }

  /* ------------------------------------------------------------- pixel font */
  var GLYPHS = {
    'A': ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    'B': ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    'C': ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
    'D': ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    'E': ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    'F': ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    'G': ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
    'H': ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    'I': ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
    'J': ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
    'K': ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    'L': ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    'M': ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    'N': ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    'O': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    'P': ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    'Q': ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    'R': ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    'S': ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    'T': ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    'U': ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    'V': ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    'W': ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    'X': ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    'Y': ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    'Z': ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
    '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
    ',': ['00000', '00000', '00000', '00000', '00110', '00100', '01000'],
    '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
    '?': ['01110', '10001', '00001', '00010', '00100', '00000', '00100'],
    "'": ['00100', '00100', '01000', '00000', '00000', '00000', '00000'],
    '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
    ':': ['00000', '00100', '00000', '00000', '00100', '00000', '00000'],
    '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
    '\\': ['10000', '01000', '01000', '00100', '00010', '00010', '00001'],
    '>': ['01000', '00100', '00010', '00001', '00010', '00100', '01000'],
    '_': ['00000', '00000', '00000', '00000', '00000', '00000', '11111'],
    '&': ['01100', '10010', '10100', '01000', '10101', '10010', '01101'],
    /* lowercase pixel forms (x-height rows, ascenders and tails like the artwork) */
    'a': ['00000', '00000', '01110', '00001', '01111', '10001', '01111'],
    'b': ['10000', '10000', '11110', '10001', '10001', '10001', '11110'],
    'c': ['00000', '00000', '01110', '10001', '10000', '10001', '01110'],
    'd': ['00001', '00001', '01111', '10001', '10001', '10001', '01111'],
    'e': ['00000', '00000', '01110', '10001', '11111', '10000', '01110'],
    'f': ['00110', '01001', '01000', '11100', '01000', '01000', '01000'],
    'g': ['00000', '01111', '10001', '10001', '01111', '00001', '01110'],
    'h': ['10000', '10000', '11110', '10001', '10001', '10001', '10001'],
    'i': ['00100', '00000', '01100', '00100', '00100', '00100', '01110'],
    'j': ['00010', '00000', '00110', '00010', '00010', '10010', '01100'],
    'k': ['10000', '10000', '10010', '10100', '11000', '10100', '10010'],
    'l': ['01100', '00100', '00100', '00100', '00100', '00100', '01110'],
    'm': ['00000', '00000', '11010', '10101', '10101', '10101', '10101'],
    'n': ['00000', '00000', '11110', '10001', '10001', '10001', '10001'],
    'o': ['00000', '00000', '01110', '10001', '10001', '10001', '01110'],
    'p': ['00000', '00000', '11110', '10001', '10001', '11110', '10000'],
    'q': ['00000', '00000', '01111', '10001', '10001', '01111', '00001'],
    'r': ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
    's': ['00000', '00000', '01111', '10000', '01110', '00001', '11110'],
    't': ['01000', '01000', '11100', '01000', '01000', '01001', '00110'],
    'u': ['00000', '00000', '10001', '10001', '10001', '10011', '01101'],
    'v': ['00000', '00000', '10001', '10001', '10001', '01010', '00100'],
    'w': ['00000', '00000', '10001', '10001', '10101', '10101', '01010'],
    'x': ['00000', '00000', '10001', '01010', '00100', '01010', '10001'],
    'y': ['00000', '00000', '10001', '10001', '10001', '01111', '00001'],
    'z': ['00000', '00000', '11111', '00010', '00100', '01000', '11111'],
    ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000']
  };

  function glyphFor(ch) {
    if (GLYPHS[ch]) return GLYPHS[ch];
    if (ch >= 'a' && ch <= 'z') return GLYPHS[ch.toUpperCase()];
    return GLYPHS['?'];
  }
  function glyphPath(ch, x, y, cell) {
    var g = glyphFor(ch);
    var parts = [];
    for (var r = 0; r < 7; r++) {
      var row = g[r], c = 0;
      while (c < 5) {
        if (row.charAt(c) === '1') {
          var c2 = c;
          while (c2 < 5 && row.charAt(c2) === '1') c2++;
          var w = (c2 - c) * cell;
          parts.push('M' + (x + c * cell).toFixed(2) + ' ' + (y + r * cell).toFixed(2) +
            'h' + w.toFixed(2) + 'v' + cell.toFixed(2) + 'h' + (-w).toFixed(2) + 'z');
          c = c2;
        } else c++;
      }
    }
    return parts.join('');
  }
  function textWidth(str, cell, gap) {
    gap = gap === undefined ? 1 : gap;
    return str.length ? (str.length - 1) * (5 + gap) * cell + 5 * cell : 0;
  }
  function layoutText(str, x, y, cell, gap) {
    gap = gap === undefined ? 1 : gap;
    var pitch = (5 + gap) * cell;
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      out.push({ ch: ch, x: x + i * pitch, y: y, w: 5 * cell, h: 7 * cell, pitch: pitch, d: glyphPath(ch, x + i * pitch, y, cell) });
    }
    return out;
  }
  function textPath(str, x, y, cell, gap) {
    return layoutText(str, x, y, cell, gap).map(function (l) { return l.d; }).join('');
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function svgEl(name, attrs) {
    var e = document.createElementNS(SVGNS, name);
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    return e;
  }

  /* --------------------------------------------------------------- skull art
     20 x 24 dot-matrix skull inside the CRT. Each pixel becomes a small square
     so the whole skull is one crisp vector path. */
  var SKULL = [
    '......########......',
    '....############....',
    '..################..',
    '.##################.',
    '####################',
    '####################',
    '####################',
    '###..##########..###',
    '##....########....##',
    '##....########....##',
    '###..##########..###',
    '####################',
    '#######..##..#######',
    '######...##...######',
    '#####....##....#####',
    '#######.####.#######',
    '.##################.',
    '..################..',
    '...###..####..###...',
    '...###..####..###...',
    '...####..##..####...',
    '....############....',
    '.....##########.....',
    '......########......'
  ];
  function buildSkullPath(x, y, cell) {
    var parts = [];
    for (var r = 0; r < SKULL.length; r++) {
      var row = SKULL[r], c = 0;
      while (c < row.length) {
        if (row.charAt(c) === '#') {
          var c2 = c;
          while (c2 < row.length && row.charAt(c2) === '#') c2++;
          var gap = 2.2; /* dot gap inside the character cell */
          for (var k = c; k < c2; k++) {
            var px = x + k * cell + gap / 2, py = y + r * cell + gap / 2;
            var s = cell - gap;
            parts.push('M' + px.toFixed(2) + ' ' + py.toFixed(2) + 'h' + s.toFixed(2) + 'v' + s.toFixed(2) + 'h' + (-s).toFixed(2) + 'z');
          }
          c = c2;
        } else c++;
      }
    }
    return parts.join('');
  }
  var SKULL_X = 140, SKULL_Y = 306, SKULL_CELL = 11;
  var SKULL_W = 20 * SKULL_CELL, SKULL_H = SKULL.length * SKULL_CELL;

  /* ------------------------------------------------------------------- CSS */
  var CSS = [
    '.si-root{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;',
    'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);',
    'touch-action:none;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;',
    'font-family:Tahoma,Verdana,sans-serif;overflow:hidden;}',
    '.si-root[hidden]{display:none;}',
    '.si-stage{position:relative;flex:none;background:#000;overflow:hidden;isolation:isolate;}',
    '.si-stage svg{display:block;width:100%;height:100%;transform-origin:50% 50%;}',
    '.si-noise{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:3;mix-blend-mode:screen;background-repeat:repeat;image-rendering:pixelated;}',
    '.si-cta{position:absolute;left:36.2%;top:69.4%;width:61.4%;height:22.8%;display:block;border-radius:14px;cursor:pointer;',
    'background:transparent;text-indent:-9999px;overflow:hidden;pointer-events:none;z-index:2;outline:none;}',
    '.si-cta.si-on{pointer-events:auto;}',
    '.si-cta:focus-visible{outline:3px solid #c9ffb8;outline-offset:2px;box-shadow:0 0 0 6px rgba(90,230,80,.35);}',
    '.si-sr{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}',
    '.si-skip{position:absolute;top:calc(env(safe-area-inset-top) + 10px);right:calc(env(safe-area-inset-right) + 10px);z-index:5;',
    'background:rgba(8,14,8,.74);color:#bfe8b8;border:1px solid #3f8a3a;border-radius:5px;padding:10px 14px;min-height:40px;',
    'font:bold 11px Tahoma,Verdana,sans-serif;letter-spacing:.09em;cursor:pointer;touch-action:manipulation;}',
    '.si-skip:hover,.si-skip:focus-visible{color:#eaffd6;border-color:#8dff7a;outline:none;box-shadow:0 0 0 2px rgba(120,240,100,.3);}',
    '.si-skip:active{transform:translateY(1px);}',
    '.si-root.si-hot #si-cta-border{stroke:#a4ff8e;}',
    '.si-root.si-hot #si-cta-inner{stroke:#3f9a3a;}',
    '.si-root.si-hot #si-cta-text path{fill:#d2ffc2;}',
    '.si-root.si-hot #si-cta-glow{opacity:.55;}',
    '.si-root.si-pressed #si-cta{transform:translateY(5px);}',
    '.si-root.si-pressed #si-cta-glow{opacity:.2;}',
    '.si-root.si-reduced *{transition:none !important;animation:none !important;}',
    '@media (prefers-reduced-motion: reduce){.si-root *{transition:none !important;animation:none !important;}}'
  ].join('');
  var STYLE_ID = 'si-style';

  /* ------------------------------------------------------------------- SVG */
  function svgSkeleton() {
    /* keyboard keys are generated in JS and placed into #si-keys */
    return [
      '<svg id="si-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">',
      '<defs>',
      '<linearGradient id="si-mon-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bcbab0"/><stop offset=".45" stop-color="#908e85"/><stop offset="1" stop-color="#56544d"/></linearGradient>',
      '<linearGradient id="si-kb-g" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stop-color="#b9b7ac"/><stop offset=".55" stop-color="#8e8c82"/><stop offset="1" stop-color="#5a584f"/></linearGradient>',
      '<radialGradient id="si-screenglow" cx=".5" cy=".52" r=".68"><stop offset="0" stop-color="#0c2c0c"/><stop offset=".55" stop-color="#051206"/><stop offset="1" stop-color="#010301"/></radialGradient>',
      '<linearGradient id="si-banner-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3326"/><stop offset=".45" stop-color="#e41515"/><stop offset="1" stop-color="#b60c0c"/></linearGradient>',
      '<linearGradient id="si-bandg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dffb0" stop-opacity="0"/><stop offset=".5" stop-color="#9dffb0" stop-opacity=".9"/><stop offset="1" stop-color="#9dffb0" stop-opacity="0"/></linearGradient>',
      '<radialGradient id="si-vig" cx=".5" cy=".5" r=".74"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".68" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity=".86"/></radialGradient>',
      '<radialGradient id="si-skullg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3bff55" stop-opacity=".55"/><stop offset=".55" stop-color="#2bff44" stop-opacity=".18"/><stop offset="1" stop-color="#2bff44" stop-opacity="0"/></radialGradient>',
      '<pattern id="si-scan" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="2.6" fill="#000" opacity=".62"/></pattern>',
      '<filter id="si-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
      '<filter id="si-glow-sm" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
      '<clipPath id="si-screenclip"><rect x="72" y="228" width="322" height="360" rx="16"/></clipPath>',
      '<clipPath id="si-skullclip"><rect id="si-skull-clip" x="' + (SKULL_X - 4) + '" y="' + (SKULL_Y - 4) + '" width="' + (SKULL_W + 8) + '" height="0"/></clipPath>',
      '<clipPath id="si-camclip"><rect x="0" y="0" width="1200" height="1000"/></clipPath>',
      '</defs>',
      '<rect width="1200" height="1000" fill="#060606"/>',

      /* ---- desktop scene: CRT monitor + keyboard on the left ---- */
      '<g id="si-scene">',
      '<g id="si-cam">',
      '<g id="si-monitor">',
      /* stand shadow */
      '<ellipse cx="240" cy="700" rx="250" ry="26" fill="#000" opacity=".55"/>',
      /* casing right-depth */
      '<path d="M452 148 L478 136 L494 606 L466 648 Z" fill="#45433d"/>',
      /* casing front */
      '<path d="M18 168 Q18 146 40 144 L424 128 Q450 126 456 150 L470 612 Q471 646 442 656 L30 680 Q8 682 6 654 Z" fill="url(#si-mon-g)" stroke="#262520" stroke-width="4"/>',
      /* casing top highlight + left highlight */
      '<path d="M26 160 L430 141" stroke="#eeeade" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>',
      '<path d="M14 176 L20 646" stroke="#e2ded1" stroke-width="4" opacity=".35" fill="none" stroke-linecap="round"/>',
      /* bezel */
      '<rect x="34" y="176" width="414" height="466" rx="20" fill="#8d8b82" stroke="#514f48" stroke-width="3"/>',
      /* screen cavity */
      '<rect x="58" y="210" width="354" height="396" rx="24" fill="#0a0d0a" stroke="#393731" stroke-width="4"/>',
      /* CRT glass */
      '<rect id="si-glass" x="72" y="228" width="322" height="360" rx="16" fill="url(#si-screenglow)"/>',
      /* phosphor tint over screen */
      '<rect id="si-phos" x="72" y="228" width="322" height="360" rx="16" fill="#22ff44" opacity="0"/>',
      /* prompt + skull clipped to screen */
      '<g clip-path="url(#si-screenclip)">',
      '<ellipse id="si-skullglow" cx="' + (SKULL_X + SKULL_W / 2) + '" cy="' + (SKULL_Y + SKULL_H / 2 + 6) + '" rx="190" ry="196" fill="url(#si-skullg)" opacity="0"/>',
      '<g id="si-skull"><g clip-path="url(#si-skullclip)"><path id="si-skull-path" d="" fill="#55f055"/><path id="si-skull-hi" d="" fill="#8dff8a" opacity="0"/></g></g>',
      '<g id="si-prompt"></g>',
      '<rect id="si-cursor" x="248" y="250" width="16" height="42" fill="#9dff8a" opacity="0"/>',
      '</g>',
      /* glass glare streak */
      '<path d="M84 244 L236 240 L150 580 L82 576 Z" fill="#ffffff" opacity=".035"/>',
      /* brand plate + power LED */
      '<rect x="188" y="620" width="96" height="16" rx="2" fill="#b9b7ac" stroke="#6f6d64" stroke-width="1.5"/>',
      '<text x="236" y="632" text-anchor="middle" font-family="Tahoma,Verdana,sans-serif" font-size="10" font-weight="bold" fill="#5c5a52" letter-spacing="1.5">Z3R0</text>',
      '<circle id="si-led" cx="424" cy="628" r="5" fill="#2c2c28"/><circle id="si-led-on" cx="424" cy="628" r="3" fill="#6dff5b" opacity="0"/>',
      '</g>', /* /monitor */

      /* vintage keyboard */
      '<g id="si-keyboard">',
      '<ellipse cx="250" cy="868" rx="270" ry="26" fill="#000" opacity=".5"/>',
      '<path d="M86 726 L402 710 L492 824 L18 856 Z" fill="url(#si-kb-g)" stroke="#2c2b26" stroke-width="3"/>',
      '<path d="M18 856 L492 824 L482 850 L28 878 Z" fill="#535149" stroke="#2c2b26" stroke-width="2.5"/>',
      '<g transform="matrix(1 -0.10 0.20 1 78 742)">',
      '<g id="si-keys"></g>',
      '</g>',
      '</g>', /* /keyboard */
      '</g>', /* /si-cam */

      /* ---- right column: studio identity ---- */
      '<g id="si-right">',
      '<g id="si-title-rgb-r" opacity=".85"></g>',
      '<g id="si-title-rgb-c" opacity=".85"></g>',
      '<g id="si-title-main"></g>',

      '<g id="si-banner">',
      '<g id="si-banner-shape">',
      '<path d="M484 292 L1122 280 L1178 294 L1174 348 L1186 374 L1176 424 L1184 456 L1108 468 L522 462 L474 446 L486 392 L474 344 Z" fill="url(#si-banner-g)"/>',
      '<g id="si-banner-distress"></g>',
      '</g>',
      '<g id="si-banner-text1"></g>',
      '<g id="si-banner-text2"></g>',
      '</g>',

      '<g id="si-cats"></g>',

      /* WATCH ON YOUTUBE button */
      '<g id="si-cta">',
      '<g id="si-cta-in">',
      '<rect id="si-cta-glow" x="434" y="698" width="728" height="224" rx="21" fill="none" stroke="#8dff7a" stroke-width="7" opacity="0"/>',
      '<rect id="si-cta-border" x="440" y="704" width="716" height="212" rx="18" fill="#040804" stroke="#4bd448" stroke-width="5"/>',
      '<rect id="si-cta-inner" x="452" y="716" width="692" height="188" rx="12" fill="#050a05" stroke="#1c5a1c" stroke-width="2"/>',
      '<g id="si-yt">',
      '<rect x="478" y="750" width="202" height="132" rx="28" fill="#f01818"/>',
      '<rect x="478" y="750" width="202" height="64" rx="28" fill="#ff3a30" opacity=".35"/>',
      '<polygon points="562,786 562,846 618,816" fill="#f6f6f6"/>',
      '</g>',
      '<g id="si-cta-text"></g>',
      '</g>',
      '</g>',
      '</g>', /* /si-right */
      '</g>', /* /si-scene */

      /* ---- CRT treatment over everything ---- */
      '<g id="si-streaks"><g id="si-streak-list"></g></g>',
      '<g id="si-gbars"></g>',
      '<rect id="si-scan" x="0" y="0" width="1200" height="1000" fill="url(#si-scan)" opacity="0"/>',
      '<rect id="si-band" x="0" y="-160" width="1200" height="150" fill="url(#si-bandg)" opacity="0"/>',
      '<rect id="si-vig" width="1200" height="1000" fill="url(#si-vig)" opacity="0"/>',
      '<rect id="si-beam" x="0" y="490" width="1200" height="20" fill="#d8ffd2" opacity="0"/>',
      '<rect id="si-flash" width="1200" height="1000" fill="#eaffea" opacity="0"/>',
      '</svg>'
    ].join('');
  }

  /* ---------------------------------------------------------- populate DOM */
  function populate(els) {
    /* skull */
    els.skullPath.setAttribute('d', buildSkullPath(SKULL_X, SKULL_Y, SKULL_CELL));
    if (els.skullHi) els.skullHi.setAttribute('d', buildSkullPath(SKULL_X, SKULL_Y, SKULL_CELL));

    /* prompt: C:\> typed one glyph at a time */
    var prompt = 'C:\\>';
    var pcell = 6, px = 98, py = 250;
    var pchars = layoutText(prompt, px, py, pcell, 1);
    els.prompt.innerHTML = '';
    els.pchars = pchars.map(function (l, i) {
      var g = svgEl('g', { 'class': 'si-pchar', 'data-i': i });
      if (l.d) g.appendChild(svgEl('path', { d: l.d, fill: '#7dff6a' }));
      els.prompt.appendChild(g);
      return g;
    });
    els.promptWidth = pchars.length ? (pchars[pchars.length - 1].x + pchars[pchars.length - 1].w) : px;

    /* keyboard keys */
    els.keys.innerHTML = '';
    var rowCounts = [13, 13, 12, 11];
    var keyFills = ['#77756c', '#6b6960', '#5f5d55', '#55534b'];
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < rowCounts[r]; c++) {
        var kx = (r === 0 ? 8 : 0) + c * 25 + (r === 3 ? 14 : 0);
        var ky = r * 17;
        els.keys.appendChild(svgEl('rect', {
          x: kx, y: ky, width: 21, height: 12, rx: 1.5,
          fill: keyFills[r], stroke: '#24231f', 'stroke-width': 1.2
        }));
        els.keys.appendChild(svgEl('rect', { x: kx + 1.5, y: ky + 1.5, width: 18, height: 2.4, rx: 1, fill: '#a5a399', opacity: '.35' }));
      }
    }
    /* space bar */
    els.keys.appendChild(svgEl('rect', { x: 88, y: 69, width: 196, height: 13, rx: 2, fill: '#57554d', stroke: '#24231f', 'stroke-width': 1.2 }));
    els.keys.appendChild(svgEl('rect', { x: 90, y: 70.5, width: 192, height: 3, rx: 1, fill: '#a5a399', opacity: '.3' }));

    /* studio title, line by line, each letter its own group for glitch motion */
    var tcell = 14;
    var line1 = 'Z3R0 D4Y', line2 = 'Films';
    var l1x = 496, l1y = 30;
    var l2w = textWidth(line2, tcell, 1), l2x = 850 - l2w / 2, l2y = 152;
    var titleDefs = [
      { line: 0, letters: layoutText(line1, l1x, l1y, tcell, 1) },
      { line: 1, letters: layoutText(line2, l2x, l2y, tcell, 1) }
    ];
    function buildTitleLayer(node) {
      node.innerHTML = '';
      titleDefs.forEach(function (def) {
        def.letters.forEach(function (l, i) {
          var g = svgEl('g', {
            'class': 'si-lt', 'data-line': def.line, 'data-i': i,
            'data-bx': l.x, 'data-by': l.y, 'data-bw': l.w, 'data-bh': l.h
          });
          if (l.d) g.appendChild(svgEl('path', { d: l.d, fill: '#efffe9' }));
          node.appendChild(g);
        });
      });
    }
    buildTitleLayer(els.titleMain);
    els.titleMain.setAttribute('fill', '#efffe9');
    els.titleR.innerHTML = els.titleMain.innerHTML;
    els.titleC.innerHTML = els.titleMain.innerHTML;
    var tint = function (node, col) {
      node.querySelectorAll('path').forEach(function (p) { p.setAttribute('fill', col); });
    };
    tint(els.titleR, '#ff2e2e');
    tint(els.titleC, '#22e8ff');
    els.titleMain.querySelectorAll('path').forEach(function (p) { p.setAttribute('fill', '#efffe9'); });

    /* gather letter refs across the three RGB layers */
    var mainL = els.titleMain.querySelectorAll('.si-lt');
    var rL = els.titleR.querySelectorAll('.si-lt');
    var cL = els.titleC.querySelectorAll('.si-lt');
    els.titleLetters = [];
    for (var t = 0; t < mainL.length; t++) {
      els.titleLetters.push({
        g: mainL[t], r: rL[t], c: cL[t],
        line: +mainL[t].getAttribute('data-line'),
        i: +mainL[t].getAttribute('data-i'),
        bx: +mainL[t].getAttribute('data-bx'),
        by: +mainL[t].getAttribute('data-by'),
        bw: +mainL[t].getAttribute('data-bw'),
        bh: +mainL[t].getAttribute('data-bh')
      });
    }

    /* red headline banner text */
    var b1 = 'THE INTERNET HAS A', b2 = 'DARK HISTORY.';
    els.bannerText1.innerHTML = '';
    els.bannerText2.innerHTML = '';
    var b1cell = 6.0, b1x = 510, b1y = 313;
    var b1w = textWidth(b1, b1cell, 1);
    layoutText(b1, b1x, b1y, b1cell, 1).forEach(function (l) {
      els.bannerText1.appendChild(svgEl('path', { d: l.d, fill: '#140606' }));
    });
    var b2cell = 7.4, b2w = textWidth(b2, b2cell, 1), b2x = Math.round(b1x + b1w / 2 - b2w / 2), b2y = 383;
    layoutText(b2, b2x, b2y, b2cell, 1).forEach(function (l) {
      els.bannerText2.appendChild(svgEl('path', { d: l.d, fill: '#140606' }));
    });

    /* distress marks along the banner edges (deterministic, not random per frame) */
    els.bannerDistress.innerHTML = '';
    for (var d = 0; d < 26; d++) {
      var edge = d % 2 === 0;
      var dx = 482 + hash2(3, d) * 640;
      var dy = edge ? (286 + hash2(5, d) * 14) : (448 + hash2(7, d) * 20);
      var dw = 12 + hash2(9, d) * 40;
      var dh = 2 + hash2(11, d) * 4;
      els.bannerDistress.appendChild(svgEl('rect', {
        x: dx.toFixed(1), y: dy.toFixed(1), width: dw.toFixed(1), height: dh.toFixed(1),
        fill: d % 3 === 0 ? '#0a0505' : '#ff4a3a', opacity: (0.35 + hash2(13, d) * 0.45).toFixed(2)
      }));
    }
    /* a few dark scratches across the banner */
    for (var s = 0; s < 9; s++) {
      els.bannerDistress.appendChild(svgEl('rect', {
        x: (500 + hash2(17, s) * 650).toFixed(1),
        y: (300 + hash2(19, s) * 150).toFixed(1),
        width: (20 + hash2(23, s) * 70).toFixed(1),
        height: (1.5 + hash2(29, s) * 2).toFixed(1),
        fill: '#120505', opacity: (0.25 + hash2(31, s) * 0.35).toFixed(2)
      }));
    }

    /* category lines */
    var cats = ['Hackers. Malware.', 'Forgotten software.', 'Internet legends.'];
    var ccell = 5.6, cys = [486, 546, 606], ccx = 852;
    els.cats.innerHTML = '';
    els.catsLines = cats.map(function (txt, i) {
      var w = textWidth(txt, ccell, 1);
      var g = svgEl('g', { 'class': 'si-cat', 'data-i': i });
      g.appendChild(svgEl('path', { d: textPath(txt, ccx - w / 2, cys[i], ccell, 1), fill: '#e8f8e4' }));
      els.cats.appendChild(g);
      return g;
    });

    /* CTA text */
    var cta1 = 'WATCH ON', cta2 = 'YOUTUBE.';
    var tcell2 = 7.6;
    els.ctaText.innerHTML = '';
    els.ctaText.appendChild(svgEl('path', { d: textPath(cta1, 742, 740, tcell2, 1), fill: '#7bff6a' }));
    els.ctaText.appendChild(svgEl('path', { d: textPath(cta2, 742, 804, tcell2, 1), fill: '#7bff6a' }));

    /* analog horizontal streaks (subtle CRT signal distortion) */
    els.streaks = document.getElementById('si-streak-list');
    els.streaks.innerHTML = '';
    els.streakList = [];
    for (var q = 0; q < 14; q++) {
      var srect = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, fill: '#fff', opacity: 0 });
      els.streaks.appendChild(srect);
      els.streakList.push(srect);
    }

    /* glitch bars */
    els.gbars.innerHTML = '';
    els.gbarsList = [];
    for (var b = 0; b < 6; b++) {
      var rect = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, fill: '#fff', opacity: 0 });
      els.gbars.appendChild(rect);
      els.gbarsList.push(rect);
    }
  }

  /* ------------------------------------------------------------ noise tile */
  var noiseUri = null;
  function getNoiseUri() {
    if (noiseUri) return noiseUri;
    try {
      var size = 128;
      var cn = document.createElement('canvas'); cn.width = size; cn.height = size;
      var c = cn.getContext('2d');
      var img = c.createImageData(size, size);
      for (var i = 0; i < img.data.length; i += 4) {
        var v = (Math.random() * 255) | 0;
        img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v;
        img.data[i + 3] = Math.random() < 0.5 ? 70 : 26;
      }
      c.putImageData(img, 0, 0);
      noiseUri = cn.toDataURL('image/png');
    } catch (e) { noiseUri = ''; }
    return noiseUri;
  }

  /* ----------------------------------------------------------------- audio */
  function getNoiseBuffer(ctx) {
    if (ctx.__siNoise) return ctx.__siNoise;
    var len = Math.floor(ctx.sampleRate * 1.0);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    ctx.__siNoise = buf;
    return buf;
  }

  function stopIntroAudio(S, closeOwn) {
    var a = S.audio;
    if (!a) return;
    S.audio = null;
    try { a.srcs.forEach(function (s) { try { s.onended = null; s.stop(); } catch (e) {} }); } catch (e) {}
    try { if (a.bus) a.bus.disconnect(); } catch (e) {}
    if (a.ownCtx && a.ctx && closeOwn !== false) { try { a.ctx.close(); } catch (e) {} }
  }

  function startIntroAudio(S) {
    var o = S.opts;
    if (!o.audio) return;
    var muted = typeof o.getMuted === 'function' ? !!o.getMuted() : !!o.muted;
    if (muted) return;
    try {
      var ctx = o.audioCtx;
      var ownCtx = false;
      if (!ctx) {
        var AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return;
        ctx = new AC();
        ownCtx = true;
      }
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume().catch(function () {});
      var dest = o.audioDest || ctx.destination;
      var bus = ctx.createGain(); bus.gain.value = 0.85; bus.connect(dest);
      var noiseBuf = getNoiseBuffer(ctx);
      var srcs = [];
      var D = S.duration;
      var now = ctx.currentTime + 0.035;

      function tone(type, f1, f2, t, dur, vol) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var t0 = Math.max(ctx.currentTime, now + t);
        osc.type = type;
        osc.frequency.setValueAtTime(Math.max(20, f1), t0);
        if (f2 && f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.012, dur * 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g); g.connect(bus);
        osc.start(t0); osc.stop(t0 + dur + 0.04);
        srcs.push(osc);
      }
      function nz(t, dur, vol, ftype, freq, delay) {
        var s = ctx.createBufferSource(); s.buffer = noiseBuf;
        var f = ctx.createBiquadFilter(); f.type = ftype || 'bandpass'; f.frequency.value = freq || 1800; f.Q.value = 0.7;
        var g = ctx.createGain();
        var t0 = Math.max(ctx.currentTime, now + t);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        s.connect(f); f.connect(g); g.connect(bus);
        s.start(t0, (delay === undefined ? Math.random() * 0.4 : delay) % 0.9);
        s.stop(t0 + dur + 0.05);
        srcs.push(s);
      }

      /* continuous faint analog static bed */
      var bed = ctx.createBufferSource(); bed.buffer = noiseBuf; bed.loop = true;
      var bf = ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 2200; bf.Q.value = 0.5;
      var bg = ctx.createGain();
      bg.gain.setValueAtTime(0.0001, now);
      bg.gain.linearRampToValueAtTime(0.055, now + 0.25);
      bg.gain.setValueAtTime(0.055, Math.max(now + 0.4, now + D - 0.55));
      bg.gain.linearRampToValueAtTime(0.0001, now + D - 0.15);
      bed.connect(bf); bf.connect(bg); bg.connect(bus);
      bed.start(now); bed.stop(now + D + 0.05);
      srcs.push(bed);

      /* 0.0-0.5s: CRT power-on */
      tone('sine', 135, 34, 0, 0.45, 0.5);
      tone('sine', 7200, 11200, 0.02, 0.55, 0.02);
      nz(0, 0.34, 0.24, 'highpass', 3400);

      /* 0.5-1.5s: retro startup beeps + terminal typing */
      var t1 = P_START * D;
      tone('square', 523, 523, t1 + 0.03, 0.07, 0.1);
      tone('square', 784, 784, t1 + 0.12, 0.07, 0.1);
      tone('square', 1046, 1046, t1 + 0.21, 0.15, 0.1);
      var span = (P_TERM - P_START) * D;
      for (var i = 0; i < 4; i++) {
        var tt = t1 + (0.06 + i * 0.105) * span;
        tone('square', 1750, 1050, tt, 0.026, 0.055);
        nz(tt, 0.024, 0.09, 'highpass', 2600);
      }
      /* skull materialise whirr */
      tone('sawtooth', 150, 430, t1 + 0.30 * span, 0.5, 0.032);
      nz(t1 + 0.28 * span, 0.55, 0.035, 'bandpass', 900);

      /* 1.5-2.5s: glitch + cinematic bass impact + category blips */
      var t2 = P_TERM * D, span2 = (P_ID - P_TERM) * D;
      nz(t2, 0.13, 0.3, 'bandpass', 1400);
      tone('square', 1400, 110, t2, 0.12, 0.13);
      var ti = t2 + 0.24 * span2;
      tone('sine', 66, 30, ti, 0.78, 0.82);
      tone('sawtooth', 98, 48, ti, 0.32, 0.1);
      nz(ti, 0.45, 0.5, 'lowpass', 210);
      for (var ci = 0; ci < 3; ci++) {
        tone('square', 1300, 1300, t2 + (0.46 + ci * 0.11) * span2, 0.03, 0.035);
      }

      /* 2.5s: YouTube button illuminates */
      var t3 = P_ID * D;
      tone('triangle', 1046, 1046, t3, 0.3, 0.09);
      tone('triangle', 1568, 1568, t3 + 0.09, 0.34, 0.07);
      nz(t3, 0.22, 0.04, 'highpass', 5000);

      S.audio = { ctx: ctx, bus: bus, srcs: srcs, ownCtx: ownCtx };
    } catch (e) { /* audio unavailable: the intro stays silent */ }
  }

  /* ------------------------------------------------------------- instance */
  function create(userOpts) {
    userOpts = userOpts || {};
    var o = {
      duration: DEFAULT_DURATION, link: DEFAULT_LINK, audio: true,
      audioCtx: null, audioDest: null, getMuted: null, muted: false,
      reducedMotion: 'auto', onStart: null, onSkip: null, onComplete: null,
      mount: null
    };
    for (var k in userOpts) if (Object.prototype.hasOwnProperty.call(userOpts, k) && userOpts[k] !== undefined) o[k] = userOpts[k];
    o.duration = clamp(Number(o.duration) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);

    /* inject the stylesheet once per document */
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement('style');
      st.id = STYLE_ID; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var root = document.createElement('div');
    root.id = 'si-root';
    root.className = 'si-root';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Z3R0 D4Y Films studio introduction');
    root.setAttribute('tabindex', '-1');

    var stage = document.createElement('div');
    stage.className = 'si-stage';
    stage.innerHTML = svgSkeleton();
    var svg = stage.querySelector('#si-svg');
    var noise = document.createElement('div');
    noise.className = 'si-noise';
    var cta = document.createElement('a');
    cta.className = 'si-cta';
    cta.href = o.link;
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    cta.tabIndex = -1;
    cta.setAttribute('aria-label', 'Watch Z3R0 D4Y Films on YouTube (opens in a new tab)');
    cta.textContent = 'WATCH ON YOUTUBE';
    var sr = document.createElement('p');
    sr.className = 'si-sr';
    sr.textContent = 'Z3R0 D4Y Films. The Internet has a dark history. Hackers. Malware. Forgotten software. Internet legends. Watch on YouTube.';
    stage.appendChild(sr);
    stage.appendChild(noise);
    stage.appendChild(cta);
    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'si-skip';
    skipBtn.textContent = 'SKIP INTRO \u203A';
    skipBtn.setAttribute('aria-label', 'Skip studio introduction');
    root.appendChild(stage);
    root.appendChild(skipBtn);

    var mount = o.mount || document.body;
    mount.appendChild(root);

    /* collect element refs */
    function $(id) { return svg.querySelector('#' + id); }
    var els = {
      svg: svg,
      scene: $('si-scene'), cam: $('si-cam'),
      monitor: $('si-monitor'), keyboard: $('si-keyboard'),
      glass: $('si-glass'), phos: $('si-phos'),
      skull: $('si-skull'), skullPath: $('si-skull-path'), skullHi: $('si-skull-hi'), skullGlow: $('si-skullglow'), skullClip: $('si-skull-clip'),
      prompt: $('si-prompt'), cursor: $('si-cursor'),
      led: $('si-led'), ledOn: $('si-led-on'),
      keys: $('si-keys'),
      titleMain: $('si-title-main'), titleR: $('si-title-rgb-r'), titleC: $('si-title-rgb-c'),
      banner: $('si-banner'), bannerShape: $('si-banner-shape'), bannerDistress: $('si-banner-distress'),
      bannerText1: $('si-banner-text1'), bannerText2: $('si-banner-text2'),
      cats: $('si-cats'),
      cta: $('si-cta'), ctaIn: $('si-cta-in'), ctaGlow: $('si-cta-glow'), ctaText: $('si-cta-text'),
      yt: $('si-yt'),
      gbars: $('si-gbars'),
      streaks: $('si-streaks'),
      scan: $('si-scan'), band: $('si-band'), vig: $('si-vig'),
      beam: $('si-beam'), flash: $('si-flash')
    };
    populate(els);
    if (noiseUri !== '') noise.style.backgroundImage = 'url("' + getNoiseUri() + '")';

    var S = {
      opts: o, root: root, stage: stage, svg: svg, els: els, noise: noise,
      cta: cta, skipBtn: skipBtn,
      active: false, paused: false, skipped: false,
      tl: 0, duration: o.duration, raf: 0, lastTs: 0,
      audio: null, ownCtx: false,
      reduced: false, ctaOn: false, ctaAppearT: 0,
      lastNoiseK: -1
    };

    function resolveReduced() {
      var rm = o.reducedMotion;
      if (rm === true) return true;
      if (rm === false) return false;
      try { return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
    }

    /* stage fit: preserve the 6:5 artwork aspect inside the available viewport */
    function fit() {
      var rw = global.innerWidth || document.documentElement.clientWidth || 1200;
      var rh = global.innerHeight || document.documentElement.clientHeight || 1000;
      var cs = global.getComputedStyle ? global.getComputedStyle(root) : null;
      var pt = cs ? parseFloat(cs.paddingTop) || 0 : 0;
      var pr = cs ? parseFloat(cs.paddingRight) || 0 : 0;
      var pb = cs ? parseFloat(cs.paddingBottom) || 0 : 0;
      var pl = cs ? parseFloat(cs.paddingLeft) || 0 : 0;
      var aw = Math.max(1, rw - pl - pr), ah = Math.max(1, rh - pt - pb);
      var s = Math.min(aw / VW, ah / VH);
      var w = Math.max(1, Math.floor(VW * s)), h = Math.max(1, Math.floor(VH * s));
      stage.style.width = w + 'px';
      stage.style.height = h + 'px';
    }

    function setCtaOn(on) {
      if (S.ctaOn === on) return;
      S.ctaOn = on;
      cta.classList.toggle('si-on', on);
      cta.tabIndex = on ? 0 : -1;
    }

    function applyLink(url) {
      o.link = url || DEFAULT_LINK;
      cta.href = o.link;
    }
    applyLink(o.link);

    /* ------------------------------------------------------------ render */
    function setTransform(node, tx, ty, skewX, scaleY) {
      var cx = tx.cx, cy = tx.cy;
      node.setAttribute('transform',
        'translate(' + (cx + (scaleY && scaleY.dx || 0)).toFixed(2) + ' ' + (cy + (scaleY && scaleY.dy || 0)).toFixed(2) + ') ' +
        'skewX(' + (skewX || 0).toFixed(4) + ') ' +
        'scale(1 ' + (scaleY && scaleY.sy !== undefined ? scaleY.sy : 1).toFixed(3) + ') ' +
        'translate(' + (-cx).toFixed(2) + ' ' + (-cy).toFixed(2) + ')');
    }

    function render(tl) {
      var D = S.duration;
      var reduced = S.reduced;
      var p = tl / D;
      var outStart = D - OUT_DUR;
      var out = Math.max(0, tl - outStart);
      var outF = clamp(out / OUT_DUR, 0, 1);

      /* --- scene visibility + startup beam --- */
      var sceneOp = 1;
      var beamOp = 0, beamSx = 1, beamSy = 1;
      if (p < P_START) {
        var q0 = clamp(p / P_START, 0, 1);
        sceneOp = smooth((q0 - 0.28) / 0.55);
        if (reduced) {
          beamOp = 0;
        } else if (q0 < 0.34) {
          var k = q0 / 0.34;
          beamSx = easeOut(k); beamSy = 0.8; beamOp = 0.95 * k;
        } else if (q0 < 0.72) {
          var k2 = (q0 - 0.34) / 0.38;
          beamSx = 1; beamSy = 0.8 + easeIn(k2) * 70; beamOp = 0.95 * (1 - k2);
        }
      }
      els.scene.setAttribute('opacity', (sceneOp * (1 - easeIn(outF))).toFixed(3));

      if (beamOp > 0.001) {
        els.beam.setAttribute('opacity', beamOp.toFixed(3));
        els.beam.setAttribute('transform',
          'translate(600 500) scale(' + beamSx.toFixed(3) + ' ' + beamSy.toFixed(3) + ') translate(-600 -500)');
      } else {
        els.beam.setAttribute('opacity', '0');
      }

      /* --- camera: subtle move into position, then gentle parallax --- */
      var camY = 0, camScale = 1;
      if (p < P_TERM) {
        var c = smooth(clamp((p - 0.04) / (P_TERM - 0.14), 0, 1));
        camY = (1 - c) * 34; camScale = 1.06 - 0.06 * c;
      } else if (!reduced) {
        camY = Math.sin(tl * 0.55) * 2.2;
      }
      if (reduced) camY = 0;
      els.cam.setAttribute('transform',
        'translate(600 500) scale(' + camScale.toFixed(4) + ') translate(-600 ' + (-(500 + camY)).toFixed(2) + ')');

      /* --- terminal phase: typed prompt, cursor, skull, CRT glow --- */
      var tp = (p - P_START) / (P_TERM - P_START); /* 0..1 between .10 and .30 */
      var typed = 0;
      if (tp >= 0) typed = clamp(Math.floor((tp - 0.06) / 0.105) + 1, 0, 4);
      for (var i = 0; i < els.pchars.length; i++) {
        var on = i < typed;
        els.pchars[i].setAttribute('opacity', on ? '1' : '0');
      }
      var cursorOp = 0;
      if (typed >= 4 && tp > 0.42) {
        if (reduced) cursorOp = 1;
        else cursorOp = Math.sin(tl * Math.PI * 2 * 0.95) > -0.15 ? 1 : 0.04;
      }
      els.cursor.setAttribute('opacity', cursorOp.toFixed(2));

      var skullF = smooth(clamp((tp - 0.28) / 0.58, 0, 1));
      els.skullClip.setAttribute('height', (SKULL_H + 8) * skullF < 0.01 ? 0 : ((SKULL_H + 8) * skullF).toFixed(1));
      els.skullPath.setAttribute('opacity', skullF > 0.002 ? '1' : '0');
      els.skullGlow.setAttribute('opacity', (skullF * (0.9 + 0.1 * Math.sin(tl * 3.3))).toFixed(3));
      els.skullHi.setAttribute('opacity', (skullF * 0.22).toFixed(3));
      /* phosphor glow builds up while the screen warms up */
      var warm = smooth(clamp(tp / 0.5, 0, 1));
      var glowBoost = reduced ? 0 : Math.sin(tl * 29) * 0.012 + Math.sin(tl * 7.3) * 0.012;
      els.phos.setAttribute('opacity', (0.012 + 0.035 * warm + glowBoost).toFixed(3));
      els.glass.setAttribute('opacity', (0.25 + 0.75 * warm).toFixed(3));
      /* power LED comes on with the screen */
      var ledOp = tp >= 0 ? smooth(clamp(tp / 0.18, 0, 1)) : 0;
      els.ledOn.setAttribute('opacity', ledOp.toFixed(2));

      /* monitor / keyboard reveal offsets */
      var mY = 0, kY = 0;
      if (p < P_TERM) {
        var rv = smooth(clamp(tp / 0.55, 0, 1));
        mY = (1 - rv) * 26; kY = (1 - rv) * 44;
      }
      els.monitor.setAttribute('transform', 'translate(0 ' + mY.toFixed(2) + ')');
      els.keyboard.setAttribute('transform', 'translate(0 ' + kY.toFixed(2) + ')');

      /* --- studio title: letters glitch into place --- */
      var q = (p - P_TERM) / (P_ID - P_TERM); /* 0..1 between .30 and .50 */
      var seedQ = Math.floor(tl * 24);
      for (var li = 0; li < els.titleLetters.length; li++) {
        var L = els.titleLetters[li];
        var start = L.line === 0 ? 0.02 + L.i * 0.022 : 0.10 + L.i * 0.024;
        var dur = 0.16;
        var local = (q - start) / dur;
        var op, tr, tx, ty, sk, sy;
        if (local < 0) {
          op = 0; tr = null;
        } else if (local < 1 && !reduced) {
          var a = Math.pow(1 - local, 1.6);
          op = clamp(local * 2.6, 0, 1);
          var h1 = hash2(seedQ, li * 3.1);
          var h2 = hash2(seedQ + 11, li * 5.3);
          var h3 = hash2(seedQ + 23, li * 7.7);
          tx = (h1 - 0.5) * 36 * a;
          ty = (h2 - 0.5) * 40 * a;
          sk = (h3 - 0.5) * 0.55 * a;
          sy = 1 + (hash2(seedQ + 31, li * 2.2) - 0.5) * 0.5 * a;
          tr = { tx: tx, ty: ty, sk: sk, sy: sy };
        } else {
          op = 1; tr = null;
        }
        L.g.setAttribute('opacity', op.toFixed(2));
        L.r.setAttribute('opacity', op.toFixed(2));
        L.c.setAttribute('opacity', op.toFixed(2));
        var applyT = function (node) {
          if (!tr) { node.removeAttribute('transform'); return; }
          var ccx = L.bx + L.bw / 2, ccy = L.by + L.bh / 2;
          node.setAttribute('transform',
            'translate(' + (ccx + tr.tx).toFixed(2) + ' ' + (ccy + tr.ty).toFixed(2) + ') ' +
            'skewX(' + tr.sk.toFixed(3) + ') scale(1 ' + tr.sy.toFixed(3) + ') ' +
            'translate(' + (-ccx).toFixed(2) + ' ' + (-ccy).toFixed(2) + ')');
        };
        applyT(L.g); applyT(L.r); applyT(L.c);
      }

      /* RGB channel separation: strong during the reveal, restrained pulses later */
      var rgb = 0.7;
      if (!reduced) {
        if (p >= P_TERM && p < P_ID) {
          rgb = Math.max(0, 1 - q / 0.9) * 13 + 1;
        } else if (p >= P_ID) {
          var cyc = tl % 1.45;
          rgb = cyc < 0.10 ? 2.5 + 3.5 * Math.sin((cyc / 0.10) * Math.PI) : 0.75;
        } else if (p > 0.05) {
          rgb = 1.2;
        }
      } else {
        rgb = 0;
      }
      els.titleR.setAttribute('transform', 'translate(' + (-rgb).toFixed(2) + ' 0)');
      els.titleC.setAttribute('transform', 'translate(' + rgb.toFixed(2) + ' 0)');

      /* --- red headline banner --- */
      var qb = (q - 0.16) / 0.26;
      var bannerOp = 0, btr = '';
      if (qb > 0) {
        if (reduced) {
          bannerOp = 1;
        } else {
          var eb = easeOut(clamp(qb, 0, 1));
          bannerOp = clamp(qb * 3, 0, 1);
          btr = 'translate(600 376) scale(' + (0.72 + 0.28 * eb).toFixed(3) + ' ' + (0.92 + 0.08 * eb).toFixed(3) + ') ' +
            'skewX(' + ((1 - eb) * -9).toFixed(2) + ') translate(-600 -376) translate(' + ((1 - eb) * -70).toFixed(1) + ' 0)';
        }
      }
      els.banner.setAttribute('opacity', bannerOp.toFixed(3));
      if (btr) els.banner.setAttribute('transform', btr); else els.banner.removeAttribute('transform');

      /* headline text lines flicker on with the banner */
      var hl = function (node, qs) {
        var lh = (q - qs) / 0.14;
        if (lh <= 0) { node.setAttribute('opacity', '0'); node.removeAttribute('transform'); return; }
        if (reduced) { node.setAttribute('opacity', '1'); node.removeAttribute('transform'); return; }
        var op = lh >= 1 ? 1 : (lh < 0.3 ? 0.35 : lh < 0.62 ? 1 : 0.6);
        node.setAttribute('opacity', op.toFixed(2));
        if (lh < 1) node.setAttribute('transform', 'translate(' + (-(1 - lh) * 18).toFixed(1) + ' 0)');
        else node.removeAttribute('transform');
      };
      hl(els.bannerText1, 0.24);
      hl(els.bannerText2, 0.30);

      /* --- category lines --- */
      for (var cl = 0; cl < els.catsLines.length; cl++) {
        var lc = (q - (0.46 + cl * 0.11)) / 0.14;
        var cnode = els.catsLines[cl];
        if (lc <= 0) {
          cnode.setAttribute('opacity', '0'); cnode.removeAttribute('transform');
        } else if (reduced) {
          cnode.setAttribute('opacity', '1'); cnode.removeAttribute('transform');
        } else {
          cnode.setAttribute('opacity', clamp(lc * 1.7, 0, 1).toFixed(2));
          var cy2 = (1 - easeOut(clamp(lc, 0, 1))) * 12;
          if (cy2 > 0.05) cnode.setAttribute('transform', 'translate(0 ' + cy2.toFixed(2) + ')');
          else cnode.removeAttribute('transform');
        }
      }

      /* --- WATCH ON YOUTUBE button --- */
      var ctaStart = P_ID * D;
      var ctaA = clamp((tl - ctaStart) / 0.30, 0, 1);
      if (tl < ctaStart) {
        els.cta.setAttribute('opacity', '0');
        els.ctaGlow.setAttribute('opacity', '0');
        setCtaOn(false);
      } else {
        setCtaOn(true);
        var sc;
        if (reduced) {
          els.cta.setAttribute('opacity', ctaA >= 0.5 ? '1' : '0');
          sc = 1;
        } else {
          els.cta.setAttribute('opacity', clamp(ctaA * 2.2, 0, 1).toFixed(2));
          sc = 0.8 + 0.2 * easeOutBack(ctaA);
        }
        els.ctaIn.setAttribute('transform',
          'translate(800 810) scale(' + sc.toFixed(4) + ') translate(-800 -810)');
        /* icon pops in slightly behind the button */
        var ytA = clamp((tl - ctaStart - 0.06) / 0.26, 0, 1);
        var ys = 0.6 + 0.4 * easeOutBack(ytA);
        els.yt.setAttribute('transform',
          'translate(579 816) scale(' + ys.toFixed(3) + ') translate(-579 -816)');
        els.yt.setAttribute('opacity', clamp(ytA * 2, 0, 1).toFixed(2));
        /* illumination: burst on appear, calm breathing pulse afterwards */
        var glow;
        if (reduced) glow = 0.25;
        else {
          var burst = Math.max(0, 1 - ctaA) * 0.45;
          glow = 0.18 + 0.10 * Math.sin(tl * 3.1) + burst;
        }
        els.ctaGlow.setAttribute('opacity', clamp(glow, 0, 1).toFixed(2));
      }

      /* --- scanlines, rolling band, vignette, noise --- */
      var scanRamp = smooth(clamp((p - 0.05) / 0.18, 0, 1));
      els.scan.setAttribute('opacity', (scanRamp * 0.72).toFixed(2));
      els.vig.setAttribute('opacity', (smooth(clamp((p - 0.04) / 0.2, 0, 1)) * 0.95).toFixed(2));
      if (!reduced && p > P_START * 0.5) {
        var bandY = ((tl * 270) % 1160) - 160;
        els.band.setAttribute('y', bandY.toFixed(0));
        els.band.setAttribute('opacity', (0.10 * scanRamp).toFixed(3));
      } else {
        els.band.setAttribute('opacity', '0');
      }
      var noiseBase = smooth(clamp((p - 0.02) / 0.12, 0, 1));
      var noiseOp = noiseBase * (0.34 - 0.10 * smooth(clamp((p - P_START) / 0.15, 0, 1)));
      if (!reduced) noiseOp += Math.sin(tl * 37) * 0.02;
      noise.style.opacity = clamp(reduced ? noiseBase * 0.16 : noiseOp, 0, 0.6).toFixed(3);
      if (!reduced) {
        var nk = Math.floor(tl * 13);
        if (nk !== S.lastNoiseK) {
          S.lastNoiseK = nk;
          noise.style.backgroundPosition = ((hash(nk) * 128) | 0) + 'px ' + ((hash(nk + 5) * 128) | 0) + 'px';
        }
      }

      /* --- restrained RGB glitch bars + faint analog streaks --- */
      var streakOp = 0;
      if (!reduced && p > 0.04) {
        streakOp = 0.5;
        if (p >= P_TERM && p < P_ID) streakOp = 0.9;
        if (outF > 0) streakOp = 0.9 * (1 - outF);
      }
      if (streakOp > 0.01) {
        var sseed = Math.floor(tl * 8);
        var scol = ['#f2fff0', '#ff4a4a', '#40e8ff', '#7dff6a'];
        var list = els.streakList;
        for (var q = 0; q < list.length; q++) {
          var sd2 = sseed * 29 + q * 11;
          list[q].setAttribute('x', (hash(sd2) * 1000).toFixed(0));
          list[q].setAttribute('y', (hash(sd2 + 1) * 1000).toFixed(0));
          list[q].setAttribute('width', (40 + hash(sd2 + 2) * 720).toFixed(0));
          list[q].setAttribute('height', (1 + hash(sd2 + 3) * 2.2).toFixed(1));
          list[q].setAttribute('fill', scol[(hash(sd2 + 4) * 4) | 0]);
          list[q].setAttribute('opacity', (streakOp * (0.05 + hash(sd2 + 5) * 0.2)).toFixed(2));
        }
      } else {
        for (var q2 = 0; q2 < els.streakList.length; q2++) els.streakList[q2].setAttribute('opacity', '0');
      }
      var gAct = 0;
      if (!reduced) {
        if (p >= P_TERM && p < P_ID) gAct = Math.max(gAct, clamp(1 - (p - P_TERM) / (P_ID - P_TERM) * 0.85, 0, 1) * 0.85);
        if (p >= P_ID) {
          var gcyc = tl % 1.45;
          if (gcyc < 0.10) gAct = Math.max(gAct, 0.62);
        }
        if (outF > 0) gAct = Math.max(gAct, 0.7 * (1 - outF));
      }
      var bars = els.gbarsList;
      if (gAct > 0.01) {
        var gseed = Math.floor(tl * 15);
        var gcols = ['#ff3a3a', '#39f0ff', '#f4fff0', '#6dff60'];
        for (var b = 0; b < bars.length; b++) {
          var sd = gseed * 17 + b * 5;
          bars[b].setAttribute('x', (hash(sd) * 1080).toFixed(0));
          bars[b].setAttribute('y', (hash(sd + 1) * 990).toFixed(0));
          bars[b].setAttribute('width', (130 + hash(sd + 2) * 780).toFixed(0));
          bars[b].setAttribute('height', (2 + hash(sd + 3) * 8).toFixed(1));
          bars[b].setAttribute('fill', gcols[(hash(sd + 4) * 4) | 0]);
          bars[b].setAttribute('opacity', (gAct * (0.3 + hash(sd + 5) * 0.5)).toFixed(2));
        }
      } else {
        for (var b2 = 0; b2 < bars.length; b2++) bars[b2].setAttribute('opacity', '0');
      }

      /* --- end transition: CRT collapse into a bright line, then black --- */
      if (outF > 0) {
        if (reduced) {
          svg.style.transform = 'scale(' + (1 - outF * 0.3).toFixed(3) + ')';
          svg.style.opacity = (1 - outF).toFixed(3);
        } else {
          var syCollapse = 1 - easeIn(outF) * 0.988;
          svg.style.transform = 'scale(' + (1 + 0.025 * outF).toFixed(4) + ' ' + syCollapse.toFixed(4) + ')';
          svg.style.opacity = outF < 0.72 ? '1' : clamp(1 - (outF - 0.72) / 0.28, 0, 1).toFixed(2);
        }
        els.flash.setAttribute('opacity', (outF < 0.55 ? 0 : clamp((1 - outF) * 1.8, 0, 0.9)).toFixed(2));
      } else {
        svg.style.transform = '';
        svg.style.opacity = '';
        els.flash.setAttribute('opacity', '0');
      }
    }

    /* ---------------------------------------------------------- lifecycle */
    function cancelRaf() {
      if (S.raf) { cancelAnimationFrame(S.raf); S.raf = 0; }
    }

    function loop(ts) {
      if (!S.active) return;
      S.raf = requestAnimationFrame(loop);
      var dt = S.lastTs ? (ts - S.lastTs) / 1000 : 0;
      S.lastTs = ts;
      if (!(dt > 0)) dt = 0;
      if (dt > 0.5) dt = 0.5; /* keep wall-clock duration even after a long frame; audio is scheduled on the audio clock */
      if (!S.paused) S.tl += dt;
      render(S.tl);
      if (S.tl >= S.duration) complete(S.skipped);
    }

    function hide() {
      S.active = false; S.paused = false;
      cancelRaf();
      root.hidden = true;
      root.classList.remove('si-hot', 'si-pressed', 'si-reduced');
      setCtaOn(false);
      svg.style.transform = ''; svg.style.opacity = '';
      document.removeEventListener('visibilitychange', onVis);
      global.removeEventListener('blur', onBlur);
      global.removeEventListener('focus', onFocus);
      global.removeEventListener('resize', fit);
      global.removeEventListener('orientationchange', onResizeOrient);
    }

    function complete(skipped) {
      if (!S.active) return;
      var cb = o.onComplete;
      var wasSkipped = !!skipped;
      if (skipped && typeof o.onSkip === 'function') { try { o.onSkip(); } catch (e) {} }
      stopIntroAudio(S, true);
      hide();
      if (typeof cb === 'function') { try { cb({ skipped: wasSkipped }); } catch (e) {} }
    }

    function skip() {
      if (!S.active) return;
      if (S.skipped) return;
      S.skipped = true;
      S.paused = false;
      stopIntroAudio(S, true);
      /* jump to the end of the collapse so the hand-off is effectively instant */
      S.tl = Math.max(S.tl, S.duration - 0.14);
    }

    function finish() {
      if (!S.active) return;
      S.tl = S.duration;
    }

    function stop() {
      if (!S.active) return;
      stopIntroAudio(S, true);
      hide();
    }

    function onVis() {
      if (document.hidden && S.active && !S.paused) pause();
      else if (!document.hidden && S.active && S.paused) resume();
    }
    function onBlur() {
      if (S.active && !S.paused && S.tl < S.duration - OUT_DUR) pause();
    }
    function onFocus() {
      if (S.active && S.paused) resume();
    }
    function onResizeOrient() { setTimeout(fit, 120); }

    function pause() {
      if (!S.active) return;
      S.paused = true;
      S.lastTs = 0;
      stopIntroAudio(S, false);
    }
    function resume() {
      if (!S.active) return;
      S.paused = false;
      S.lastTs = 0;
      S.ctaAppearT = S.ctaAppearT || 0;
    }

    function start(opts) {
      if (S.active) return false;
      if (opts && typeof opts === 'object') {
        if (opts.duration !== undefined) S.duration = clamp(Number(opts.duration) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);
        else S.duration = clamp(Number(o.duration) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);
        if (opts.link !== undefined) applyLink(opts.link);
      } else {
        S.duration = clamp(Number(o.duration) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);
      }
      o.duration = S.duration;
      S.reduced = resolveReduced();
      S.active = true; S.paused = false; S.skipped = false;
      S.tl = 0; S.lastTs = 0; S.lastNoiseK = -1;
      S.ctaAppearT = 0;
      root.hidden = false;
      root.classList.toggle('si-reduced', S.reduced);
      root.classList.remove('si-hot', 'si-pressed');
      svg.style.transform = ''; svg.style.opacity = '';
      fit();
      render(0);
      setCtaOn(false);

      document.addEventListener('visibilitychange', onVis);
      global.addEventListener('blur', onBlur);
      global.addEventListener('focus', onFocus);
      global.addEventListener('resize', fit);
      global.addEventListener('orientationchange', onResizeOrient);

      try { root.focus({ preventScroll: true }); } catch (e) {}

      startIntroAudio(S);
      if (typeof o.onStart === 'function') { try { o.onStart(); } catch (e) {} }
      S.raf = requestAnimationFrame(loop);
      return true;
    }

    /* CTA link interaction: Telegram Mini App external link when available,
       regular new-tab anchor otherwise. Never starts gameplay or traps input. */
    function onCtaClick(ev) {
      ev.stopPropagation();
      var url = o.link || DEFAULT_LINK;
      var tg = global.Telegram;
      if (tg && tg.WebApp && typeof tg.WebApp.openLink === 'function') {
        try {
          ev.preventDefault();
          tg.WebApp.openLink(url, { try_instant_view: false });
          pause();
          return;
        } catch (e) { /* fall through to the normal link */ }
      }
      /* normal anchor opens in a new tab; the window blur pauses the countdown */
      pause();
    }
    cta.addEventListener('click', onCtaClick);
    cta.addEventListener('pointerdown', function (ev) {
      ev.stopPropagation();
      root.classList.add('si-pressed');
    });
    var releasePress = function () { root.classList.remove('si-pressed'); };
    cta.addEventListener('pointerup', releasePress);
    cta.addEventListener('pointercancel', releasePress);
    cta.addEventListener('pointerleave', releasePress);
    cta.addEventListener('pointerenter', function (ev) {
      if (ev.pointerType !== 'mouse') return;
      root.classList.add('si-hot');
    });
    cta.addEventListener('pointerleave', function () { root.classList.remove('si-hot'); });
    cta.addEventListener('focus', function () { root.classList.add('si-hot'); });
    cta.addEventListener('blur', function () { root.classList.remove('si-hot'); });

    skipBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      skip();
    });
    skipBtn.addEventListener('pointerdown', function (ev) { ev.stopPropagation(); });

    /* block stray pointer / touch / wheel input from reaching the game */
    root.addEventListener('pointerdown', function (ev) {
      if (ev.target === root || ev.target === stage || ev.target === svg || ev.target === noise) {
        ev.stopPropagation();
        /* A click on the dark backdrop after returning from YouTube wakes the
           countdown instead of skipping or pressing anything. */
        if (S.active && S.paused) resume();
      }
    });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); skip(); return; }
      if (S.active && S.paused && (ev.key === ' ' || ev.key === 'Enter')) resume();
      ev.stopPropagation();
    });
    root.addEventListener('touchmove', function (ev) { ev.preventDefault(); }, { passive: false });
    root.addEventListener('wheel', function (ev) { ev.preventDefault(); }, { passive: false });
    root.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });

    return {
      start: start,
      skip: skip,
      stop: stop,
      finish: finish,
      pause: pause,
      resume: resume,
      setDuration: function (sec) {
        o.duration = clamp(Number(sec) || DEFAULT_DURATION, MIN_DURATION, MAX_DURATION);
        if (!S.active) S.duration = o.duration;
        return o.duration;
      },
      setLink: function (url) { applyLink(url); },
      setAudio: function (a) {
        if (a && typeof a === 'object') {
          if (a.enabled !== undefined) o.audio = !!a.enabled;
          if (a.ctx !== undefined) o.audioCtx = a.ctx;
          if (a.dest !== undefined) o.audioDest = a.dest;
          if (a.getMuted !== undefined) o.getMuted = a.getMuted;
          if (a.muted !== undefined) o.muted = !!a.muted;
        } else o.audio = !!a;
      },
      setReducedMotion: function (v) { o.reducedMotion = v; if (S.active) S.reduced = resolveReduced(); },
      isActive: function () { return S.active; },
      pause: pause,
      resume: resume,
      getState: function () {
        return {
          active: S.active, tl: S.tl, duration: S.duration, paused: S.paused,
          skipped: S.skipped, reduced: S.reduced, ctaOn: S.ctaOn, audio: !!S.audio,
          link: o.link, phase: S.tl < S.duration * P_START ? 'startup' :
            S.tl < S.duration * P_TERM ? 'terminal' :
            S.tl < S.duration * P_ID ? 'identity' : 'hold'
        };
      },
      element: root, svg: svg, linkEl: cta, skipEl: skipBtn, stage: stage,
      destroy: function () {
        stop();
        if (root.parentNode) root.parentNode.removeChild(root);
      }
    };
  }

  /* ------------------------------------------------------ default singleton */
  var singleton = null;
  function ensure() { if (!singleton) singleton = create(); return singleton; }

  var api = {
    create: create,
    DEFAULT_LINK: DEFAULT_LINK,
    MIN_DURATION: MIN_DURATION,
    MAX_DURATION: MAX_DURATION,
    start: function (opts) {
      var inst = singleton || (singleton = create(opts && typeof opts === 'object' ? opts : {}));
      return inst.start(opts && typeof opts === 'object' ? opts : undefined);
    },
    skip: function () { if (singleton) singleton.skip(); },
    stop: function () { if (singleton) singleton.stop(); },
    finish: function () { if (singleton) singleton.finish(); },
    setDuration: function (s) { return ensure().setDuration(s); },
    setLink: function (u) { ensure().setLink(u); },
    setAudio: function (a) { ensure().setAudio(a); },
    setReducedMotion: function (v) { ensure().setReducedMotion(v); },
    isActive: function () { return !!(singleton && singleton.isActive()); },
    getState: function () { return singleton ? singleton.getState() : { active: false, tl: 0, duration: DEFAULT_DURATION }; },
    get instance() { return singleton; }
  };

  global.Z3R0StudioIntro = api;
})(window);
