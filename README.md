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

## Stopping the clock quickly

Tap anywhere in the middle of the clock screen that isn't a button to stop the clock. That includes
the team name, the shot clock and the empty space. It does the same thing as **Dead Clock**. A gray
**CLOCK STOPPED** bar appears; tap the middle again (or **Restart Clock**) to start it. This doesn't
work during a Pause, a Timeout or free throws; use their own buttons for those.

## Simple Mode (for a new tracker)

When you tap **New Game**, choose **Full** or **Simple**. The iPad remembers the last choice.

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
