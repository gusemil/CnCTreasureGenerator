# Castles & Crusades Treasure Generator

A browser version based the CastlesAndCrusadesApp (https://github.com/gusemil/CastlesAndCrusadesApp) terminal treasure roller, in plain HTML, CSS and
JavaScript, ported from original C# implementation. No build step and no server: the files in this folder are the whole site.

Live at https://gusemil.github.io/cnc-treasuregenerator/

## Run locally

Open `index.html` in a browser (straight from disk works).

To test the installable app / offline mode, serve the folder over http instead, since browsers only run
service workers over http(s), e.g. `python -m http.server` and open http://localhost:8000.

## Installable app (PWA)

The site is a Progressive Web App: it can be installed to a phone's home screen or a computer's app list,
and works offline once it has been opened.

- Android / Chrome / Edge: browser menu > **Install app** (or the install icon in the address bar)
- iPhone / iPad (Safari): Share > **Add to Home Screen**

`manifest.json` holds the app name, colours and icons. `sw.js` (the service worker) saves every file on the
device on the first visit, then serves the saved copy and refreshes it in the background.

**When deploying a new version:** bump `VERSION` in `sw.js`. **When adding a file:** also add it to `FILES` in `sw.js`.
