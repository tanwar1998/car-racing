# MR RACER - Car Racing (local copy)

This is a local/offline-runnable copy of the Poki-hosted Unity WebGL build of **MR RACER - Car Racing** (ChennaiGames).

## Run locally (no internet needed after download)

Unity WebGL builds must be served over HTTP (opening `index.html` directly via `file://` will not work).

### Option 1 (Windows, easiest)
Double-click `run.cmd`, then open:

http://127.0.0.1:8765/index.html

### Option 2 (manual)
From this folder run:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/index.html`.

## What was changed for offline use
- Downloaded the game build assets from the Poki CDN into `Build/`.
- Downloaded the Poki Unity loader (`master-loader.js`, `unity-2020.js`).
- Replaced the remote Poki SDK with a local stub (`poki-sdk.js`) so ads/login/analytics calls resolve locally (no network required).
- Set screenshots to 0 in `index.html` to avoid loading remote screenshot assets.

## Notes
- The game data contains some hardcoded external URLs (analytics/remote-config/store links) inside the Unity build; these are not required for core gameplay and will fail harmlessly when offline.
- Source game page: https://poki.com/en/g/mr-racer-car-racing
