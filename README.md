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
| `pt-icon-192.png`, `pt-icon-512.png`, `pt-touch-icon.png` | App icons |
| `serve.py` | Local test server for the Mac (optional, not needed on the site) |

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
   (usually only `index.html`, sometimes `sw.js`). Same names replace the old ones.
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

- Games are saved **on that device, inside the home-screen app**. They're uploaded only if a staff member signs in to
  the team cloud on that device (see "Team cloud" below).
- The Safari tab and the home-screen app keep **separate** saved games. Always use the home-screen app.
- **Deleting the home-screen app deletes its saved games.** A different site address (for example
  after renaming your GitHub account) also starts with an empty app.
- **Export after every game** (Dashboard > Export Excel). The Excel/CSV files are your real backup.
- Updating the app (Update now) keeps your saved games.
- Storage is limited (about 5 MB). A finished game uses about 45 KB, so well over 100 games fit.

## Team cloud (sign-in and backup)

Denver South staff can sign in so every game is also kept online, behind a username and password. Anyone else can
keep using the app without signing in; their games stay on their device only.

- **First page:** when the app opens signed out, it asks you to **sign in** (staff) or **Continue as guest** (the app
  as before, games on this device only; asked once). Report links texted to coaches skip this page.
- **Sign in:** on the first page, or later on Games tab > **Team cloud** > Sign in. Sign in once in the home-screen app
  (Safari keeps its own sign-in). You stay signed in for 30 days after you last used it. Signing out goes back to the first page.
- **Sync is automatic** on owner and tracker accounts. Each game shows **Backed up** or **Not backed up yet**.
  **Sync now** does it right away. No signal is fine: it catches up later.
- **During a game (no QR code or AirDrop needed):**
  1. iPad 1 (signed in as the tracker) sends the game by itself, within 30 seconds of each tap.
  2. iPad 2 (signed in as the owner, home-screen app) gets the game by itself. It appears in the Games list with a
     **Live sync** tag and updates every 30 seconds while the app is open.
  3. At halftime, on iPad 2: Dashboard > pick the game > **Import Halftime CSV** > **Coaches Report**.
  4. After the game: **Import Final CSV** > **Coaches Report** (the coaches' short link switches to the final report).
  Box scores imported on iPad 2 go to the cloud too and never clash with iPad 1's possessions.
- **The Coaches Report waits for the box score:** it stays closed until the halftime CSV is imported, and once the 2nd
  half starts it stays closed until the final CSV is imported. The halftime report already sent to coaches stays as it is.
- The QR code and Share Game File still work as a backup plan (no signal, or not signed in).
- **Team games** lists every game in the cloud. **Copy to this device** puts one back in the Games list (for example
  on a new iPad, or after deleting it here). Deleting a game on a device never deletes the cloud copy; only the owner
  can (Team games > Delete from cloud).
- **Changed in two places:** if a game's possessions were changed on another device since this one sent them, nothing
  is overwritten. The Team cloud box asks which copy to keep: this device's or the cloud's.
- **Deleting** a game on iPad 2 keeps it deleted there (it isn't added back from the cloud). Team games > Copy to this
  device brings it back.
- **Roles:** Owner (everything, plus Accounts; gets live games by itself), Tracker (the shot clock; sends games),
  Coach (reports only, see below).
- **Coaches on their phones:** sign in with your coach account. You see the team's games (newest first, Live during a
  game) with a **Halftime report** or **Final report** button; a lock shows while that half's box score isn't in yet.
  An open report updates by itself during the game, and the phone remembers your page. **‹ Games** goes back to the list.
  Tip: add the app to the home screen (Share > Add to Home Screen) so it opens like an app.
- **Accounts (owner):** add someone (name, username, role; a password is suggested), give a new password, change a role,
  switch an account off, or delete it. Any of these signs that person out. Everyone can **Change password**.
- **Wrong passwords:** after 5 wrong tries, that username waits 15 minutes (the owner can give a new password to unlock it).
- **First time only:** "First time? Set up the owner account" on the sign-in screen. It asks for the report secret
  (`WRITE_KEY` in Cloudflare), so only you can do it, and only while there are no accounts.
- **Privacy:** passwords are stored only as scrambled hashes. The games themselves are stored readable on Cloudflare (not
  scrambled like the report links), protected by the sign-in.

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
     If a coach gets a link that was cut off on the way (this can happen in group texts with Android phones, or in
     email), the report says **This link didn't arrive in one piece** instead of opening. Send it again, or have them
     scan the QR code.

### Short links that update after the game

Once iPad 2 is paired, coaches get a short link (about 60 characters) instead of a long one, and **the link sent at
halftime shows the final report after the game**. There's nothing to send again.

- **Pair once:** open **Coaches Report**. In the box at the top, tap **Set up** and paste iPad 2's report secret (saved in
  your password manager; it's `WRITE_KEY` in Cloudflare). Do it once in the home-screen app, and once in Safari if you
  send the halftime report from a scanned QR code (Safari and the home-screen app keep separate settings).
- **At halftime:** open **Coaches Report** as usual. The box says the coaches' link is up to date; send it or show the QR code.
- **After the game:** import the game file and the Final CSV, then open **Coaches Report**. That's the update: the box says
  "up to date (final report)". Coaches who open the halftime link now see the final; a page already open checks every
  minute and says **The report was updated**. Allow up to about a minute for the update to reach every phone.
- **No signal on iPad 2:** the box says so, and QR / Send use the long link instead.
- **On a coach's phone:** the link needs a signal the first time. After that, the last copy opens even with no signal.
- **Privacy:** the report is stored online (Cloudflare) **scrambled**, and only the link can unscramble it. Cloudflare can't see
  names or stats. Anyone with the link can see the report, the same as before.
- **Kept 6 months:** each stored report deletes itself about 6 months after it was last saved. In the home-screen app,
  **Dashboard > Games** shows how many are stored, and a yellow warning a month before the first one is deleted.
  Tap **Download all reports**, then **Save file**: you get one file (`coaches-reports-<date>.html`) with every game and a
  link to each report. Those links hold the whole report inside them, so they keep working after the online copy is
  deleted. The file has player names; keep it private.
- **New secret** (lost, or someone saw it): make a new one, replace `WRITE_KEY` in Cloudflare, and pair again. Games
  reported after that get new links.

The report opens on **Who's reading?**. Tap a name to see that page:

- **Each coach's page** (Valdez, Stevens, Phonz, Jaymo, Ty and Queice so far) shows only the stats that coach asked for.
  Stats are side by side: Denver South on the left, the opponent on the right. Shooting is shown as
  makes/attempts (%). On a phone, each stat takes two lines: its name, then both teams' numbers.
  - **Coach Ty:** free throws, fouls committed and free throw attempts (each with who has more), and the shot clock summary.
  - **Coach Queice:** points, rebound and assist leaders (our players), the shot clock summary, and every team stat.
- **Full game report** (purple buttons): **Summary** (game flow, kills, score, pace, four factors, 1st half vs
  2nd half), **Offense**, and **Players** (full box with EFF and assist-to-turnover, per 32 minutes, usage, +/-, and
  each player's 1st and 2nd half).
- **Per 32 minutes** (Players and All Stats): points, rebounds, assists, stocks (steals + blocks) and +/- at each player's
  rate over a full 32-minute game, plus true shooting % (2s, 3s and free throws in one number). **Usage** is the share of
  our plays (shots, free throw trips, turnovers) a player finished while on the floor; an even share is 20%. Both list only
  players with 4:00 or more, since a few minutes make rates jump around. Per 32 also has fouls per 32.
- **Game Score** (Players and All Stats, every player who played): one number for a player's whole game. Points,
  makes, rebounds, assists, steals and blocks count for him; misses, fouls and turnovers count against him. About 10
  is a good game, 15+ a great one, below 0 a rough one. **per 32** is the same rate over a full game (4:00 or more only).
- **Minutes and rotation** (Players and All Stats): a bar for each player's minutes (a full bar = every minute of the
  game; with both box scores, split into 1st half and 2nd half), then the starters vs. the bench: minutes,
  points and share of our points, rebounds, assists, stocks and turnovers. Starters are our first 5 on the floor in the
  play-by-play; until it's imported (and on report links, which don't carry it) the top 5 in minutes stand in.
- **1st half vs 2nd half rates** (Players and All Stats, needs both box scores): each player's points and Game Score
  per 32 in each half, with ▲/▼ showing who picked it up or faded after halftime (4:00 or more in a half to get a rate).
- **Per 100 possessions** (Players and All Stats, players with 4:00 or more): points, rebounds, assists, turnovers and
  stocks per 100 of our possessions while he was on the floor (estimated from his minutes and the shot clock app's
  possession count). Like per 32, but it evens out fast and slow games, so it's the fairer one to compare across games.
  The last two rows are both teams per 100 of their own possessions.
- **Role stats** (Players and All Stats, players with 4:00 or more): what share of the available chances each player
  got while on the floor (estimated from his minutes). **OREB% / DREB%**: missed shots at that end he rebounded.
  **AST%**: teammates' baskets he assisted. **TOV%**: plays he finished that were turnovers. **STL%**: their
  possessions he stole. **BLK%**: their 2-point tries he blocked.
- **Shooting profile** (Players and All Stats, players with 4:00 or more and at least one shot): FG, 3P and FT
  makes-attempts, **eFG%** (a 3 counts as 1.5 makes), **PTS/shot** (points from field goals per shot; 1.00 is solid),
  **3PA rate** (share of his shots that are 3s) and **FT rate** (free throw attempts per shot). The last two rows are
  both teams' totals.
- **Game flow** (Summary and All Stats, from the shot clock app's possessions): each team's biggest scoring run, largest
  lead, and longest scoring drought (game time and empty trips), plus lead changes, times tied, and every run of 8+ points.
- **Quarter by quarter** (Summary and All Stats, from the shot clock app): for each team and each quarter, points,
  possessions, points per possession (green/red = better/worse than the other team that quarter), eFG%, turnovers, and
  seconds per possession (higher = slower pace).
- **Kills** (Summary and All Stats): a kill is when the defense holds the other team without a point for 3 or more trips
  in a row (an offensive rebound keeps the same trip). One kill per streak, however long; the list shows how many stops
  each kill ran and when. Free throw trips with no "made" count (and all foul trips in Simple Mode) are left out of runs
  and kills, since their points aren't known.
- **Takeaways** lists the three biggest gaps between the teams.
- **All Stats** has every team stat, the shot clock summary, steals by shot clock, and our full player box.
- **Glossary** explains every stat that isn't obvious (PPP, eFG%, usage, kills, per 32 and so on) in plain words. On any
  page, a stat with a dotted underline can be tapped to see what it means; **All stats explained** jumps to it in the
  Glossary, and **Back** returns to the page.
- **Analyst** is every stat on one line each, as a heatmap. Warm means better, blue means worse, gray means
  close. Each number comes from one app only, noted under its label.

Every page shows the score, the score by quarter, and any of our players with 2 or more fouls (before the final, each
also shows his foul pace: how soon he'd pick up a 5th foul at his rate so far). The quarter scores come
from the shot clock app (the box score CSV doesn't split by quarter); if they don't add up to the box score's total, or the
game was tracked in Simple Mode (no free throws), a note under them says so. On the iPad, the names also appear as tabs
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

**Data Check** (box score vs shot clock app, both teams) is no longer a report page. It's moving to a new home
outside the Coaches Report; until then, it isn't shown anywhere.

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
    Tap one to fix it, or use **Undo** for a wrong tap you just made.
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
- If a live-ball turnover wasn't a steal, open that possession (**Edit**) and choose **Not a steal**.

## Simple Mode (for a new tracker)

When you tap **+ Track a Game** and pick **Shot Clock**, choose **Full** or **Simple**. The iPad remembers the last choice. You can also switch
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

## Season tab (iPad 2)

**Dashboard > Season** combines every finished game saved on this iPad: games AirDropped from iPad 1 (Import Game File)
and games tracked here. Box score numbers (shooting, rebounds, assists, players) come from the games with a **Final CSV**
imported; the top line says how many that is.

- **Team season vs opponents:** record, points and possessions per game, points per possession, shooting, free throw and
  3-point rates, turnovers, rebound %, assists, stocks, fouls, late shot clock, kills and the biggest run, us vs all
  opponents.
- **Shot clock summary:** how much of each team's offense ended early, mid or late in the shot clock, and how well it scored there.
- **Game log:** one row per game, newest first, with the result and us · them numbers. **Open** goes to that game's Dashboard
  (and its Coaches Report).
- **Players:** per game averages, season shooting and rates (per 32, true shooting, usage), and season totals.
- **Trends:** points per possession, eFG% and turnover % game by game. Tap or hover a game to see both numbers.
- **Last 3 games vs season:** who's hot or cold lately (players with 4 or more games).
- Tap a stat with a dotted underline to see what it means; **What the stats mean** at the bottom lists them all.
- **Export Season Excel** (green button at the top, also in the Dashboard's season view) saves one Excel file with:
  **Game Log** (one row per game), **Players** (season totals, per game averages, shooting and rates per player),
  **Player Games** (every player's box score line from every game, good for pivot tables), and the shot clock sheets
  (Season Dashboard, By Opponent, All Possessions). Rates are fractions (0.52 = 52%) and minutes are decimal minutes.
  The file has player names; keep it private.

The Season tab is on iPad 2 only for now. A version coaches can open on their phones (through the short report links) is planned.

## Managing games

- **Resume Game** (final screen, Dashboard, or the Games tab): reopens an ended game. If it was
  ended with time left in a quarter, that quarter continues from the same game clock and play
  restarts with a team tap (the time in between counts as dead time). Otherwise it waits for the
  next quarter or overtime.
- **Delete Game** (Dashboard or Games tab): removes a game from this device, after a confirmation.
  This cannot be undone, so export first.

## Testing on the Mac

```bash
python3 serve.py
```

Then open `http://localhost:8765` in Chrome and use the browser's device toolbar
(iPad landscape is 1180 x 820; a phone is about 390 x 844).
