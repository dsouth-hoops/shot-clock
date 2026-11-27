# Shot Clock

Live 35-second shot clock tracking for Denver South basketball (CHSAA varsity: 35-second shot clock,
four 8:00 quarters, 4:00 overtime), with a stats dashboard and Excel/CSV export. Built for an iPad in
landscape. No backend: everything runs and is saved on the device.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets the iPad install it to the home screen |
| `sw.js` | Offline support: keeps a copy of the app on the device |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |
| `serve.ps1` | Local test server for this PC (not needed for hosting) |

Upload **all of the files above** (except `serve.ps1`, which is optional) to the same folder on the host.

## Hosting (free, pick one)

The host must use **https**. Both options below do.

### Option A: Netlify Drop (easiest, about 2 minutes)

1. Make a free account at netlify.com and sign in.
2. Go to **app.netlify.com/drop**.
3. Drag this whole folder (`Shot-Clock-App`) onto the page.
4. Netlify gives you an address like `https://something-random.netlify.app`. You can rename it under
   **Site configuration > Change site name** (for example `denver-south-shotclock.netlify.app`).

**To update later:** open the site in Netlify, go to **Deploys**, and drag the folder onto the deploy area again.

### Option B: GitHub Pages

1. Make a free account at github.com and sign in.
2. Create a new repository (for example `shot-clock`). It must be **Public** for free Pages.
   The code becomes visible to anyone. Game data is never uploaded; it stays on the iPad.
3. **Add file > Upload files**, drag in the files listed above, and click **Commit changes**.
4. **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`, **Save**.
5. After a minute the app is at `https://<your-username>.github.io/shot-clock/`.

**To update later:** upload the changed files again in the repository.

## Installing on the iPad

1. Open the hosted address in **Safari** (it must be Safari for Add to Home Screen).
2. Tap **Share > Add to Home Screen > Add**.
3. Open it from the home-screen icon from now on. It runs full screen, in landscape.

**Check offline mode (30 seconds, do this before the first game):**
open the app from the home screen once while online, close it, turn on **Airplane Mode**, and open it
again. It should load normally. Turn Airplane Mode off afterwards.

**Screen sleep:** the app asks the iPad to keep the screen awake while it's open. If your iPad's iOS
version doesn't support that, set **Settings > Display & Brightness > Auto-Lock > Never** for games.

**Updates:** when you upload a new version, the iPad picks it up the next time the app is opened
while online. It never changes in the middle of a game.

## Where your games are saved (important)

- Games are saved **only on that iPad, inside the home-screen app**. They are not uploaded anywhere.
- The Safari tab and the home-screen app keep **separate** saved games. Always use the home-screen app.
- **Deleting the home-screen app deletes its saved games.** Changing the hosting address also starts
  with an empty app (the old address keeps its own games).
- **Export after every game** (Dashboard > Export Excel). The Excel/CSV files are your real backup.
- Storage is limited (about 5 MB). One game uses about 45 KB once finished, so well over 100 games fit.
  During a game the app also saves its last few Undo steps (up to about 175 KB). If storage ever
  fills up, the app warns you; export and delete old games on the Games tab.

## Testing on this PC

```powershell
.\serve.ps1
```

Then open `http://localhost:8765` in Edge or Chrome, and use the browser's device toolbar at iPad
landscape size (1180 x 820). Opening `index.html` directly as a file also works for most things,
but offline mode and installing only work from an http(s) address.
