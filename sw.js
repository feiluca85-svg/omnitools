const CACHE_NAME = 'omnitools-suite-v130';
const ASSETS = [
  './',
  './index.html',
  './en/index.html',
  './rampe.html',
  './scale.html',
  './tetto.html',
  './piastrelle.html',
  './calcestruzzo.html',
  './tubi.html',
  './taglio.html',
  './dorso.html',
  './dpi.html',
  './barcode.html',
  './tinta.html',
  './copertura.html',
  './resa.html',
  './mutuo.html',
  './pac.html',
  './fire.html',
  './estinzione.html',
  './risparmio.html',
  './margine.html',
  './shelflife.html',
  './nutriexport.html',
  './impasti.html',
  './idratazione.html',
  './roi-immobiliare.html',
  './food-cost.html',
  './sezione-cavi.html',
  './en/ramp-slope-calculator.html',
  './en/stair-calculator.html',
  './en/roof-pitch-calculator.html',
  './en/tile-grout-calculator.html',
  './en/concrete-calculator.html',
  './en/pipe-slope-calculator.html',
  './en/cut-list-optimizer.html',
  './en/book-spine-calculator.html',
  './en/print-resolution-calculator.html',
  './en/barcode-generator.html',
  './en/pantone-ink-mixing-calculator.html',
  './en/cmyk-ink-coverage-calculator.html',
  './en/paper-cutting-yield-calculator.html',
  './en/mortgage-loan-amortization-calculator.html',
  './en/compound-interest-calculator.html',
  './en/fire-financial-independence-calculator.html',
  './en/early-mortgage-payoff-calculator.html',
  './en/savings-goal-calculator.html',
  './en/margin-markup-calculator.html',
  './en/shelf-life-calculator.html',
  './en/nutri-export-converter.html',
  './en/batch-scaler-calculator.html',
  './en/hydration-balance-calculator.html',
  './en/real-estate-roi-calculator.html',
  './en/food-cost-calculator.html',
  './en/wire-size-voltage-drop-calculator.html',
  './omni_theme.css',
  './omni_header_sync.js',
  './manifest.json',
  './manifest-building.json',
  './manifest-graph.json',
  './icon-192.png',
  './icon-512.png',
  './icon-building-192.png',
  './icon-building-512.png',
  './icon-graph-192.png',
  './icon-graph-512.png',
  './favicon.png',
  './favicon.svg'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Network first, falling back to cache
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
          return response;
        })
        .catch(() => {
          // If navigating, try to match the exact URL, else fallback to index.html
          return caches.match(e.request).then((res) => res || caches.match('./index.html'));
        })
    );
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return networkRes;
      })
      .catch(() => caches.match(e.request))
  );
});
