# Shot Clock

Live 35-second shot clock tracking for Denver South basketball (CHSAA varsity: 35-second shot clock,
four 8:00 quarters, 4:00 overtime), with a stats dashboard and Excel/CSV export. Built for an iPad in
landscape; also works on phones. No backend: everything runs and is saved on the device. A second
iPad can view the stats read-only by scanning a QR code (see below).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets the iPad install it to the home screen |
| `sw.js` | Offline support: keeps a copy of the app on the device |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `serve.ps1` | Local test server for this PC (optional, not needed on the site) |

All files go in the **top level** of the repository (not inside a folder).

## Hosting on GitHub Pages

1. Sign in at github.com. Create a **Public** repository (for example `shot-clock`).
2. On the repository's main page: **Add file > Upload files**, drag in the files above (the files,
   not the folder), **Commit changes**.
3. **Settings > Pages**: Branch = `main`, folder `/ (root)`, **Save**.
4. After a minute or two the app is at `https://<username>.github.io/shot-clock/`.

If you get a 404: make sure `index.html` is listed directly on the repository's main page (not
inside a folder), the repository is Public, and the address uses your current username.

## Updating the site

1. On the repository's main page: **Add file > Upload files**, drag in the changed files
   (usually just `index.html`, sometimes `sw.js`). Same names replace the old ones.
2. **Commit changes**. GitHub republishes in 1-2 minutes (the **Actions** tab shows a green check).
3. On the iPad, open the app while online. Within a few seconds a green bar says
   **New version available** with an **Update now** button. Tap it (best between games or at a
   stoppage; your saved games are kept). You can also go to **Dashboard > Games > Check for updates**.

Each version of `index.html` has a version number near the top of its script
(`const APP_VERSION = '...'`). It is shown on the Games tab. The update bar appears when the
number on the site differs from the one on the device, so it must change with every upload.

## Installing on the iPad

1. Open the site address in **Safari** (it must be Safari for Add to Home Screen).
2. Tap **Share > Add to Home Screen > Add**.
3. Open it from the home-screen icon from now on. It runs full screen.

**Check offline mode (30 seconds, before the first game):** open the app from the home screen once
while online, close it, turn on **Airplane Mode**, and open it again. It should load normally.

**Screen sleep:** the app asks the iPad to keep the screen awake while it's open. If your iPad's iOS
version doesn't support that, set **Settings > Display & Brightness > Auto-Lock > Never** for games.

## Where your games are saved (important)

- Games are saved **only on that device, inside the home-screen app**. They are never uploaded.
- The Safari tab and the home-screen app keep **separate** saved games. Always use the home-screen app.
- **Deleting the home-screen app deletes its saved games.** A different site address (for example
  after renaming your GitHub account) also starts with an empty app.
- **Export after every game** (Dashboard > Export Excel). The Excel/CSV files are your real backup.
- Updating the app (Update now) keeps your saved games.
- Storage is limited (about 5 MB). A finished game uses about 45 KB, so well over 100 games fit.

## Sending stats to a second iPad (QR code)

iPad 1 tracks the game; iPad 2 (for example, the box score iPad) can see the stats read-only.

1. On iPad 1, tap **QR** in the top bar (on a phone: **Menu > QR → iPad 2**). A large QR code appears
   with the current score and time.
2. On iPad 2, open the regular **Camera** app, point it at the code, and tap the link that appears.
3. Safari opens the Dashboard and Possessions for that moment, read-only. Use Split View to keep it
   beside the box score app.
4. For an update (timeouts, halftime, end of game), tap **QR** on iPad 1 again and rescan.

**Privacy:** the stats travel inside the link itself, after the `#`. Browsers never send that part
to a web server, so GitHub never sees it and nothing is stored online. iPad 2 saves nothing; the
data exists only in that Safari tab (and its history). Anyone who scans iPad 1's screen gets that
snapshot, so only show the code to people who should see it.

A snapshot holds every finished possession (not notes or exact timestamps). A full game with
overtime still fits in one code. iPad 2 needs to have opened the app once while online, or have a
connection when scanning; the two iPads don't need to be on the same network.

## Coaches Report

Use this on iPad 2, after scanning iPad 1's QR code.

1. In Basketball Stats Assistant, export the box score as **CSV** and save it to Files.
2. In the shot clock app's **Dashboard**, the blue bar shows two steps:
   - **Shot clock**: a check mark means iPad 1's game is there.
   - **Box score**: tap **Import Halftime CSV** at halftime, or **Import Final CSV** after the game, and pick the file.

   If the file's opponent or date (taken from the file name) doesn't match the game, or a halftime file looks like a
   full game (or the other way around), a yellow warning appears.
3. Tap **Coaches Report** and choose one:
   - **QR Code for a Phone**: a coach opens the phone's Camera, scans the code, and the report opens
     read-only on that phone. The phone needs a signal to load the page.
   - **View Here**: opens the report on this iPad to read or pass around. Tap **Close** when done.
   - **Send Link**: opens the share sheet so you can text, email or AirDrop the report to the coaches
     (a group text works). They tap the link and the report opens, read-only, like scanning the code.
     On a computer, the link is copied instead; paste it into a message.

The report opens on **Who's reading?**. Tap a name to see that page:

- **Each coach's page** (Valdez, Stevens, Phonz and Jaymo so far) shows only the stats that coach asked for.
  Stats are side by side: Denver South on the left, the opponent on the right. Shooting is shown as
  makes/attempts (%).
- **Full game report** (purple buttons): **Summary** (score, pace, four factors, points by quarter, 1st half vs
  2nd half), **Offense**, **Defense** (read the opponent's column: what our defense allowed), **Players** (full box with
  EFF and assist-to-turnover, +/-, and each player's 1st and 2nd half), and **Data Check** (see below).
- **Takeaways** lists the three biggest gaps between the teams.
- **All Stats** has every team stat, the shot clock summary, steals by shot clock, and our full player box.
- **Analyst** is every stat on one line each, as a heatmap. Warm means better, blue means worse, gray means
  close. Each number comes from one app only, noted under its label.

Every page shows the score and any of our players with 2 or more fouls. On the iPad, the names also appear as tabs
across the top. On a coach's phone, the report remembers their page and opens straight to it next time. **Switch**
goes back to the list.

To change what a coach sees, ask Claude. Each page is one line in the app (`REPORT_PAGES`).

In the Safari tab opened from iPad 1's QR code, an imported box score is kept only while the page is open. If Safari
reloads the page, import it again. For the full game, use the home-screen app (next section), where box scores are saved.

## Full game on iPad 2 (after the game)

1. **On iPad 1:** **Dashboard > Games**, find the game, tap **Share Game File**, and choose **AirDrop > iPad 2**.
   It works without internet. (It's also in the Dashboard's export buttons.) On iPad 2, the file goes to **Files**
   (usually **Downloads**).
2. **On iPad 2, in the home-screen app:** **Dashboard > Games > Import Game File** and pick the file. The game is
   added to iPad 2's Games list with an **Imported** badge, and its Dashboard opens. If the same game is already
   there (for example, you shared it again after a fix), the app asks to replace it and keeps its box scores.
3. In the blue bar, tap **Import Halftime CSV** and pick the halftime export from Basketball Stats Assistant, then
   **Import Final CSV** and pick the final one. Both are saved with the game on iPad 2.
4. Tap **Coaches Report**. With both box scores, the full game pages show the 1st half and the 2nd half
   (2nd half = final minus halftime). With only the final, everything else works and the half splits ask for the
   halftime file.

**Data Check** compares the box score with the shot clock app for both teams: points, field goals made and
attempted, 3-pointers, free throws made, turnovers, assists and steals. A green ✓ means they match. A red number is
the gap (shot clock minus box score), so you know which tracker to fix: edit that possession on iPad 1
(Possessions tab > Edit) and share the game file again, or fix it in Basketball Stats Assistant and import the
CSV again. The halftime box score is checked against the shot clock's 1st half.

**Privacy:** like iPad 1's QR code, the report travels inside the link after the `#`, so it's never uploaded.
It includes player names and stats. Anyone who scans the code can see it, and the link stays in that phone's
browser history.

## Stopping the clock quickly

Tap anywhere in the middle of the clock screen that isn't a button to stop the clock. That includes
the team name, the shot clock and the empty space. It does the same thing as **Dead Clock**. A gray
**CLOCK STOPPED** bar appears; tap the middle again (or **Restart Clock**) to start it. This doesn't
work during a Pause, a Timeout or free throws; use their own buttons for those.

## Auto shot clock (on/off)

**Tools ▾ > Auto shot clock** in the top bar (on a phone: **Menu > Auto shot clock**) can be switched at
any time. It's ON at the start of every game. While it's OFF, the **Tools** button is orange and says **AUTO OFF**.

- **ON (normal):** the new team's shot clock starts as soon as a possession ends.
- **OFF:** after a **made shot** or an **inbound** (a dead-ball turnover, after free throws, or a team
  tapped after a dead ball), the shot clock holds at 35 (or 25) and a blue **SHOT CLOCK HELD** bar
  appears. The game clock keeps running. **Tap the middle when the ball is touched inbounds** to start
  the shot clock. Use OFF for last-second plays or when the clock is low.
- Defensive rebounds and steals have no inbound, so the shot clock starts right away even when Auto is OFF.
- While the clock is held, the first tap in the middle starts it. When nothing is held, a tap in the
  middle is Dead Clock as usual.
- Turning Auto back ON starts a held shot clock immediately.
- The Possessions export notes how long a possession's shot clock was held (`shot_clock_held=…s`).

## Fixing the shot clock and checking the score (Tools)

**Tools ▾** in the top bar (on a phone, the **Menu**) has two checks to keep the data matching the arena.

- **Set Shot Clock:** if the app's shot clock and the arena's disagree, open it, type what the arena
  shot clock shows (`12` = 12 seconds, `8.4` = 8.4) and tap **Set**. Only the number changes. A running
  clock keeps running, and a paused, stopped or held clock stays that way. The time is taken when you open
  it, so typing slowly doesn't matter. Each fix is saved in the game's log.
- **Score Check:** type the scoreboard score for both teams and tap **Check**.
  - If it matches, both rows turn green.
  - If not, it shows the gap (for example "app is 2 short") and lists the last few scoring possessions.
    Tap one to fix it, or use **Undo** for a wrong tap just now.
  - Free-throw trips with no "made" count are pointed out. In Simple Mode, free throws aren't counted,
    so the app can be short by those points.
  - Every check is saved in the game's log.
- Between quarters and on the final screen, the time-check box has a **Check score** button as a reminder.

## Steals

Every **Live Ball (steal)** turnover counts as a steal for the other team. Dead-ball turnovers are
never steals. Nothing extra to tap during the game.

- **Dashboard:** each team has a **Steals (on defense)** section. It shows the count, steals per 100
  opponent possessions, and when in the opponent's shot clock the steals happened (Early / Mid / Late / Last 5).
- **Season view** and the **By opponent** table show steals for both teams. **Share Report** has a steals line
  in the team summary and a steals-by-shot-clock table.
- **Exports:**
  - Possessions has a `steal` column (true or false on turnovers).
  - Dashboard has `steals` and `steal_rate` columns (steal_rate = steals per opponent possession).
  - The Season Excel By Opponent sheet has `ds_steals` and `opp_steals`.
- If a live-ball turnover wasn't really a steal, open that possession (**Edit**) and choose **Not a steal**.

## Simple Mode (for a new tracker)

When you tap **New Game**, choose **Full** or **Simple**. The iPad remembers the last choice. You can also switch
the current game at any time with **Tools ▾ > Simple Mode** (on a phone: **Menu > Simple Mode**); the button is teal while it's ON.

- Simple Mode has 6 result buttons: 3PT Made, 3PT Missed, 2PT Made, 2PT Missed, **Foul (free throws)** and Turnover.
- Tap **Foul** only when free throws will be shot (a shooting foul or a foul in the bonus). For any other foul,
  use Reset 25 / Reset 35 as usual.
- It still asks who got the rebound after a miss, and live or dead ball after a turnover. It does **not**
  ask Assisted/Unassisted or how many free throws were made.
- Everything else (Pause, Timeout, Dead Clock, resets, Undo, game clock, Dashboard, exports) is the same.
- Simple games show a **SIMPLE** tag under the shot clock and in the Games list. Points don't include
  free throws and assist share is blank. Exports have a `game_mode` column, and Simple fouls are
  exported as `foul_free_throws`.

## Managing games

- **Resume Game** (final screen, Dashboard, or the Games tab): reopens an ended game. If it was
  ended with time left in a quarter, that quarter continues from the same game clock and play
  restarts with a team tap (the time in between counts as dead time). Otherwise it waits for the
  next quarter or overtime.
- **Delete Game** (Dashboard or Games tab): removes a game from this device, after a confirmation.
  This cannot be undone, so export first.

## Testing on this PC

```powershell
.\serve.ps1
```

Then open `http://localhost:8765` in Edge or Chrome and use the browser's device toolbar
(iPad landscape is 1180 x 820; a phone is about 390 x 844).
