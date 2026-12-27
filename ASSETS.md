# FlappyBonzi — Asset Sources, Extraction and Provenance

This file documents where every piece of art and audio in `index.html` comes
from, how it was produced, and what restrictions apply. The game is a
non-commercial fan parody. No original BonziBuddy executable, installer or
spyware was downloaded, executed or distributed — only the inert graphics and
voice data extracted from the public Microsoft Agent character archive.

---

## 1. Bonzi character graphics

### Sources (verified)

| Source | URL | Result |
| --- | --- | --- |
| Original ACS archive (vine version) | `https://tmafe.com/classic-ms-agents/bonzi%20vine.acs` | HTTP 200, 5,245,697 bytes |
| ACS archive (mirror, same character) | `https://tmafe.com/ms-agent-hosting-2/Bonzi.acs` | HTTP 200, 5,249,795 bytes |
| Character documentation | `https://agentpedia.tmafe.com/wiki/Bonzi` | Referenced for metadata verification |

The archive was verified against the documentation:

| Property | Agentpedia | Extracted from ACS |
| --- | --- | --- |
| Character name | Bonzi | `Bonzi` |
| GUID | `{0845D27A-F341-11D3-AAE7-080036DBD503}` | `{0845D27A-F341-11D3-AAE7-080036DBD503}` |
| Frame size | 200 × 160 | 200 × 160 |
| Animations | 148 | **148** |
| TTS mode ID | `{CA141FD0-AC7F-11D1-97A3-006008273001}` | `{CA141FD0-AC7F-11D1-97A3-006008273001}` |
| TTS speed / pitch | 157 / 140 | 157 / 140 |
| Voice | Adult Male #2, American English (TruVoice) | matches (see §2) |

### Extraction method

- **Tool:** [`@vivify/acs`](https://github.com/kbennett2000/vivify) (`acs2bundle`
  CLI, MIT License, Copyright (c) 2026 Kris Bennett). It is a from-scratch
  parser of the MSAgent ACS format. It was used locally as a build tool only
  and is not redistributed with the game.
- **Result on `bonzi vine.acs`:** **1,246 decoded images**, **148 animations**,
  **22 embedded sounds**, atlas 2009 × 20124 px, all images 200 × 160 with the
  palette color-key applied as full alpha transparency.
- **Sprite packing:** a local Python/Pillow script composited frame images in
  order, cropped every frame to a fixed 162 × 160 window around Bonzi so
  animation frames stay aligned, deduplicated identical frames, packed the 77
  used frames into one 512 × 4025 RGBA PNG (174 KB) and wrote a small atlas map.
- **Embedded form:** the atlas is a Base64 data URI; frame coordinates and
  animations are a small JSON object in `index.html`.

### Animation mapping (archive → game)

The archive has no animation literally named "fly", "laugh" or "angry".
Suitable poses were located by rendering contact sheets of all 148 animations.

| Game use | Source animation(s) | Frames used | Notes |
| --- | --- | --- | --- |
| Idle / menu | `Idle1_1` | 0–12 | 13-frame idle loop |
| Menu greeting | `Greet` | 0–10 | waving hello |
| **Flying** | `Wave` (8, 10, 12, 14, 16, 18, 20, 22) + `Explain` (0–7) | 8 + 8 | *Constructed*: no native flying animation exists. Raised-arm Wave frames read as a "wing beat" when the sprite is tilted by velocity; `Explain` (arms spread, talking) serves as the soaring/glide pose and speaking gesture. |
| **Swinging** | `MoveDown` | 4–7 | Bonzi hanging from his vine; shown on game over when you set a new best |
| **Falling** | `Sad` | 0–7 | tumbling to the ground after a crash |
| **Celebrating** | `Pleased` | 0,4,…,40,43 | celebration burst |
| **Laughing** | `Giggle` | 0,2,…,20 | game-over reaction |
| **Speaking** | `Explain` | 0–7 | shared with glide pose |
| **Shocked** | `Surprised` | 1–8 | crash reaction |
| **Angry** | `Unbelievable` | 0,2,…,14 | game-over reaction |
| **Defeat** | `Confused` | 0,2,…,16 | game-over reaction |
| Sunglasses Easter egg | `SunglassesReturn` | 0–5 | on the menu/game-over side |
| | `SunglassesReturn` frame 1 → eye band pasted onto `Wave` frames | 6 | flying-with-shades frames |
| Golden Bonzi Easter egg | `Wave` frames 8–18, hue-shifted to gold | 6 | double points for 8 s |
| Banana collectible | `Banana` frame 8, cropped around the held banana | 1 (21×24) | pixel banana sprite |
| Clippy Easter egg | see §3 | 7 | cameo only |

The `Banana`, `Juggle`, `Butternut`, `Shoosh`, `Congratulate`, `Wave` and other
archive animations remain available in the source archive and were reviewed,
but only the frames listed above are shipped.

### Clippy cameo (Easter egg)

| Source | URL | Result |
| --- | --- | --- |
| Clippit ACS | `https://tmafe.com/classic-ms-agents/CLIPPIT.ACS` | HTTP 200, 2,904,417 bytes |

Extracted with the same tool: 902 images, 43 animations, 15 sounds. Frames
0–6 of `Explain` (Clippy on his sheet of paper) are packed into the same atlas
and shown at the right edge of the screen with a speech balloon of intentionally
bad advice. Clippy's extracted sound effects are **not** used.

---

## 2. Bonzi voice (Sydney)

### Verified configuration

| Setting | Value | Verification |
| --- | --- | --- |
| Engine | Lernout & Hauspie TruVoice (SAPI 4.0) | Bonzi ACS voice table, Agentpedia, Wikipedia |
| Voice | Adult Male #2, American English (TruVoice) | Bonzi ACS voice table, Agentpedia |
| Common name | Sydney | Wikipedia "BonziBuddy" |
| Language | American English (LangID 1033) | ACS voice table |
| Speed | 157 | ACS voice table (`speed: 157`), Agentpedia |
| Pitch | 140 | ACS voice table (`pitch: 140`), Agentpedia |
| TTS Mode ID | `{CA141FD0-AC7F-11D1-97A3-006008273001}` | ACS voice table, Agentpedia |
| Rendering interface | SAPI 4.0 | tetyys.com SAPI4 renderer, SAPI4-TTS documentation |

Note: 157/140 are SAPI4 "raw" pitch/speed values; some web tools show them in a
different scale (for example 72/92). The renderer used below accepts the raw
values directly.

### How the lines were rendered

1. Each line is sent to the free public SAPI 4.0 renderer at
   `https://www.tetyys.com/SAPI4/SAPI4` with the original engine parameters:
   `voice=Adult Male #2, American English (TruVoice)`, `pitch=140`, `speed=157`.
   The service runs the real 1998 TruVoice engine (`tetyys`, SAPI4 online
   generator). It was used as an offline build step only.
2. Returned WAVs (11 kHz mono 16-bit) were trimmed of leading/trailing silence
   and encoded with ffmpeg to 22.05 kHz mono MP3 at 32 kbit/s.
3. All 32 clips (152 KB total) are embedded as Base64 `data:audio/mpeg` URIs
   (~129 KB of inline JS). The game never contacts any TTS service and needs no
   installed speech engine.

### Dialogue list (all voiced)

| Category | Lines |
| --- | --- |
| Requested | "Hello, my friend!" · "I regret nothing." · "This is clearly Microsoft's fault." · "Would you like to install another toolbar?" · "Your computer is probably fine." · "I believe I can fly." · "That was an illegal operation." · "Please do not uninstall me." · "Have you considered downloading more RAM?" · "I am definitely not spyware." · "You have disappointed your desktop assistant." · "Perhaps we should restart your computer." · "I blame Internet Explorer." |
| Extra chatter / events | "Please do not press Alt F4. I live here now." · "Error. Success." · "Please insert disk two." · "You are my best friend. I have read all your files." · "I am not a virus. I am a feature." · "I will be in your system tray if you need me." · "Would you like to play a game? We are already playing one." · "Clippy says hello. I do not trust him." · "That banana was mine." · "Please get off the telephone. I am online." · "Oops. That was probably your fault." · "I am gold now. Do not tell Microsoft." · "You should upgrade your computer. I know a toolbar for that." · "A new record! You have pleased your desktop assistant." · "A fatal exception has occurred. This is clearly Microsoft's fault." · "Buy more RAM today! Operators are standing by." · "I am an artificial intelligence. Please do not tell anyone." · "Would you like to see a funny puppy? Too late. I closed it." · "It is now safe to turn off your computer. Just kidding." |

Note: the spoken forms of `ram`, `altf4` and a few abbreviations are spelled
phonetically for the engine; the on-screen subtitles show the written text.

---

## 3. Everything else is original and generated in code

- **Music:** "Bonzi's Skyward Toolbar Blues" — an original 8-bar chiptune loop
  (C major, 140 BPM) written for this game and synthesized live with Web Audio
  (square lead, triangle bass, pulse arpeggio, noise drums). No samples.
- **Sound effects:** flap, point, banana, golden banana, crash, thud, high
  score, milestone, click, error ding and start arpeggio — all synthesized with
  Web Audio oscillators and filtered noise.
- **Error dialogs, IE windows, download boxes, antivirus alerts, Bonzi toolbar,
  taskbar, icons, buttons, clouds, hills, sky, paper notes and logo:** drawn
  procedurally with Canvas 2D (no third-party images or fonts).
- **Fonts:** system fonts only (Tahoma / Microsoft Sans Serif / Segoe UI /
  Verdana / Arial Black / Lucida Console stacks). No web fonts are loaded.

---

## 4. Redistribution and legal notes

- **Bonzi / BonziBuddy** characters, animation data and the Sydney voice are the
  property of Bonzi Software, Inc. and its licensors (the character was built
  for Microsoft Agent; TruVoice is a Lernout & Hauspie / Microsoft technology).
- **Clippy / Clippit** is the property of Microsoft Corporation.
- The ACS archives are hosted by the community archive TMAFE
  (`tmafe.com`, `agentpedia.tmafe.com`). They are not open-source assets and
  their hosting is not an endorsement of redistribution. Agentpedia notes that
  ACS files are pure data and cannot contain executable code.
- FlappyBonzi is a **free, non-commercial fan parody / tribute**, provided as-is
  for personal entertainment and preservation of internet history. It is not
  affiliated with, sponsored by or endorsed by Bonzi Software or Microsoft.
- The extracted art and voice clips are embedded in `index.html` solely to keep
  the parody playable as a single offline file. If a rights holder objects,
  remove the repository or replace the embedded atlas/voice data. The original
  game code (HTML/CSS/JS) is free to reuse for personal and educational use.
- Do not use the embedded assets for commercial products, and do not treat the
  Bonzi or Clippy characters as your own.
