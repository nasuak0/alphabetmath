# Project rules (persistent)

- **One brain:** all app source lives in `AlphabetMath - Mobile/zmath/`. Edit code THERE, nowhere else.
- **The product is an installable web app (PWA)** — the website https://nasuak0.github.io/alphabetmath.
  Chrome/Edge show an install icon in the address bar; installed, it opens in its own window. There is NO
  Electron or SwiftUI app any more (both deleted; still in git history). Two readers, one brain:
  - `AlphabetMath - Mobile/index.html` — the no-build reader; the browser preview at `localhost:5500`.
    When the user says "the app", they mean this app.
  - `AlphabetMath - App/` — the Vite build the website is made from. A THIN READER (`src/main.jsx` imports the
    brain). Never copy brain source into it. Its install/offline plumbing is shell-only:
    `public/manifest.webmanifest`, `public/icons/`, `public/sw.js` (internet first, saved copy when offline)
    and `src/register-sw.js` (website build only, never in `npm run dev`).
- **The website is identical to the Mobile reader.** No installed-only design or features.
- **App icon:** the λ — `brand/icon-1024.png`, recipe in `brand/icon-source.html`; `App/public/icons/` are resized copies.
- **Offline:** React, ReactDOM and Babel are kept in `AlphabetMath - Mobile/vendor/`. Never point them back at a CDN.
- **Drafts stay outside the app.** `interactives/` + `AlphabetMath - Mobile/explore/` are the drafting table;
  only finished pieces are ported into `zmath/`. The website build contains only the brain — never `explore/`.
- `uploads/`, `scraps/`, `_ds/` are studio-only — never ship to GitHub.
- **Workflow: the user requires a precise plan and explicit consent BEFORE any edit.** Think first, state exactly
  what will change, wait for a green light. Explain in plain, simple English.
- **Where the project lives:** `~/Projects/alphabetmath` — the ONLY copy (Git, linked to GitHub
  `nasuak0/alphabetmath` through GitHub Desktop). The old `~/IdeaProjects/AlphabetMath` is retired; never edit it.
- **Tools:** the user works only in the Claude app (no IntelliJ). They review changes in GitHub Desktop and push
  from there — Claude cannot push.
- **Website:** merging to `main` rebuilds the GitHub Pages site (`.github/workflows/deploy.yml`). Ask first.
- **Change log (the user's standing request, 2027-01-01):** keep `CHANGELOG.md` up to date in every session, without
  being asked. Add each change when it is finished, because a session can end at any time. Use plain English, the newest
  day at the top, and the groups "On the website", "Demo only", "Decided" and "Tried, not kept". When a demo change goes
  on the website, add it under "On the website" for that day. **The file is private:** it is in `.gitignore`, so never
  commit it, and do not copy its planned ideas into files or commit messages that go to GitHub.
- **TRAY-CONTAINMENT RULE (permanent, do not break):** on Home and Topics, the tiles/cartridges live INSIDE the
  `.scr` tray as one scaling unit — exactly like the cartridges in the Lab screen. The structure is
  `lab-stage → heroScale → .scr → tiles`. Tiles must always be children of `.scr`; never a separate island layered
  on top of a differently-sized tray. Resizing tile/cartridge dimensions is fine and does NOT affect this rule.
  Never reintroduce a `.canvas1024` (or any) inner wrapper that decouples the tiles from the tray.
