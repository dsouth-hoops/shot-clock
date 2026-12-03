# PLAN archive (frozen copy of PLAN.md as of 2026-12-02)

Full history and finished-work details, moved out of PLAN.md to keep it short. Don't edit; read only the section you need (Grep for a heading). Current status and next steps are in PLAN.md.

---

# Shot Clock app: status and next-phase plan

Hand-off document so any Claude session, on any device, can pick this project up.
Start a new session with: **"Read PLAN.md and continue with the next step."**

Last updated: 2026-12-02 (team cloud stage 1 built locally, not uploaded).

**`2026.12.02-2` is ready to upload (bumped 2026-12-02 on the user's go-ahead): upload `index.html` and `README.md`.** It adds stage 3's page 1 (sign in or guest) and the coach home (§5b Stage 3). `sw.js` and `manifest.webmanifest` unchanged, so `CACHE` stays; the Worker needs no change. After the commit, verify live (byte-compare index.html and README.md). Do not upload `test.html`.

**`2026.12.02-1` is live** (checked 2026-12-02: the live index.html has that `APP_VERSION`; stage 2, confirmed working by the user).
Note: commit 66e5c50 (2026-12-02 07:15 UTC) uploaded index.html with stage 1 and the other chat's Season Excel export **without bumping `APP_VERSION`** (it stayed `2026.12.01-3`), so devices never offered that update. The only difference between that live copy and local was stage 2 (checked line by line), plus the bump to `2026.12.02-1`.

**`2026.12.01-3` is live: uploaded and verified 2026-12-01 (commit 1ea7641; index.html, README.md, sw.js and the manifest byte-identical to local; re-checked 2026-12-02).** It added the Season tab, the short report links that update (`REPORT_STORE`), 6-month storage and Download all reports.

Earlier: `2026.12.01-2` (live before -3) carried the coach pages, quarter scores, per-32, usage, the second stats batch and the sturdier `#r2=` links.

---

## 1. Where things stand

**Live app:** https://dsouth-hoops.github.io/shot-clock/ (GitHub repo `dsouth-hoops/shot-clock`, GitHub Pages).
**Current live version:** `2026.12.01-3` (see the top of this file). History: `2026.11.28-5` (verified live 2026-11-28): since -3 it changes Denver South's color to royal purple (`--south: #5b21b6`, also the report image colors), adds a Simple Mode switch to Tools, and adds a Send Link button to the Coaches Report window. 2026.11.28-3 (Simple Mode, tap-the-middle Dead Clock, Auto shot clock, steals, Tools, Coaches Report) was verified live on 2026-11-28.
**`2026.11.28-6` uploaded and verified live 2026-11-28 (commit 782e855, byte-identical to the local file)** = step (b) (game file AirDrop, halftime + final box scores saved with the game, full game report pages; see §3 "Step (b) status") plus the copyright notice below.
**`2026.11.28-7` is live (commit 6ecb54a)** = Analyst heatmap phone fix: under 600px wide the `.rcmp.heat` table stacks each stat (label on its own line, both teams' colored boxes below) so text stays inside the boxes.
**`2026.11.28-8` uploaded and verified live 2026-11-28 (index.html, README.md, sw.js, manifest byte-identical to local)** = the same 2-line phone layout for every us-vs-them table on report pages with the shot clock summary (`.rp2` on Stevens, Phonz, Jaymo, Summary, Offense, All Stats), and the Defense and Data Check report pages removed from `REPORT_PAGES` (Data Check will live somewhere else; its `dataCheck` block is still in `reportHTML`).
**`2026.11.28-9` built and tested locally, not uploaded yet** = Coach Ty and Coach Queice pages (see §3 Report pages), new `gapRow` stat lines (`pfGap`, `ftaGap`: count plus "We/They committed n more" under the label, via a row's optional `sub(a, b)`), player leaderboard blocks (`leadPts`, `leadReb`, `leadAst`: our players with at least 1, highest first), and the 2-line phone layout (`.rp2`) now on every coach page (no `group`, not `extra`), which adds it to Valdez. **`2026.12.01-1` built and tested locally, not uploaded yet** = everything in -9 above (never uploaded) plus a **quarter-by-quarter score** (`qStrip`, `.rpq`) inside the score card at the top of every report page and the picker. Q1–Q4 always shown (unplayed = –), plus any OT, and a T column. It comes from the shot clock app (`qPts`), because the box score CSV has no quarter data. A note appears when the shot clock totals differ from the box score or the game is in Simple Mode. Since it's now on every page, the `quarters` block was taken off Summary (the `RBLOCKS.quarters` entry is still there).
**Copyright notice (in -6):** a copyright notice, "© 2026 Parker Kalstein. All rights reserved." (`.copyright`), on the Games tab under the version line and at the bottom of the New Game dialog (`#ngModal`). Still undecided: header comments, a LICENSE file, a hidden fingerprint, a private repo, minifying the published copy, and registering the copyright. Stamping reports and exports with the notice is up to the reports/exports chat.
**Local folder:** `C:\Users\parke\OneDrive\Shot-Clock-App` (synced by OneDrive).

| File / folder | What it is | Upload to GitHub? |
|---|---|---|
| `index.html` | The whole app (single file, no libraries) | Yes |
| `sw.js` | Offline cache (bump `CACHE` name when changed) | Yes |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home-screen install | Yes |
| `README.md` | User guide (hosting, updating, iPad use, QR hand-off) | Yes |
| `serve.ps1` | Local test server (`.\serve.ps1` → http://localhost:8765) | Optional |
| `test.html` | Automatic self-test (see Testing conventions); needs `demo/` | **No** |
| `PLAN.md` | This file | Optional |
| `demo/` | Demo game 64-66 (Excel, CSV, report PNGs, `demo-game.json`), a demo box score (`stats-denver_south-vs-demo_opponent-26-11-2026.csv`, made-up players, totals match the game) and `demo-report-link.txt` (Coaches Report link for the live app) | **No** |
| `samples/` | Real box score exports from Basketball Stats Assistant (see §4) | **No** |

**Release process (important):**
- The user publishes by uploading files on github.com (**Add file > Upload files > Commit changes**). There is no git on the PC.
- **Every change to `index.html` must bump `APP_VERSION`** (format `YYYY.MM.DD-n`). Devices compare it with the hosted copy and show an "Update now" bar. If it isn't bumped, iPads never offer the update.
- If `sw.js` changes, also bump its `CACHE` name.
- Files go at the **top level** of the repo, never inside a folder (that caused a 404 once).
- After the user commits, verify live: the GitHub API (`/repos/dsouth-hoops/shot-clock/commits`, `/contents/index.html`) and a byte-compare of the live `index.html` against the local file.

**Testing conventions:**
- **Run the self-test first and last (added 2026-12-02):** start `shotclock-selftest` in launch.json (port 8777) and open http://localhost:8777/test.html (add `?v=n` to dodge the browser cache). It loads `index.html` into a hidden frame with fake in-memory storage and `fetch` switched off (it refuses to run if the fake storage doesn't take), imports both demo games with their halftime + final CSVs via the app's own `parseBox`, and checks ~100 numbers: box score totals, shot clock points, chains, PPP/eFG/OREB%/TO rate, half splits, runs/leads/ties/kills (independent recounts + pinned values), Game Score and per-32 per player (recomputed from the raw CSV), every report page renders without NaN, Season tab (record, PPG, possessions/game), and the three Season Excel sheets. `window.TEST_RESULT` = `{ passed, failed, unpinned, failures }` for scripted checks. Pinned values live in `PIN` at the top of test.html; change one only when a stat's rules change on purpose. Verified it catches bugs: a changed Game Score weight and a kill threshold of 4 turned 13 checks red. Add checks there when adding stats.
- Use `serve.ps1` on a spare port (e.g. 8769) so tests use separate browser storage from the user's real saved game on 8765. Never overwrite the user's data; back it up first if a test must touch it.
- The built-in browser can't register service workers on localhost and blocks loading CDN scripts. Offline mode was verified on the live https site instead.
- Excel files were verified by opening them with Excel via PowerShell COM (read-only).

## 2. What the app already does (summary)

- **Clock screen (iPad 1):**
  - 35-second shot clock with Reset 25/35, Pause, Dead Clock, Timeout (team tagged), Undo, and End Quarter/Game.
  - Game clock with keypad entry and a drift warning over 2 s.
  - 7 result buttons: 3PT/2PT made/missed, Shooting Foul, Foul (Bonus), Turnover.
  - Prompts: Assisted/Unassisted, +And-1, free throws made, live/dead turnover, rebound.
  - Free throws: the shooting team getting the ball back starts at 25.
  - Recent-possessions strip (tap to edit).
  - Tap anywhere in the middle (`#center`) that isn't a button to toggle Dead Clock, including the team name, the shot clock, the status line and prompt-box text. This is handled in the document `pointerdown` handler and uses `#bDead`'s disabled state and debounce. It does nothing during Pause, a timeout, a foul or between quarters. Dead clock shows a gray "CLOCK STOPPED: tap the middle to restart" banner.
  - **Tools ▾ dropdown** (`#bTools` → `#toolsPanel`, with `toggleTools()`/`closeTools()` next to the phone menu code). It holds Auto shot clock (`#tAuto`), Set Shot Clock (`#tSCSet`) and Score Check (`#tScore`). Phone `#menuPanel` has the same items (`#mAuto`, `#mSCSet`, `#mScore`). `#bTools` turns orange with "AUTO OFF" while Auto is OFF.
    - **Set Shot Clock:** the keypad has `KP.mode = 'shot'` (`openShotKeypad`, `parseShot`) and op `scset`. It changes only `S.shot.valueMs`/`anchorTs` as of the time the keypad opened, so running, paused or held state is kept. It logs to `r.scFixes` (kept out of `resets`, so export columns are unchanged) and the audit log.
    - **Score Check:** `#scModal`, with `openScoreCheck()` and `runScoreCheck()`. It compares the typed scoreboard with the sum of `recPoints`, flags FT trips with no made count (and Simple Mode), and lists the last 8 scoring possessions (tap to open the editor). It saves to `S.scoreChecks` and the audit log (action `score_check`). The `#recon` box between quarters and at the final has a "Check score" button.
    - Top bar: `#bTimeout` also doesn't shrink, and the gap is .65vw.
  - Auto shot clock toggle (`S.autoSC`, per game, default ON; in Tools ▾ (`#tAuto`) and the phone menu (`#mAuto`), op `autosc`; it was a top-bar `#bAuto` button before Tools). When OFF, `holdShot()` sets `S.shot.held` after a made shot (`result`) and after a team tap following a dead ball (`team` → await branch).
    - A held shot clock doesn't run (`shotAt`), and Pause doesn't freeze or unfreeze it. The game clock keeps running.
    - A middle tap fires op `scgo` through the hidden `#bSCGo`, which starts the clock and adds the held live time to `r.scHeldMs`. That shows in the export notes as `shot_clock_held=…s`.
    - Resets keep the held state. Turning Auto ON starts a held clock. There's a blue "SHOT CLOCK HELD" banner, and `#shot.held` is light blue.
    - Top-bar labels now wrap to two lines instead of being cut. `#gcBox`, `#bGames`, `#bQR` and `#bAuto` don't shrink.
- **Steals:** `isSteal(r)` returns true for `to` with `liveBallTO === true`, unless the editor override `r.steal` is set (edit row "Steal by …", only on live-ball TOs). The steal is credited to the defense.
  - `computeStats` adds per team: `stl`, plus `stlRoll` and `stlSlice`, bucketed by the opponent's shot clock when stolen.
  - The Dashboard shows `stealBlock()` (count, per 100 opp. possessions via `stealRate()`, by-rollup table).
  - `statsRows` has `steals` and `steal_rate` columns. `opponentRows` has `ds_steals` and `opp_steals` (shown in the By opponent table). `possessionRows` has a `steal` column.
  - `reportImage` has a summary line and a steals-by-shot-clock table.
  - The QR snapshot carries `liveBallTO` but not the `r.steal` override, so an edited "not a steal" still counts as a steal on iPad 2.
  - The box score CSV also has STL, which is useful for step (b)'s data check.
- **Phone layouts** (upright stacked, sideways scaled) with a Menu.
- **Data integrity:** a continuous possession timeline with no gaps; dead time logged separately; an audit log of every action, undo and edit; quarter time checks (possession time vs 8:00 ±2 s); a game Verified/Unverified flag; exports named `_UNVERIFIED` until the game verifies.
- **Dashboard:**
  - Both teams side by side.
  - Filters: Full, 1st/2nd half, Q1–Q4, OT, Last 4:00. Toggle for whether an O-board counts as a new possession or the same one.
  - KPI tiles, shot clock usage chart, tables by rollup (Early/Mid/Late/Last 5/No shot clock) and by 5-second slice.
  - Season view across all saved games, plus a by-opponent table.
- **Games:** New Game, Resume (reopens an ended game, mid-quarter or next period), Delete, Rename Opponent, possession editor.
- **Exports:**
  - Excel: Possessions, Pauses & Log, Dashboard (long format), Checks.
  - CSVs.
  - Share Report PNG: team summary, shot clock usage chart, by-shot-clock table; follows the selected filter.
  - Season Excel.
- **QR hand-off (iPad 1 → iPad 2):**
  - The QR button encodes all finished possessions (about 6 bytes each) into a link after `#v=`, which never reaches the server.
  - iPad 2 scans with the Camera app and gets a read-only Dashboard and Possessions in Safari. Nothing is saved on iPad 2.
  - The QR generator is built in and was verified against the QR spec capacity table for all 40 versions at levels L and M.
- **Offline + install:** the service worker caches the app; the update check compares `APP_VERSION`.
- **Simple Mode ("training wheels" for the associate):**
  - Chosen per game in the New Game dialog (`askNewGame`); the last choice is remembered on the device (`shotclock.lastMode`).
  - Since 2026.11.28-4 it can also be switched for the current game in Tools ▾ (`#tSimple`) and the phone Menu (`#mSimple`), with op `simplemode` (undoable, audit-logged, also updates `shotclock.lastMode`). The button is teal while ON.
  - Stored as `S.simple`. Six result buttons (`.simpleOnly` / `.fullOnly`, `body.simple`): the four shot buttons, Turnover, and one Foul (free throws) button that uses outcome `foul`.
  - Skips the Assisted/And-1 prompt and the FTs-made prompt (the editor hides those rows too). It keeps the rebound and live/dead turnover prompts and all clock controls.
  - The Dashboard and reports are unchanged. Simple games show a SIMPLE tag in the status line and the Games list; `outLabel()` shows "Foul (FTs)".
  - Possessions export: a `game_mode` column at the end, and outcome `foul_free_throws` for Simple fouls.
  - Not carried in the QR snapshot, so on iPad 2 a Simple foul shows as "Shooting Foul".
  - For step (a): FT points and assists for Simple games must come from the box score CSV.

**Code map (`index.html`):**
- **Engine:** `OPS` + `act()` (snapshot undo), `startRecord`, `endRecord`, `openPause`, `closePause`, `gcAt`, `checkNSC`, `wrapUpPeriod`, `reconcilePeriod`, `verifyGame`, `migrate`.
- **Stats:** `computeStats(games, filter)`, `metrics(b, trueP)`, `FILTERS`, `SLICES`, `ROLLUPS`, `CONTINUES`, `lateTO`, `statsRows`, `opponentRows`.
- **Exports:** `possessionRows`, `logRows`, `checkRows`, `toCSV`, `buildXLSX` (hand-written zip/xlsx), `reportImage()` (canvas PNG), `deliver()` (share sheet / download).
- **QR:** the `QR` module, `encodeSnapshot` / `decodeSnapshot`, `openQR`, the `VIEW` global (viewer mode), `openViewerFromLink`.
- **UI:** `render()`, `tick()`, `handle()`, `HUB` state + `renderHub` / `renderDashboard` / `renderPossessions` / `renderGames`, editor, keypad, menu.

## 3. Next phase: one staff dashboard that combines both iPads

### Who and how
- **iPad 1** (associate): tracks the shot clock in this app.
- **iPad 2** (the user, team analytics): tracks individual box scores in **Basketball Stats Assistant** (basketstatsapp.com). It is also the **analytics hub**.
- Staff: **head coach + 6 assistants**. They read the reports **on iPad 2, passed around**, or (since 2026-11-28) **on their own phones** by scanning the Coaches Report QR code. Specific preferences per coach aren't known yet; the user is about to give each coach's asks, and they get added to the report.
- **Opponent: team totals only, never opponent players.**
- Wanted: a **brief halftime report**, a **fuller postgame report**, and **full-season data**.

### Decisions made
1. **Box score data comes from the CSV export** (not PDFs). See the format in §4.
2. **iPad 2 is the hub.** Season data lives in iPad 2's **home-screen app** (not a Safari tab). Safari can wipe a website's saved data after about 7 days without visits; home-screen apps are protected.
3. **Getting iPad 1's data onto iPad 2:**
   - **Halftime (fast):** scan iPad 1's **QR code** → Safari opens the snapshot. Then import the halftime CSV there for the Halftime Brief. Nothing needs to be saved.
   - **Postgame / season (complete):** add a **"Share game file"** button on iPad 1 that AirDrops the full game (JSON). On iPad 2's home-screen app: **Import game file** + **Import box score CSV** → saved to the season library. AirDrop works without internet.
4. Reports are **in-app screens built for passing the iPad around**, with an option to save any tab as a one-page image.

### Halftime brief (one screen, about 1 minute to produce)
Inputs: the QR snapshot + the halftime CSV.
- Score and pace: points by quarter, possessions, PPP, both teams.
- **Four factors**, both teams, colored better/worse vs the opponent:
  - eFG%;
  - turnover rate;
  - offensive rebounding (from the CSV: OREB / (OREB + opponent DREB));
  - free-throw rate (FTA / FGA, from the CSV).
- Shot clock usage chart, both teams, with late-clock share and late-clock TO rate.
- **Our players:** compact table (MIN, PTS, FG, 3P, REB, AST, TOV, PF), sorted by minutes, with **foul-trouble flags** (2+ fouls in the 1st half).
- **Three automatic takeaways** (largest gaps vs the opponent), for example "TO rate 22% vs their 9%" or "18 of 31 possessions ended with 14 or less on the shot clock."

### Full postgame report (tabs)
1. **Summary:** the halftime content for the whole game, plus 1st vs 2nd half side by side.
2. **Offense:** shot clock usage, late-clock PPP and eFG, 3P rate, assist rate, offensive rebounding.
   - Points off turnovers and second-chance points are only in the PDF, not the CSV. Approximate second-chance points from shot clock possessions that started as `oreb_*`, or drop it.
3. **Defense:** the opponent's shot clock usage (are we forcing late-clock shots?), their eFG and TO rate, their FT trips, and our steals and blocks.
4. **Players:** full box score with EFF/PIR, AST/TOV, +/-. **Per-half splits** = final CSV minus halftime CSV, if both were imported.
5. **Data check:** team totals compared between the two iPads (points, FGA, 3PA, FTM, TO), with mismatches flagged so the right tracker gets fixed.

### Season library (iPad 2)
- One entry per game: the full shot clock game + the box score CSV(s).
- **Team trends:** game-by-game PPP, four factors, late-clock reliance, and splits by opponent.
- **Players:** season totals and per-game averages, shooting splits, AST/TOV, +/-, and last 3 games vs season average.
- **Export:** one Excel file with every game and every player (backup and deeper analysis).

### Build order (each step can be tested between games)
- **(a) CSV import + Halftime Brief.** Importer for the Basketball Stats Assistant CSV (file picker / share sheet). Match it to a game (filename suggestion, user confirms). Halftime Brief screen. Works with the QR snapshot in Safari.
- **(b) Game-file AirDrop + full postgame report.** "Share game file" on iPad 1; "Import game file" on iPad 2; postgame tabs; data check; half splits from the two CSVs.
- **(c) Season library + season Excel export.** Persist merged games in iPad 2's home-screen app; season team and player views; Excel export.

**Step (a) status (2026-11-28): first version built, not uploaded.**
- **Dashboard import bar** (`#crBar`, `renderCoachBar`):
  - Step 1 is the shot clock game, which is iPad 1's QR snapshot or a game on this device.
  - Step 2 is **Import Box Score CSV** (hidden `#boxFile` input, `parseBox`, `boxWarnings` checks the file name's opponent and date).
  - Then the **Coaches Report** button.
  - Box scores: since step (b), saved with the game (`g.boxes = { half, final }`, see Step (b) status). Only the Safari viewer keeps them in memory (`VIEW_BOXES`).
- **Coaches Report button** → `#crModal` (`openCoachChoice`) asks how to view it:
  - **QR Code for a Phone**: `showQR` with `QR_PHONE` text.
  - **View Here**: the `#report` overlay, `showReport` / `reportHTML`.
  - **Send Link** (2026.11.28-5): `sendReportLink` shares the same `reportLink` URL with `navigator.share` (title + score text + url), called straight from the tap. With no share sheet, it copies the link (clipboard, else `prompt`).
- **Phone link** is `#r=<shot clock snapshot>.<box score>`:
  - Built by `reportLink` and `encodeBox` / `decodeBox` (`BOX_VERSION` 1). On iPad 2 it reuses the scanned snapshot (`VIEW.viewerSnap`).
  - Opened by `openReportFromLink`: report only, read-only, `save` disabled.
  - Players who didn't play are left out.
  - A halftime link is about 1,250 characters; a full game with 111 possessions is about 1,700 characters (QR version 31).
- `openQR` now uses the shared `showQR(link, texts, info)`. The `#qrModal` markup gained `#qrTitle`, `#qrSteps` and `#qrPriv`.
- **Report pages (2026-11-28):** the report opens on a "Who's reading?" picker. On wide screens there's also a tab strip, and there's a Switch button. A phone remembers its page (`shotclock.reportPage`).
  - **One place to edit:** `REPORT_PAGES`. Each page lists section ids in display order:
    - Stat-line ids are keys of `RROWS`. Consecutive stat lines share one us-left / them-right table (`.rcmp`).
    - Block ids are keys of `RBLOCKS` inside `reportHTML`: `clock`, `stlClock`, `plusMinus`, `players`, `takeaways`, `heatmap`.
    - `sections: null` hides a page.
  - Every page automatically gets the score and **foul trouble** (our players with 2+ fouls; 4+ red; 5 = fouled out).
  - **Coach Valdez:** FT attempts, turnovers, FG, 3PT, OREB%.
  - **Coach Stevens:** 2PT, 3PT, FT, OREB, DREB, turnovers, shot clock summary.
  - **Coach Phonz:** shot clock summary, OREB, DREB, turnovers, FG/2PT/3PT/FT, player +/- (players over 1:00 only, best first), steals by the opponent's shot clock.
  - **Coach Jaymo:** FG/2PT/3PT/FT, assists, shot clock summary, stocks, OREB, DREB.
  - **Coach Ty** (-9): FT (M/A %), fouls committed with the gap (`pfGap`), FT attempts with the gap (`ftaGap`), shot clock summary. "FT disparity" = the fouls gap, with FTA alongside (user's choice).
  - **Coach Queice** (-9): points leaders (PTS, FG, 3P, FT, MIN), rebound leaders (REB, OFF, DEF), assist leaders (AST, TOV), shot clock summary, then every team stat line (`TEAM_ROWS`).
  - **Still waiting:** Coach Ward (`sections: null`).
  - **Takeaways:** its own page.
  - **All Stats:** `TEAM_ROWS` + clock + stlClock + player box.
  - **Analyst** (the user's page): the `HEAT_ROWS` heatmap.
    - One source per stat, with the source tag shown under each label.
    - Colors: warm = better, blue = worse, gray = close (within `gray`); full color at `full`.
    - Count stats are scaled by the share of the game played.
  - Shooting is shown as M/A (P%). Coach pages are team-only, except Phonz's +/-.
  - Turnovers show count (% of possessions). Possessions = shot clock chains.
- **Sturdier report links (2026-12-01, local, not uploaded, in the same unreleased build):** links sent after a game kept failing (long links ~1,300–2,600 chars get broken by group texts with Android phones, email line wrapping, and apps dropping a trailing `-`/`_`). Now:
  - Format `#r2=<snap>.<box>[.<half>].<check>`; `<check>` = `linkCheck` (CRC32 of everything before it, 7 base-36 chars), so a link always ends in a letter or digit. Old `#r=` links still open.
  - `openReportFromLink` undoes common mangling first (%-encoding, line breaks, spaces, `<>`, trailing period), then checks the checksum. A cut-off or changed link shows a full-screen "This link didn't arrive in one piece" message (`msgScreen`) instead of a toast over the clock screen.
  - **Send Link** shares only the link, with the score as the title (Mail's subject). If copying fails, the link appears in a full-screen box to copy by hand (`prompt()` cut long links off).
  - Tested locally (port 8771): good, cut-off, mangled, changed and old-style links. Not tested on real phones yet.
  - Caveat: a phone that has an older cached copy of the app opens `#r2=` links as the plain app until it updates. Shorter links (send totals instead of every possession, compression) are still a possible next step.
- **Short links that update (2026-12-01; live in 2026.12.01-3, with 6-month storage and Download all):** the halftime link becomes the final report after the game.
  - **Storage:** a Cloudflare Worker, `cloudflare-worker.js` (not uploaded to GitHub; pasted into Cloudflare), at `REPORT_STORE` = https://shotclock-reports.parkerkalstein.workers.dev. KV namespace `shotclock-reports` bound as `REPORTS`; secret `WRITE_KEY` (the user has it; never put it in chat or files). Routes: `GET /` health, `GET /check` pairing test, `GET/PUT/DELETE /r/<id>` (PUT/DELETE need `Authorization: Bearer <WRITE_KEY>`; `?days=` expiry). No list route. CORS: the GitHub Pages origin + `http://localhost:*`.
  - **Link:** `#g=<id>.<key>` (16 + 22 chars). `cloudIds`: id/key = HMAC-SHA256(secret, 'report-id:'/'report-key:' + game start in seconds), so the same game gets the same link in iPad 2's Safari viewer (snapshot) and its home-screen app (imported game file). Report = AES-GCM (`sealReport` / `openSealed`) of `{ v, ts, body }`, body = `reportBody` (same as the #r2 body). Kept `STORE_DAYS` = 30 days.
  - **iPad 2:** `openCoachChoice` → `prepareCloud` uploads (`uploadReport`) every time the Coaches Report window opens; `#crCloud` shows the state (off / busy / ok / fail / badkey), QR and Send wait while busy, and fall back to the long `#r2=` link if not paired or offline. Pairing: `pairScreen` (secret checked with `/check`, saved as `shotclock.reportStore`, separate in Safari and the home-screen app). `QR_PHONE_CLOUD` text for the QR window.
  - **Phone:** `openCloudReport` / `refreshCloudReport`: fetch, unscramble, `showReportParts`; keeps the last copy (`shotclock.cloud.<id>`) for no signal; checks every 60 s while visible and on return, re-renders only when `ts` is newer (keeps the coach's page, toast "The report was updated"). Messages for cut-off/garbled links, expired (404) and no signal.
  - **Tested locally** (port 8771) against a stand-in for the Worker: pairing (wrong/right secret), upload at halftime, phone opens it, update after the game gives the same link and the phone switches to Final on Coach Valdez's page, stored copy has no readable names, no signal (saved copy / never opened), expired, cut-off, garbled key, mangled link, QR text. The real Worker answered `/`, `/check`, PUT without the secret (401) and cross-site GET from the app. **Not tested yet with the real secret** (a real upload) or on real iPads/phones.
  - KV is eventually consistent: an update can take up to ~60 s to reach every phone.
  - **6 months + Download all (2026-12-01, local, not uploaded):** `STORE_DAYS` = 183 (each save restarts it). Each PUT also sends `X-Meta` = the game start time sealed with `wrapKey` (HMAC(secret, 'report-wrap')), kept as KV metadata. The Worker's new `GET /list` (secret only) returns `{ id, expires, meta }` for every report. Games tab `#storeNote` (`renderStoreNote`, `RSTORE`, refreshed at most hourly): count stored, a warning when any expires within `STORE_WARN_DAYS` = 30, **Download all reports** (`downloadAllReports`: unseal meta → `idsFor` → fetch + unseal each → one `coaches-reports-<date>.html` with a long `#r2=` link per game) then **Save file** (`deliver` straight from the tap). Reports stored without meta (before this) are counted as unreadable. **The Worker code changed: re-paste `cloudflare-worker.js` into Cloudflare and Deploy.** Tested locally against a stand-in: 183-day expiry, list, warning at 20 days left, file with both games and delete dates, unreadable one counted, a link from the file opens the report.
- **Next:** Coach Ward's list. Coaches will request changes over time; edit `REPORT_PAGES` (and add `RROWS` / `RBLOCKS` entries for new stats).

**Step (b) status (2026-11-28): built and tested locally in `2026.11.28-6`, uploaded and verified live 2026-11-28.**
- **Game file:** `shareGameFile(g)` makes `<fileBase>.json` = `{ kind: 'shotclock-game', v: 1, app, exported, game }` (game without undo) and opens the share sheet (tries `application/json`, then `text/plain`; else `deliver`). Buttons: **Share Game File** on each Games card and in the Dashboard export bar (`data-g="gamefile"`).
- **Import:** Games tab **Import Game File** (`#gameFile`, `importGameFile`). Accepts the wrapper or a bare game (e.g. `demo/demo-game.json`). Runs `migrate` + `cleanImported` (strips HTML characters from team names, record strings, box player names), sets `g.imported`, adds it to the top of the archive. Same `gameId` already in the archive: confirm, replace, and keep that iPad's box scores. Same as the game on the clock: refused. Games list shows an **Imported** badge.
- **Box scores saved with the game:** `g.boxes = { half, final }` (`gameBoxes`, `mainBox` = final or half, `halfBoxFor` = half when both exist, `storeBox`). The Dashboard bar has **Import Halftime CSV** and **Import Final CSV** (`BOX_KIND`). `box.kind` is saved; `boxWarnings` also flags a halftime file covering more than 20 game minutes or a final under 24. `fileDate` is now a number. Boxes are left out of Undo snapshots (`snapshot`/`restore`).
- **Phone link:** `#r=<snap>.<box>[.<half box>]`; the halftime box rides along when both exist (demo game: 1,863 characters, QR version 33).
- **Full game report pages** (`group: 'post'`, purple, under "Full game report" in the picker): **Summary** (score/pace, four factors, `quarters` points by quarter from the shot clock, `halves` 1st vs 2nd half, clock, takeaways), **Offense** (shooting, assists, OREB, `scp` second-chance points estimate = points on `oreb_*` possessions, PPP by shot clock), **Defense** (`defNote`, opponent shooting/TO/late clock/FTs, our DREB, steals, blocks, steals by clock), **Players** (`playersPost` with EFF and AST/TO, +/-, `playersHalves`), **Data Check** (`dataCheck`: box vs shot clock for points, FGM/FGA, 3PM/3PA, FTM, TO, AST, STL, both teams; halftime box vs clock 1st half, final vs full game; Simple games show FTM/AST as not tracked).
  - 2nd half = `boxDiff(final, half)` (players matched by number + name). Without the halftime box, Summary shows a shot-clock-only half split and Players asks for both CSVs.
- **Demo files:** `demo/stats-denver_south-vs-demo_opponent-26-11-2026-halftime.csv` (made-up players, totals match the demo game's 1st half: 22–33).
- **Tested** (local server, demo game): share → import → both CSVs → every report page renders; Data Check all ✓ and flags a changed number; re-import keeps box scores; bad file is refused; phone link with three parts opens with half splits; phone width has no sideways scroll. **Not tested on a real iPad:** AirDrop of the .json and the Files picker.
- **Next:** try -6 on the real iPads (AirDrop + Files picker). Then step (c).

**Step (c) status (2026-12-01): Season tab built and tested locally, in `2026.12.01-3` (not uploaded yet).**
- **Season tab** (`data-t="season"`, `#seasonView` > `#sView.rp.rp2`, `renderSeason` / `seasonHTML`), between Possessions and Games. Hidden in the QR viewer (`VIEW`). The Dashboard's old "Season" dropdown option is still there (shot clock dashboard only).
- **Which games:** every finished game on this device (`seasonEntries`: has finished possessions and `phase === 'final'`), oldest first. Score = final box score when imported, else shot clock points. Box score numbers use only games with `g.boxes.final` (`BX`); the header says "N final games · M with a box score".
- **Sections:** Team season vs opponents (record, points/possessions/PPP per game, then from box games eFG%, FG/3P/FT per game, FT rate, 3PA rate, TO per game (%), OREB%, DREB%, AST per game, assisted FG, stocks, fouls; then late-clock share and late TO rate, kills per game, biggest run) · Shot clock summary (share of possessions and PPP per zone) · Game log (newest first; us · them for PPP, eFG%, TO%, OREB%, kills; green/red; Open = that game's Dashboard via `data-g="dash"`) · Players: per game (GP, MIN, PTS, REB, AST, STK, TOV, PF, season +/-, Game Score avg) · Players: shooting and rates (season M-A, eFG%, TS%, PTS/32, GmSc/32, USG%; 10:00+ total, `SEASON_MIN`) · Season totals (collapsed `<details>`) · Trends (`seasonChart`: three small SVG line charts, PPP / eFG% / TO% by game, side by side (`.schgrid`), hover/tap readout with crosshair) · Last 3 games vs season (players with 4+ box games; PTS and Game Score, ▲/▼) · "What the stats mean" (collapsed glossary; tapping an underlined stat opens the card, "All stats explained" opens this list at that term).
- Players matched across games by number + name (`seasonPlayers`). Chart line colors `SC_COLORS` (#8b5cf6 / #ef4444) are lighter than the team colors so they read on the dark card; checked with the dataviz palette validator (colorblind ΔE 27.8, contrast ≥ 3:1).
- **Tested** (test server, 5 games: demo 1 and 2 with both CSVs plus 3 copies, one without a box score): record 3–2 and 70.0 PPG check by hand; game log, players, rates, last 3, charts, glossary taps, Open button, iPad landscape and phone-sideways widths, no errors.
- **Season Excel with players (2026-12-01, local, not uploaded; no new `APP_VERSION` yet):** **Export Season Excel** is now also a green button in the Season tab header (`.sxl`, same `data-g="sxlsx"` handler as the Dashboard's season view). The workbook gained three sheets in front of the old three: **Game Log** (`seasonGameLogRows(E)`: one row per final game, date order; result, points, `final_box_score` yes/no, possessions, PPP, eFG%, TO rate, OREB%, FT rate (box games only), late share, kills, biggest run, lead changes, times tied, verified), **Players** (`seasonPlayerRows(BX)`: totals, shooting %, per game averages, Game Score total/per game, and season rates eFG/TS/per-32/USG only for 10:00+ (`SEASON_MIN`), else blank) and **Player Games** (`seasonPlayerGameRows(BX)`: one row per player per box game, newest first, every `BOX_F` stat + reb + game_score, for pivot tables). Same games and rules as the Season tab (`seasonEntries`); the old sheets (Season Dashboard, By Opponent, All Possessions) still use `seasonGames()` (every game with possessions, finished or not). Numbers are real numbers (rates as fractions, minutes as decimal minutes via `xN`/`xMin`); with no final box score, Players and Player Games hold a one-line note. No new stats, so no GLOSSARY entries. **Tested** (port 8773, since 8769 was in use by another session; 3 games: demo 1 and 2 with both CSVs + a copy with no box): values match the Season tab (per game, rates, game log), player points sum to the box totals (138), every sheet's XML parses, fixed column count, no NaN, button fires the export with all 6 sheets; phone width OK, no console errors. `buildXLSX` itself unchanged (Excel-verified earlier); the new file wasn't opened in Excel this time.
- **Next for (c):** a shareable season report through the Cloudflare short links (user's call: in-app first).

## 4. Box score export format (Basketball Stats Assistant)

Samples are in `samples/`:
- `stats-denver_south-vs-chaparral-27-11-2026.csv`: **the format to import.**
- `Test box.pdf`: the 2-page box PDF (text-based). Not needed.
- `1_9_26 Chaparral.pdf`: the 13-page report PDF (mostly images; has points off turnovers, second-chance points, possessions per quarter, and a score-margin chart). Not needed.

**CSV structure:**
```
Nº,Player,MIN,PTS,FGM,FGA,FG%,3PM,3PA,3P%,2PM,2PA,2P%,FTM,FTA,FT%,OREB,DREB,REB,AST,TOV,STL,DEF,BLK,SR,PF,PFD,PIR,EFF,+/-
1,Luca Ganser,01:54,0,0,0,0.0%,...                       <- one row per Denver South player
,Total,,70,27,55,49.1%,7,24,29.2%,...                    <- Denver South team total
-,-,-,-,...                                               <- separator line
,Total,,89,28,49,57.1%,13,25,52.0%,...                   <- opponent team total (no opponent players)
```
**Quirks:**
- **No team names or date inside the file.** They're only in the filename: `stats-<team>-vs-<opponent>-DD-MM-YYYY.csv` (date is day-month-year). Suggest a match from the filename and let the user confirm or choose the game.
- Percentages are strings with `%`; `MIN` is `mm:ss`; `+/-` can be `-` for players who didn't play.
- It has a `DEF` column (always 0 in the sample) that the PDF doesn't show; `SR` and `PFD` are 0 too.
- No quarter scores in the CSV. Use the shot clock app's records for those.
- Points in the paint, fast-break points, and shot locations aren't tracked (zero or empty in the PDFs). Don't build on them.
- The box score app's own possession estimate (62/63 in the sample) differs from the shot clock app. **The shot clock app is the source of truth for possessions.**
- Halftime and final exports have the same format, so **2nd-half player stats = final minus halftime.**

## 5. Report stats backlog (brainstormed 2026-12-01)

**Built in `2026.12.01-1` (local):** `RBLOCKS.per32` ("Per 32 minutes": PTS/32, REB/32, AST/32, STK/32 = steals + blocks, +/-/32, TS%) and `RBLOCKS.usage` (USG% = (FGA + 0.44·FTA + TOV) × (team seconds / 5) ÷ (player seconds × team (FGA + 0.44·FTA + TOV)), with FGA, FTA, TOV, PTS, MIN). Both only show our players with **4:00 or more** (`MIN_RATE = 240` s), and are on the **Players** and **All Stats** pages. Any coach page can list `per32` / `usage`.

**Also built in `2026.12.01-1` (local), second batch:**
- **Foul pace:** each foul trouble line adds "n in mm:ss played · 5th foul in mm:ss more at this pace" (hidden once the game is Final). PF/32 column in `per32`.
- **`gameFlow(g)`** (top-level, before `REPORT_PAGES`): reads the possession log. A possession's points land at its end clock = the next possession's `gameClockStartMs` (0:00 at a period's end). Trips = chains (O-board = same trip, `CONTINUES`). FT trips with no made count (`hasFTs && ftMade == null`, always in Simple Mode) are "unknown": they break runs and kill streaks, and a note says so.
- **`RBLOCKS.flow` "Game flow":** biggest run per team, largest lead (score + when), longest scoring drought (game time, empty trips, from → to, "now" if live), lead changes, times tied, list of runs of 8+.
- **`RBLOCKS.kills` "Kills"** (user's new stat): the defense holds the other team scoreless **3+ trips in a row = 1 kill, one per streak however long**; the list shows each kill's **Stops** (streak length) and from → to, so a 7-stop kill is visible. Streaks carry across quarters.
- Both on **Summary** (top) and **All Stats**.
- Tested on demo game 2: runs sum to the shot clock points (74/72); kill streaks match an independent recount; drought empty trips match; a forced 8-stop streak = 1 kill showing 8.

**Next, in this order:**
1. ~~Foul pace~~ (done).
2. ~~Scoring runs + largest lead~~ (done). Still open from it: a score-margin chart.
3. ~~Other share stats~~ (done, in -2): `RBLOCKS.roles` "Role stats" on **Players** and **All Stats**, our players with 4:00+, sorted by minutes. On-floor share `onFl = MIN / (team seconds / 5)`. OREB% = OREB / (onFl × (our OREB + their DREB)); DREB% = DREB / (onFl × (our DREB + their OREB)); AST% = AST / (onFl × team FGM − own FGM); TOV% = TOV / (FGA + 0.44·FTA + TOV); STL% = STL / (onFl × their shot clock possessions (chains), 1st half when the box is a halftime one); BLK% = BLK / (onFl × their 2PA). STL% and BLK% show one decimal. Checked by hand on demo game 2.
4. ~~Per-player shooting~~ (done, in -2): `RBLOCKS.shooting` "Shooting profile" on **Players** and **All Stats**. Our players with 4:00+ and at least one FGA or FTA, most FGA first, then team-total rows for both teams (opponent team only). Columns FG, 3P, FT (M-A), eFG%, PTS/shot = field goal points / FGA (FTs left out), 3PA rate = 3PA / FGA, FT rate = FTA / FGA.
5. ~~Points per 100 possessions~~ (done, in -2): `RBLOCKS.per100` "Per 100 possessions" on **Players** (after Per 32) and **All Stats**. Player Poss = our shot clock chains (1st half when the box is a halftime one) × `onFl`. Columns Poss, PTS/100, REB/100, AST/100, TOV/100, STK/100; players with 4:00+, best PTS/100 first; team rows for both teams use each team's own possessions (team PTS/100 = PPP × 100). Most useful later in the season views.
6. ~~Game Score~~ (done, in -2): `RBLOCKS.gameScore` "Game Score" on **Players** (right after the full box) and **All Stats**. Hollinger formula (`gmSc`), every player who played, best first; green at 10+, red below 0; per 32 column only for 4:00+ (— otherwise); PTS, REB, AST, STK, TOV alongside.
7. ~~Minutes and rotation~~ (done, in -2), on **Players** (after Shooting profile) and **All Stats**:
   - `RBLOCKS.rotation` "Minutes and rotation": a bar per player (`.rpbars`/`.rpbar`, CSS only), full bar = game length so far (team seconds / 5); with both box scores each bar splits into 1st half (solid) and 2nd half (faded). Then a "Top 5 in minutes" vs "Bench" table (players, MIN, PTS, % of PTS, REB, AST, STK, TOV); top 5 by minutes stands in for starters (the CSV has no starter flag).
   - `RBLOCKS.halfRates` "1st half vs 2nd half rates": PTS/32 and Game Score/32 per half with ▲/▼ on the 2nd half; 4:00 in that half needed for a rate. Needs both box scores (2nd half = `boxDiff`); otherwise a note asks for them.
8. ~~Team flow by quarter~~ (done, in -2): `RBLOCKS.byQuarter` "Quarter by quarter" on **Summary** (after the four factors) and **All Stats**. One table per team, rows Q1–Q4 played (+ OT combined), Total; columns PTS, Poss (chains), PPP (green/red vs the other team that quarter, 0.05 threshold), eFG%, TO (% of poss), Sec/poss = live game time per chain. Shot clock app only; Simple Mode note.
9. Halftime extras: "who's hot" (vs season per-minute averages, needs step (c)), minutes on pace for 28+.

**Glossary (done, in -2, 2026-12-01):** `GLOSSARY` (next to `TEAM_ROWS`) holds 32 plain-language definitions (id, term, `match` = exact label strings or RegExps, def). After each page draws, `tagGlossary` wraps any matching `.rcmp td.l` label, `.stbl th` header or card `h3`/`h4` title in `span.gl` (dotted underline); tapping one opens a bottom card (`showGlossaryTip`, `.glpop`) with "All stats explained" (→ Glossary page, scrolled to and highlighting that term) and Close (or tap outside). New **Glossary** page under More (`RBLOCKS.glossary`, alphabetical), with "‹ Back to <page>" (`RP.prev`); a coach's phone never remembers Glossary as its page. Every page's footer links to it. Obvious stats (points, rebounds, assists, makes/attempts, MIN) are left out. **When adding a new stat, add a GLOSSARY entry.**

**Limit:** no on-floor/lineup data (the shot clock app doesn't know who's playing), so no true lineup or net ratings; anything "while on the floor" is estimated from minutes.

## 5b. Team data in the cloud behind a sign-in (decided 2026-12-01; stages 1 and 2 built 2026-12-02, not uploaded)

**Goal:** the app stays public (anyone can use it with their own on-device data), but Denver South's data lives in the cloud and is only visible after signing in with a username and password.

**Decided (user's choices):**
- **Option B:** usernames + passwords checked by the existing Cloudflare Worker; keep GitHub Pages hosting (same address, installed apps and saved games untouched, report links keep working). The sign-in pass is kept on the device and sent in an `Authorization` header (Safari blocks cookies between github.io and workers.dev, which is why Cloudflare Access email-code sign-in (option A) was rejected: it would have meant moving the app to a Cloudflare address).
- **Not end-to-end encrypted** (user: one Colorado HS team, not a target for experts). Server-side protection only: passwords hashed (PBKDF2), slowed-down guessing, expiring sessions. No public sign-up; the owner creates accounts and resets passwords. About 9 users.
- Roles: **owner** (the user: everything, manage accounts), **tracker** (associate, iPad 1: record games that sync), **coach** (read reports and season stats).
- Storage: Cloudflare **D1** (free; strongly consistent, more writes than KV), in the same Cloudflare account/Worker.

**Stages (each usable on its own):**
1. Accounts + sign-in + iPad 2's games backed up to the cloud.
2. iPad 1 syncs automatically (replaces QR at halftime and AirDrop after); tracking keeps working offline and syncs later.
3. Coaches sign in on their phones and see every game's report (links stay as an option).
4. Season library across devices (step (c)).

**Timing:** started after `2026.12.01-3` went live. **Open:** check whether the school/district has rules about storing student-athlete stats online (not encrypted).

### Stage 1 status (2026-12-02): built and tested locally, not uploaded

**Cloudflare setup (the user does this once, before uploading the app):**
1. Cloudflare dashboard > Storage & databases > **D1** > Create database, name `shotclock-team`.
2. Workers & Pages > `shotclock-reports` > Settings > **Bindings** > Add > D1 database: variable name **`DB`**, database `shotclock-team`.
3. Edit code: paste the whole `cloudflare-worker.js`, **Deploy**. The tables are created on first use (no SQL to run).
4. Open `https://shotclock-reports.parkerkalstein.workers.dev/`: it should say `ok` (otherwise it names what's missing).
5. After uploading the app: Games tab > Team cloud > Sign in > "First time? Set up the owner account" (needs the `WRITE_KEY` report secret; it's prefilled if that device is paired). Then Accounts > add the tracker and coaches.

**Worker (`cloudflare-worker.js`):** report routes unchanged. New routes (JSON, all behind `DB`): `POST /auth/setup` (first owner only, needs `WRITE_KEY`, refused once any account exists), `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`, `POST /auth/password` (wrong current password = 400, since 401 means "signed out" to the app), owner-only `GET/POST /users`, `PATCH/DELETE /users/<name>`, and `GET /games`, `GET/PUT/DELETE /games/<id>`.
- Tables (created by `ensureSchema`): `users` (PBKDF2-SHA256 hash + salt + `iter` per account, `PBKDF2_ITER = 60000`; Workers allow up to 100000, kept lower for the free plan's CPU limit; raise later, old accounts keep their own `iter`), `sessions` (SHA-256 of the pass only; 30 days, renewed at most hourly with `last_used`), `fails` (lock-out counters), `games` (`data` = the whole game JSON as text, `summary`, `rev`, `updated`, `updated_by`, `size`).
- Pass = `s.<32 random bytes>` in `Authorization: Bearer`. A wrong or unknown username still runs PBKDF2 (same timing). Lock-out: 5 misses per username or 20 per network (`CF-Connecting-IP`) in 15 min → 429 for 15 min; the owner setting a new password clears that username's lock.
- Owner can't demote, switch off or delete their own account. A new password, a role change or switching off deletes that person's passes.
- `PUT /games/<id>`: body = game JSON (not parsed by the Worker, to stay inside the CPU limit; only checked for `{…}` and ≤ 1.8 MB), `X-Summary` = URI-encoded JSON summary (teams, created, phase, shot clock and box score points, flags), `X-Base-Rev` = the revision this device last saw. `INSERT … ON CONFLICT DO NOTHING` for rev 0, `UPDATE … WHERE rev = ?` otherwise; nothing changed → 409 with the cloud's `{ rev, updated, updated_by }` (rev 0 = deleted from the cloud). Coach accounts: read only. Delete: owner only.
- CORS now allows POST/PATCH, `X-Summary`, `X-Base-Rev` and exposes `X-Rev`, `X-Updated`, `X-Updated-By`.

**App (`index.html`), the "Team cloud" block after `msgScreen`:** `TEAM` (a `var`, because `saveArchive` calls `teamSoon` and may run first), `teamAuth` (`shotclock.signin` = { token, user, exp }), `teamApi` (any 401 while signed in → `teamSignedOut`, toast), `teamBackup`, `teamPut`, `teamDownload`, `teamKeepMine`, `teamLeaveOut`, `renderTeamNote` (`#teamNote` card on the Games tab above the game list, hidden in the QR viewer), `teamBadge` (Backed up / Not backed up yet / Cloud: check / Not in cloud on each game card), and the windows `teamSignInScreen(setup)`, `teamPasswordScreen`, `teamAccountsScreen(note)`, `teamGamesScreen` (all built by `teamWin`, reusing the `#msgScreen` overlay; CSS `.tm*`).
- Per-game sync state `shotclock.cloudSync` = { gameId: { rev, sig, off } }; `sig` = length + CRC32 of `backupText(g)` (the game with `undo: []`). Only games whose `sig` changed are sent.
- When: `saveArchive` → `teamSoon(4000)`; Games tab opened (if > 60 s since the last run); every 5 min; the `online` event; 8 s after the app opens. Owner and tracker only. The current game on the clock (`S`) is included.
- 409 → `TEAM.conflicts` (memory only; found again on the next run after a reload). The card asks "This device's copy" (PUT with the cloud's rev) or "The cloud copy" (`teamDownload`, replaces this device's copy; boxes come with it). Deleted from the cloud → "Back it up again" or "Leave it out" (`off: true`, never sent again from this device).
- Team games window: every cloud game with score (box score if any, else shot clock), who backed it up and when, and whether this device has the same copy, an older one ("Get the newer copy") or local changes ("Use the cloud copy here"). Copy to this device inserts by date. Owner: Delete from cloud (this device then leaves it out).
- Deleting a game on the device never deletes the cloud copy. Signing out warns when games aren't backed up yet.

**Tested (2026-12-02, port 8773, `shotclock-test-cloud` in launch.json)** by running the real `cloudflare-worker.js` inside the page with a stand-in D1 (JavaScript handlers for each SQL statement; any unknown statement fails the test) and `fetch` routed to it: owner setup (wrong secret refused, second setup refused, username lower-cased), automatic backup of 3 demo games, add tracker/coach (duplicate, short password, bad role, bad username refused), coach can read but not write/delete or manage accounts, junk pass / the report secret as a pass / no pass → 401, 5 wrong passwords → locked even with the right one, unknown username, owner reset unlocks, switched-off account (pass dies, can't sign in, back on works), password change (wrong old = 400, other devices signed out, this one kept), logout, conflict both ways, deleted-from-cloud → leave out, restore a locally deleted game (with box scores, not re-uploaded), offline then back online, expired pass → app signs out with a toast, Accounts window (add, role change), phone width (375 px, no sideways scroll). No console errors.
**Not tested:** the SQL itself on real D1 (the stand-in doesn't run SQLite; statements are plain SQLite: `ON CONFLICT … DO UPDATE/NOTHING`, `LEFT JOIN … GROUP BY`), the PBKDF2 CPU time on Cloudflare's free plan (if sign-in fails with a CPU-limit error, lower `PBKDF2_ITER`), real iPads. After the Cloudflare setup, test with the real Worker on the test server first.

### Stage 2 status (2026-12-02): built and tested locally, not uploaded

**Goal:** iPad 1 sends the game during the game; iPad 2 gets it by itself (no QR at halftime, no AirDrop after). **User's rule:** no Coaches Report for a half until that half's box score CSV is imported.

**Two parts per game** so the iPads never overwrite each other: the possessions (`games` table, sent by the tracking iPad; `backupText` now leaves out `boxes`) and the box scores (new `game_boxes` table, `GET/PUT /games/<id>/boxes`, own `rev`, sent by whichever iPad imports a CSV). `GET /games` also returns `brev` / `bsummary`; `DELETE /games/<id>` removes both. Sync state per game: `{ rev, sig, brev, bsig, off, removed, pulled }`.

**App (`teamSync` = `teamPush` then `teamPull`; replaced `teamBackup`):**
- When: `save()` → `teamSoon(30000)` (so the game on the clock goes up within 30 s of a tap; a literal number because `save()` can run before the constants), `saveArchive` → 4 s, Games tab opened, app shown again (`visibilitychange`), `online`, every 5 min, 8 s after opening, 60 s after a failure, and every 30 s (`LIVE_POLL_MS`) on the owner's iPad while any cloud game is live (not final, sent in the last hour: `TEAM.live`). `teamSoon` is now "sooner wins" so steady taps can't keep pushing a sync back. Coach accounts don't sync.
- Push: each part whose `sig`/`bsig` changed, with its revision. Box score 409 → merge (cloud's plus this device's, this device wins for the same half) and send again, no question. Possessions 409 → the stage 1 "which copy" card.
- Pull (owner and tracker): newer box scores for games here (also into the game on the clock: harmless, boxes aren't in Undo); newer possessions only for games in the Games list (never the game on this device's clock) and only if unchanged here since the last sync. The owner's iPad also adds cloud games from the last 7 days (`ADD_DAYS`) it doesn't have, unless deleted here (`deleteGame` → `teamForget` sets `removed`; Team games > Copy to this device clears it). Skipped while a window is open (`teamUIBusy`: editor, Coaches Report, report, New Game, team windows) so list positions never shift under them; `teamKeepHub` keeps the Dashboard on the same game when a game is added.
- `teamCopyHere` (was `teamDownload`): also fetches the box score part; keeps box scores imported here and not sent yet; a backup from stage 1 (boxes inside the game) moves its box scores to their own part on the next sync.
- On screen: game cards show **Live sync · time** for a game another iPad is tracking; the Team cloud card lists live games (shot clock score, last sent, by whom, box score in or not); "Back up now" is now **Sync now**.
- **Report rule** (`reportGate(g)`, before `renderCoachBar`): final CSV in → open. Otherwise, once the 2nd half has started (any Q3+ possession) or the game is final → closed until the final CSV ("the halftime report already sent stays as it is"); before that → closed until the halftime CSV. The Dashboard bar shows the reason under a disabled Coaches Report button; `openCoachChoice` checks it too (also in the Safari QR viewer). The short link's stored halftime report is never replaced by a mixed one.

**Tested (port 8773, stand-in D1 updated with the new statements):** iPad 1's live 1st half appears on the owner's iPad by itself (Live sync tag, next poll ≤ 30 s); report closed → halftime CSV → open; box scores sent (rev 1); Q3 possessions arrive and keep the halftime box; report closed again for the 2nd half; final CSV → open, sent (rev 2). Tracker: game on the clock sent automatically 30 s after taps (twice, all possessions); box scores from the owner arrive in the game on the clock without touching possessions, no conflict. Coach can't send box scores (403); stale box revision → 409. Deleted on the owner's iPad → not added back; Copy to this device brings it back with box scores. Stage 1 backups (boxes inside the game, from the cloud or already on the device) → box part created, possessions re-sent without boxes. No conflicts left, no app errors.
**Tested on the real Worker + D1 (2026-12-02, stage 2 Worker deployed by the user)** from the signed-in owner copy on port 8775, with a test game `G-CLOUDTEST-1` (opponent "CLOUD TEST") sent by direct API calls standing in for iPad 1: 1st half PUT (150 ms) → the app added it with Live sync; report locked → halftime CSV → open → box part created (brev 1); Q3 PUT (rev 2), stale PUT → 409; app pulled Q3 and kept the halftime box, report locked for the 2nd half; final PUT (rev 3) + final CSV → open, box part rev 2 with half + final; deleted on the device → not added back; DELETE from the cloud removed both parts (404 / 404, list empty). Test data removed. Accounts made by the user: owner, tracker, 8 coaches.
**Not tested:** real iPads (Safari timers while the app is in the background: it catches up when shown again), a gym with no signal.
**Data use:** iPad 1 sends ~65 KB at most every 30 s while tracking (~10 MB a game); the owner's iPad reads the game list every 30 s during a live game. Well inside D1's free limits.

### Stage 3 plan (started 2026-12-02): coaches sign in on their phones and see the reports

**Built 2026-12-02 (local, not uploaded; no `APP_VERSION` bump yet).** Stage 2 confirmed working by the user. User's idea: move sign-in to a **page 1**.
- **Page 1** (`startScreen`, `.homescr`): shown when the app opens signed out, the device never chose guest, and the address isn't a report/QR link (`#g=`, `#r=`, `#r2=`, `#v=`). **Staff sign in** form (same `/auth/login`) or **Continue as guest** (= the app exactly as before, games on this device only; remembered in `shotclock.guest`; a guest can still sign in on the Games tab). "First time? Set up the owner account" still there. Signing in clears the guest choice, so signing out always comes back to page 1. `routeHome()` decides (runs at start, after sign-in via `teamSignedIn(j)` (shared by page 1 and the Games tab window), and in `teamSignedOut`).
- **Roles:** owner and tracker get today's full app (shot clock + Games/Dashboard; the tracker's iPad may still need Games). Coach → **coach home** (`coachHome`, `.homescr` z-index 12, under the report (13), the update bar and toasts): the team's cloud games newest first (opponent, date, Final / ● Live · updated time / Not finished, score: final box, else shot clock "shot clock score", W/L when final), and per game a report button or a 🔒 reason (`coachGate(x)`, same rule as `reportGate`, from the list alone: `bsummary`, and the new `summary.p` = last period played, added to `teamSummary`; summaries from older apps have no `p`, so the button says "Open the report" and `reportGate` decides after download). Refresh, Change password, Sign out.
- **Open a report:** `coachOpen` → `coachFetch` (both cloud parts; reuses this phone's copy when `rev`/`brev` are unchanged; keeps the last **2** in `shotclock.coach` with the last list, for no signal) → `showReport(..., standalone, half, back=true)`: a **‹ Games** button (`RP.back`), the coach's page is remembered (`shotclock.reportPage`).
- **Live updates:** `coachRefresh` polls `GET /games` every 30 s (`LIVE_POLL_MS`) while any game is live, else every 5 min, and when the app is shown again. An open report redraws on the same page and scroll when its parts' revisions change (`coachUpdateOpen`), but never into a mixed report (2nd half started without the final CSV: the halftime report stays).
- Coach sign-out (or an expired pass) removes the coach home, closes the report and deletes `shotclock.coach`.
- **Tested** with test.html (new "Page 1 and coach home" group against a stand-in cloud: page 1, guest remembered, wrong password message, coach sign-in on page 1, 4 games in different states with the right buttons/locks, final and halftime reports open, page remembered, ‹ Games, GET only, ≤ 2 games kept, sign out → page 1 and cache gone; 118/118 pass) and by eye at phone width (375 px). **Not tested:** the real Worker with a coach account, real phones.
- **Still to do from the steps below:** 4b (owner presets a coach's page), 6 (real phones), then bump + upload. Also decide: should coaches see the Season tab (stage 4)?
- test.html note: opening index.html on the test port installs `sw.js`, which then served old copies of test.html and index.html (stale-while-revalidate with `ignoreSearch`). test.html now fetches with `?check=` (sw.js skips those) and removes the service worker and caches and reloads if one controls it.

**Before starting:** upload `2026.12.02-1` (stage 2) and try it at a practice or game with iPad 1 (Tracker account) and iPad 2 (owner, home-screen app), so the sync is proven before coaches rely on it. Accounts already exist: owner, Tracker, 8 coaches (made 2026-12-02).

**How it works today for a coach (why stage 3 is needed):** coach accounts don't sync (`teamSync` returns early for coaches) and get no live updates. Signed in, a coach sees the Team cloud card on the Games tab (behind the clock screen) and Team games (a list of teams, score, final or not, last sent). The only way to a report is clumsy: Team games > Copy to this device > Dashboard > Coaches Report > View Here. That only works once that half's CSV is in (`reportGate`), and it's a snapshot that doesn't update. The texted short link (`#g=`) is still the easy way and updates by itself.

**Why not one shared sign-in for the whole staff:** everyone would get that account's powers (owner = manage accounts, delete games); one password change signs everyone else out; 5 wrong tries by anyone locks everyone out for 15 min; one person can't be cut off; "sent by" can't tell people apart; and an owner account on every phone would pull a week of games and poll every 30 s. Separate accounts avoid all of this.

**Steps:**
1. **Coach home screen.** A device signed in with a coach account opens to a list of games and reports instead of the shot clock. Hide the clock, the tracking buttons, the Tools menu, New Game, imports and exports for coaches. Signed-out devices and owner/tracker accounts keep today's app.
2. **Read-only live updates for coaches.** While the coach screen is open, check `GET /games` (every 30 s while a game is live, `TEAM.live`; otherwise on opening and when the app is shown again). Coaches never send anything (the Worker already refuses coach PUTs and DELETEs with 403).
3. **Open the report straight from the list,** using the same rule (`reportGate`): locked until the halftime CSV is in, then the halftime report; once the 2nd half starts, locked until the final CSV, then the final report. Show the reason on a locked game ("Halftime report: waiting for the box score"). Build it with the existing report code (`reportHTML` / `showReportParts`) from the game's two cloud parts (`GET /games/<id>` and `GET /games/<id>/boxes`).
4. **Remember each coach's page** (Coach Valdez's, Coach Ty's...) per phone, like the short links do (`shotclock.reportPage`). Optionally preset it from the account (e.g. a `page` field set by the owner in Accounts).
5. **Keep phones light.** Fetch a game's parts when its report is opened (keep only the last opened one or two for no signal), instead of saving the season in the phone's Games list. Don't add coach downloads to the archive.
6. **Test** on real phones (iPhone Safari and the home-screen app, an Android if any coach uses one): sign in, live update during a game, lock/unlock at halftime and final, no signal, pass expired. Then bump `APP_VERSION`, upload `index.html` + `README.md`, verify live, and send the coaches sign-in instructions (Games tab > Team cloud > Sign in, or the new coach screen).

**Open questions for the user:** should the short links keep being sent alongside sign-in (probably yes, as the backup)? Should coaches also see the Season tab (stage 4, season library across devices)? Should the owner set each coach's default page in Accounts?

**Stage 4 (after 3):** season library across devices (step (c) in §3): every signed-in device can build the Season tab from the cloud games, not only the games saved on that device.

## 6. Open questions (ask when relevant)
- Each coach's specific asks (add as tab sections or takeaways).
- Whether the box score app's exports at halftime vs final are always the same layout (assumed yes).
- Whether 2nd-chance points and points off turnovers matter enough to approximate from shot clock data.

## 7. Ideas for next sessions (brainstormed 2026-12-02, none started)

The user picks one per session. Rough order of value. Follow the usual rules: no `APP_VERSION` bump or upload until the user says, small Edits only to `index.html` (other sessions edit it too), test with `serve.ps1` on a spare port (never 8765; clear the service worker and caches first), and every new stat gets a `GLOSSARY` entry.

1. **Whole-season backup and restore.** One file with every game and its box scores (`g.boxes`), plus a **Restore** button that reads it back (merge by `gameId`, ask before replacing). Reason: deleting the home-screen app or iOS clearing storage wipes the season, and the Excel exports can't be imported back. **Check first:** the Team cloud sync (§5b, `teamSync`, D1 `games` + `game_boxes`) may already cover most of this for signed-in devices. If so, what's left is a local file for no account / no signal and a "download the whole season" option. Medium.
2. **A home for Data Check.** It was removed from the Coaches Report pages in -8 and isn't shown anywhere, but the `dataCheck` block is still in `reportHTML`. Put it on iPad 2's Dashboard (e.g. under the import bar, once a CSV is in) as a box score vs shot clock check to run before sending the report: points, FGM/FGA, 3PM/3PA, FTM, TO, AST, STL, both teams, halftime box vs 1st half and final vs full game. Small.
3. **"Finish the game" checklist on iPad 2.** One screen that walks through the postgame steps with a check mark on each: game in (Import Game File or cloud copy) → Halftime CSV → Final CSV → Data Check clean (idea 2) → coaches' report updated (short link / cloud) → Season Excel exported. Each step's button runs the existing action. Small to medium.
4. ~~**Automatic test page.**~~ **Done 2026-12-02** (see §1 Testing conventions). Was: a `test.html` (not uploaded, like `serve.ps1`) that loads `index.html`'s functions with the demo games and CSVs from `demo/` and checks known numbers: scores, PPP, kills, runs, Game Score, per 32, Season tab totals, Season Excel sheets (`seasonGameLogRows`, `seasonPlayerRows`, `seasonPlayerGameRows`). Shows green/red per check. Reason: every session re-tests by hand and several sessions edit `index.html` at once. Medium; saves time in every later session.
5. **After-timeout plays (ATO).** For each team: PPP and turnover rate on the first possession after its own timeout (timeouts are already tagged by team), and the defense on the opponent's first possession after their timeout. Per game (a report block, e.g. Summary / All Stats / a coach page) and on the Season tab. No new tapping for the tracker. Needs a GLOSSARY entry. Small.
6. **Team goals.** The staff sets targets (e.g. TO% under 15%, OREB% over 30%, 3+ kills, FT rate over 0.30). Each report gets a goals card (hit / miss per goal) and the Season tab shows how many games each goal was hit. Goals saved on the device (and in the cloud if signed in). Ask the user for the staff's actual goals. Small to medium.
7. **Rematch / scouting page.** When a game's opponent name matches an earlier game, show the last meeting(s): score, four factors, their shot clock usage and late-clock share, runs and kills, our top scorers that game. Could be a block on the Dashboard / Coaches Report before the game and a section on the Season tab. Opponent names must match (Rename Opponent fixes typos). Small.

8. **Coaches edit their own report page (added 2026-12-02, talked through with the user).** Like removing and adding apps on a phone's home screen, but with an **Edit page** button only: **no press-and-hold and no drag to reorder** (user's call).
   - **Edit page** button at the bottom of a coach's page. In edit mode each card gets a red **✕ Remove** (removes at once, with an **Undo** toast for a few seconds). **+ Add a stat** opens a list grouped by kind (Scoring, Shooting, Rebounding, Ball control, Defense, Shot clock, Players, Game flow), each with its one-line `GLOSSARY` meaning; tap to add (check mark when on the page). **Done** leaves edit mode; **Reset to default** restores the page from `REPORT_PAGES`.
   - **No reordering:** an added stat goes in its usual place, the order it has on All Stats (so a coach never arranges anything and pages read alike).
   - **Fixed, can't be removed:** score, quarter strip, foul trouble (as on every page today). The list holds only our team + opponent team totals, never opponent players. Analyst / All Stats / Takeaways / Glossary pages aren't editable.
   - **Code:** `REPORT_PAGES` stays the default per coach; a coach's edit is a saved list of section ids (`RROWS` stat lines and `RBLOCKS` blocks) that replaces it. The Add list is built from `RROWS` + `RBLOCKS` with descriptions from `GLOSSARY` (so every item needs an entry; add any missing). Unknown ids from an older/newer app are skipped. Glossary taps stay on outside edit mode and are off inside it. Optional: a **New** tag on stats added in a later app version.
   - **Saving:** on the phone first (localStorage per page, like `shotclock.reportPage`; works with the texted `#g=` short links). Later, with stage 3 coach sign-in (§5b), save to the coach's account so it follows them to a new phone, and let the owner see/reset each coach's layout (shows which stats coaches actually use).
   - About one session (phone-only saving); the account sync comes with stage 3.

Not picked for now (from the same brainstorm): a score margin chart (backlog §5), live quarter-by-quarter report updates without QR scans, and light lineup tracking for on/off and net ratings (big; adds work for the tracker).
