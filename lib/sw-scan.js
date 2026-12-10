// Service worker removed — no offline caching on scan pages.
//
// This file exists only to unregister any legacy service-worker installations
// from earlier releases so they release control of the origin and stop caching.
// It installs, then immediately unregisters itself.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(self.registration.unregister());
});
