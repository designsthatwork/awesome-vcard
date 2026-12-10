// Service worker for consultant scan pages. One worker is generated per locale
// into <locale-prefix>consultant/sw.js, so the browser limits its scope to that
// locale's consultant routes (/consultant/ and /zh-sg/consultant/). It is
// registered exclusively from app/pages/consultant/[slug]/scan.vue.
//
// The fetch handler is restrictive on purpose: only scan-page navigations are
// served offline; anything else falls through to the network untouched (static
// assets and payloads are revalidated by their own branches below).
//
// IMPORTANT: this file is a template. modules/consultant-generator.ts writes
// the per-locale files and replaces __CACHE_VERSION__, __LOCALE__,
// __LOCALE_PREFIX__ and __SCAN_PATH__. The version stamp changes every build so
// a deploy installs a fresh worker and drops the previous precache.

const CACHE_PREFIX = 'vcard-scan-__LOCALE__-';
const CACHE = `${CACHE_PREFIX}__CACHE_VERSION__`;

const CONSULTANTS_URL = '/consultants.json';
const LOCALE_PREFIX = '__LOCALE_PREFIX__';

const PRECACHE = [
  '/favicon.svg',
  '/css/non-critical-fonts.css',
  '/images/your-business-logo.svg',
  '/icons/icon-180.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

const SCAN_PATH = new RegExp('__SCAN_PATH__');
const STATIC_ASSET = /^\/(_nuxt|_ipx|_i18n|css|fonts|icons|images)\//;

let scanPages = [];
// Offline fallback when the requested page was never cached: the first scan
// page this locale lists. There is no "default consultant" setting.
let fallbackScanPage = '';

function getPageUrl(page) {
  return typeof page === 'string' ? page : page?.url;
}

// The list of consultant scan pages is generated at build time by
// modules/consultant-generator.ts, so adding a consultant requires no change
// to this file. Each worker keeps only the pages in its own locale.
async function loadScanPages() {
  try {
    const response = await fetch(CONSULTANTS_URL);
    if (!response.ok) return [];
    const data = await response.json();
    const pages = (Array.isArray(data.pages) ? data.pages : []).filter((page) => {
      const pageUrl = getPageUrl(page);
      return typeof pageUrl === 'string' && pageUrl.startsWith(`/${LOCALE_PREFIX}consultant/`);
    });
    // Keep an existing fallback if the list is temporarily empty.
    fallbackScanPage = getPageUrl(pages[0]) || fallbackScanPage;
    return pages;
  } catch {
    return [];
  }
}

// Precache every scan page plus every asset their HTML references
// (hashed _nuxt bundles, preload fonts, _ipx images including srcset
// variants, css, manifests, icons).
// Parsing the HTML means the precache stays correct as bundles change.
async function precacheScanPages() {
  const cache = await caches.open(CACHE);
  const urls = new Set(PRECACHE);
  scanPages = await loadScanPages();

  for (const page of scanPages) {
    const pageUrl = getPageUrl(page);
    if (!pageUrl) continue;

    urls.add(pageUrl);
    urls.add(`${pageUrl}_payload.json`);
    if (typeof page === 'object' && page.manifest) urls.add(page.manifest);

    try {
      const html = await (await fetch(pageUrl)).text();
      for (const match of html.matchAll(/(?:src|href|srcset)="(\/[^"#]+)"/g)) {
        // srcset entries also carry a size descriptor and multiple candidates,
        // e.g. srcset="/…640x360/a 640w, /…1280x720/a 1280w"
        for (const candidate of match[1].replace(/&amp;/g, '&').split(',')) {
          const assetUrl = candidate.trim().split(/\s+/)[0];
          if (assetUrl && STATIC_ASSET.test(assetUrl)) urls.add(assetUrl);
        }
      }
    } catch {
      // Precaching is best-effort; runtime caching fills in the rest
    }
  }

  await Promise.allSettled([...urls].map((url) => cache.add(url)));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    precacheScanPages().then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Scan page navigations: network-first so a new deploy is picked up on the
  // next visit (previously cached HTML points at hashed bundles that no longer
  // exist). Fall back to the cached page when offline. The cache key is
  // normalized (query stripped) so ?utm_source=... variants share one entry.
  if (event.request.mode === 'navigate' && SCAN_PATH.test(url.pathname)) {
    const page = new Request(url.origin + url.pathname);
    event.respondWith(
      fetch(page)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(page, copy));
          }
          return response;
        })
        .catch(async () => (
          (await caches.match(page))
          || (fallbackScanPage ? await caches.match(fallbackScanPage) : undefined)
          || Response.error()
        ))
    );
    return;
  }

  // Nuxt payloads carry a version-hash query; cache them under the bare
  // pathname so hashed variants hit the same entry.
  if (event.request.method === 'GET' && url.pathname.endsWith('/_payload.json')) {
    const payload = new Request(url.origin + url.pathname);
    event.respondWith(
      caches.match(payload).then((cached) => {
        const fresh = fetch(payload).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(payload, copy));
          }
          return response;
        });
        return cached || fresh.catch(() => cached);
      })
    );
    return;
  }

  // Static assets used by the page: stale-while-revalidate
  if (event.request.method === 'GET' && (STATIC_ASSET.test(url.pathname) || url.pathname.endsWith('.webmanifest'))) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const fresh = fetch(event.request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || fresh;
      })
    );
  }
});
