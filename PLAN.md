# Shot Clock app: status and next-phase plan

Hand-off document so any Claude session, on any device, can pick this project up.
Start a new session with: **"Read PLAN.md and continue with the next step."**

This file holds only the current status, the rules and what's next. Finished work, version history, the feature summary, the box score CSV format and the stage 1–2 cloud details are in **`PLAN-archive.md`** (frozen copy of the old PLAN.md, 2026-12-02). Read only the section you need from it (Grep for a heading). Where to find code in `index.html`: see `CLAUDE.md`.

Last updated: 2026-12-02 (PLAN.md trimmed; history moved to PLAN-archive.md).

**`2026.12.02-2` is live** (verified 2026-12-02: live `index.html` and `README.md` byte-identical to local). It added stage 3's page 1 (sign in or guest) and the coach home (§5b Stage 3). **`2026.12.02-3` is live** (verified 2026-12-02: live `index.html`, `README.md` and `sw.js` byte-identical to local; the user redeployed the Worker, which answers ok). It added the coach page preset, Show/Hide on password boxes and the coach home's box-score-only list (§5b Stage 3). The next change to `index.html` needs `2026.12.02-4`, bumped only when the user says to upload.

---

## 1. Where things stand

**Live app:** https://dsouth-hoops.github.io/shot-clock/ (GitHub repo `dsouth-hoops/shot-clock`, GitHub Pages).
**Local folder:** `C:\Users\parke\OneDrive\Shot-Clock-App` (synced by OneDrive).

| File / folder | What it is | Upload to GitHub? |
|---|---|---|
| `index.html` | The whole app (single file, no libraries) | Yes |
| `sw.js` | Offline cache (bump `CACHE` name when changed) | Yes |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home-screen install | Yes |
| `README.md` | User guide (hosting, updating, iPad use, QR hand-off) | Yes |
| `tutorial.html` | Coaches' guide for phones (15 chapters, screenshots inlined). Built by `tutorial\build.ps1` from `tutorial\` (added 2026-12-02; upkeep rule in CLAUDE.md). Link: `…/shot-clock/tutorial.html` | Yes, when it changes |
| `tutorial\` | Tutorial source, screenshot harness (`shots.html`, port 8801 `shotclock-tutorial`), screenshots | **No** |
| `cloudflare-worker.js` | The Worker (report links, sign-in, team cloud); pasted into Cloudflare, not GitHub | **No** |
| `serve.ps1` | Local test server (`.\serve.ps1` → http://localhost:8765) | Optional |
| `test.html` | Automatic self-test (see Testing conventions); needs `demo/` | **No** |
| `PLAN.md`, `PLAN-archive.md`, `CLAUDE.md` | Hand-off docs | Optional |
| `demo/` | Demo games, box score CSVs, report links | **No** |
| `samples/` | Real box score exports from Basketball Stats Assistant | **No** |

**Release process (important):**
- The user publishes by uploading files on github.com (**Add file > Upload files > Commit changes**). There is no git on the PC.
- **Every change to `index.html` must bump `APP_VERSION`** (format `YYYY.MM.DD-n`). Devices compare it with the hosted copy and show an "Update now" bar. If it isn't bumped, iPads never offer the update.
- If `sw.js` changes, also bump its `CACHE` name.
- Files go at the **top level** of the repo, never inside a folder (that caused a 404 once).
- After the user commits, verify live: the GitHub API (`/repos/dsouth-hoops/shot-clock/commits`, `/contents/index.html`) and a byte-compare of the live `index.html` against the local file. Always check the live `APP_VERSION` before deciding whether to bump.

**Testing conventions:**
- **Run the self-test first and last:** start `shotclock-selftest` in launch.json (port 8777) and open http://localhost:8777/test.html (add `?v=n` to dodge the browser cache). It loads `index.html` into a hidden frame with fake storage and no network, imports both demo games with their CSVs and checks ~120 numbers and every report page. `window.TEST_RESULT` = `{ passed, failed, unpinned, failures }`. Pinned values live in `PIN` at the top of test.html; change one only when a stat's rules change on purpose. Add checks there when adding stats.
- Use `serve.ps1` on a spare port (e.g. 8769, 8773) so tests use separate browser storage from the user's real saved game on 8765. Never overwrite the user's data.
- The built-in browser can't register service workers on localhost and blocks CDN scripts. Offline mode was verified on the live https site instead.
- Excel files were verified by opening them with Excel via PowerShell COM (read-only).

**Done so far (details in PLAN-archive.md):** clock app + Dashboard + exports + QR hand-off (§2); step (a) CSV import + Coaches Report pages, step (b) game-file AirDrop + full game report, step (c) Season tab + Season Excel (§3); report stats backlog items 1–8 + Glossary (§5); short report links via the Cloudflare Worker (§3); team cloud stages 1 and 2 (§5b); stage 3 page 1 + coach home (below).

## 5. Report stats backlog (still open)

Built items and their formulas are in PLAN-archive.md §5. Still open:
- Score-margin chart.
- Halftime extras: "who's hot" (vs season per-minute averages), minutes on pace for 28+.
- Coach Ward's report page (`sections: null` in `REPORT_PAGES`), when the user has the list.

**Limit:** the shot clock app doesn't know who's playing, so stats on the other pages estimate "while on the floor" from minutes. True on-floor stats come from the play-by-play (§5c).

## 5c. Advanced page from the play-by-play CSV (live in `2026.12.02-7`, 2026-12-02)

The user exports Basketball Stats Assistant's play-by-play CSV about 15 min after the game; it lists our 5 on the floor on every row. Dashboard import bar → **Import Play-by-play CSV** → saved as `g.boxes.pbp` (compact; syncs to coaches with the box scores, no Worker change). Report page **Advanced** (`group: 'post'`): Pace and ratings (poss, ORtg, net, sec/poss, pace per 32), on-floor +/- / On ORtg / On DRtg / On/off, Dean Oliver Ind ORtg/DRtg + exact USG%, lineups. Before the file is in, the page says it's coming. Code: `Play-by-play import` section (`parsePBP`, `pbpStats`, `oliverRatings`); blocks `adv*` in `reportHTML`. Import repairs the scorekeeper's late/mislabeled plays (quarter jump, clock order, lineups rebuilt from subs). Test fixture `demo/pbp-denver_south-vs-north.csv`; checks in test.html "Play-by-play".
- Short/long report links don't carry the play-by-play (Advanced shows "sign in to the team app").
- Box Plus-Minus 2.0 (`boxPlusMinus`, `BPM_C`, coefficients from basketball-reference.com/about/bpm2.html): BPM/OBPM/DBPM + position estimate, from exact on-floor team stats. HS choices: position/role prior 10 min at pos 3 / role 4 (no roster positions), average team = 100 per 100, no strength of schedule. The game page shows the team's number and each player **vs team** (`x.rel`), because a blowout puts everyone near +100; true BPM (`x.bpm`) is kept for the Season tab. Hand-checked in PowerShell (all 12 players match).
- Next: season BPM + on/off + win shares on the Season tab, season RAPM estimate (~10+ games), shot clock app ↔ play-by-play matching (sec/poss by lineup from the shot clock).

## 5b. Team data in the cloud behind a sign-in

**Decided:** usernames + passwords checked by the existing Cloudflare Worker (D1 database `shotclock-team`, binding `DB`), GitHub Pages hosting kept. Not end-to-end encrypted. Roles: **owner** (the user), **tracker** (iPad 1), **coach** (read only). Accounts exist: owner, tracker, 8 coaches. Full decisions, Worker routes, tables and stage 1–2 test notes: PLAN-archive.md §5b.

**Stages:** 1 (accounts + backup) done. 2 (iPad 1 syncs live) done, tested on the real Worker. **3 (coaches on phones) done** (live in `-3`, dry run on a real iPhone passed 2026-12-02). 4 = season library across devices.

**Open:** check whether the school/district has rules about storing student-athlete stats online (not encrypted).

### Stage 3: coaches sign in on their phones and see the reports

**Built and live in `2026.12.02-2`:**
- **Page 1** (`startScreen`, `.homescr`): shown when the app opens signed out, the device never chose guest, and the address isn't a report/QR link (`#g=`, `#r=`, `#r2=`, `#v=`). **Staff sign in** or **Continue as guest** (remembered in `shotclock.guest`). Signing in clears the guest choice. `routeHome()` decides (at start, after sign-in via `teamSignedIn(j)`, and in `teamSignedOut`).
- **Roles:** owner and tracker get the full app. Coach → **coach home** (`coachHome`): the team's cloud games newest first with state, score, W/L, and per game a report button or a 🔒 reason (`coachGate(x)`, same rule as `reportGate`; uses `bsummary` and `summary.p` = last period played). Refresh, Change password, Sign out.
- **Open a report:** `coachOpen` → `coachFetch` (both cloud parts; reuses this phone's copy when `rev`/`brev` are unchanged; keeps the last 2 in `shotclock.coach`) → `showReport(..., standalone, half, back=true)` with a **‹ Games** button; the coach's page is remembered (`shotclock.reportPage`).
- **Live updates:** `coachRefresh` polls `GET /games` every 30 s while a game is live, else every 5 min, and when the app is shown again. An open report redraws in place (`coachUpdateOpen`), never into a mixed report.
- Coach sign-out (or an expired pass) removes the coach home and deletes `shotclock.coach`.
- Tested with test.html and at phone width, then a full dry run on the real Worker with a test coach account on an iPhone (2026-12-02, user: "it works").

**Built and live in `2026.12.02-3` (with the Worker redeploy):**
- **4b, owner presets a coach's report page.** Worker: `users.page` column (added by `ALTER TABLE` in `ensureSchema` on existing databases), returned in `user` on login and `/auth/me`, set with `POST /users` / `PATCH /users/<name>` `{ page }` (doesn't sign the coach out; `''` = their choice). App: Accounts window has **Report opens on** for each coach and in Add someone (`coachPresetPages()` = every page with stats but the Glossary). The coach's phone gets it at sign-in and from `/auth/me` at most every 10 min during `coachRefresh` (`coachCheckMe`). `applyCoachPreset`: when the owner's choice changes, the phone switches to it once (`shotclock.reportPageSet`); after that the coach's own taps are remembered as before. An old Worker without `page` changes nothing.
- **Show / Hide on every password box** (`addPwEyes`, called by `teamWin`, `startScreen`, `pairScreen`); back to hidden on submit so browsers still offer to save it.
- **Coach home shows only games with a box score in** (halftime or final; `coachShown`), user's rule 2026-12-02: no empty, test or just-started games. A game in the 2nd half still shows, locked until the final box score. Stray cloud games: the owner deletes them in Games > Team games (an owner's device copies in recent cloud games it doesn't have at every sign-in). test.html: 126/126.

**Live in `2026.12.02-7` with the Worker redeploy (2026-12-02, scaling to ~50 coach accounts):**
- App: `coachUpdateOpen` skips the download while `coachGate(x)` is locked (2nd half, no final box score), so open halftime reports no longer re-download the whole game every 30 s. Checked with a stub: 0 downloads in the 2nd half, downloads again once the final box score is in.
- Worker: `MAX_IP_FAILS` 20 → 100 (one gym/school wifi = one address for every phone). Deployed.
- Free-tier estimate for 50 coaches: worst case (all watching a whole live game with a report open) ~36k of 100k Worker requests/day and ~1M of 5M D1 row reads; the daily count resets 5 pm Denver. GitHub Pages unaffected.

**Still to do:**
- ~~6: test on real phones~~ done 2026-12-02 (dry run: sign in in Safari + home-screen app, preset page, live halftime/final unlock, no signal, switched-off account, cleanup). Android not tried.
- Left for the user: make each coach's account (with **Report opens on**) and send them sign-in instructions.

**Open questions for the user:** keep sending short links alongside sign-in (probably yes, as the backup)? Should coaches see the Season tab (stage 4)?

**Stage 4 (after 3):** every signed-in device can build the Season tab from the cloud games, not only the games saved on that device.

## 6. Open questions (ask when relevant)
- Each coach's specific asks (add as report sections or takeaways).
- Whether the box score app's exports at halftime vs final are always the same layout (assumed yes).
- Whether 2nd-chance points and points off turnovers matter enough to approximate from shot clock data.

## 7. Ideas for next sessions (brainstormed 2026-12-02)

The user picks one per session. Rough order of value. Follow the usual rules: no `APP_VERSION` bump or upload until the user says, small Edits only to `index.html` (other sessions edit it too), test with `serve.ps1` on a spare port (never 8765; clear the service worker and caches first), and every new stat gets a `GLOSSARY` entry.

1. **Whole-season backup and restore.** One file with every game and its box scores (`g.boxes`), plus a **Restore** button that reads it back (merge by `gameId`, ask before replacing). **Check first:** the Team cloud sync (`teamSync`, D1 `games` + `game_boxes`) may already cover most of this for signed-in devices. If so, what's left is a local file for no account / no signal and a "download the whole season" option. Medium.
2. **A home for Data Check.** Removed from the Coaches Report pages in -8; the `dataCheck` block is still in `reportHTML`. Put it on iPad 2's Dashboard (under the import bar, once a CSV is in) as a box score vs shot clock check before sending the report. Small.
3. **"Finish the game" checklist on iPad 2.** One screen that walks through the postgame steps with a check mark on each: game in → Halftime CSV → Final CSV → Data Check clean (idea 2) → coaches' report updated → Season Excel exported. Each step's button runs the existing action. Small to medium.
4. ~~Automatic test page~~ (done 2026-12-02: `test.html`).
5. ~~After-timeout plays (ATO)~~ **live in `2026.12.02-7`.** `atoStats(g, filter)`: after each timeout with a team marked, the first possession still going when it ended, counted only if the team that called it has the ball (trip runs on through O-boards). Stat lines `atoPpp`, `atoTo` (Offense page default, + Add a stat > Game flow; opponent column = our defense), Season tab team card, GLOSSARY `ato`. test.html checks against an independent recount.
6. ~~Team goals~~ **live in `2026.12.02-7`, Worker deployed** (new `goals` table, `PUT /goals/<page>`, goals returned by `GET /layouts`). User's design: each goal belongs to one coach's page and shows **at the top of that page only** (Phonz's goals aren't on Valdez's page); the **Goals** page (extra tab) lists every page's goals. A goal is for every game (season) or one game; a one-game goal replaces the season goal for that stat in that game (Season tab still counts the season goal every game). Who can set them: whoever may edit that page (same Accounts ticks as Edit page; the Worker checks). Set in **Edit page > Goals** or **Edit goals** on the card. 23 stats in `GOAL_STATS` (offense + defense, incl. ATO and kills). Card shows ✓/✗, actual and how far; at halftime counts are judged on pace. Season tab **Season goals** card: hit X of N, per game average and how far, last 8 games. Coaches' phones don't have the Season tab, so season tracking on phones waits for stage 4.
7. **Rematch / scouting page.** When a game's opponent matches an earlier game, show the last meeting(s): score, four factors, their shot clock usage, runs and kills, our top scorers. Small.
8. **Coaches edit their own report page (talked through with the user).** An **Edit page** button only: **no press-and-hold and no drag to reorder** (user's call).
   - In edit mode each card gets a red **✕ Remove** (with an **Undo** toast). **+ Add a stat** opens a list grouped by kind (Scoring, Shooting, Rebounding, Ball control, Defense, Shot clock, Players, Game flow), each with its one-line `GLOSSARY` meaning. **Done** leaves edit mode; **Reset to default** restores the page from `REPORT_PAGES`.
   - **No reordering:** an added stat goes in its usual place (the order on All Stats).
   - **Fixed, can't be removed:** score, quarter strip, foul trouble. Only our team + opponent team totals, never opponent players. Analyst / All Stats / Takeaways / Glossary pages aren't editable.
   - **Code:** `REPORT_PAGES` stays the default; a coach's edit is a saved list of section ids (`RROWS` + `RBLOCKS`) that replaces it. The Add list is built from `RROWS` + `RBLOCKS` with descriptions from `GLOSSARY` (add any missing). Unknown ids are skipped. Glossary taps off inside edit mode.
   - **Saving (decided 2026-12-02):** in the cloud, one layout per page, shared: an edit to "Coach Valdez" shows for everyone who opens that page, short links included.
   - **Who can edit (decided 2026-12-02):** the owner ticks, per account in the Accounts window, which pages it can edit (e.g. Valdez: Coach Valdez only). New accounts start with none, whatever their role. The owner can edit every page. The Worker enforces it. A player role is **not** part of this (later, separately).
   - **Status (2026-12-02): live in `2026.12.02-5` with the Worker deployed (byte-compared, `/layouts` answers, unsigned PUT refused). In `2026.12.02-6`, not uploaded yet: a blank **Coach Ward** page (sections: [], between Stevens and Phonz) for him to build with Edit page.** App: `LAYOUTS`, `canEditPage`, `saveLayout`, `ADD_GROUPS` (before `reportSide`), edit mode in `reportHTML`, ticks in `teamAccountsScreen`. Worker: `layouts` table, `users.edit_pages`, `GET /layouts` (no sign-in), `PUT/DELETE /layouts/<page>`. Tested on 8773 with a fake Worker + self-test (126 passed). **Needs:** paste the Worker into Cloudflare + Deploy (with or before the upload), then one real check: owner ticks a page for a test coach, coach edits it, a short link shows the change. Stat rows show a plain ✕ (phones); cards show ✕ Remove. Descriptions come from `GLOSSARY` only (obvious stats have none).

Not picked for now: live quarter-by-quarter report updates without QR scans, and light lineup tracking for on/off and net ratings (big; adds work for the tracker).
