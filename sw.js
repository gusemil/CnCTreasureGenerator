"use strict";

// Service worker: lets the treasure generator be installed as an app and used offline.
//
// Every file is saved on the device on the first visit. After that the app opens from the saved copy
// (instant, works without a connection) and quietly fetches fresh copies in the background, so a new
// deploy shows up the next time the app is opened.
//
// When you deploy: bump VERSION. That re-downloads everything in one go and deletes the old copy.
// When you add a file: add it to FILES, or it won't be available offline until it has been loaded once.

const VERSION = "1";

// Every project on gusemil.github.io shares one browser storage, so only ever touch caches with this prefix
const CACHE_PREFIX = "cnc-treasure-generator-";
const CACHE = CACHE_PREFIX + VERSION;

const FILES = [
    "./",
    "index.html",
    "style.css",
    "app.js",
    "manifest.json",
    "js/dice.js",
    "js/weapon-types.js",
    "js/sub-rolls.js",
    "js/sentient-items.js",
    "js/scroll-spells.js",
    "js/extraordinary-items.js",
    "js/magic-items.js",
    "js/armor-and-shields.js",
    "js/misc-magic.js",
    "js/rings-rods-cursed-artifacts.js",
    "js/treasure.js",
    "fonts/cinzel-latin-600-normal.woff2",
    "fonts/cinzel-latin-800-normal.woff2",
    "fonts/im-fell-english-latin-400-normal.woff2",
    "fonts/im-fell-english-latin-400-italic.woff2",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "icons/icon-maskable-512.png",
    "icons/apple-touch-icon.png",
    "icons/favicon-32.png",
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE)
            // "reload" skips the browser's own HTTP cache, so a new VERSION really gets new files
            .then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: "reload" }))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys
                .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
                .map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

// Serve from the saved copy when there is one, and refresh it from the network in the background
self.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

    const cached = caches.match(request, { ignoreSearch: true });
    const fresh = fetch(request).then(response => {
        if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
    });

    event.respondWith(cached.then(response => response || fresh));
    event.waitUntil(fresh.then(() => undefined, () => undefined));
});
