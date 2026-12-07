// Change VERSION whenever a file in FILES changes. See the README.
const VERSION = 'v6';
const PREFIX = 'philosophy-academy-' + self.registration.scope + '-';
const CACHE = PREFIX + VERSION;
const FILES = [
  './index.html', './styles.css', './app.js', './content.js', './manifest.webmanifest',
  './flashcard-content.js', './flashcard-data.js', './flashcards.js',
  './lesson-data.js', './lesson-manager.js', './lesson-import-template.json',
  './assets/epicurus.webp', './assets/dm-sans.woff2', './assets/playfair.woff2',
  './assets/playfair-italic.woff2', './assets/icon-180.png', './assets/icon-192.png',
  './assets/icon-512.png'
];
const scope = self.registration.scope;
const assets = new Set(FILES.map(path => new URL(path, scope).href));
const indexURL = new URL('./index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(path => new Request(new URL(path, scope), {cache: 'reload'})))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names =>
    Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)))
  ).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  if (request.mode === 'navigate' && (url.href === scope || url.href === indexURL)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(indexURL)).then(response => response || fetch(request)));
  } else if (assets.has(url.href)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(url.href)).then(response => response || fetch(request)));
  }
});
