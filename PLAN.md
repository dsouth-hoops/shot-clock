# Shot Clock app: status and next-phase plan

Hand-off document so any Claude session, on any device, can pick this project up.
Start a new session with: **"Read PLAN.md and continue with the next step."**

Last updated: 2026-11-28.

---

## 1. Where things stand

**Live app:** https://dsouth-hoops.github.io/shot-clock/ (GitHub repo `dsouth-hoops/shot-clock`, GitHub Pages).
**Current version:** `APP_VERSION = '2026.11.28-1'` in `index.html` (Simple Mode; not yet uploaded as of 2026-11-28).
**Local folder:** `C:\Users\parke\OneDrive\Shot-Clock-App` (synced by OneDrive).

| File / folder | What it is | Upload to GitHub? |
|---|---|---|
| `index.html` | The whole app (single file, no libraries) | Yes |
| `sw.js` | Offline cache (bump `CACHE` name when changed) | Yes |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home-screen install | Yes |
| `README.md` | User guide (hosting, updating, iPad use, QR hand-off) | Yes |
| `serve.ps1` | Local test server (`.\serve.ps1` → http://localhost:8765) | Optional |
| `PLAN.md` | This file | Optional |
| `demo/` | Demo game 64-66 (Excel, CSV, report PNGs, `demo-game.json`) | **No** |
| `samples/` | Real box score exports from Basketball Stats Assistant (see §4) | **No** |

**Release process (important):**
- The user publishes by uploading files on github.com (**Add file > Upload files > Commit changes**). There is no git on the PC.
- **Every change to `index.html` must bump `APP_VERSION`** (format `YYYY.MM.DD-n`). Devices compare it with the hosted copy and show an "Update now" bar. If it isn't bumped, iPads never offer the update.
- If `sw.js` changes, also bump its `CACHE` name.
- Files go at the **top level** of the repo, never inside a folder (that caused a 404 once).
- After the user commits, verify live: the GitHub API (`/repos/dsouth-hoops/shot-clock/commits`, `/contents/index.html`) and a byte-compare of the live `index.html` against the local file.

**Testing conventions:**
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
  - Phone layouts (upright stacked, sideways scaled) with a Menu.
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
- Staff: **head coach + 6 assistants**. They read the reports **on iPad 2, passed around**. No phones or laptops involved (**iPad only**). Specific preferences per coach aren't known yet; the tab layout below covers the usual roles, and requests get added later.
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

**Next action: start step (a).**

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

## 5. Open questions (ask when relevant)
- Each coach's specific asks (add as tab sections or takeaways).
- Whether the box score app's exports at halftime vs final are always the same layout (assumed yes).
- Whether 2nd-chance points and points off turnovers matter enough to approximate from shot clock data.
