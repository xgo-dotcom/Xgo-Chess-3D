# ♟️ Xgo Chess 3D — v1000.0

A polished wooden chessboard in perspective with realistic carved-style
pieces, camera presets and sliders (tilt / angle / zoom, drag to swing),
undo, pause with hidden board, 10-minute clocks, hints, captured-piece
trays, a move list and an on-device bot (Easy / Normal / Hard). Flip the
**Human Roman pieces** toggle and the wood becomes a Roman human cast:
🤴 Emperor (king), 👸 Empress (queen), 💂 Centurion (rook), 🧔 Augur
(bishop), 🏇 Gladiator (knight) and 🛡️ Legionary (pawn) — same rules,
only the look changes. Phone-first, dark terminal style, a bottom horizontal scroll wheel
of spacey 3D nebula icons (swipe it sideways, or use the mouse wheel
over it), big transparent 3D watermark icon behind the
title, smaller clearer 15.5px font, and a labelled SVG
"How it works — picture guide" in 4 steps.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline · Every button works

## Features

- **Big board** — tap the **Play** icon (or **⛶ Big board**) to go
  straight into the game: hero and extra cards hide, the board fills the
  full available width, and fullscreen is used where the browser allows
  it (with a plain big view as fallback). **✕ Exit big view** returns.
  Roman pieces carry short labels (EMP / EMS / CENT / AUG / GLAD / LEG)
  so names never overlap; tap a piece for its full name.
- **Play** — full legal chess vs the bot as White or Black: castling,
  en passant, promotion choice, check / checkmate / stalemate, 50-move
  and insufficient-material draws, tap-to-move with green dots and red
  capture rings, last-move and check highlighting, coordinates.
- **3D wooden board** — wood-grain frame and squares, board thickness and
  shadow, pieces standing with layered carved shadows, captured pieces
  beside the board, warm table backdrop.
- **Camera** — White / Black / top-down / low cinematic / side presets,
  tilt, angle and zoom sliders, drag on the stage to swing the view.
  Visual only; never changes the game.
- **Human Roman pieces toggle** — Emperor, Empress, Centurion, Augur,
  Gladiator and Legionary figures with name labels, remembered between
  visits. A cast guide explains each role.
- **Undo** (takes back your move and the bot reply), **Pause** (hides the
  board, stops both clocks), **Hint**, flip board, resign, copy moves.
- **Clocks** — 10 minutes each, flag-fall handling included.
- **Bot** — simple alpha-beta search written for this app: Easy looks
  1 move ahead with variety, Normal 2, Hard 3.
- **Realistic icon + hero picture** — `icon.webp` (256×256) embedded in
  `index.html` as a base64 data URI for the watermark, favicon and
  apple-touch-icon; hero picture likewise embedded. **AI-generated
  illustrations — not photographs.**

## Honest limits — read this

- **On-device bot only.** No online play, no real human opponents, no
  accounts, no chat, no prizes and **no rating claim**. The Roman figures
  are simulated costume pieces, not real people.
- The bot is a friendly practice opponent, not a grandmaster engine.
- Privacy: game, camera and piece-style choices stay in localStorage on
  this device. No tracking, no network calls, no external links.
- Sound is synthesized on-device and off until turned on.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` ·
`test.js` · `CHANGELOG.md` (18 top-level entries)

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

- Board scrolls up and down only (no sideways drag); Undo, Pause, Hint and all game controls sit inside the board as an overlay.
- **Bottom horizontal scroll wheel** — Play, Guide and Help icons sit in a
  fixed bottom bar with inline Game / Learn / Support category labels.
  Swipe it sideways on touch, or roll the mouse wheel over it to scroll
  sideways; the active icon is highlighted and scrolls into view, and
  Play still goes straight into the big-game focus view. The board uses
  the full width, with bottom padding so nothing hides under the bar.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Chess 3D uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: No online play, no real human opponents, no accounts, no chat, no prizes and no rating claim.
