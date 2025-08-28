// Service Worker for Guardify PWA
const CACHE_NAME = 'guardify-v4.0.0';
const STATIC_CACHE = 'guardify-static-v4.0.0';
const DYNAMIC_CACHE = 'guardify-dynamic-v4.0.0';

// Define clients for service worker
const clients = self.clients;

// Resources to cache immediately
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/src/assets/logo.svg'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[Guardify SW] Installing service worker');

  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('[Guardify SW] Caching static assets');
        // Cache assets individually to handle failures gracefully
        return Promise.allSettled(
          STATIC_ASSETS.map(asset =>
            cache.add(asset).catch(error => {
              console.warn('[Guardify SW] Failed to cache asset:', asset, error);
              return null; // Don't fail the entire cache operation
            })
          )
        );
      })
      .then(() => {
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('[Guardify SW] Service worker installation failed:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Guardify SW] Activating service worker');

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            console.log('[Guardify SW] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      return self.clients.claim();
    })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip cross-origin requests
  if (url.origin !== location.origin) return;

  // Skip API calls (they should handle their own caching)
  if (url.pathname.startsWith('/api/')) return;

  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Return cached response and update cache in background
          event.waitUntil(
            fetch(request).then((networkResponse) => {
              if (networkResponse.ok) {
                return caches.open(DYNAMIC_CACHE)
                  .then((cache) => cache.put(request, networkResponse));
              }
            }).catch(() => {
              // Network failed, cache is already up to date
            })
          );
          return cachedResponse;
        }

        // Not in cache, fetch from network
        return fetch(request)
          .then((networkResponse) => {
            // Cache successful responses
            if (networkResponse.ok) {
              const responseClone = networkResponse.clone();
              caches.open(DYNAMIC_CACHE)
                .then((cache) => cache.put(request, responseClone));
            }
            return networkResponse;
          })
          .catch(() => {
            // Network failed and not in cache
            if (request.destination === 'document') {
              // Return offline page for navigation requests
              return caches.match('/index.html');
            }
            // Return a basic offline response for other requests
            return new Response('Offline content not available', {
              status: 503,
              statusText: 'Service Unavailable'
            });
          });
      })
  );
});

// Background sync for offline transactions
self.addEventListener('sync', (event) => {
  console.log('[Guardify SW] Background sync triggered:', event.tag);

  if (event.tag === 'sync-transactions') {
    event.waitUntil(syncPendingTransactions());
  }
});

// Push notifications (if implemented)
self.addEventListener('push', (event) => {
  console.log('[Guardify SW] Push received:', event);

  if (event.data) {
    const data = event.data.json();

    const options = {
      body: data.body,
      icon: '/icon-192x192.png',
      badge: '/icon-192x192.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: data.primaryKey
      },
      actions: [
        {
          action: 'explore',
          title: 'View Details',
          icon: '/icon-192x192.png'
        },
        {
          action: 'close',
          title: 'Close',
          icon: '/icon-192x192.png'
        }
      ]
    };

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('[Guardify SW] Notification clicked:', event);

  event.notification.close();

  if (event.action === 'explore') {
    // Open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Sync pending transactions
async function syncPendingTransactions() {
  try {
    // In a real app, this would sync pending transactions with the server
    console.log('[Guardify SW] Syncing pending transactions');

    // Simulate sync completion
    return true;
  } catch (error) {
    console.error('[Guardify SW] Sync failed:', error);
    return false;
  }
}

// Periodic background sync (if supported)
self.addEventListener('periodicsync', (event) => {
  console.log('[Guardify SW] Periodic sync:', event.tag);

  if (event.tag === 'update-financial-data') {
    event.waitUntil(updateFinancialData());
  }
});

// Update financial data in background
async function updateFinancialData() {
  try {
    // In a real app, this would fetch updated financial data
    console.log('[Guardify SW] Updating financial data in background');
    return true;
  } catch (error) {
    console.error('[Guardify SW] Background update failed:', error);
    return false;
  }
}
