# DigiFly — completed browser demo

This continues the supplied Stage 2 site into a playable horror experience. The original blue/purple shrine, cast, fictional 1999 series, and linear narrative are retained. Artwork is intentionally left for you to supply. Missing images display named placeholders without breaking interactions.

## Start here on Windows

1. Extract the ZIP completely (do not edit inside the ZIP).
2. Open the `digifly` folder in Visual Studio Code.
3. With your existing Live Server extension, right-click `index.html` and choose **Open with Live Server**.
4. Keep using that same localhost address while testing, since progress belongs to the browser and origin.
5. Open **Experience controls / help** at the bottom of a page for hints, motion, or restart.

No npm install, build, backend, API key, or account is required. If using Python instead of Live Server, run `python -m http.server 8000` inside `digifly`, then open http://localhost:8000. Direct file:// opening is less reliable for localStorage between pages, so use a local server.

## What to edit

- `js/content.js`: character biographies, gallery captions, image paths, guestbook seed entries, transcript, and KAI’s log.
- `js/main.js`: shared navigation, page content, interactions, and story progression.
- `css/style.css`: original Stage 2 styles followed by the finished responsive layouts and corruption effects.
- `assets/`: add your pictures as described in `IMAGE-GUIDE.md`.
- HTML files are small page entry points; their text is rendered by the shared JavaScript.

## What is implemented

Five core pages; guestbook, web ring and email/archive pages; custom broken-download page; all three hidden pages. Five ordered discoveries unlock the story, followed by an optional banner pixel interaction. The site includes a persistent visitor counter starting at 00015, browser-local guestbook entries and reactive entity replies, keyboard-accessible gallery with filters and lightbox, downloadable README/transcript/log/letter, real MIDI and SVG downloads, simulated broken wallpaper download, portrait eye interaction, state persistence, escalating CSS, the included two-minute soundtrack, reduced motion, hints, and a complete ending with replay. Existing saves retain only discoveries completed in order; messages and other non-story settings are preserved.

The included missing-ova-loop.wav starts automatically at FLICKER, loops through ROT and KAI’s log, and stops at HOLLOW. Its position is saved between pages; a brief gap during full-page navigation is normal. If a browser blocks autoplay, follow the on-page prompt to start playback. The separate MIDI download remains available. The dead video player, broken ZIP, dead web-ring members, and unavailable mail server are deliberate story elements. The email page saves a letter locally; it never emails a real address.

The shrine uses a lightly pixelated look, with the same stronger pixelation in FLICKER and ROT. Those states also include intermittent picture flicker, scanlines, color bleed and title distortion. Moving effects use a deliberately choppy, approximately 12-frame-per-second style. Motion defaults to on for new saves; existing settings are preserved. Animations are disabled by the motion control or the browser’s reduced-motion preference.

## Continue from here

1. Add pictures using the image guide, then check Home, Characters, and all eleven gallery items.
2. Review and personalize the story and prose. All new prose and code in this completion were built on top of the existing story content using AI-assisted means; update the assignment AI-use log accurately after you review them.
3. Play the walkthrough once, restart, and ask someone else to play without the walkthrough. Watch where they get stuck. The help panel is available if needed.
4. Test your own Chrome and Firefox, plus a narrow phone-sized window. The live browser check here covered Chrome; Firefox parity still needs your local check.
5. For a school ZIP submission, include the full `digifly` folder and your supporting documents. The `reference` folder from the original archive has been retained unchanged.
6. To host on a static host, upload the CONTENTS of `digifly` so `index.html` is at the web root. Preserve subfolders and filename case. Every URL is relative, including hidden-page links, so subdirectory hosting is supported. No server code is required.
7. The separately published private preview is a review copy. Adding pictures to your downloaded files does not automatically update that preview; the edited files must be deployed again. A teacher cannot necessarily open an owner-private link, so submit the ZIP or explicitly arrange sharing/public hosting.

## Persistence and privacy

Only this origin’s `digifly_v3` localStorage item stores progress and up to 50 messages, together with their replies. The oldest message and its reply are removed when the limit is exceeded. Reset removes only that key. Each browser has its own fictional counter and player number; this is not a shared visitor statistic. The counter starts at 00015 and does not increase when navigating or reloading. Existing counters are reset to 00015 once to remove accumulated page views. The EP.27 counter and the counter change after returning to a hidden tab in FLICKER or later are story effects; the visitor’s identity remains 00015. No analytics, remote fonts, trackers, real guestbook submission, or external media requests are used. Private browsing can clear progress when closed. Blocked storage produces a warning.

Guestbook replies use local pattern matching, the current message, and prior messages under the same name to respond to common questions and story topics. This is not a language model: unfamiliar questions receive an uncertain response. No AI service is used and no messages are sent anywhere. Replies to messages saved before this update are reconstructed when the guestbook anomaly is unlocked.

The source package has no testing progress included. Test guestbook messages exist only in the browser used for testing.
