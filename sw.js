// El build calcula una versió a partir del contingut per detectar cada canvi.
const BUILD_VERSION = 'mayden-salad-trial-20261202';
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `realfood-shell-${encodeURIComponent(new URL(SCOPE).pathname)}-`;
const CACHE_NAME = CACHE_PREFIX + BUILD_VERSION;
const APP_FILES = [
    './', 'index.html', 'styles.css', 'icons.css', 'recipes.js',
    'seasonal-recipes.js', 'myrealfood-recipes.js', 'everyday-recipes.js', 'recipe-classification.js', 'gluten-guide.js', 'recipe-catalog.js', 'weekly-planner.js', 'menu-import.js', 'menu-import-ui.js',
    'shopping-list.js', 'app-data.js', 'app.js', 'tips-engine.js', 'tips-assistant.js', 'pwa.js', 'manifest.webmanifest',
    'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
    'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
    'icons/esquirol-v2-192.png', 'icons/esquirol-v2-512.png', 'icons/esquirol-v2-maskable-512.png',
    'icons/esquirol-v3-192.png', 'icons/esquirol-v3-512.png', 'icons/esquirol-v3-maskable-512.png', 'icons/esquirol-v3-apple-180.png',
    'photos/recipe-101.jpg', 'photos/recipe-102.jpg', 'photos/recipe-103.jpg',
    'photos/recipe-104.jpg', 'photos/recipe-105.jpg', 'photos/recipe-106.jpg',
    'photos/recipe-107.jpg', 'photos/recipe-108.jpg', 'photos/recipe-201.jpg',
    'photos/recipe-202.jpg', 'photos/recipe-203.jpg', 'photos/recipe-204.jpg',
    'photos/recipe-205.jpg', 'photos/recipe-206.jpg', 'photos/recipe-207.jpg',
    'photos/recipe-208.jpg', 'photos/recipe-301.jpg',
    'photos/recipe-209.jpg', 'photos/recipe-302.jpg', 'photos/recipe-303.jpg',
    'photos/recipe-304.jpg', 'photos/recipe-401.jpg', 'photos/recipe-402.jpg',
    'photos/recipe-305.jpg', 'photos/recipe-306.jpg', 'photos/recipe-307.jpg',
    'photos/recipe-308.jpg', 'photos/recipe-309.jpg', 'photos/recipe-310.jpg',
    'photos/recipe-311.jpg',
    'photos/recipe-501.jpg', 'photos/recipe-502.jpg', 'photos/recipe-503.jpg', 'photos/recipe-504.jpg', 'photos/recipe-505.jpg',
    'photos/recipe-506.jpg', 'photos/recipe-507.jpg', 'photos/recipe-508.jpg', 'photos/recipe-509.jpg', 'photos/recipe-510.jpg',
    'photos/myrealfood/601.jpg', 'photos/myrealfood/602.jpg', 'photos/myrealfood/603.jpg', 'photos/myrealfood/604.jpg',
    'photos/myrealfood/605.jpg', 'photos/myrealfood/606.jpg', 'photos/myrealfood/607.jpg', 'photos/myrealfood/608.jpg',
    'photos/myrealfood/609.jpg', 'photos/myrealfood/610.jpg', 'photos/myrealfood/611.jpg', 'photos/myrealfood/612.jpg',
    'photos/myrealfood/613.jpg', 'photos/myrealfood/614.jpg', 'photos/myrealfood/615.jpg', 'photos/myrealfood/616.jpg',
    'photos/myrealfood/617.jpg', 'photos/myrealfood/618.jpg', 'photos/myrealfood/619.jpg', 'photos/myrealfood/620.jpg',
    'photos/myrealfood/621.jpg', 'photos/myrealfood/622.jpg', 'photos/myrealfood/623.jpg', 'photos/myrealfood/624.jpg',
    'photos/myrealfood/625.jpg', 'photos/myrealfood/626.jpg', 'photos/myrealfood/627.jpg', 'photos/myrealfood/628.jpg',
    'photos/myrealfood/629.jpg'
];
const APP_URLS = new Set(APP_FILES.map(file => new URL(file, SCOPE).href));
const INDEX_URL = new URL('index.html', SCOPE).href;

self.addEventListener('install', event => {
    // Si falla un fitxer, no s'activa una versió incompleta.
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(
        APP_FILES.map(file => new Request(new URL(file, SCOPE), { cache: 'reload' }))
    )));
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const name of await caches.keys()) {
            if (name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME) await caches.delete(name);
        }
        await self.clients.claim();
    })());
});
self.addEventListener('message', event => {
    if (event.data?.type === 'ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    url.search = ''; url.hash = '';
    if (!APP_URLS.has(url.href)) return;
    // Carcassa i fotos locals conegudes; fotos externes i dades personals queden fora.
    const target = event.request.mode === 'navigate' ? INDEX_URL : url.href;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        return await cache.match(target) || fetch(event.request);
    })());
});
