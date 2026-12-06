PURR.EXE — WEB EDITION

This is a complete browser conversion of the original Tkinter game.
It preserves the original six missions, ciphers, notes, two agents, shared
fourth-mistake failure rule, unlocks, recovered stories, desktop apps and ending.

FILES
- index.html  : entry point (GitHub Pages)
- style.css   : fully rounded macOS-inspired interface
- data.js     : original mission data and Notes.txt content
- script.js   : windows, input, gameplay, browser saving, generated cat SVGs, audio

HOW TO PUBLISH ON GITHUB PAGES
1. Create a public GitHub repository (for example, purr-exe).
2. Upload all FOUR files to the repository ROOT (not a subfolder).
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select main and / (root), then Save.
6. Open https://YOUR-USERNAME.github.io/purr-exe/

The game can also be previewed by opening index.html in Safari or Chrome.

CONTROLS
Player 1: WASD navigate, F select, G delete, H submit.
Player 2: Arrow keys navigate, Enter select, / delete, RIGHT Shift submit.
Both players play locally on ONE computer and can click virtual keys.

SAVING
Progress, names, cats and preferences are saved in browser localStorage.
They persist when refreshing on the same browser/device, but DO NOT sync
between separate devices. Clearing site data deletes local progress.

AUDIO AND CATS
The files you uploaded did not include the original assets/ directory.
This edition therefore generates its own six SVG cat portraits and short
sound effects through Web Audio; no additional files are necessary.
Your original WAV samples and PNG cats can be added later if available.

Notes: Online multiplayer needs an additional shared backend, not just
GitHub Pages. The site is macOS-inspired, not Apple system software.
