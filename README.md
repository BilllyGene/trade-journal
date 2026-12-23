# Trade Journal (XAUUSD)

A simple trading journal that runs in your web browser. You log each trade, tick your checklist steps, add chart screenshots, and the dashboard shows your numbers. It works on your laptop and on your phone, and it works offline.

---

## 1. How to open the app

**Option A: online (best)**
Open this link on your laptop or phone:

**https://billlygene.github.io/trade-journal/**

(It only works after GitHub Pages is turned on. See section 8.)

**Option B: straight from the file**
Download `index.html` and double-click it. It opens in your browser and works fully.
Note: the browser treats the online version and the file version as two separate places, so each one keeps its own trades. Pick one and stick with it.

---

## 2. Install it on your phone (recommended)

Installing puts an icon on your home screen. It opens like an app and works with no internet.

- **Android (Chrome):** open the link → tap the **⋮** menu → **Add to Home screen** (or **Install app**).
- **iPhone (Safari):** open the link → tap the **Share** button → **Add to Home Screen**.

**iPhone warning:** Safari can delete website data that has not been opened for a few weeks. Adding the app to the Home Screen protects it from this. Please install it, and still make regular backups.

---

## 3. Where your data is stored

Your trades and screenshots are saved **inside the browser on each device**.

- **Sync off:** nothing leaves the device. Your laptop and your phone each have their **own separate** journal.
- **Sync on (section 6):** a copy of your trades, screenshots and settings is also sent to **your own private GitHub repository** (`trade-journal-data`). Nothing goes to any other server.
- **Fill from screenshot (optional):** only the screenshot you choose is sent to Claude to be read.

This means:
- If you clear your browser data, uninstall the browser, or lose the phone, the journal on that device is gone, unless you use sync or have a backup.

That is why sync (section 6) and backups matter.

---

## 4. Backups (please do this weekly)

Go to **Settings → Data**.

- **Export full backup (.json):** saves everything: trades, screenshots, checklist and settings. This is your real backup. Save it somewhere safe, like Google Drive or email it to yourself.
- **Export trades to Excel (.csv):** a table of your trades to open in Excel. It has **no screenshots** and cannot be imported back. Use it for your own analysis only.

The dashboard shows a gentle reminder when your last backup is more than 7 days old, or when you have logged more than 10 trades since.

---

## 5. Restore, or move data between laptop and phone

1. On the device that has the trades: **Settings → Export full backup (.json)**.
2. Get the file to the other device (Google Drive, email, WhatsApp to yourself, USB cable).
3. On the other device: **Settings → Import backup (.json)** → choose the file.
4. The app shows a summary first, e.g. "23 trades, 41 screenshots, 5 already exist". Then choose:
   - **Merge (recommended):** adds new trades. If a trade exists on both, it keeps the copy that was changed most recently. Nothing else is touched. Importing the same file twice does **not** create duplicates.
   - **Replace all:** deletes everything on this device and uses only the backup. It asks you twice before doing this.
5. Tick **"Also use the checklist… from this backup"** if you want the same checklist and settings on both devices. (On a brand new device this is ticked for you.)

If you turn on sync (next section), you do not need to move files by hand any more.

---

## 6. Sync between laptop and phone (automatic)

Sync keeps both devices the same by themselves. It uses a free **private** GitHub repository as a shared safe for your journal. The app talks to GitHub directly: there is no other server and nothing to pay for.

**How it behaves**
- It syncs when the app opens, a few seconds after every change, every 5 minutes while the app is open, and when the internet comes back.
- The small chip at the top right shows the state: **Synced 2 min ago** (green), **Syncing…**, **Offline** (grey, it will catch up later), or **Sync problem** (red: tap it to see why).
- You can keep logging trades with no internet. They sync later.
- If you change the **same trade** on both devices before they sync, the later change wins. The other version is not thrown away: it is saved in the repository's `conflicts` folder, and the app tells you.
- Your checklist, mistakes, reminders and limits sync too. Light/dark mode stays separate per device.
- Every sync is saved in the repository's history, so it is also an automatic backup. Still export a .json backup now and then: it costs nothing and does not depend on GitHub.

### One-time setup (about 10 minutes)

**Step 1: create the private data repository** (once)
1. On GitHub, click **+** (top right) → **New repository**.
2. Name: `trade-journal-data`.
3. Choose **Private**. This matters: the app refuses to sync to a public repository.
4. Click **Create repository**. Leave it empty.

This is a different repository from the app's code (`trade-journal`). The app's code is public; your data repository is private.

**Step 2: create an access token** (a password that only opens this one repository)
1. On GitHub, click your profile picture → **Settings**. (Or tap "GitHub's token page" in the app's Sync settings.)
2. At the bottom of the left menu: **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
3. Token name: e.g. `journal laptop`. Expiration: pick the longest offered, and note the date: the app can remind you a week before.
4. **Repository access** → **Only select repositories** → choose `trade-journal-data`.
5. **Permissions** → **Repository permissions** → **Contents** → **Read and write**. Leave everything else as it is.
6. Click **Generate token** and copy it (it starts with `github_pat_`). GitHub shows it only once.

**Step 3: connect the app**
1. In the app: **Settings → Sync between devices**.
2. Fill in your GitHub username, the repository name (`trade-journal-data`) and paste the token.
3. Tap **Connect and sync**.

**Step 4: the other device**
Do step 2 again on the other device (name it e.g. `journal phone`), then step 3. Use a **separate token per device**: if you ever lose your phone, you delete only the phone's token on GitHub and the laptop keeps working. It also means you never have to send a token through WhatsApp or email.

If both devices already had trades, the first sync joins them together. Nothing is deleted.

### Good to know
- **Token run out or replaced?** The chip turns red and Settings says GitHub turned down the token. Make a new token (step 2), then in Settings → Sync tap **Paste a new token**, paste it and tap **Save and sync**. Your username and repository stay filled in. Your trades are safe on the device in the meantime, and the first good sync joins both devices' trades.
- **Lost a device?** On GitHub: Settings → Developer settings → Fine-grained tokens → delete that device's token.
- **Disconnect this device** (in Settings) only removes the token from that device. Trades stay on the device and on GitHub.
- **Delete all trades and screenshots** (Danger zone) clears only *this* device when sync is on. Everything comes back on the next sync. To remove a trade everywhere, delete it from the Trade log.
- **Space:** each screenshot is about 100 to 400 KB. GitHub is comfortable up to about 1 GB, which is thousands of screenshots.
- Make sure both devices show roughly the right time. "Later change wins" uses the device clock.

---

## What's new in v2.0

- **Faster logging:** date, time, session, the last instrument, the last lot for that instrument, direction (from your stop loss), risk, R:R, P&L and outcome fill themselves. You type entry, stop loss, take profit, and the exit when it closes. Every box shows an example for the instrument you picked.
- **Close trade:** open trades have a Close trade button in the Trade log. Type the exit; P&L and outcome fill in.
- **24 instruments:** gold, silver, forex majors and crosses, US30, NAS100, SPX500, GER40, UK100, BTCUSD, ETHUSD, SOLUSD, XRPUSD, oil, plus your own (Settings → Instruments). Check your broker's contract size for indices, crypto and oil.
- **Teal or blue:** Settings → Look → Colour. The logo follows. The home-screen icon keeps the colour it had when installed.
- **Easier sync repair:** Paste a new token (keeps username and repository), Test connection, a reminder a week before the token runs out, and a dashboard message when sync stops.

## Checks when you save a trade (v1.9)

The app now refuses entries that would make your numbers wrong, and says why in red under the box:

- **A Loss typed without a minus sign** (e.g. `50`) is saved as `−50`. A loss can never add to your profit. Older losses saved this way are read as minus amounts too, and the dashboard tells you once how many it found.
- **A Win or Loss with no P&L** is stopped (it used to count as $0). Choose **Open** if the trade is still running.
- **A Win with a minus P&L**, or a Win/Loss of exactly 0 (that's a Breakeven), is stopped.
- **A date more than one day ahead** is stopped. One day ahead is allowed because MT5 server time can already be tomorrow.
- **Stop loss and take profit on the wrong side:** a Long (buy) needs the stop below entry and the target above it; a Short (sell) the other way round.
- **Lot size 0** is stopped (leave it blank if you don't know it).

## 7. Quick guide to the app

- **Log trade:** fill the form, tap **Confirm** on each checklist step you saw, add screenshots per step. On a laptop you can paste a screenshot with **Ctrl+V**: it goes into the highlighted step. Then tap **Save trade**.
- **Trade log:** all trades, newest first. Filter by outcome, session, plan followed, or date. Each trade has **Edit**, **Duplicate** and **Delete**.
- **Dashboard:** win rate, net P&L, profit factor, plan-followed rate, process vs result, equity curve, wins/losses by session, recent form.
- **Settings:** set what you trade (main instrument: XAUUSD, EURUSD, US30… any instrument) and your account currency symbol; edit your checklist steps (or load preset A or B), your mistake list, your reminders, trade limits, daily loss limit, starting balance, light/dark mode, and your backups.

Changing the checklist only affects **new** trades. Old trades always keep the steps they were saved with.

---

## Automatic numbers and reading screenshots

- **R:R, Risk, P&L and Outcome fill themselves** from the prices and lot size, for every instrument in Settings → Instruments (shaded boxes). P&L is an estimate: MT5 adds commission and swap, so type MT5's figure over it if it differs. For an instrument that isn't listed, add it in Settings → Instruments.
- **📷 Fill from screenshot** (Log trade tab) sends a trade screenshot to Claude (Anthropic's AI), which fills the boxes for you to check (yellow boxes). Boxes you already typed are never overwritten. It needs your own Claude API key from console.anthropic.com (Settings → Read trades from screenshots) and costs roughly 2–4 US cents per screenshot. The key stays on the device where you enter it.

## Password lock

Settings → **Password lock** locks the journal on each device with a password, like a banking app. It opens to a lock screen and locks again after you've been away (you choose how long). When you set it you get a **recovery code**: save it somewhere that isn't the device. Forgot the password? The lock screen offers your hint, then the recovery code. Lost both? You can erase that device's copy and get your trades back from sync or a backup file. People you share the link with never see your trades: those live only in your own browser and private sync storage.

## 8. Turn on GitHub Pages (one time)

1. On GitHub, open this repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Branch: **main**, folder: **/ (root)** → **Save**.
5. Wait a minute or two, then open https://billlygene.github.io/trade-journal/

**About privacy:** on a free GitHub account, the app's repository (`trade-journal`) must be **public** for Pages to work. That only makes the app's **code** public. Your trades and screenshots are never put in that repository. Without sync they stay only in each device's browser. With sync they also go to your separate **private** `trade-journal-data` repository, which only you (and your tokens) can open.

**Updates:** when a new version is published, just open the app with internet and refresh once. The version number is shown at the bottom of Settings.

---

## Setting it up for someone else

A full, click-by-click guide (with pictures, and every problem we ran into) is in [`guide/guide.html`](guide/guide.html) (updated for v1.9). The PDF copy, [`guide/Trade-Journal-Setup-Guide.pdf`](guide/Trade-Journal-Setup-Guide.pdf), still shows v1.5 and the old blue look; the steps are the same.

## For developers

- `index.html`: the whole app (HTML, CSS, JS, no libraries). `SPEC.md`: the full specification. Read it before making changes.
- `sw.js`: offline cache. Bump the `CACHE` name on each release. It clears **only** caches whose names start with `trade-journal-`, because Personal Evaluation lives on the same site (billlygene.github.io) and has its own `pe-` caches.
- `manifest.json`, `icon*.png`, `icon.svg`: phone install.
- Sync: the `sync` module in `index.html` (GitHub git data API: one commit per sync, per-trade "later `updatedAt` wins", `conflicts/` keeps losing copies).
- Tests (need Playwright and Chromium, plus Python 3 for a local web server):
  - `NODE_PATH=$(npm root -g) node tests/e2e.js`: the whole app.
  - `NODE_PATH=$(npm root -g) node tests/sync.js`: two devices syncing through a fake GitHub API (`tests/fake-github.js`).
- `node tests/checks.js`: the v1.9 save checks (plain Node, no browser needed).
