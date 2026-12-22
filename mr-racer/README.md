# MR RACER - Car Racing (Local Offline Copy)

This folder contains a local, offline-runnable copy of the Poki-hosted Unity WebGL build of **MR RACER - Car Racing** by ChennaiGames.

## What this is

- A local web app that serves the downloaded game build files from this folder.
- The Poki SDK is replaced with a local stub (`poki-sdk.js`) so the game can start without Poki network services.
- Game assets (Unity loader, framework, wasm, data) are stored locally in `Build/`.

## Requirements

- Windows/macOS/Linux with **Python 3** installed (for a simple local web server), OR any other static file server.
- A modern desktop browser (Chrome / Edge / Firefox recommended).
- Enough RAM/CPU for a Unity WebGL game.

> Important: Do **not** open `index.html` directly via `file://`. Unity WebGL must be served over HTTP.

## How to run (Windows)

1. Open the `mr-racer` folder.
2. Double-click `run.cmd`.
3. Open this URL in your browser:

   http://127.0.0.1:8765/index.html

4. Wait for the loading bar to finish (first load can take a bit because the build is large).

To stop the server: close the command window running `run.cmd`.

## How to run (manual / any OS)

From inside the `mr-racer` folder:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then open:

- http://127.0.0.1:8765/index.html

If `python` is not found, try `py -m http.server 8765 --bind 127.0.0.1` (Windows) or `python3 ...`.

## How to play (controls)

From the game page:

- **Steer left/right:** `A` / `D` or `Left` / `Right Arrow`
- **Accelerate:** `W` or `Up Arrow`
- **Brake:** `S` or `Down Arrow`
- **Change camera:** `C`
- **Horn:** `H`

On mobile/tablet browsers, use the on-screen controls (if shown by the game).

## Game modes / features

The game includes modes such as:

- Challenge (time/goal-based)
- Career (race opponents)
- Endless
- Free Ride
- Chase
- Time Trial

Progress (cash/cars/upgrades) is saved locally by the browser/game (IndexedDB/local storage) for this local server origin.

## Local runner tools (unlock/enable features)

This local copy includes a small **Local Runner Tools** panel (top-right in `index.html`). It is a best-effort helper for local use.

### Buttons

- **Try Unlock All**: attempts to call common Unity methods found in the build (e.g. unlock-all cars/locations/modes/paint/wheels, remove-ads flags). 
- **Try Add Money**: attempts common cash/money methods.
- **Remove Ads Flag**: sets local flags and tries remove-ads call (useful because Poki ads are already stubbed offline).
- **Reset Save**: clears localStorage/IndexedDB for this local origin and reloads.
- **Reload**: reloads the page.

### Auto-unlock

Open with:

- http://127.0.0.1:8765/index.html?unlock=1

This will auto-run the unlock attempts after the game object is detected.

### Important note about locked features

The original game contains locked/progression systems (cars, modes, purchases, ads). Because this is a compiled Unity WebGL build (not source code), unlocking is **best-effort**:

- The local tool sends common unlock method names that exist in the build metadata (for example `UnLockEveryThing`, `unlockAllCars`, `UnlockAllCars`, `unlockAllLocations`, etc.).
- If the game's internal object names differ from the guessed ones, some buttons may not visibly change anything.
- Ads are already effectively disabled for offline/local play because `poki-sdk.js` is a local stub that resolves ad calls immediately.

If a feature still appears locked, try:
1. Load into the main menu/garage.
2. Click **Try Unlock All**.
3. Reload the page.
4. If needed, use **Reset Save** and then **Try Unlock All** again.

## Files

- `index.html` - local game page + local runner tools panel
- `run.cmd` - Windows launcher (starts local server)
- `master-loader.js` - Poki master loader (patched to load local SDK/loader)
- `unity-2020.js` - Poki Unity 2020 loader/runtime wrapper
- `poki-sdk.js` - local offline Poki SDK stub
- `Build/` - Unity WebGL build files
  - `MRR_Poki_5.loader.js`
  - `b9d584e8cb4b4da7f12a62a30c8c2e81.data.unityweb`
  - `3d66475d0720d2344c040d4ced6ed87f.wasm.unityweb`
  - `02be9d9ae1a531c86986db347028ed68.js.unityweb`

## Offline notes / limitations

- This copy was prepared for local/offline play. Core game files are local.
- Some strings/URLs are embedded inside the Unity data (e.g. store links/analytics endpoints). They are not required for gameplay and may fail silently when offline.
- The build is a compiled binary asset bundle; changing deep game logic requires source code or Unity asset patching. The included unlock panel uses safe runtime calls only.

## Source

Original game page: https://poki.com/en/g/mr-racer-car-racing
